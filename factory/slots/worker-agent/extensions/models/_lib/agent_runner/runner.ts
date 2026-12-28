// Generated from agent-runner/extensions/models/_lib/ - do not edit this copy.
// Change the source, then run `deno task generate` in factory/_shared/.

import type { AgentRunnerLogger, AgentRunRequest } from "./types.ts";
import { detectPlatform, isWindows } from "./platform.ts";
import { resolveAuthKey } from "./auth.ts";
import { Attr, getTracer } from "./tracing.ts";
import { type Span, SpanStatusCode } from "npm:@opentelemetry/api@1.9.0";
import type { AgentUsage, Effort, GlobalArgs, StoppedBy } from "./schemas.ts";
import { getProvider } from "./providers/registry.ts";
import { unknownKeys } from "./provider_config.ts";
import { resolveDir, resolveDirs } from "./dirs.ts";
import { isCapacityMessage } from "./capacity.ts";
import { gitDirs } from "./git_dirs.ts";
import { runSupervised } from "./supervise.ts";

const CACHE_DIR_NAME = ".swamp/agent-runner/bin";

export interface RunAgentOptions {
  readonly globalArgs: GlobalArgs;
  readonly prompt: string;
  readonly model: string | undefined;
  readonly effort?: Effort;
  /**
   * The swamp repo. The CLI is cached under it, whatever workingDir is, and
   * relative workingDir and additionalDirs are resolved against it.
   */
  readonly repoDir: string;
  /** Directory the agent runs in. */
  readonly workingDir: string;
  readonly additionalDirs: readonly string[];
  readonly outputPath: string;
  readonly readOnly: boolean;
  readonly resumeSessionId?: string;
  readonly outputSchema?: Record<string, unknown>;
  readonly outputSchemaPath?: string;
  readonly persistSession?: boolean;
  readonly sandbox?: "required" | "none";
  readonly reads?: "workingDir";
  readonly maxCostUsd?: number;
  readonly timeLimitMinutes?: number;
  readonly providerConfig: Record<string, unknown>;
  readonly logger: AgentRunnerLogger;
  readonly signal: AbortSignal;
}

export interface AgentOutput {
  /** The agent's reply, unwrapped from the CLI's JSON output. */
  readonly stdout: string;
  readonly stderr: string;
  readonly exitCode: number;
  readonly sessionId?: string;
  readonly usage?: AgentUsage;
  /** The absolute directory the agent ran in. */
  readonly workingDir: string;
  /** The run errored because of a usage limit, rate limit or overload. */
  readonly capacityStop?: boolean;
  /** The agent ran commands, and every one of them failed. */
  readonly commandsFailed?: boolean;
  /** The limit that ended the run. */
  readonly stoppedBy?: StoppedBy;
}

