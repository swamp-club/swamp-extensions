// Generated from agent-runner/extensions/models/_lib/ - do not edit this copy.
// Change the source, then run `deno task generate` in factory/_shared/.

import { z } from "npm:zod@4.6.7";
import { downloadBytes, DownloadHttpError } from "../download.ts";
import type {
  AgentProvider,
  AgentRunRequest,
  ParsedAgentOutput,
  Platform,
} from "../types.ts";
import type { AgentUsage, ModelUsage } from "../schemas.ts";
import { binaryFileName, isWindows } from "../platform.ts";
import { isCapacityMessage } from "../capacity.ts";
import {
  compact,
  isObject,
  type JsonObject,
  nonNegative,
  reportsUsage,
  sumField,
} from "../usage.ts";

const DOWNLOAD_BASE = "https://downloads.claude.ai/claude-code-releases";

export const ClaudeConfigSchema = z.object({
  allowedTools: z.array(z.string()).optional()
    .describe("Tools the agent is allowed to use (e.g. Read, Grep)"),
  disallowedTools: z.array(z.string()).optional()
    .describe("Tools the agent is forbidden from using (e.g. Write, Edit)"),
});

/**
 * Before 2.1.223 a sandbox that denies the working directory could fail on
 * Linux, and before 2.1.217 a cost limit missed background agents.
 */
const SANDBOX_VERSION = "2.1.223";

function olderThan(version: string, minimum: string): boolean {
  const parts = version.split(".").map(Number);
  for (const [i, least] of minimum.split(".").map(Number).entries()) {
    const part = parts[i];
    if (part !== least) return !(part > least);
  }
  return false;
}

/**
 * Settings of the user and the project are left out, since they could open the
 * sandbox. A path in a permission rule is absolute when it starts with //.
 */
function sandboxArgs(request: AgentRunRequest): string[] {
  const git = request.gitDirs ?? [];
  const settings = {
    sandbox: {
      enabled: true,
      failIfUnavailable: true,
      allowUnsandboxedCommands: false,
      autoAllowBashIfSandboxed: true,
      filesystem: {
        denyWrite: request.readOnly
          ? [request.workingDir, ...request.additionalDirs, ...git]
          : git,
      },
    },
    permissions: {
      allow: ["Bash"],
      deny: request.readOnly
        ? ["Edit", "Write", "NotebookEdit"]
        : git.flatMap((path) => [`Edit(/${path})`, `Edit(/${path}/**)`]),
    },
  };
  return [
    "--setting-sources",
    "",
    "--strict-mcp-config",
    "--permission-mode",
    request.readOnly ? "default" : "acceptEdits",
    "--settings",
    JSON.stringify(settings),
  ];
}

function isResultEnvelope(stdout: string): boolean {
  try {
    const envelope: unknown = JSON.parse(stdout);
    return isObject(envelope) && envelope.type === "result";
  } catch {
    return false;
  }
}

function downloadUrl(version: string, platform: Platform): string {
  return `${DOWNLOAD_BASE}/${version}/${platform}/${
    binaryFileName("claude", platform)
  }`;
}

function manifestUrl(version: string): string {
  return `${DOWNLOAD_BASE}/${version}/manifest.json`;
}

const ReleaseManifestSchema = z.object({
  platforms: z.record(
    z.string(),
    z.object({ checksum: z.string().optional() }),
  ),
});

// Checks the binary against the SHA-256 that the release's manifest.json
// records for this platform. A release without a manifest, or a manifest
// without this platform, is skipped rather than failed.
export async function tryVerifyChecksum(
  binaryPath: string,
  version: string,
  platform: Platform,
  signal?: AbortSignal,
  baseUrl?: string,
): Promise<"verified" | "skipped"> {
  const url = baseUrl
    ? `${baseUrl}/${version}/manifest.json`
    : manifestUrl(version);
  let body: Uint8Array;
  try {
    body = await downloadBytes(
      url,
      `the release manifest for Claude CLI ${version}`,
      { signal },
    );
  } catch (error) {
    if (error instanceof DownloadHttpError) return "skipped";
    throw error;
  }

  let expectedHash: string | undefined;
  try {
    const manifest = ReleaseManifestSchema.parse(
      JSON.parse(new TextDecoder().decode(body)),
    );
    expectedHash = manifest.platforms[platform]?.checksum;
  } catch {
    return "skipped";
  }

  if (!expectedHash) {
    return "skipped";
  }

  const binaryData = await Deno.readFile(binaryPath);
  const hashBuffer = await crypto.subtle.digest("SHA-256", binaryData);
  const actualHash = Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");

  if (actualHash !== expectedHash) {
    throw new Error(
      `Checksum mismatch for Claude CLI ${version}.\n` +
        `  Expected: ${expectedHash}\n` +
        `  Got:      ${actualHash}`,
    );
  }

  return "verified";
}

