// Generated from agent-runner/extensions/models/_lib/ - do not edit this copy.
// Change the source, then run `deno task generate` in factory/_shared/.

import { z } from "npm:zod@4.6.7";

export const GlobalArgsSchema = z.object({
  provider: z.enum(["claude", "codex"]).default("claude")
    .describe("Which agent provider to use"),
  version: z.string().min(1).regex(/^[a-zA-Z0-9._-]+$/)
    .describe("CLI version to install and use (e.g. '2.1.150' for Claude)"),
  auth: z.enum(["apiKey", "cli"]).default("apiKey")
    .describe(
      "How the agent authenticates: 'apiKey' (default) passes an API key; " +
        "'cli' passes none and lets the provider CLI authenticate itself " +
        "(its stored login, or a codex modelProvider authCommand)",
    ),
  apiKey: z.string().optional().meta({ sensitive: true })
    .describe("API key for the provider (prefer apiKeyEnvVar or vault)"),
  apiKeyEnvVar: z.string().optional()
    .describe(
      "Environment variable containing the API key (e.g. ANTHROPIC_API_KEY)",
    ),
  defaultModel: z.string().optional()
    .describe("Default model to use when not overridden per-invocation"),
});

export type GlobalArgs = z.infer<typeof GlobalArgsSchema>;

export const EffortSchema = z.enum(["low", "medium", "high", "xhigh", "max"])
  .describe(
    "Reasoning effort for the agent. claude passes --effort, codex sets " +
      "model_reasoning_effort. Not every model accepts every level; the " +
      "CLI reports one it doesn't. Omit to use the CLI's default",
  );

export type Effort = z.infer<typeof EffortSchema>;

const ModelUsageSchema = z.object({
  inputTokens: z.number().optional()
    .describe("Input tokens, excluding cached input"),
  outputTokens: z.number().optional(),
  cacheReadTokens: z.number().optional(),
  cacheWriteTokens: z.number().optional(),
  costUsd: z.number().optional(),
});

// Every field is optional: a CLI that reports only some of them still has
// those recorded. Usage the CLI didn't report is absent, never zero.
export const AgentUsageSchema = ModelUsageSchema.extend({
  model: z.string().optional()
    .describe(
      "claude: the model that produced the most output tokens; codex: the " +
        "model the run asked for, since codex doesn't report one",
    ),
  reasoningOutputTokens: z.number().optional(),
  numTurns: z.number().optional(),
  durationMs: z.number().optional(),
  durationApiMs: z.number().optional(),
  byModel: z.record(z.string(), ModelUsageSchema).optional()
    .describe("Usage per model, when the CLI reports it"),
}).describe(
  "Token usage and cost the agent CLI reported for the run; absent when it " +
    "reported none",
);

export type AgentUsage = z.infer<typeof AgentUsageSchema>;

const SessionIdSchema = z.string().optional()
  .describe(
    "Session id the agent CLI reported (claude session_id, codex thread id)",
  );
export type ModelUsage = z.infer<typeof ModelUsageSchema>;

const WorkingDirSchema = z.string().min(1)
  .describe(
    "Directory the agent runs in, such as a git worktree. A relative path " +
      "is resolved against the swamp repo. The CLI is still cached in the " +
      "swamp repo, so this directory is left untouched. Defaults to the " +
      "swamp repo",
  );

const AdditionalDirsSchema = z.array(z.string().min(1))
  .describe(
    "Extra directories the agent may access (--add-dir). Relative paths " +
      "are resolved against the swamp repo",
  );

const ReadsSchema = z.enum(["workingDir"]).optional()
  .describe(
    "workingDir: the agent can read nothing outside workingDir. claude then " +
      "has no shell and no tools but Read, Glob and Grep. Needs sandbox " +
      "required and readOnly, no additionalDirs, and claude 2.1.316 or codex " +
      "0.156.0. Absent, it can read what its user can",
  );

const ReadsResultSchema = z.enum(["workingDir"]).optional()
  .describe(
    "workingDir when the agent could read nothing outside it; absent otherwise",
  );

const CapacityStopSchema = z.boolean().optional()
  .describe(
    "true when the run stopped on a usage limit, a rate limit (HTTP 429) " +
      "or an overloaded API (HTTP 529) rather than failing; retry later. " +
      "Absent otherwise",
  );

export const FindingSchema = z.object({
  severity: z.enum(["critical", "high", "medium", "low"]),
  file: z.string(),
  line: z.number().int().positive().optional(),
  description: z.string(),
  example: z.string().optional(),
  suggestion: z.string().optional(),
});

// The agent's own JSON is validated against this; effort is never taken
// from it, only from the effort the run was started with.
export const AgentReviewOutputSchema = z.object({
  verdict: z.enum(["pass", "fail"]),
  body: z.string(),
  findings: z.array(FindingSchema),
  highestSeverity: z.enum(["critical", "high", "medium", "low", "none"]),
});

export const ReviewResultSchema = AgentReviewOutputSchema.extend({
  effort: EffortSchema.optional()
    .describe("Effort the agent ran with, when one was set"),
  sessionId: SessionIdSchema,
  usage: AgentUsageSchema.optional(),
  capacityStop: CapacityStopSchema,
  sandboxed: z.boolean().optional()
    .describe(
      "Whether the agent ran in its CLI's sandbox. Absent before 2026.12.26.1",
    ),
  reads: ReadsResultSchema,
  readOnly: z.literal("not enforced").optional()
    .describe(
      "not enforced: the agent was asked to change nothing, and nothing kept " +
        "it from doing so. Codex with sandbox none",
    ),
});

