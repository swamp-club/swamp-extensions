import {
  assertEquals,
  assertRejects,
  assertThrows,
} from "jsr:@std/assert@1.0.19";
import { model } from "./agent_runner.ts";
import { ClaudeConfigSchema } from "./_lib/providers/claude.ts";
import { CodexConfigSchema } from "./_lib/providers/codex.ts";
import { getProvider, listProviders } from "./_lib/providers/registry.ts";
import { resolveApiKey, resolveAuthKey } from "./_lib/auth.ts";
import { binaryFileName, detectPlatform, isWindows } from "./_lib/platform.ts";
import { ReviewResultSchema } from "./_lib/schemas.ts";
import type { AgentRunnerContext, DataHandle } from "./_lib/types.ts";

// ---------------------------------------------------------------------------
// Test harness
// ---------------------------------------------------------------------------

interface Harness {
  ctx: AgentRunnerContext;
  writes: {
    specName: string;
    name: string;
    data: Record<string, unknown>;
    tags?: Record<string, string>;
  }[];
  logs: { level: string; message: string }[];
}

function makeHarness(
  globalArgs: Record<string, unknown>,
  seed: Record<string, Record<string, unknown>> = {},
): Harness {
  const resources = new Map<string, Record<string, unknown>>(
    Object.entries(seed),
  );
  const writes: Harness["writes"] = [];
  const logs: Harness["logs"] = [];

  const log = (level: string) => (message: string) => {
    logs.push({ level, message });
  };

  const ctx: AgentRunnerContext = {
    signal: new AbortController().signal,
    globalArgs,
    logger: {
      debug: log("debug"),
      info: log("info"),
      warn: log("warn"),
      error: log("error"),
    },
    writeResource: (
      specName: string,
      name: string,
      data: Record<string, unknown>,
      overrides?: { tags?: Record<string, string> },
    ): Promise<DataHandle> => {
      writes.push({ specName, name, data, tags: overrides?.tags });
      resources.set(name, data);
      return Promise.resolve({ name, tags: overrides?.tags });
    },
    readResource: (name: string): Promise<Record<string, unknown> | null> =>
      Promise.resolve(resources.get(name) ?? null),
  };

  return { ctx, writes, logs };
}

// ---------------------------------------------------------------------------
// Model export shape
// ---------------------------------------------------------------------------

Deno.test("model export has correct type", () => {
  assertEquals(model.type, "@swamp/agent-runner");
});

Deno.test("model export has version", () => {
  assertEquals(typeof model.version, "string");
  // CalVer format: YYYY.MM.DD.N
  const parts = model.version.split(".");
  assertEquals(parts.length, 4);
});

Deno.test("model export has globalArguments schema", () => {
  const result = model.globalArguments.parse({
    provider: "claude",
    version: "2.1.150",
  });
  assertEquals(result.provider, "claude");
  assertEquals(result.version, "2.1.150");
});

Deno.test("globalArguments defaults provider to claude", () => {
  const result = model.globalArguments.parse({ version: "2.1.150" });
  assertEquals(result.provider, "claude");
});

Deno.test("globalArguments defaults auth to apiKey", () => {
  const result = model.globalArguments.parse({ version: "2.1.150" });
  assertEquals(result.auth, "apiKey");
});

Deno.test("globalArguments accepts auth cli", () => {
  const result = model.globalArguments.parse({
    version: "2.1.150",
    auth: "cli",
  });
  assertEquals(result.auth, "cli");
});

Deno.test("globalArguments rejects unknown auth mode", () => {
  const result = model.globalArguments.safeParse({
    version: "2.1.150",
    auth: "oauth",
  });
  assertEquals(result.success, false);
});

Deno.test("globalArguments rejects missing version", () => {
  const result = model.globalArguments.safeParse({ provider: "claude" });
  assertEquals(result.success, false);
});

Deno.test("globalArguments rejects version with path separators", () => {
  const result = model.globalArguments.safeParse({
    provider: "claude",
    version: "2.1.150/../../../etc/passwd",
  });
  assertEquals(result.success, false);
});

Deno.test("globalArguments accepts valid semver-like version", () => {
  const result = model.globalArguments.safeParse({
    provider: "claude",
    version: "2.1.150",
  });
  assertEquals(result.success, true);
});

Deno.test("globalArguments accepts codex version with dots", () => {
  const result = model.globalArguments.safeParse({
    provider: "codex",
    version: "0.146.0",
  });
  assertEquals(result.success, true);
});

Deno.test("model export has review method", () => {
  assertEquals(typeof model.methods.review.execute, "function");
  assertEquals(typeof model.methods.review.description, "string");
});

Deno.test("model export has run method", () => {
  assertEquals(typeof model.methods.run.execute, "function");
  assertEquals(typeof model.methods.run.description, "string");
});

Deno.test("model export has reviewProfile resource", () => {
  assertEquals(typeof model.resources.reviewProfile.description, "string");
  assertEquals(model.resources.reviewProfile.lifetime, "infinite");
});

Deno.test("model export has reviewResult resource", () => {
  assertEquals(typeof model.resources.reviewResult.description, "string");
  assertEquals(model.resources.reviewResult.lifetime, "infinite");
});

Deno.test("model export has runResult resource", () => {
  assertEquals(typeof model.resources.runResult.description, "string");
  assertEquals(model.resources.runResult.lifetime, "infinite");
});

// ---------------------------------------------------------------------------
// Provider registry
// ---------------------------------------------------------------------------

Deno.test("registry lists both providers", () => {
  const providers = listProviders();
  assertEquals(providers.includes("claude"), true);
  assertEquals(providers.includes("codex"), true);
});

Deno.test("registry returns claude provider", () => {
  const provider = getProvider("claude");
  assertEquals(provider.name, "claude");
  assertEquals(provider.defaultApiKeyEnvVar, "ANTHROPIC_API_KEY");
});

