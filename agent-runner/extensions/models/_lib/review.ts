import { z } from "npm:zod@4.6.7";
import type { AgentRunnerContext, ReviewResult } from "./types.ts";
import {
  AgentReviewOutputSchema,
  GlobalArgsSchema,
  type ReviewArgs,
  ReviewProfileSchema,
} from "./schemas.ts";
import { getProvider } from "./providers/registry.ts";
import { runAgent } from "./runner.ts";
import { Attr, getTracer } from "./tracing.ts";
import { SpanStatusCode } from "npm:@opentelemetry/api@1.9.0";

const RESULT_SCHEMA_DESCRIPTION = `{
  "verdict": "pass" or "fail",
  "body": "your full review formatted as markdown",
  "findings": [
    {
      "severity": "critical" | "high" | "medium" | "low",
      "file": "path/to/file.ts",
      "line": 42,
      "description": "what is wrong",
      "example": "concrete input or scenario that breaks it",
      "suggestion": "how to fix it"
    }
  ],
  "highestSeverity": "critical" | "high" | "medium" | "low" | "none"
}`;

const { $schema: _, ...ANSWER_SCHEMA } = z.toJSONSchema(
  AgentReviewOutputSchema,
);

export async function executeReview(
  args: ReviewArgs,
  ctx: AgentRunnerContext,
): Promise<
  { dataHandles: Array<{ name: string; tags?: Record<string, string> }> }
> {
  if (!args.diff && (!args.files || args.files.length === 0)) {
    throw new Error("Either 'files' or 'diff' must be provided");
  }

  const globalArgs = GlobalArgsSchema.parse(ctx.globalArgs);
  const provider = getProvider(globalArgs.provider);

  let outputDir: string | null = null;

  return await getTracer().startActiveSpan("review", async (span) => {
    span.setAttribute(Attr.METHOD, "review");
    span.setAttribute(Attr.PROVIDER, provider.name);

    try {
      const profile = await resolveProfile(args, ctx);
      const promptTemplate = await Deno.readTextFile(profile.promptFile);
      const model = args.model ?? profile.defaultModel ??
        globalArgs.defaultModel;
      const readOnly = args.readOnly ?? profile.readOnly ?? true;
      const providerConfig = mergeProviderConfig(
        profile.providerConfig,
        args.providerConfig,
      );

      // Codex writes its last message to a file itself. Claude answers in its
      // own output, so neither agent needs to write one.
      let outputPath = "";
      if (provider.writesFinalMessage) {
        outputDir = await Deno.makeTempDir({ prefix: "agent-runner-" });
        outputPath = `${outputDir}/result.json`;
      }

      const mode = args.diff ? { diff: args.diff } : { files: args.files! };

      const prompt = buildReviewPrompt(
        promptTemplate,
        mode,
      );

      // With reads the agent gets its tools from there, and codex has no such
      // list.
      const effectiveProviderConfig =
        args.diff && !args.reads && globalArgs.provider === "claude"
          ? injectDiffModeTools(globalArgs.provider, providerConfig)
          : providerConfig;

      const repoDir = Deno.cwd();
      // Also for a caller that did not parse its arguments.
      const sandbox = args.sandbox ?? "required";
      const output = await runAgent({
        globalArgs,
        prompt,
        model,
        effort: args.effort,
        repoDir,
        workingDir: args.workingDir ?? repoDir,
        additionalDirs: args.additionalDirs ?? [],
        outputPath,
        readOnly,
        sandbox,
        ...(args.reads ? { reads: args.reads } : {}),
        // Codex wants every field of a schema required, and some are not.
        ...(provider.writesFinalMessage ? {} : { outputSchema: ANSWER_SCHEMA }),
        providerConfig: effectiveProviderConfig,
        logger: ctx.logger,
        signal: ctx.signal,
      });

      // A run stopped by a usage or rate limit never finished the review.
      // It is recorded as such, not as a failed review with a critical
      // finding a gate couldn't tell apart from a real one.
      const parsed = output.capacityStop
        ? capacityStopResult(output.stdout)
        : requireInspected(
          await parseResult(outputPath, output.stdout, ctx),
          !args.diff && output.commandsFailed === true,
        );
      const result: ReviewResult = {
        ...parsed,
        ...(args.effort ? { effort: args.effort } : {}),
        ...(output.sessionId ? { sessionId: output.sessionId } : {}),
        ...(output.usage ? { usage: output.usage } : {}),
        ...(output.capacityStop ? { capacityStop: true } : {}),
        sandboxed: sandbox === "required",
        ...(args.reads ? { reads: args.reads } : {}),
        ...(sandbox === "none" && readOnly && provider.readOnlyNeedsSandbox
          ? { readOnly: "not enforced" as const }
          : {}),
      };

      span.setAttribute(Attr.VERDICT, result.verdict);
      span.setAttribute(Attr.HIGHEST_SEVERITY, result.highestSeverity);

      const handle = await ctx.writeResource(
        "reviewResult",
        `review-${crypto.randomUUID()}`,
        result as unknown as Record<string, unknown>,
        {
          tags: {
            verdict: result.verdict,
            highestSeverity: result.highestSeverity,
            provider: provider.name,
            ...(model ? { model } : {}),
            ...(args.effort ? { effort: args.effort } : {}),
            ...(output.capacityStop ? { capacityStop: "true" } : {}),
          },
        },
      );

      return { dataHandles: [handle] };
    } catch (error) {
      span.setStatus({
        code: SpanStatusCode.ERROR,
        message: error instanceof Error ? error.message : String(error),
      });
      throw error;
    } finally {
      if (outputDir) {
        try {
          await Deno.remove(outputDir, { recursive: true });
        } catch {
          // best-effort cleanup
        }
      }
      span.end();
    }
  });
}