export const claudeProvider: AgentProvider = {
  name: "claude",
  defaultApiKeyEnvVar: "ANTHROPIC_API_KEY",
  supportsCliAuth: true,
  supportsResume: true,
  writesFinalMessage: false,
  configSchema: ClaudeConfigSchema,
  supportsCostLimit: true,

  requireSandboxSupport(
    _request: AgentRunRequest,
    providerConfig: Record<string, unknown>,
    version: string,
  ): void {
    if (olderThan(version, SANDBOX_VERSION)) {
      throw new Error(
        `sandbox 'required' needs Claude Code ${SANDBOX_VERSION} or later, not ${version}`,
      );
    }
    const { allowedTools } = ClaudeConfigSchema.parse(providerConfig);
    // The sandbox holds commands. Claude's own editing tools are held to the
    // folder by its permissions, which such a rule would widen.
    const editing = allowedTools?.flatMap((tool) => tool.split(/[,\s]+/))
      .find((tool) => /^(Edit|MultiEdit|Write|NotebookEdit)\b/.test(tool));
    if (editing) {
      throw new Error(
        `sandbox 'required' cannot be combined with allowedTools "${editing}", ` +
          `which could write anywhere. Without it the agent can edit files in its folder`,
      );
    }
  },

  refusedWithoutSandbox(stdout: string, stderr: string): boolean {
    // With a result the agent did start, and may just be quoting the message.
    if (isResultEnvelope(stdout)) return false;
    return /sandbox required but unavailable|refusing to start without a working sandbox/i
      .test(`${stdout}\n${stderr}`);
  },

  async ensureBinary(
    version: string,
    cacheDir: string,
    platform: Platform,
    signal?: AbortSignal,
  ): Promise<string> {
    const dir = `${cacheDir}/claude/${version}`;
    const binaryPath = `${dir}/${binaryFileName("claude", platform)}`;

    try {
      await Deno.stat(binaryPath);
      return binaryPath;
    } catch {
      // Not cached — download
    }

    await Deno.mkdir(dir, { recursive: true });

    const data = await downloadBytes(
      downloadUrl(version, platform),
      `Claude CLI ${version} for ${platform}`,
      {
        signal,
        onRetry: (attempt, reason) =>
          console.warn(
            `[agent-runner] ${reason}; trying again (attempt ${attempt})`,
          ),
      },
    );

    // Atomic write: download to temp file, verify, then rename into place.
    // Prevents corruption from concurrent ensureBinary calls.
    const tmpPath = `${dir}/claude.download.${crypto.randomUUID()}`;
    try {
      await Deno.writeFile(tmpPath, data);
      if (!isWindows(platform)) {
        await Deno.chmod(tmpPath, 0o755);
      }
      const checksumStatus = await tryVerifyChecksum(
        tmpPath,
        version,
        platform,
        signal,
      );
      if (checksumStatus === "skipped") {
        console.warn(
          `[agent-runner] Checksum verification skipped for Claude CLI ${version} — no checksum in the release manifest`,
        );
      }
      await Deno.rename(tmpPath, binaryPath);
    } catch (error) {
      try {
        await Deno.remove(tmpPath);
      } catch {
        // best-effort cleanup of temp file
      }
      throw error;
    }

    return binaryPath;
  },

  buildArgs(
    request: AgentRunRequest,
    providerConfig: Record<string, unknown>,
  ): string[] {
    const config = ClaudeConfigSchema.parse(providerConfig);
    // JSON output carries the token usage and cost; parseOutput unwraps the
    // reply text from it.
    const args = ["-p", request.prompt, "--output-format", "json"];

    if (request.model) {
      args.push("--model", request.model);
    }

    if (request.effort) {
      args.push("--effort", request.effort);
    }

    if (request.resumeSessionId) {
      args.push("--resume", request.resumeSessionId);
    }

    for (const dir of request.additionalDirs) {
      args.push("--add-dir", dir);
    }

    if (request.outputSchema) {
      args.push("--json-schema", JSON.stringify(request.outputSchema));
    }

    if (request.persistSession === false) {
      args.push("--no-session-persistence");
    }

    if (request.maxCostUsd !== undefined) {
      args.push("--max-budget-usd", String(request.maxCostUsd));
    }

    if (request.sandbox) {
      args.push(...sandboxArgs(request));
    }

    if (config.allowedTools && config.allowedTools.length > 0) {
      args.push("--allowedTools", config.allowedTools.join(","));
    }

    if (config.disallowedTools) {
      for (const tool of config.disallowedTools) {
        args.push("--disallowedTools", tool);
      }
    }

    return args;
  },

  apiKeyEnvName(_providerConfig: Record<string, unknown>): string {
    return "ANTHROPIC_API_KEY";
  },

  outputInstructions(outputPath: string): string {
    return [
      "After completing your analysis, you MUST write your result as JSON using tee.",
      "Do NOT use the Write tool. Use this exact command:",
      "",
      `tee ${shellPath(outputPath)} <<'AGENT_RESULT_EOF'`,
      "(your JSON here)",
      "AGENT_RESULT_EOF",
    ].join("\n");
  },

  parseOutput(stdout: string): ParsedAgentOutput {
    return parseClaudeOutput(stdout);
  },
};

