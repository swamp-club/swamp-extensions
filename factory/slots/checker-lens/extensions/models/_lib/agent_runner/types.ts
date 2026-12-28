// Generated from agent-runner/extensions/models/_lib/ - do not edit this copy.
// Change the source, then run `deno task generate` in factory/_shared/.

import type { z } from "npm:zod@4.6.7";
import type { AgentUsage, Effort, GlobalArgs } from "./schemas.ts";

export type Platform =
  | "linux-x64"
  | "linux-arm64"
  | "darwin-x64"
  | "darwin-arm64"
  | "win32-x64"
  | "win32-arm64";

export interface AgentProvider {
  readonly name: string;
  readonly defaultApiKeyEnvVar: string;
  readonly supportsCliAuth: boolean;
  /** Can continue an earlier session (claude --resume). */
  readonly supportsResume: boolean;
  /** Only its sandbox keeps a readOnly agent from changing files (codex). */
  readonly readOnlyNeedsSandbox: boolean;
  /** Writes its final reply to the request's outputPath (codex -o). */
  readonly writesFinalMessage: boolean;
  readonly configSchema: z.ZodType;
  /** Can stop a run at a cost (claude --max-budget-usd). */
  readonly supportsCostLimit: boolean;

  /**
   * Refuses a request with sandbox "required" that this provider cannot
   * promise, before anything is downloaded.
   */
  requireSandboxSupport(
    request: AgentRunRequest,
    providerConfig: Record<string, unknown>,
    version: string,
  ): void;

  /**
   * Refuses `reads` where this provider cannot promise it, before anything is
   * downloaded.
   */
  requireConfinedReads(
    providerConfig: Record<string, unknown>,
    version: string,
  ): void;

  /** Throws unless the sandbox works here, when the CLI does not say so. */
  checkSandbox?(check: SandboxCheck): Promise<void>;

  /** Whether the CLI says it would not start without its sandbox. */
  refusedWithoutSandbox?(stdout: string, stderr: string): boolean;

  ensureBinary(
    version: string,
    cacheDir: string,
    platform: Platform,
    signal?: AbortSignal,
  ): Promise<string>;

  buildArgs(
    request: AgentRunRequest,
    providerConfig: Record<string, unknown>,
  ): string[];

  apiKeyEnvName(providerConfig: Record<string, unknown>): string;

  /**
   * Reads the agent's reply text and usage out of the CLI's stdout. Never
   * throws: output it can't read comes back as the raw text with no usage.
   */
  parseOutput(stdout: string, request: AgentRunRequest): ParsedAgentOutput;

  /**
   * With `sandbox` set: a shell script to run before each command of the agent,
   * and the variable that names it to the CLI. For what the CLI loads of the
   * user's shell without a setting to turn it off.
   */
  readonly beforeCommands?: {
    readonly envVar: string;
    readonly script: string;
  };
}

export interface SandboxCheck {
  readonly binaryPath: string;
  readonly cacheDir: string;
  readonly request: AgentRunRequest;
  readonly providerConfig: Record<string, unknown>;
  readonly env: Record<string, string>;
  readonly signal: AbortSignal;
}

export interface ParsedAgentOutput {
  readonly text: string;
  /** The CLI's session id, when it reported one. */
  readonly sessionId?: string;
  readonly usage?: AgentUsage;
  /** The run errored because of a usage limit, rate limit or overload. */
  readonly capacityStop?: boolean;
  /** The run reached its cost limit. */
  readonly costStop?: boolean;
  /** The agent ran commands, and every one of them failed. */
  readonly commandsFailed?: boolean;
}

export interface AgentRunRequest {
  readonly prompt: string;
  readonly model: string | undefined;
  readonly effort?: Effort;
  /** How the agent authenticates; absent means 'apiKey'. */
  readonly auth?: GlobalArgs["auth"];
  readonly workingDir: string;
  readonly additionalDirs: string[];
  readonly outputPath: string;
  readonly readOnly: boolean;
  /** Session to continue; only for providers with supportsResume. */
  readonly resumeSessionId?: string;
  /** JSON Schema the final answer must match; claude takes it inline. */
  readonly outputSchema?: Record<string, unknown>;
  /** The same schema written to a file, for providers that read one (codex). */
  readonly outputSchemaPath?: string;
  /** false: keep no session file; absent means the CLI's default. */
  readonly persistSession?: boolean;
  /**
   * required: the agent may only run in its CLI's sandbox. none: without one.
   * Either way it gets no settings of the user or the project, which can name
   * programs that the CLI runs by itself. Absent, it gets them.
   */
  readonly sandbox?: "required" | "none";
  /** workingDir: the agent can read nothing outside it. */
  readonly reads?: "workingDir";
  /** With reads set: the folder of the CLI itself, which its sandbox needs. */
  readonly cliDir?: string;
  /** With sandbox set: the git folders the agent may not write to. */
  readonly gitDirs?: readonly string[];
  readonly maxCostUsd?: number;
}

export interface ReviewResult {
  readonly verdict: "pass" | "fail";
  readonly body: string;
  readonly findings: Finding[];
  readonly highestSeverity: "critical" | "high" | "medium" | "low" | "none";
  readonly effort?: Effort;
  readonly sessionId?: string;
  readonly usage?: AgentUsage;
  readonly capacityStop?: boolean;
  readonly sandboxed?: boolean;
  readonly reads?: "workingDir";
  readonly readOnly?: "not enforced";
}

export interface Finding {
  readonly severity: "critical" | "high" | "medium" | "low";
  readonly file: string;
  readonly line?: number;
  readonly description: string;
  readonly example?: string;
  readonly suggestion?: string;
}

export interface DataHandle {
  readonly name: string;
  readonly tags?: Record<string, string>;
}

export interface AgentRunnerLogger {
  debug(msg: string): void;
  info(msg: string): void;
  warn(msg: string): void;
  error(msg: string): void;
}

export interface AgentRunnerContext {
  readonly signal: AbortSignal;
  readonly globalArgs: Record<string, unknown>;
  readonly logger: AgentRunnerLogger;
  writeResource(
    specName: string,
    name: string,
    data: Record<string, unknown>,
    overrides?: { tags?: Record<string, string> },
  ): Promise<DataHandle>;
  readResource(
    name: string,
    version?: number,
  ): Promise<Record<string, unknown> | null>;
}