export const ReviewProfileSchema = z.object({
  promptFile: z.string()
    .describe("Path to the prompt template file"),
  defaultModel: z.string().optional()
    .describe("Default model for this profile (overrides global default)"),
  readOnly: z.boolean().default(true)
    .describe("Whether the agent should have read-only access"),
  providerConfig: z.record(z.string(), z.unknown()).optional()
    .describe(
      "Provider-specific config keyed by provider name, e.g. {claude: {allowedTools: [...]}}. The other provider's is not used. Any other key is ignored with a warning, or refused with reads",
    ),
});

export type ReviewProfile = z.infer<typeof ReviewProfileSchema>;

export const ReviewArgsSchema = z.object({
  profile: z.string().optional()
    .describe("Name of a reviewProfile resource to use"),
  promptFile: z.string().optional()
    .describe("Path to prompt template (overrides profile if both given)"),
  model: z.string().optional()
    .describe("Model to use (overrides profile and global defaults)"),
  effort: EffortSchema.optional(),
  files: z.array(z.string()).optional()
    .describe(
      "List of files to include in the review. The agent reads each file " +
        "individually using CLI tools, relative to workingDir. Required " +
        "when diff is not provided",
    ),
  diff: z.string().min(1).optional()
    .describe(
      "Diff content to include inline in the prompt. The agent reviews the " +
        "changes directly without reading files from the repo. Required when " +
        "files is not provided",
    ),
  readOnly: z.boolean().optional()
    .describe("Whether the agent should have read-only access"),
  providerConfig: z.record(z.string(), z.unknown()).optional()
    .describe(
      "Provider-specific config keyed by provider name (overrides profile if both given)",
    ),
  workingDir: WorkingDirSchema.optional(),
  additionalDirs: AdditionalDirsSchema.optional(),
  sandbox: z.enum(["required", "none"]).default("required")
    .describe(
      "required: the agent runs only in its CLI's sandbox, and the review is " +
        "refused where there is none. none: without it, for a container " +
        "that lacks what the sandbox needs and is then the only wall. " +
        "Neither loads settings of the user or the project",
    ),
  reads: ReadsSchema,
});

export type ReviewArgs = z.infer<typeof ReviewArgsSchema>;

export const RunArgsSchema = z.object({
  prompt: z.string()
    .describe("Prompt to send to the agent"),
  model: z.string().optional()
    .describe("Model to use (overrides global default)"),
  effort: EffortSchema.optional(),
  readOnly: z.boolean().default(true)
    .describe("Whether the agent should have read-only access"),
  providerConfig: z.record(z.string(), z.unknown()).optional()
    .describe(
      "Provider-specific config keyed by provider name, e.g. {claude: {disallowedTools: [...]}}. Any other key is ignored with a warning, or refused with reads",
    ),
  workingDir: WorkingDirSchema.optional(),
  additionalDirs: AdditionalDirsSchema.optional(),
  // Starts with a letter or digit, so the CLI never reads it as a flag.
  resumeSessionId: z.string().regex(/^[A-Za-z0-9][A-Za-z0-9_-]*$/).optional()
    .describe(
      "claude only: continue this session (--resume), such as the " +
        "sessionId of a run stopped by a usage limit. claude finds a " +
        "session by the directory it ran in, so use the same workingDir " +
        "as that run",
    ),
  outputSchema: z.record(z.string(), z.unknown()).optional()
    .describe(
      "A JSON Schema the agent's final answer must match (claude " +
        "--json-schema, codex --output-schema). output is then that answer " +
        "as JSON text",
    ),
  persistSession: z.boolean().optional()
    .describe(
      "false: claude keeps no session file (--no-session-persistence), so " +
        "the run leaves no transcript behind. Absent or true keeps it. " +
        "codex runs --ephemeral already and keeps none either way",
    ),
  sandbox: z.enum(["required"]).optional()
    .describe(
      "required: run the agent only inside its CLI's sandbox, and refuse " +
        "the run where there is none. It can then write only in workingDir, " +
        "additionalDirs and temporary folders, and never in git's folder. " +
        "Not on Windows; claude needs 2.1.223 or later",
    ),
  reads: ReadsSchema,
  maxCostUsd: z.number().min(0.01).optional()
    .describe(
      "claude only: stop the run at this cost in USD (--max-budget-usd). " +
        "It can be passed by a little. codex has no such limit and refuses it",
    ),
  timeLimitMinutes: z.number().positive().max(10_080).optional()
    .describe("Stop the agent, and all it started, after this many minutes"),
});

export type RunArgs = z.infer<typeof RunArgsSchema>;

export const StoppedBySchema = z.enum(["cost", "time"])
  .describe(
    "The limit that ended the run: maxCostUsd or timeLimitMinutes. Absent " +
      "when neither did",
  );

export type StoppedBy = z.infer<typeof StoppedBySchema>;

export const RunResultSchema = z.object({
  output: z.string(),
  exitCode: z.number().int(),
  effort: EffortSchema.optional()
    .describe("Effort the agent ran with, when one was set"),
  sessionId: SessionIdSchema,
  usage: AgentUsageSchema.optional(),
  workingDir: z.string().optional()
    .describe(
      "Absolute directory the agent ran in. A resume (resumeSessionId) must " +
        "run in the same directory, since claude stores sessions per " +
        "directory",
    ),
  capacityStop: CapacityStopSchema,
  stoppedBy: StoppedBySchema.optional(),
  sandboxed: z.boolean().optional()
    .describe("true when the run required its sandbox; absent otherwise"),
  commandsFailed: z.boolean().optional()
    .describe(
      "codex only: true when the agent ran commands and every one failed, so " +
        "it may have looked at nothing. Absent otherwise",
    ),
  reads: ReadsResultSchema,
});