async function resolveProfile(
  args: ReviewArgs,
  ctx: AgentRunnerContext,
): Promise<{
  promptFile: string;
  defaultModel?: string;
  readOnly: boolean;
  providerConfig?: Record<string, unknown>;
}> {
  if (args.profile) {
    const resource = await ctx.readResource(args.profile);
    if (!resource) {
      throw new Error(`Review profile '${args.profile}' not found`);
    }
    const profile = ReviewProfileSchema.parse(resource);
    return {
      promptFile: args.promptFile ?? profile.promptFile,
      defaultModel: profile.defaultModel,
      readOnly: profile.readOnly,
      providerConfig: profile.providerConfig as
        | Record<string, unknown>
        | undefined,
    };
  }

  if (!args.promptFile) {
    throw new Error(
      "Either 'profile' or 'promptFile' must be provided",
    );
  }

  return {
    promptFile: args.promptFile,
    readOnly: args.readOnly ?? true,
  };
}

export function buildReviewPrompt(
  template: string,
  mode: { files: string[] } | { diff: string },
): string {
  const changesSection = "diff" in mode
    ? `DIFF (review these changes — do NOT review any other files):\n${mode.diff}`
    : `CHANGED FILES (this is the complete list — do NOT review any other files):\n${
      mode.files.join("\n")
    }`;

  return `${template}

OUTPUT INSTRUCTIONS:
Give your review result as JSON that conforms to this schema:

${RESULT_SCHEMA_DESCRIPTION}

Rules for the JSON:
- "verdict" must be "pass" if there are no critical or high severity findings, "fail" otherwise.
- "highestSeverity" must match the highest severity in findings, or "none" if findings is empty.
- "body" must be the full review formatted as markdown.
- Every finding must have at minimum: severity, file, and description.

Output your result as JSON as your final message. It is captured automatically,
so write no file.

${changesSection}`;
}

const DIFF_MODE_ALLOWED_TOOLS = ["Read", "Grep", "Glob"];

export function injectDiffModeTools(
  providerName: string,
  providerConfig: Record<string, unknown>,
): Record<string, unknown> {
  const existing = providerConfig[providerName];
  const providerSpecific = (existing && typeof existing === "object" &&
      !Array.isArray(existing))
    ? existing as Record<string, unknown>
    : {};

  if (providerSpecific.allowedTools) {
    return providerConfig;
  }

  const disallowed = Array.isArray(providerSpecific.disallowedTools)
    ? providerSpecific.disallowedTools as string[]
    : [];
  const allowed = DIFF_MODE_ALLOWED_TOOLS.filter(
    (tool) => !disallowed.some((d) => tool === d || tool.startsWith(`${d}(`)),
  );

  return {
    ...providerConfig,
    [providerName]: {
      ...providerSpecific,
      allowedTools: allowed,
    },
  };
}