Deno.test("registry returns codex provider", () => {
  const provider = getProvider("codex");
  assertEquals(provider.name, "codex");
  assertEquals(provider.defaultApiKeyEnvVar, "CODEX_API_KEY");
});

Deno.test("registry throws on unknown provider", () => {
  try {
    getProvider("unknown");
    throw new Error("should have thrown");
  } catch (e) {
    assertEquals(
      (e as Error).message.includes("Unknown provider"),
      true,
    );
  }
});

// ---------------------------------------------------------------------------
// Claude provider config
// ---------------------------------------------------------------------------

Deno.test("claude config accepts allowed tools", () => {
  const result = ClaudeConfigSchema.parse({
    allowedTools: ["Read", "Grep", "Bash(git diff:*)"],
    disallowedTools: ["Write", "Edit"],
  });
  assertEquals(result.allowedTools?.length, 3);
  assertEquals(result.disallowedTools?.length, 2);
});

Deno.test("claude config accepts empty object", () => {
  const result = ClaudeConfigSchema.parse({});
  assertEquals(result.allowedTools, undefined);
  assertEquals(result.disallowedTools, undefined);
});

Deno.test("claude provider builds correct args", () => {
  const provider = getProvider("claude");
  const args = provider.buildArgs(
    {
      prompt: "review this code",
      model: "claude-sonnet-4-6",
      workingDir: "/repo",
      additionalDirs: ["/output"],
      outputPath: "/output/result.json",
      readOnly: true,
    },
    {
      allowedTools: ["Read", "Grep"],
      disallowedTools: ["Write"],
    },
  );

  assertEquals(args.includes("-p"), true);
  assertEquals(args.includes("review this code"), true);
  assertEquals(args.includes("--model"), true);
  assertEquals(args.includes("claude-sonnet-4-6"), true);
  assertEquals(args.includes("--add-dir"), true);
  assertEquals(args.includes("/output"), true);
  assertEquals(args.includes("--allowedTools"), true);
  assertEquals(args.includes("Read,Grep"), true);
  assertEquals(args.includes("--disallowedTools"), true);
  assertEquals(args.includes("Write"), true);
});

Deno.test("claude provider builds args without optional fields", () => {
  const provider = getProvider("claude");
  const args = provider.buildArgs(
    {
      prompt: "do something",
      model: undefined,
      workingDir: "/repo",
      additionalDirs: [],
      outputPath: "/output/result.json",
      readOnly: true,
    },
    {},
  );

  assertEquals(args.includes("-p"), true);
  assertEquals(args.includes("do something"), true);
  assertEquals(args.includes("--model"), false);
  assertEquals(args.includes("--allowedTools"), false);
  assertEquals(args.includes("--disallowedTools"), false);
});

// ---------------------------------------------------------------------------
// Codex provider config
// ---------------------------------------------------------------------------

Deno.test("codex config accepts sandbox and approval policy", () => {
  const result = CodexConfigSchema.parse({
    sandbox: "read-only",
    approvalPolicy: "never",
  });
  assertEquals(result.sandbox, "read-only");
  assertEquals(result.approvalPolicy, "never");
});

Deno.test("codex config accepts empty object", () => {
  const result = CodexConfigSchema.parse({});
  assertEquals(result.sandbox, undefined);
  assertEquals(result.approvalPolicy, undefined);
});

Deno.test("codex provider builds correct args for read-only", () => {
  const provider = getProvider("codex");
  const args = provider.buildArgs(
    {
      prompt: "review this code",
      model: "o4-mini",
      workingDir: "/repo",
      additionalDirs: [],
      outputPath: "/output/result.json",
      readOnly: true,
    },
    {},
  );

  assertEquals(args[0], "exec");
  assertEquals(args.includes("--ephemeral"), true);
  assertEquals(args.includes("--ignore-user-config"), true);
  assertEquals(args.includes("--ignore-rules"), true);
  assertEquals(args.includes("--skip-git-repo-check"), true);
  assertEquals(args.includes("--sandbox"), true);
  assertEquals(args.includes("read-only"), true);
  assertEquals(args.includes("approval_policy=never"), true);
  assertEquals(args.includes("--ask-for-approval"), false);
  assertEquals(args.includes("-m"), true);
  assertEquals(args.includes("o4-mini"), true);
  assertEquals(args.includes("-o"), true);
  assertEquals(args.includes("/output/result.json"), true);
  assertEquals(args[args.length - 1], "review this code");
});

Deno.test("codex provider uses workspace-write when not read-only", () => {
  const provider = getProvider("codex");
  const args = provider.buildArgs(
    {
      prompt: "fix this",
      model: undefined,
      workingDir: "/repo",
      additionalDirs: [],
      outputPath: "/output/result.json",
      readOnly: false,
    },
    {},
  );

  const sandboxIdx = args.indexOf("--sandbox");
  assertEquals(args[sandboxIdx + 1], "workspace-write");
});

Deno.test("codex provider respects explicit sandbox override", () => {
  const provider = getProvider("codex");
  const args = provider.buildArgs(
    {
      prompt: "fix this",
      model: undefined,
      workingDir: "/repo",
      additionalDirs: [],
      outputPath: "/output/result.json",
      readOnly: true,
    },
    { sandbox: "workspace-write" },
  );

  const sandboxIdx = args.indexOf("--sandbox");
  assertEquals(args[sandboxIdx + 1], "workspace-write");
});

Deno.test("codex provider omits -o when outputPath is empty", () => {
  const provider = getProvider("codex");
  const args = provider.buildArgs(
    {
      prompt: "do something",
      model: undefined,
      workingDir: "/repo",
      additionalDirs: [],
      outputPath: "",
      readOnly: true,
    },
    {},
  );

  assertEquals(args.includes("-o"), false);
});