export async function runAgent(opts: RunAgentOptions): Promise<AgentOutput> {
  const provider = getProvider(opts.globalArgs.provider);
  const platform = detectPlatform();
  // Rooted at the swamp repo, not workingDir, so a worktree the agent runs in
  // is never left with a downloaded CLI in it.
  const cacheDir = `${opts.repoDir}/${CACHE_DIR_NAME}`;

  return await getTracer().startActiveSpan("agent.run", async (span) => {
    span.setAttribute(Attr.PROVIDER, provider.name);
    span.setAttribute(Attr.VERSION, opts.globalArgs.version);
    if (opts.model) {
      span.setAttribute(Attr.MODEL, opts.model);
    }
    if (opts.effort) {
      span.setAttribute(Attr.EFFORT, opts.effort);
    }

    let scripts: string | undefined;
    try {
      // Checked before anything is resolved, built or downloaded.
      if (opts.resumeSessionId && !provider.supportsResume) {
        throw new Error(
          `Provider '${provider.name}' cannot resume a session: codex runs ` +
            `with --ephemeral and keeps no session. Omit resumeSessionId.`,
        );
      }
      if (opts.maxCostUsd !== undefined && !provider.supportsCostLimit) {
        throw new Error(
          `Provider '${provider.name}' has no cost limit. Omit maxCostUsd, ` +
            `and use timeLimitMinutes instead.`,
        );
      }
      if (opts.reads) requireAlone(opts);
      const workingDir = await resolveDir(
        opts.workingDir,
        opts.repoDir,
        "workingDir",
      );
      const additionalDirs = await resolveDirs(
        opts.additionalDirs,
        opts.repoDir,
        "additionalDirs entry",
      );

      let request: AgentRunRequest = {
        prompt: opts.prompt,
        model: opts.model,
        effort: opts.effort,
        auth: opts.globalArgs.auth,
        workingDir,
        additionalDirs,
        outputPath: opts.outputPath,
        readOnly: opts.readOnly,
        ...(opts.resumeSessionId
          ? { resumeSessionId: opts.resumeSessionId }
          : {}),
        ...(opts.outputSchema ? { outputSchema: opts.outputSchema } : {}),
        ...(opts.outputSchemaPath
          ? { outputSchemaPath: opts.outputSchemaPath }
          : {}),
        ...(opts.persistSession === false ? { persistSession: false } : {}),
        ...(opts.maxCostUsd !== undefined
          ? { maxCostUsd: opts.maxCostUsd }
          : {}),
        ...(opts.sandbox ? { sandbox: opts.sandbox } : {}),
        ...(opts.reads
          ? {
            reads: opts.reads,
            cliDir: `${await Deno.realPath(opts.repoDir)}/${CACHE_DIR_NAME}/` +
              `${provider.name}/${opts.globalArgs.version}`,
          }
          : {}),
      };

      // Arguments are built first so a bad provider config fails before the
      // key lookup and the binary download.
      checkProviderConfig(opts);
      const providerSpecificConfig = extractProviderConfig(
        provider.name,
        opts.providerConfig,
      );
      const sandboxed = request.sandbox === "required";
      if (request.reads) {
        provider.requireConfinedReads(
          providerSpecificConfig,
          opts.globalArgs.version,
        );
      }
      if (sandboxed) {
        if (isWindows(platform)) {
          throw new Error("sandbox 'required' is not supported on Windows");
        }
        provider.requireSandboxSupport(
          request,
          providerSpecificConfig,
          opts.globalArgs.version,
        );
      }
      if (request.sandbox) {
        request = {
          ...request,
          gitDirs: await protectedDirs([workingDir, ...additionalDirs]),
        };
      }
      const args = provider.buildArgs(request, providerSpecificConfig);
      const apiKey = resolveAuthKey(provider, opts.globalArgs);

      opts.logger.info(
        `Ensuring ${provider.name} CLI v${opts.globalArgs.version} for ${platform}`,
      );
      const binaryPath = await provider.ensureBinary(
        opts.globalArgs.version,
        cacheDir,
        platform,
        opts.signal,
      );

      const envVarName = provider.apiKeyEnvName(providerSpecificConfig);
      const env = buildSubprocessEnv(envVarName, apiKey, opts.readOnly);
      if (request.sandbox && provider.beforeCommands) {
        const { envVar, script } = provider.beforeCommands;
        scripts = await Deno.makeTempDir({ prefix: "agent-runner-" });
        env[envVar] = `${scripts}/before-commands.sh`;
        await Deno.writeTextFile(env[envVar], script);
      }

      if (sandboxed) {
        await provider.checkSandbox?.({
          binaryPath,
          cacheDir,
          request,
          providerConfig: providerSpecificConfig,
          env,
          signal: opts.signal,
        });
      }

      opts.logger.info(
        `Running ${provider.name} agent${
          opts.model ? ` (model: ${opts.model})` : ""
        }${opts.effort ? ` (effort: ${opts.effort})` : ""}`,
      );

      const { timeLimitMinutes } = opts;
      const output = await runSupervised(binaryPath, {
        args,
        cwd: workingDir,
        env,
        platform,
        signal: opts.signal,
        ...(timeLimitMinutes !== undefined
          ? { timeLimitMs: timeLimitMinutes * 60_000 }
          : {}),
        endLeftovers: request.sandbox !== undefined ||
          timeLimitMinutes !== undefined,
      });

      const { stderr, code: exitCode } = output;
      if (
        sandboxed && exitCode !== 0 &&
        provider.refusedWithoutSandbox?.(output.stdout, stderr)
      ) {
        throw new Error(
          `The ${provider.name} CLI has no working sandbox here, and the run ` +
            `requires one: ${(stderr.trim() || output.stdout.trim())}`,
        );
      }
      const parsed = provider.parseOutput(output.stdout, request);
      const stoppedBy: StoppedBy | undefined = output.timedOut
        ? "time"
        : parsed.costStop
        ? "cost"
        : undefined;
      const capacityStop = !stoppedBy && (parsed.capacityStop === true ||
        (exitCode !== 0 && isCapacityMessage(stderr)));

      span.setAttribute(Attr.EXIT_CODE, exitCode);
      if (parsed.sessionId) {
        span.setAttribute(Attr.SESSION_ID, parsed.sessionId);
      }
      if (parsed.usage) {
        setUsageAttributes(span, parsed.usage);
      }

      if (exitCode !== 0) {
        opts.logger.warn(`Agent exited with code ${exitCode}`);
        if (stderr.trim()) {
          opts.logger.warn(`Agent stderr: ${stderr.trim()}`);
        }
      }

      if (stoppedBy) {
        opts.logger.warn(`Agent stopped at its ${stoppedBy} limit`);
      }

      if (capacityStop) {
        opts.logger.warn(
          "Agent stopped on a usage limit, rate limit or overloaded API",
        );
      }

      return {
        stdout: parsed.text,
        stderr,
        exitCode,
        workingDir,
        ...(parsed.sessionId ? { sessionId: parsed.sessionId } : {}),
        ...(parsed.usage ? { usage: parsed.usage } : {}),
        ...(capacityStop ? { capacityStop: true } : {}),
        ...(stoppedBy ? { stoppedBy } : {}),
        ...(parsed.commandsFailed ? { commandsFailed: true } : {}),
      };
    } catch (error) {
      span.setStatus({
        code: SpanStatusCode.ERROR,
        message: error instanceof Error ? error.message : String(error),
      });
      throw error;
    } finally {
      if (scripts) {
        await Deno.remove(scripts, { recursive: true }).catch(() => {});
      }
      span.end();
    }
  });
}