// verdict stays fail so an unfinished review never passes a gate; capacityStop
// and highestSeverity none tell a retry-later apart from a real failure.
function capacityStopResult(agentMessage: string): ReviewResult {
  const detail = agentMessage.trim();
  return {
    verdict: "fail",
    body: "The agent stopped on a usage limit, rate limit or overloaded API " +
      "before finishing the review. Retry later." +
      (detail ? `\n\nAgent message: ${detail}` : ""),
    findings: [],
    highestSeverity: "none",
  };
}

/** A pass counts only when the agent could look at the files. */
function requireInspected(
  result: ReviewResult,
  commandsFailed: boolean,
): ReviewResult {
  if (result.verdict !== "pass" || !commandsFailed) return result;
  return {
    verdict: "fail",
    body: "Every command the agent ran failed, so it could not inspect the " +
      `files, and its pass does not count.\n\nAgent message: ${result.body}`,
    findings: [{
      severity: "critical",
      file: "N/A",
      description:
        "Agent could not inspect the files: every command it ran failed",
    }],
    highestSeverity: "critical",
  };
}

async function parseResult(
  outputPath: string,
  stdout: string,
  ctx: AgentRunnerContext,
): Promise<ReviewResult> {
  let rawJson: string | null = null;

  if (outputPath) {
    try {
      rawJson = await Deno.readTextFile(outputPath);
    } catch {
      ctx.logger.warn("No result file found at output path, trying stdout");
    }
  }

  // Try direct JSON.parse on the output file first — this handles the common
  // case where the file contains only the JSON result (no surrounding text)
  // and avoids the brace-matching heuristic entirely.
  if (rawJson) {
    try {
      const direct = JSON.parse(rawJson);
      if (
        typeof direct === "object" && direct !== null && "verdict" in direct
      ) {
        return AgentReviewOutputSchema.parse(direct);
      }
    } catch {
      ctx.logger.warn(
        "Output file is not pure JSON, falling back to extraction",
      );
    }
  }

  // Fall back to extraction for stdout or files with surrounding text
  const source = rawJson ?? stdout;
  const parsed = extractJsonResult(source);
  if (parsed) {
    try {
      return AgentReviewOutputSchema.parse(parsed);
    } catch (error) {
      ctx.logger.error(
        `Failed to validate agent result: ${
          error instanceof Error ? error.message : String(error)
        }`,
      );
    }
  } else {
    ctx.logger.error("Could not find JSON result in agent output");
  }

  return {
    verdict: "fail",
    body: source || "Agent produced no output",
    findings: [{
      severity: "critical",
      file: "N/A",
      description: parsed
        ? "Agent produced result that failed schema validation"
        : "Agent did not produce a structured result",
    }],
    highestSeverity: "critical",
  };
}

export function extractJsonResult(
  source: string,
): Record<string, unknown> | null {
  // Scan backwards for JSON objects containing "verdict" — try the rightmost
  // candidates first since the result is typically at the end of the output.
  const candidates: number[] = [];
  for (let i = source.length - 1; i >= 0; i--) {
    if (source[i] === "{") {
      candidates.push(i);
    }
  }

  for (const start of candidates) {
    let depth = 0;
    let end = -1;
    for (let i = start; i < source.length; i++) {
      if (source[i] === "{") depth++;
      else if (source[i] === "}") depth--;
      if (depth === 0) {
        end = i + 1;
        break;
      }
    }
    if (end === -1) continue;

    const candidate = source.slice(start, end);
    if (!candidate.includes('"verdict"')) continue;

    try {
      const parsed = JSON.parse(candidate);
      if (
        typeof parsed === "object" && parsed !== null && "verdict" in parsed
      ) {
        return parsed as Record<string, unknown>;
      }
    } catch {
      continue;
    }
  }

  return null;
}

function mergeProviderConfig(
  profile?: Record<string, unknown>,
  override?: Record<string, unknown>,
): Record<string, unknown> {
  if (!profile && !override) return {};
  if (!profile) return override!;
  if (!override) return profile;
  return { ...profile, ...override };
}