// ---------------------------------------------------------------------------
// Auth
// ---------------------------------------------------------------------------

Deno.test("auth resolves from explicit apiKey", () => {
  const provider = getProvider("claude");
  const key = resolveApiKey(provider, { apiKey: "sk-test-123" });
  assertEquals(key, "sk-test-123");
});

Deno.test("auth resolves from custom env var", () => {
  const envVar = "TEST_AGENT_RUNNER_KEY";
  const original = Deno.env.get(envVar);
  try {
    Deno.env.set(envVar, "sk-from-env");
    const provider = getProvider("claude");
    const key = resolveApiKey(provider, { apiKeyEnvVar: envVar });
    assertEquals(key, "sk-from-env");
  } finally {
    if (original !== undefined) {
      Deno.env.set(envVar, original);
    } else {
      Deno.env.delete(envVar);
    }
  }
});

Deno.test("auth resolves from provider default env var", () => {
  const original = Deno.env.get("ANTHROPIC_API_KEY");
  try {
    Deno.env.set("ANTHROPIC_API_KEY", "sk-from-default");
    const provider = getProvider("claude");
    const key = resolveApiKey(provider, {});
    assertEquals(key, "sk-from-default");
  } finally {
    if (original !== undefined) {
      Deno.env.set("ANTHROPIC_API_KEY", original);
    } else {
      Deno.env.delete("ANTHROPIC_API_KEY");
    }
  }
});

Deno.test("auth throws when no key available", () => {
  const original = Deno.env.get("ANTHROPIC_API_KEY");
  try {
    Deno.env.delete("ANTHROPIC_API_KEY");
    const provider = getProvider("claude");
    try {
      resolveApiKey(provider, {});
      throw new Error("should have thrown");
    } catch (e) {
      assertEquals(
        (e as Error).message.includes("No API key found"),
        true,
      );
    }
  } finally {
    if (original !== undefined) {
      Deno.env.set("ANTHROPIC_API_KEY", original);
    }
  }
});

Deno.test("auth apiKey mode resolves the key as before", () => {
  const provider = getProvider("claude");
  const key = resolveAuthKey(provider, {
    auth: "apiKey",
    apiKey: "sk-test-123",
  });
  assertEquals(key, "sk-test-123");
});

Deno.test("auth apiKey mode still throws when no key available", () => {
  const original = Deno.env.get("ANTHROPIC_API_KEY");
  try {
    Deno.env.delete("ANTHROPIC_API_KEY");
    const provider = getProvider("claude");
    assertThrows(
      () => resolveAuthKey(provider, { auth: "apiKey" }),
      Error,
      "No API key found",
    );
  } finally {
    if (original !== undefined) {
      Deno.env.set("ANTHROPIC_API_KEY", original);
    }
  }
});

Deno.test("auth cli mode returns no key for claude", () => {
  const original = Deno.env.get("ANTHROPIC_API_KEY");
  try {
    Deno.env.delete("ANTHROPIC_API_KEY");
    const provider = getProvider("claude");
    assertEquals(resolveAuthKey(provider, { auth: "cli" }), undefined);
  } finally {
    if (original !== undefined) {
      Deno.env.set("ANTHROPIC_API_KEY", original);
    }
  }
});

Deno.test("auth cli mode ignores a key present in the environment", () => {
  const original = Deno.env.get("ANTHROPIC_API_KEY");
  try {
    Deno.env.set("ANTHROPIC_API_KEY", "sk-from-default");
    const provider = getProvider("claude");
    assertEquals(resolveAuthKey(provider, { auth: "cli" }), undefined);
  } finally {
    if (original !== undefined) {
      Deno.env.set("ANTHROPIC_API_KEY", original);
    } else {
      Deno.env.delete("ANTHROPIC_API_KEY");
    }
  }
});

Deno.test("auth cli mode returns no key for codex", () => {
  const original = Deno.env.get("CODEX_API_KEY");
  try {
    Deno.env.set("CODEX_API_KEY", "sk-from-default");
    const provider = getProvider("codex");
    assertEquals(resolveAuthKey(provider, { auth: "cli" }), undefined);
  } finally {
    if (original !== undefined) {
      Deno.env.set("CODEX_API_KEY", original);
    } else {
      Deno.env.delete("CODEX_API_KEY");
    }
  }
});

Deno.test("auth cli mode rejects an explicit apiKey for codex", () => {
  const provider = getProvider("codex");
  assertThrows(
    () => resolveAuthKey(provider, { auth: "cli", apiKey: "sk-test-123" }),
    Error,
    "cannot be combined",
  );
});

Deno.test("auth cli mode rejects an explicit apiKey", () => {
  const provider = getProvider("claude");
  assertThrows(
    () => resolveAuthKey(provider, { auth: "cli", apiKey: "sk-test-123" }),
    Error,
    "cannot be combined",
  );
});

Deno.test("auth cli mode rejects apiKeyEnvVar", () => {
  const provider = getProvider("claude");
  assertThrows(
    () =>
      resolveAuthKey(provider, { auth: "cli", apiKeyEnvVar: "MY_CLAUDE_KEY" }),
    Error,
    "cannot be combined",
  );
});

// ---------------------------------------------------------------------------
// Platform detection
// ---------------------------------------------------------------------------

Deno.test("platform detection returns valid platform", () => {
  const platform = detectPlatform();
  const valid = [
    "linux-x64",
    "linux-arm64",
    "darwin-x64",
    "darwin-arm64",
    "win32-x64",
    "win32-arm64",
  ];
  assertEquals(valid.includes(platform), true);
});