/**
 * Unwraps the result envelope that --output-format json prints. Anything that
 * isn't one (an older CLI, a crash, partial output) is returned as raw text
 * with no usage.
 */
export function parseClaudeOutput(stdout: string): ParsedAgentOutput {
  let envelope: unknown;
  try {
    envelope = JSON.parse(stdout);
  } catch {
    return { text: stdout };
  }
  if (!isObject(envelope) || envelope.type !== "result") {
    return { text: stdout };
  }

  // An error envelope may carry no result text, but its usage was still spent.
  const resultText = typeof envelope.result === "string" ? envelope.result : "";
  // With --json-schema the validated answer is structured_output; result is
  // then the model's closing text, which need not be that answer.
  const text = envelope.structured_output !== undefined &&
      envelope.structured_output !== null
    ? JSON.stringify(envelope.structured_output)
    : resultText;
  const usage = claudeUsage(envelope);
  return {
    text,
    ...(typeof envelope.session_id === "string"
      ? { sessionId: envelope.session_id }
      : {}),
    ...(usage ? { usage } : {}),
    ...(isClaudeCapacityStop(envelope, resultText)
      ? { capacityStop: true }
      : {}),
    ...(envelope.subtype === "error_max_budget_usd" ? { costStop: true } : {}),
  };
}

// An error envelope whose API status or message says the run hit a usage
// limit, a rate limit or an overloaded API.
function isClaudeCapacityStop(envelope: JsonObject, text: string): boolean {
  if (envelope.is_error !== true) return false;
  const status = envelope.api_error_status;
  return status === 429 || status === 529 || isCapacityMessage(text);
}

function claudeUsage(envelope: JsonObject): AgentUsage | undefined {
  const byModel: Record<string, ModelUsage> = {};
  if (isObject(envelope.modelUsage)) {
    for (const [model, entry] of Object.entries(envelope.modelUsage)) {
      if (!isObject(entry)) continue;
      const usage = compact({
        inputTokens: nonNegative(entry.inputTokens),
        outputTokens: nonNegative(entry.outputTokens),
        cacheReadTokens: nonNegative(entry.cacheReadInputTokens),
        cacheWriteTokens: nonNegative(entry.cacheCreationInputTokens),
        costUsd: nonNegative(entry.costUSD),
      });
      if (reportsUsage(usage)) {
        byModel[model] = usage;
      }
    }
  }

  const models = Object.values(byModel);
  // Without a per-model breakdown, fall back to the envelope's usage block.
  const totals: ModelUsage = models.length > 0
    ? {
      inputTokens: sumField(models, "inputTokens"),
      outputTokens: sumField(models, "outputTokens"),
      cacheReadTokens: sumField(models, "cacheReadTokens"),
      cacheWriteTokens: sumField(models, "cacheWriteTokens"),
    }
    : fromUsageBlock(envelope.usage);

  const usage = compact({
    model: mainModel(byModel),
    ...totals,
    costUsd: nonNegative(envelope.total_cost_usd) ??
      sumField(models, "costUsd"),
    numTurns: nonNegative(envelope.num_turns),
    durationMs: nonNegative(envelope.duration_ms),
    durationApiMs: nonNegative(envelope.duration_api_ms),
    byModel: models.length > 0 ? byModel : undefined,
  });
  return reportsUsage(usage) ? usage : undefined;
}

function fromUsageBlock(block: unknown): ModelUsage {
  if (!isObject(block)) return {};
  return {
    inputTokens: nonNegative(block.input_tokens),
    outputTokens: nonNegative(block.output_tokens),
    cacheReadTokens: nonNegative(block.cache_read_input_tokens),
    cacheWriteTokens: nonNegative(block.cache_creation_input_tokens),
  };
}

// The model that produced the most output tokens: the main loop's model,
// rather than a subagent's or a background call's.
function mainModel(byModel: Record<string, ModelUsage>): string | undefined {
  let main: string | undefined;
  let most = -1;
  for (const [model, usage] of Object.entries(byModel)) {
    const output = usage.outputTokens ?? 0;
    if (output > most) {
      main = model;
      most = output;
    }
  }
  return main;
}

// Quotes a path for the tee command. On Windows the agent's shell is Git Bash,
// which strips the backslashes from an unquoted C:\... path; forward slashes
// work there and in Win32 alike.
export function shellPath(path: string): string {
  return `'${path.replaceAll("\\", "/").replaceAll("'", "'\\''")}'`;
}