/** Refuses what would let an agent with `reads` do more than read there. */
function requireAlone(opts: RunAgentOptions): void {
  const problem = opts.sandbox !== "required"
    ? "needs sandbox 'required'"
    : !opts.readOnly
    ? "needs readOnly"
    : opts.additionalDirs.length > 0
    ? "cannot be combined with additionalDirs"
    : undefined;
  if (problem) throw new Error(`reads 'workingDir' ${problem}`);
}

/**
 * A key that nothing reads holds the agent to nothing. With `reads` that is an
 * error. Without it the run goes on as it always did, and the log says so.
 */
function checkProviderConfig(
  { providerConfig, reads, logger }: RunAgentOptions,
): void {
  const unknown = unknownKeys(providerConfig);
  if (unknown.length === 0) return;
  const problem = `providerConfig has no ${
    unknown.map((path) => `"${path.join(".")}"`).join(", ")
  }. Give each setting under its provider's name, such as claude.disallowedTools`;
  if (reads) throw new Error(problem);
  logger.warn(`${problem}. It is ignored`);
}

async function protectedDirs(dirs: readonly string[]): Promise<string[]> {
  return [...new Set((await Promise.all(dirs.map(gitDirs))).flat())];
}

function setUsageAttributes(span: Span, usage: AgentUsage): void {
  const attributes: [string, number | undefined][] = [
    [Attr.INPUT_TOKENS, usage.inputTokens],
    [Attr.OUTPUT_TOKENS, usage.outputTokens],
    [Attr.CACHE_READ_TOKENS, usage.cacheReadTokens],
    [Attr.CACHE_WRITE_TOKENS, usage.cacheWriteTokens],
    [Attr.REASONING_OUTPUT_TOKENS, usage.reasoningOutputTokens],
    [Attr.COST_USD, usage.costUsd],
    [Attr.NUM_TURNS, usage.numTurns],
    [Attr.DURATION_MS, usage.durationMs],
    [Attr.DURATION_API_MS, usage.durationApiMs],
  ];
  for (const [name, value] of attributes) {
    if (value !== undefined) {
      span.setAttribute(name, value);
    }
  }
  if (usage.model) {
    span.setAttribute(Attr.USAGE_MODEL, usage.model);
  }
}

const FORWARDED_ENV_VARS = [
  "PATH",
  "HOME",
  "TMPDIR",
  "USER",
  "LANG",
  "LC_ALL",
  "SHELL",
  "TERM",
  "XDG_CONFIG_HOME",
  "XDG_DATA_HOME",
  "XDG_CACHE_HOME",
  "NO_COLOR",
  "FORCE_COLOR",
  // Point the CLI at a configuration directory other than its default
  // (~/.claude, ~/.codex): settings, stored login, and session transcripts.
  // Like every name here, forwarded only when set.
  "CLAUDE_CONFIG_DIR",
  "CODEX_HOME",
  // Windows: processes need these to start and to find the user's profile
  // (the Claude CLI's stored login lives under USERPROFILE / APPDATA). They
  // are unset on Unix, so the loop below skips them there.
  "SystemRoot",
  "SystemDrive",
  "windir",
  "USERPROFILE",
  "HOMEDRIVE",
  "HOMEPATH",
  "APPDATA",
  "LOCALAPPDATA",
  "ProgramData",
  "ProgramFiles",
  "TEMP",
  "TMP",
  "PATHEXT",
  "COMSPEC",
  "USERNAME",
  "PROCESSOR_ARCHITECTURE",
  "CLAUDE_CODE_GIT_BASH_PATH",
];

const WRITE_MODE_ENV_VARS = [
  "SSH_AUTH_SOCK",
  "GIT_SSH_COMMAND",
  "GIT_AUTHOR_NAME",
  "GIT_AUTHOR_EMAIL",
  "GIT_COMMITTER_NAME",
  "GIT_COMMITTER_EMAIL",
];

export function buildSubprocessEnv(
  apiKeyEnvName: string,
  apiKey: string | undefined,
  readOnly: boolean,
): Record<string, string> {
  // With no key (auth 'cli') the variable is omitted entirely: a set key,
  // even an empty one, takes precedence over the CLI's stored login.
  const env: Record<string, string> = apiKey === undefined
    ? {}
    : { [apiKeyEnvName]: apiKey };
  for (const name of FORWARDED_ENV_VARS) {
    const value = Deno.env.get(name);
    if (value !== undefined) {
      env[name] = value;
    }
  }
  if (!readOnly) {
    for (const name of WRITE_MODE_ENV_VARS) {
      const value = Deno.env.get(name);
      if (value !== undefined) {
        env[name] = value;
      }
    }
  }
  return env;
}

function extractProviderConfig(
  providerName: string,
  providerConfig: Record<string, unknown>,
): Record<string, unknown> {
  const specific = providerConfig[providerName];
  if (specific && typeof specific === "object" && !Array.isArray(specific)) {
    return specific as Record<string, unknown>;
  }
  return {};
}