Deno.test("platform detection maps every supported os and arch", () => {
  assertEquals(detectPlatform("linux", "x86_64"), "linux-x64");
  assertEquals(detectPlatform("linux", "aarch64"), "linux-arm64");
  assertEquals(detectPlatform("darwin", "x86_64"), "darwin-x64");
  assertEquals(detectPlatform("darwin", "aarch64"), "darwin-arm64");
  assertEquals(detectPlatform("windows", "x86_64"), "win32-x64");
  assertEquals(detectPlatform("windows", "aarch64"), "win32-arm64");
});

Deno.test("platform detection rejects unsupported os and arch", () => {
  assertThrows(
    () => detectPlatform("freebsd", "x86_64"),
    Error,
    "Unsupported operating system: freebsd",
  );
  assertThrows(
    () => detectPlatform("linux", "riscv64"),
    Error,
    "Unsupported architecture: riscv64",
  );
});

Deno.test("binaryFileName adds .exe only on Windows", () => {
  assertEquals(binaryFileName("claude", "win32-x64"), "claude.exe");
  assertEquals(binaryFileName("codex", "win32-arm64"), "codex.exe");
  assertEquals(binaryFileName("claude", "linux-x64"), "claude");
  assertEquals(binaryFileName("codex", "darwin-arm64"), "codex");
  assertEquals(isWindows("win32-x64"), true);
  assertEquals(isWindows("linux-arm64"), false);
});

// ---------------------------------------------------------------------------
// ReviewResult schema
// ---------------------------------------------------------------------------

Deno.test("ReviewResult schema parses valid pass result", () => {
  const result = ReviewResultSchema.parse({
    verdict: "pass",
    body: "## Code Review\n\nAll looks good.",
    findings: [],
    highestSeverity: "none",
  });
  assertEquals(result.verdict, "pass");
  assertEquals(result.findings.length, 0);
});

Deno.test("ReviewResult schema parses valid fail result", () => {
  const result = ReviewResultSchema.parse({
    verdict: "fail",
    body: "## Code Review\n\n### Blocking Issues\n1. Bug in auth",
    findings: [
      {
        severity: "critical",
        file: "src/auth.ts",
        line: 42,
        description: "SQL injection vulnerability",
        example: "user input passed directly to query",
        suggestion: "Use parameterized queries",
      },
    ],
    highestSeverity: "critical",
  });
  assertEquals(result.verdict, "fail");
  assertEquals(result.findings.length, 1);
  assertEquals(result.findings[0].severity, "critical");
});

Deno.test("ReviewResult schema requires verdict", () => {
  const result = ReviewResultSchema.safeParse({
    body: "review",
    findings: [],
    highestSeverity: "none",
  });
  assertEquals(result.success, false);
});

// ---------------------------------------------------------------------------
// Review profile schema
// ---------------------------------------------------------------------------

Deno.test("ReviewProfile schema parses valid profile", () => {
  const result = model.resources.reviewProfile.schema.parse({
    promptFile: ".forgejo/prompts/review.md",
    defaultModel: "claude-opus-4-6",
    readOnly: true,
    providerConfig: {
      claude: {
        allowedTools: ["Read", "Grep"],
        disallowedTools: ["Write", "Edit"],
      },
    },
  });
  assertEquals(result.promptFile, ".forgejo/prompts/review.md");
  assertEquals(result.defaultModel, "claude-opus-4-6");
});

Deno.test("ReviewProfile schema defaults readOnly to true", () => {
  const result = model.resources.reviewProfile.schema.parse({
    promptFile: "prompt.md",
  });
  assertEquals(result.readOnly, true);
});

// ---------------------------------------------------------------------------
// Review method argument validation
// ---------------------------------------------------------------------------

Deno.test("review args schema accepts minimal input", () => {
  const result = model.methods.review.arguments.safeParse({
    files: ["src/main.ts"],
  });
  assertEquals(result.success, true);
});

Deno.test("review args accept profile name", () => {
  const result = model.methods.review.arguments.parse({
    profile: "adversarial",
    files: ["src/main.ts", "src/lib.ts"],
  });
  assertEquals(result.profile, "adversarial");
  assertEquals(result.files?.length, 2);
});

Deno.test("review args accept inline prompt file", () => {
  const result = model.methods.review.arguments.parse({
    promptFile: ".forgejo/prompts/review.md",
    files: ["src/main.ts"],
    model: "claude-sonnet-4-6",
    readOnly: true,
  });
  assertEquals(result.promptFile, ".forgejo/prompts/review.md");
  assertEquals(result.model, "claude-sonnet-4-6");
});

// ---------------------------------------------------------------------------
// Run method argument validation
// ---------------------------------------------------------------------------

Deno.test("run args require prompt", () => {
  const result = model.methods.run.arguments.safeParse({});
  assertEquals(result.success, false);
});

Deno.test("run args parse valid input", () => {
  const result = model.methods.run.arguments.parse({
    prompt: "Explain this code",
    model: "claude-sonnet-4-6",
    readOnly: true,
  });
  assertEquals(result.prompt, "Explain this code");
  assertEquals(result.model, "claude-sonnet-4-6");
});

Deno.test("run args default readOnly to true", () => {
  const result = model.methods.run.arguments.parse({
    prompt: "hello",
  });
  assertEquals(result.readOnly, true);
});

// ---------------------------------------------------------------------------
// Output instructions
// ---------------------------------------------------------------------------

Deno.test("claude output instructions reference the output path", () => {
  const provider = getProvider("claude");
  const instructions = provider.outputInstructions("/tmp/result.json");
  assertEquals(instructions.includes("/tmp/result.json"), true);
  assertEquals(instructions.includes("tee"), true);
});

Deno.test("codex output instructions mention final message", () => {
  const provider = getProvider("codex");
  const instructions = provider.outputInstructions("/tmp/result.json");
  assertEquals(instructions.includes("final message"), true);
});

// ---------------------------------------------------------------------------
// Harness smoke test
// ---------------------------------------------------------------------------

Deno.test("harness writeResource records writes", async () => {
  const { ctx, writes } = makeHarness({
    provider: "claude",
    version: "2.1.150",
  });

  await ctx.writeResource("reviewResult", "test-1", { verdict: "pass" }, {
    tags: { verdict: "pass" },
  });

  assertEquals(writes.length, 1);
  assertEquals(writes[0].specName, "reviewResult");
  assertEquals(writes[0].name, "test-1");
  assertEquals(writes[0].data.verdict, "pass");
  assertEquals(writes[0].tags?.verdict, "pass");
});

Deno.test("harness readResource returns seeded data", async () => {
  const { ctx } = makeHarness(
    { provider: "claude", version: "2.1.150" },
    {
      "my-profile": {
        promptFile: "review.md",
        readOnly: true,
      },
    },
  );

  const result = await ctx.readResource("my-profile");
  assertEquals(result?.promptFile, "review.md");
});

Deno.test("harness readResource returns null for missing", async () => {
  const { ctx } = makeHarness({ provider: "claude", version: "2.1.150" });
  const result = await ctx.readResource("nonexistent");
  assertEquals(result, null);
});

// ---------------------------------------------------------------------------
// Effort
// ---------------------------------------------------------------------------

Deno.test("run args accept each effort level", () => {
  for (const effort of ["low", "medium", "high", "xhigh", "max"]) {
    const result = model.methods.run.arguments.parse({
      prompt: "hello",
      effort,
    });
    assertEquals(result.effort, effort);
  }
});

Deno.test("run args reject unknown effort", () => {
  const result = model.methods.run.arguments.safeParse({
    prompt: "hello",
    effort: "extreme",
  });
  assertEquals(result.success, false);
});

Deno.test("review args reject unknown effort", () => {
  const result = model.methods.review.arguments.safeParse({
    promptFile: "review.md",
    files: ["a.ts"],
    effort: "minimal",
  });
  assertEquals(result.success, false);
});

Deno.test("ReviewResult schema still parses agent output without effort", () => {
  const result = ReviewResultSchema.parse({
    verdict: "pass",
    body: "ok",
    findings: [],
    highestSeverity: "none",
  });
  assertEquals(result.effort, undefined);
});

const FAKE_CLAUDE_VERSION = "0.0.0-effort-test";

// Runs fn in a temp working directory holding a cached fake claude binary
// that prints its argv one per line, then agentJson.
async function withFakeClaude(
  fn: (dir: string) => Promise<void>,
  agentJson =
    '{"verdict":"pass","body":"ok","findings":[],"highestSeverity":"none"}',
): Promise<void> {
  const dir = await Deno.makeTempDir({ prefix: "agent-runner-effort-" });
  const binDir = `${dir}/.swamp/agent-runner/bin/claude/${FAKE_CLAUDE_VERSION}`;
  await Deno.mkdir(binDir, { recursive: true });
  const script = `#!/bin/sh
for a in "$@"; do printf 'ARG:%s\\n' "$a"; done
echo '${agentJson}'
`;
  await Deno.writeTextFile(`${binDir}/claude`, script);
  await Deno.chmod(`${binDir}/claude`, 0o755);

  const originalCwd = Deno.cwd();
  Deno.chdir(dir);
  try {
    await fn(dir);
  } finally {
    Deno.chdir(originalCwd);
    await Deno.remove(dir, { recursive: true });
  }
}

const fakeClaudeGlobals = {
  provider: "claude",
  version: FAKE_CLAUDE_VERSION,
  apiKey: "test-key",
};

Deno.test({
  name: "run passes effort to the CLI and records it",
  // The fake binary is a POSIX shell script.
  ignore: Deno.build.os === "windows",
  fn: async () => {
    await withFakeClaude(async () => {
      const { ctx, writes } = makeHarness(fakeClaudeGlobals);
      await model.methods.run.execute(
        model.methods.run.arguments.parse({ prompt: "hi", effort: "high" }),
        ctx,
      );

      assertEquals(writes.length, 1);
      const output = writes[0].data.output as string;
      assertEquals(output.includes("ARG:--effort\nARG:high\n"), true);
      assertEquals(writes[0].data.effort, "high");
      assertEquals(writes[0].tags?.effort, "high");
    });
  },
});

Deno.test({
  name: "run without effort sends no flag and records none",
  // The fake binary is a POSIX shell script.
  ignore: Deno.build.os === "windows",
  fn: async () => {
    await withFakeClaude(async () => {
      const { ctx, writes } = makeHarness(fakeClaudeGlobals);
      await model.methods.run.execute(
        model.methods.run.arguments.parse({ prompt: "hi" }),
        ctx,
      );

      const output = writes[0].data.output as string;
      assertEquals(output.includes("ARG:--effort"), false);
      assertEquals("effort" in writes[0].data, false);
      assertEquals(writes[0].tags?.effort, undefined);
    });
  },
});

Deno.test({
  name: "review passes effort to the CLI and records it",
  // The fake binary is a POSIX shell script.
  ignore: Deno.build.os === "windows",
  fn: async () => {
    await withFakeClaude(async (dir) => {
      await Deno.writeTextFile(`${dir}/review.md`, "Review this.");
      const { ctx, writes } = makeHarness(fakeClaudeGlobals);
      await model.methods.review.execute(
        model.methods.review.arguments.parse({
          promptFile: "review.md",
          diff: "+ added line",
          effort: "low",
        }),
        ctx,
      );

      assertEquals(writes.length, 1);
      assertEquals(writes[0].specName, "reviewResult");
      assertEquals(writes[0].data.verdict, "pass");
      assertEquals(writes[0].data.effort, "low");
      assertEquals(writes[0].tags?.effort, "low");
    });
  },
});

Deno.test({
  name: "review ignores an effort the agent writes into its own result",
  // The fake binary is a POSIX shell script.
  ignore: Deno.build.os === "windows",
  fn: async () => {
    for (const agentEffort of ["max", "ultra"]) {
      await withFakeClaude(
        async (dir) => {
          await Deno.writeTextFile(`${dir}/review.md`, "Review this.");
          const { ctx, writes } = makeHarness(fakeClaudeGlobals);
          await model.methods.review.execute(
            model.methods.review.arguments.parse({
              promptFile: "review.md",
              diff: "+ added line",
            }),
            ctx,
          );

          assertEquals(writes[0].data.verdict, "pass");
          assertEquals("effort" in writes[0].data, false);
          assertEquals(writes[0].tags?.effort, undefined);
        },
        `{"verdict":"pass","body":"ok","findings":[],"highestSeverity":"none","effort":"${agentEffort}"}`,
      );
    }
  },
});

// ---------------------------------------------------------------------------
// Usage on run and review, through a stub agent CLI
// ---------------------------------------------------------------------------

const STUB_ENVELOPE = {
  type: "result",
  subtype: "success",
  is_error: false,
  num_turns: 1,
  result: "hi",
  session_id: "claude-session-1",
  total_cost_usd: 0.25,
  modelUsage: {
    "claude-haiku-5-5": {
      inputTokens: 2,
      outputTokens: 4,
      cacheReadInputTokens: 10,
      cacheCreationInputTokens: 20,
      costUSD: 0.25,
    },
  },
};

const STUB_CODEX = `codex/9.9.9/${detectPlatform()}-${"0".repeat(32)}/codex`;

// Puts a shell-script CLI where ensureBinary finds a cached binary, so the
// method runs it without downloading, and runs fn from that working dir.
async function withStubAgent(
  binaryPath: string,
  script: string,
  fn: (dir: string) => Promise<void>,
): Promise<void> {
  const dir = await Deno.makeTempDir({ prefix: "agent-runner-usage-" });
  const cwd = Deno.cwd();
  try {
    const path = `${dir}/.swamp/agent-runner/bin/${binaryPath}`;
    await Deno.mkdir(path.slice(0, path.lastIndexOf("/")), { recursive: true });
    await Deno.writeTextFile(path, `#!/bin/sh\n${script}`);
    await Deno.chmod(path, 0o755);
    Deno.chdir(dir);
    await fn(dir);
  } finally {
    Deno.chdir(cwd);
    await Deno.remove(dir, { recursive: true });
  }
}

function catScript(stdout: string): string {
  return `cat <<'STUB_EOF'\n${stdout}\nSTUB_EOF\n`;
}

const stubTest = (name: string, fn: () => Promise<void>) =>
  Deno.test({ name, ignore: Deno.build.os === "windows", fn });

stubTest(
  "run records claude usage and keeps output as the reply text",
  async () => {
    await withStubAgent(
      "claude/9.9.9/claude",
      catScript(JSON.stringify(STUB_ENVELOPE)),
      async () => {
        const h = makeHarness({
          provider: "claude",
          version: "9.9.9",
          auth: "cli",
        });
        await model.methods.run.execute(
          { prompt: "say hi", readOnly: true },
          h.ctx,
        );

        assertEquals(h.writes.length, 1);
        const data = h.writes[0].data;
        assertEquals(data.output, "hi");
        assertEquals(data.exitCode, 0);
        assertEquals(data.sessionId, "claude-session-1");
        assertEquals(data.usage, {
          model: "claude-haiku-5-5",
          inputTokens: 2,
          outputTokens: 4,
          cacheReadTokens: 10,
          cacheWriteTokens: 20,
          costUsd: 0.25,
          numTurns: 1,
          byModel: {
            "claude-haiku-5-5": {
              inputTokens: 2,
              outputTokens: 4,
              cacheReadTokens: 10,
              cacheWriteTokens: 20,
              costUsd: 0.25,
            },
          },
        });
        model.resources.runResult.schema.parse(data);
      },
    );
  },
);

stubTest(
  "run succeeds without usage when the CLI prints plain text",
  async () => {
    await withStubAgent(
      "claude/9.9.9/claude",
      catScript("plain reply"),
      async () => {
        const h = makeHarness({
          provider: "claude",
          version: "9.9.9",
          auth: "cli",
        });
        await model.methods.run.execute(
          { prompt: "say hi", readOnly: true },
          h.ctx,
        );

        const data = h.writes[0].data;
        assertEquals(data.output, "plain reply\n");
        assertEquals(data.exitCode, 0);
        assertEquals("usage" in data, false);
      },
    );
  },
);

stubTest(
  "run records codex usage and takes output from the -o file",
  async () => {
    const events = [
      '{"type":"thread.started","thread_id":"codex-thread-1"}',
      '{"type":"item.completed","item":{"type":"agent_message","text":"from events"}}',
      '{"type":"turn.completed","usage":{"input_tokens":30,"cached_input_tokens":10,"output_tokens":5}}',
    ].join("\n");
    const script = `while [ $# -gt 0 ]; do
  if [ "$1" = "-o" ]; then printf 'from file' > "$2"; fi
  shift
done
${catScript(events)}`;
    await withStubAgent(STUB_CODEX, script, async () => {
      const h = makeHarness({
        provider: "codex",
        version: "9.9.9",
        auth: "cli",
      });
      await model.methods.run.execute(
        { prompt: "say hi", model: "gpt-5.5", readOnly: true },
        h.ctx,
      );

      const data = h.writes[0].data;
      assertEquals(data.output, "from file");
      assertEquals(data.sessionId, "codex-thread-1");
      assertEquals(data.usage, {
        model: "gpt-5.5",
        inputTokens: 20,
        outputTokens: 5,
        cacheReadTokens: 10,
        numTurns: 1,
      });
    });
  },
);

stubTest(
  "run falls back to the codex events when no -o file is written",
  async () => {
    const events =
      '{"type":"item.completed","item":{"type":"agent_message","text":"from events"}}';
    await withStubAgent(
      STUB_CODEX,
      catScript(events),
      async () => {
        const h = makeHarness({
          provider: "codex",
          version: "9.9.9",
          auth: "cli",
        });
        await model.methods.run.execute(
          { prompt: "say hi", readOnly: true },
          h.ctx,
        );

        const data = h.writes[0].data;
        assertEquals(data.output, "from events");
        assertEquals("usage" in data, false);
      },
    );
  },
);

stubTest(
  "review parses the verdict through the envelope and records usage",
  async () => {
    const verdict = {
      verdict: "pass",
      body: "Looks good.",
      findings: [],
      highestSeverity: "none",
    };
    await withStubAgent(
      "claude/9.9.9/claude",
      // No tee result file: the verdict comes from the reply text on stdout.
      catScript(
        JSON.stringify({ ...STUB_ENVELOPE, result: JSON.stringify(verdict) }),
      ),
      async (dir) => {
        await Deno.writeTextFile(`${dir}/prompt.md`, "Review these files.");
        const h = makeHarness({
          provider: "claude",
          version: "9.9.9",
          auth: "cli",
        });
        await model.methods.review.execute(
          { promptFile: `${dir}/prompt.md`, files: ["a.ts"] },
          h.ctx,
        );

        const data = ReviewResultSchema.parse(h.writes[0].data);
        assertEquals(data.verdict, "pass");
        assertEquals(data.body, "Looks good.");
        assertEquals(data.sessionId, "claude-session-1");
        assertEquals(data.usage?.costUsd, 0.25);
        assertEquals(data.usage?.outputTokens, 4);
      },
    );
  },
);

// ---------------------------------------------------------------------------
// Working directory, resume and capacity stops
// ---------------------------------------------------------------------------

Deno.test("run args accept workingDir, additionalDirs and resumeSessionId", () => {
  const result = model.methods.run.arguments.parse({
    prompt: "hello",
    workingDir: "worktrees/item-1",
    additionalDirs: ["/shared"],
    resumeSessionId: "ddd38c40-9c35-4615-9e54-ed2616359d50",
  });
  assertEquals(result.workingDir, "worktrees/item-1");
  assertEquals(result.additionalDirs, ["/shared"]);
  assertEquals(result.resumeSessionId, "ddd38c40-9c35-4615-9e54-ed2616359d50");
});

Deno.test("run args reject a session id that isn't an id", () => {
  for (const resumeSessionId of ["", "--model", "abc def", "../x"]) {
    const result = model.methods.run.arguments.safeParse({
      prompt: "hello",
      resumeSessionId,
    });
    assertEquals(result.success, false, resumeSessionId);
  }
});

Deno.test("run args reject an empty workingDir", () => {
  const result = model.methods.run.arguments.safeParse({
    prompt: "hello",
    workingDir: "",
  });
  assertEquals(result.success, false);
});

Deno.test("review args accept workingDir and additionalDirs", () => {
  const result = model.methods.review.arguments.parse({
    promptFile: "review.md",
    files: ["a.ts"],
    workingDir: "/worktree",
    additionalDirs: ["/shared"],
  });
  assertEquals(result.workingDir, "/worktree");
  assertEquals(result.additionalDirs, ["/shared"]);
});

// Like withFakeClaude, but the binary prints only a result envelope, so the
// claude provider parses it as the CLI's JSON output.
async function plantFakeClaude(
  repoDir: string,
  envelope: Record<string, unknown>,
  exitCode: number,
): Promise<void> {
  const dir =
    `${repoDir}/.swamp/agent-runner/bin/claude/${FAKE_CLAUDE_VERSION}`;
  await Deno.mkdir(dir, { recursive: true });
  const binary = `${dir}/${binaryFileName("claude", detectPlatform())}`;
  await Deno.writeTextFile(
    binary,
    `#!/bin/sh\ncat <<'ENVELOPE_EOF'\n${
      JSON.stringify(envelope)
    }\nENVELOPE_EOF\nexit ${exitCode}\n`,
  );
  await Deno.chmod(binary, 0o755);
}

// The methods cache the CLI under Deno.cwd() (the swamp repo), so these run
// with the cwd moved to a temp repo and restored in finally. The fake binary
// is a POSIX shell script, so they are ignored on Windows.
async function inTempRepo(fn: (repoDir: string) => Promise<void>) {
  const original = Deno.cwd();
  const repoDir = await Deno.realPath(
    await Deno.makeTempDir({ prefix: "agent-runner-repo-" }),
  );
  try {
    Deno.chdir(repoDir);
    await fn(repoDir);
  } finally {
    Deno.chdir(original);
    await Deno.remove(repoDir, { recursive: true });
  }
}

const USAGE_LIMIT_ENVELOPE = {
  type: "result",
  subtype: "success",
  is_error: true,
  result: "Claude AI usage limit reached|1762300800",
  session_id: "ddd38c40-9c35-4615-9e54-ed2616359d50",
};

Deno.test({
  name: "run records workingDir, and a capacity stop as a field and tag",
  ignore: Deno.build.os === "windows",
  fn: () =>
    inTempRepo(async (repoDir) => {
      await Deno.mkdir(`${repoDir}/worktree`);
      await plantFakeClaude(repoDir, USAGE_LIMIT_ENVELOPE, 1);
      const { ctx, writes } = makeHarness({
        provider: "claude",
        version: FAKE_CLAUDE_VERSION,
        auth: "cli",
      });

      await model.methods.run.execute(
        model.methods.run.arguments.parse({
          prompt: "hello",
          workingDir: "worktree",
        }),
        ctx,
      );

      assertEquals(writes.length, 1);
      assertEquals(writes[0].specName, "runResult");
      assertEquals(writes[0].data.workingDir, `${repoDir}/worktree`);
      assertEquals(writes[0].data.capacityStop, true);
      assertEquals(
        writes[0].data.sessionId,
        "ddd38c40-9c35-4615-9e54-ed2616359d50",
      );
      assertEquals(writes[0].tags?.capacityStop, "true");
      // The worktree was not used as the CLI cache.
      await assertRejects(() => Deno.stat(`${repoDir}/worktree/.swamp`));
    }),
});

Deno.test({
  name: "run without a capacity stop records no capacityStop field or tag",
  ignore: Deno.build.os === "windows",
  fn: () =>
    inTempRepo(async (repoDir) => {
      await plantFakeClaude(repoDir, {
        type: "result",
        subtype: "success",
        is_error: false,
        result: "done",
      }, 0);
      const { ctx, writes } = makeHarness({
        provider: "claude",
        version: FAKE_CLAUDE_VERSION,
        auth: "cli",
      });

      await model.methods.run.execute(
        model.methods.run.arguments.parse({ prompt: "hello" }),
        ctx,
      );

      assertEquals(writes[0].data.output, "done");
      assertEquals(writes[0].data.workingDir, repoDir);
      assertEquals("capacityStop" in writes[0].data, false);
      assertEquals(writes[0].tags?.capacityStop, undefined);
    }),
});

Deno.test({
  name:
    "review stopped by a usage limit records a capacity stop, not a critical finding",
  ignore: Deno.build.os === "windows",
  fn: () =>
    inTempRepo(async (repoDir) => {
      await Deno.writeTextFile(`${repoDir}/review.md`, "Review the changes.");
      await plantFakeClaude(repoDir, USAGE_LIMIT_ENVELOPE, 1);
      const { ctx, writes } = makeHarness({
        provider: "claude",
        version: FAKE_CLAUDE_VERSION,
        auth: "cli",
      });

      await model.methods.review.execute(
        model.methods.review.arguments.parse({
          promptFile: "review.md",
          files: ["a.ts"],
        }),
        ctx,
      );

      assertEquals(writes.length, 1);
      const result = ReviewResultSchema.parse(writes[0].data);
      assertEquals(result.capacityStop, true);
      assertEquals(result.verdict, "fail");
      assertEquals(result.highestSeverity, "none");
      assertEquals(result.findings, []);
      assertEquals(writes[0].tags?.capacityStop, "true");
      assertEquals(writes[0].tags?.highestSeverity, "none");
    }),
});

stubTest(
  "run hands codex the output schema in a file and removes it afterwards",
  async () => {
    // The stub answers with the schema it was given and notes the file's path.
    const script = `out=""; schema=""
while [ $# -gt 0 ]; do
  if [ "$1" = "-o" ]; then out="$2"; fi
  if [ "$1" = "--output-schema" ]; then schema="$2"; fi
  shift
done
printf '%s' "$schema" > schema-path.txt
cat "$schema" > "$out"
echo '{"type":"thread.started","thread_id":"t"}'`;
    await withStubAgent(STUB_CODEX, script, async (dir) => {
      const h = makeHarness({
        provider: "codex",
        version: "9.9.9",
        auth: "cli",
      });
      const schema = { type: "object", required: ["ok"] };
      await model.methods.run.execute(
        model.methods.run.arguments.parse({
          prompt: "answer",
          outputSchema: schema,
          persistSession: false,
        }),
        h.ctx,
      );
      assertEquals(JSON.parse(h.writes[0].data.output as string), schema);
      const schemaPath = await Deno.readTextFile(`${dir}/schema-path.txt`);
      assertEquals(schemaPath.endsWith("output-schema.json"), true);
      await assertRejects(() => Deno.stat(schemaPath), Deno.errors.NotFound);
    });
  },
);

Deno.test("run args: persistSession and outputSchema are optional", () => {
  const args = model.methods.run.arguments.parse({ prompt: "p" });
  assertEquals(args.persistSession, undefined);
  assertEquals(args.outputSchema, undefined);
});

stubTest(
  "run saves which limit ended it, and that it was sandboxed",
  async () => {
    await withStubAgent(
      "claude/2.1.300/claude",
      catScript(JSON.stringify({
        type: "result",
        subtype: "error_max_budget_usd",
        is_error: true,
        total_cost_usd: 0.2,
      })) + "exit 1\n",
      async () => {
        for (
          const [limits, expected] of [
            [{ sandbox: "required", maxCostUsd: 0.1 }, true],
            [{ maxCostUsd: 0.1 }, undefined],
          ] as const
        ) {
          const h = makeHarness({
            provider: "claude",
            version: "2.1.300",
            auth: "cli",
          });
          await model.methods.run.execute(
            model.methods.run.arguments.parse({ prompt: "work", ...limits }),
            h.ctx,
          );
          assertEquals(h.writes[0].data.stoppedBy, "cost");
          assertEquals(h.writes[0].data.sandboxed, expected);
          assertEquals(h.writes[0].tags?.stoppedBy, "cost");
          model.resources.runResult.schema.parse(h.writes[0].data);
        }
      },
    );
  },
);

Deno.test("run args: limits and sandbox are optional and checked", () => {
  const parse = (more: Record<string, unknown>) =>
    model.methods.run.arguments.safeParse({ prompt: "x", ...more }).success;
  assertEquals(parse({}), true);
  assertEquals(
    parse({ sandbox: "required", maxCostUsd: 1, timeLimitMinutes: 30 }),
    true,
  );
  for (
    const bad of [
      { sandbox: "optional" },
      { maxCostUsd: 0 },
      { timeLimitMinutes: -1 },
    ]
  ) assertEquals(parse(bad), false);
});
