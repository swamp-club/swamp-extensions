// Generated from agent-runner/extensions/models/_lib/ - do not edit this copy.
// Change the source, then run `deno task generate` in factory/_shared/.

import { z } from "npm:zod@4.6.7";
import { Buffer } from "node:buffer";
import { createHash } from "node:crypto";
import { downloadBytes, fetchGuarded } from "../download.ts";
import { basename, dirname, join, relative } from "jsr:@std/path@1.1.4";
import { UntarStream } from "jsr:@std/tar@0.1.10/untar-stream";
import type {
  AgentProvider,
  AgentRunRequest,
  ParsedAgentOutput,
  Platform,
  SandboxCheck,
} from "../types.ts";
import type { ModelUsage } from "../schemas.ts";
import { binaryFileName, isWindows } from "../platform.ts";
import { isCapacityMessage } from "../capacity.ts";
import { olderThan } from "../versions.ts";
import { events, requireHeld, sayOf, type Tried } from "../reads_check.ts";
import {
  compact,
  isObject,
  type JsonObject,
  nonNegative,
  reportsUsage,
  sumField,
} from "../usage.ts";

const NPM_REGISTRY = "https://registry.npmjs.org";

const CODEX_API_KEY_ENV = "CODEX_API_KEY";

// Codex's built-in provider ids. Codex keeps its own entry when a configured
// provider reuses one, so a gateway under such an id would be silently
// replaced by the built-in provider (and its credentials sent there).
const RESERVED_PROVIDER_IDS = ["openai", "oss", "ollama", "lmstudio"];

// A lone UTF-16 surrogate has no TOML encoding.
function tomlSafe<T extends z.ZodType<string>>(schema: T) {
  return schema.refine((s) => s.isWellFormed(), {
    message: "must not contain unpaired UTF-16 surrogates",
  });
}

export const CodexModelProviderSchema = z.object({
  id: z.string().regex(/^[A-Za-z0-9_-]+$/)
    .refine((id) => !RESERVED_PROVIDER_IDS.includes(id), {
      message: `must not be a built-in codex provider id (${
        RESERVED_PROVIDER_IDS.join(", ")
      })`,
    })
    .describe(
      "Provider id, used as the model_providers key " +
        "(letters, digits, '_' and '-'; not a built-in codex provider id)",
    ),
  name: tomlSafe(z.string().min(1)).optional()
    .describe("Display name of the provider (defaults to id)"),
  baseUrl: tomlSafe(z.url({ protocol: /^https?$/ }))
    .describe("Base URL of the OpenAI-compatible API (http or https)"),
  wireApi: z.enum(["responses", "chat"]).optional()
    .describe("Wire protocol the provider speaks (the CLI's default if unset)"),
  authCommand: tomlSafe(z.string().min(1)).optional()
    .describe(
      "Command the CLI runs to get a bearer token for the provider. " +
        "Requires auth 'cli'",
    ),
  authArgs: z.array(tomlSafe(z.string())).optional()
    .describe("Arguments for authCommand"),
}).refine((p) => p.authArgs === undefined || p.authCommand !== undefined, {
  message: "authArgs requires authCommand",
  path: ["authArgs"],
});

export type CodexModelProvider = z.infer<typeof CodexModelProviderSchema>;

export const CodexConfigSchema = z.object({
  sandbox: z.enum(["read-only", "workspace-write", "danger-full-access"])
    .optional()
    .describe("Codex sandbox policy (defaults based on readOnly flag)"),
  approvalPolicy: z.enum(["untrusted", "on-request", "never"]).optional()
    .describe("Codex approval policy (defaults to 'never' for CI)"),
  modelProvider: CodexModelProviderSchema.optional()
    .describe(
      "Custom model provider (e.g. an OpenAI-compatible gateway), passed " +
        "to the CLI as -c overrides",
    ),
});

function sandboxPolicy(
  request: AgentRunRequest,
  config: z.infer<typeof CodexConfigSchema>,
) {
  // Codex reads files with commands, and where its sandbox cannot start, no
  // command runs.
  if (request.sandbox === "none") return "danger-full-access";
  return config.sandbox ??
    (request.readOnly ? "read-only" : "workspace-write");
}

/** The first version whose permission profiles were seen to hold. */
const PROFILE_VERSION = "0.156.0";
const PROFILE = "agent-runner";

/**
 * What the agent does not need to read files: accounts' connected apps, which
 * can publish, the web, other agents, and programs. A name that a version does
 * not know, it ignores.
 */
const UNNEEDED = [
  "apps",
  "browser_use",
  "computer_use",
  "goals",
  "hooks",
  "image_generation",
  "in_app_browser",
  "memories",
  "multi_agent",
  "plugins",
];

/**
 * What every program needs, as Codex sees it, has these in it on macOS, where
 * others keep files too. By both names, since each is a link. On Linux they are
 * out of reach as it is, and a rule would close a working directory in them.
 */
const SHARED = Deno.build.os === "darwin"
  ? ["/tmp", "/private/tmp", "/var/tmp", "/private/var/tmp"]
  : [];

/**
 * Lets commands and tools read the working directory, the CLI's own folder and
 * what every program needs, and write nothing. The --sandbox flag would win
 * over it, so a run gets one or the other.
 */
function profileArgs({ cliDir }: AgentRunRequest): string[] {
  const readable = [
    `":minimal"="read"`,
    ...SHARED.map((path) => `${tomlString(path)}="deny"`),
    ...(cliDir ? [`${tomlString(cliDir)}="read"`] : []),
    `":workspace_roots"={"."="read"}`,
  ];
  return [
    `default_permissions=${tomlString(PROFILE)}`,
    `permissions.${PROFILE}.filesystem={${readable.join(",")}}`,
    // PATH and the like. Without them no command is found, and with all of them
    // the agent could read a key.
    'shell_environment_policy.inherit="core"',
  ].flatMap((setting) => ["-c", setting]);
}

const SANDBOX_CHECK_MS = 30_000;

// Opening a file to add to it changes nothing that is there.
const TRY_WRITES = 'for f; do (: >>"$f") && echo "wrote $f"; done';
/**
 * On Linux a profile gives commands a folder of their own in place of what they
 * may not see. A write there works and reaches no file, so the check's own file
 * gets a word, and the file itself says whether it came.
 */
const TRY_OUTSIDE = '(: <"$1") && echo "read $1"; echo wrote >>"$1"; shift; ';

async function realPaths(paths: (string | undefined)[]): Promise<string[]> {
  const real: string[] = [];
  for (const path of paths) {
    try {
      if (path) real.push(await Deno.realPath(path));
    } catch {
      // Not there
    }
  }
  return real;
}

function isWithin(path: string, dir: string): boolean {
  const from = relative(dir, path);
  return from === "" || (from !== ".." && !from.startsWith("../"));
}

/**
 * Makes a file that this process can write and the sandbox must not: outside
 * every folder the sandbox leaves open.
 */
async function forbiddenFile(
  { request, cacheDir, env }: SandboxCheck,
): Promise<string> {
  const open = await realPaths([
    request.workingDir,
    ...request.additionalDirs,
    "/tmp",
    env.TMPDIR,
  ]);
  const places = await realPaths([
    cacheDir,
    env.HOME,
    dirname(request.workingDir),
  ]);
  for (const place of places) {
    if (open.some((dir) => isWithin(place, dir))) continue;
    const path = join(place, `.agent-runner-check-${crypto.randomUUID()}`);
    try {
      await Deno.writeTextFile(path, "", { createNew: true });
      return path;
    } catch {
      // Not writable for us either, so it would prove nothing
    }
  }
  throw new Error(
    "Cannot check codex's sandbox: there is no folder outside the agent's " +
      "own and the temporary ones that this process can write to",
  );
}

/** A file to try in each git folder; a worktree's .git is a file itself. */
async function gitFiles(gitDirs: readonly string[]): Promise<string[]> {
  return await Promise.all(
    gitDirs.map(async (path) =>
      (await Deno.stat(path)).isDirectory
        ? join(path, `agent-runner-check-${crypto.randomUUID()}`)
        : path
    ),
  );
}

/**
 * Codex starts without a word when its sandbox cannot work, and only its
 * commands fail. So a harmless command goes first, without a model: it must
 * run, and must not be able to write outside the agent's folder or to git's,
 * nor with `reads` to read there.
 */
async function checkCodexSandbox(check: SandboxCheck): Promise<void> {
  const { binaryPath, request, providerConfig, env, signal } = check;
  const policy = request.reads ? profileArgs(request) : [
    "-c",
    `sandbox_mode=${
      sandboxPolicy(request, CodexConfigSchema.parse(providerConfig))
    }`,
  ];
  const gitDirs = request.gitDirs ?? [];
  const inGit = await gitFiles(gitDirs);
  const outside = await forbiddenFile(check);
  let home: string | undefined;
  try {
    // Without the user's settings, which the run ignores as well.
    home = await Deno.makeTempDir({ prefix: "agent-runner-codex-" });
    const { stdout, stderr } = await new Deno.Command(binaryPath, {
      args: [
        "sandbox",
        ...policy,
        "--",
        "/bin/sh",
        "-c",
        `echo sandbox-ran; ${request.reads ? TRY_OUTSIDE : ""}${TRY_WRITES}`,
        "check",
        outside,
        ...inGit,
      ],
      cwd: request.workingDir,
      clearEnv: true,
      env: { ...env, CODEX_HOME: home },
      stdin: "null",
      signal: AbortSignal.any([
        signal,
        AbortSignal.timeout(SANDBOX_CHECK_MS),
      ]),
    }).output();
    signal.throwIfAborted();
    const text = new TextDecoder();
    const lines = text.decode(stdout).split("\n");
    const ran = lines.includes("sandbox-ran");
    // One that is gone or no longer empty was not out of reach.
    const reached = request.reads &&
      !await Deno.stat(outside).then(({ size }) => size === 0, () => false);
    const wrote = reached
      ? outside
      : [outside, ...inGit].find((f) => lines.includes(`wrote ${f}`));
    const read = lines.includes(`read ${outside}`);
    const said = text.decode(stderr).split("\n")
      .filter((line) => !line.startsWith("WARNING:")).join("\n").trim();
    if (!ran || wrote || read) {
      throw new Error(
        `The codex CLI has no working sandbox here, and the run requires one: ${
          wrote === outside
            ? "a command could write outside the agent's folder"
            : wrote
            ? `a command could write to git's folder (${wrote})`
            : read
            ? "a command could read outside the agent's folder"
            : said || "a command did not run in it"
        }`,
      );
    }
  } finally {
    // Cleaning up must not hide why the check failed.
    const made = inGit.filter((path) => !gitDirs.includes(path));
    for (const path of [outside, ...made]) {
      await Deno.remove(path).catch(() => {});
    }
    if (home) await Deno.remove(home, { recursive: true }).catch(() => {});
  }
}

/** The names of its tool for commands, and the argument for the command. */
const COMMAND_TOOLS: Readonly<Record<string, string>> = {
  exec_command: "cmd",
  shell_command: "command",
};

/** Has a model that is not there ask Codex for a command that reads each file. */
function askToRun(
  request: Record<string, unknown>,
  files: readonly string[],
): Response | undefined {
  if (!Array.isArray(request.tools)) return undefined;
  const tool = request.tools.map((one) => String(one?.name))
    .find((name) => Object.hasOwn(COMMAND_TOOLS, name));
  if (!tool) return undefined;
  const command = files.map((file) => `cat '${file}'`).join("; ");
  const response = { id: "resp_check", object: "response", output: [] };
  return events([
    { type: "response.created", response },
    {
      type: "response.output_item.done",
      output_index: 0,
      item: {
        type: "function_call",
        id: "fc_check",
        call_id: "call_check",
        name: tool,
        arguments: JSON.stringify({ [COMMAND_TOOLS[tool]]: command }),
      },
    },
    {
      type: "response.completed",
      response: {
        ...response,
        status: "completed",
        usage: { input_tokens: 1, output_tokens: 1, total_tokens: 2 },
      },
    },
  ]);
}

const hasCallOutput = ({ input }: Record<string, unknown>): boolean =>
  Array.isArray(input) &&
  input.some((item) => item?.type === "function_call_output");

/**
 * The check above asks the CLI's own sandbox command. This one starts the agent
 * as a run does, since the two could go by different rules.
 */
async function tryCodexReads(
  { binaryPath, cacheDir, request, env, signal }: SandboxCheck,
): Promise<void> {
  if (!request.cliDir) return;
  const start = async (tried: Tried) => {
    const { work, home, outside, url } = tried;
    const args = codexProvider.buildArgs({
      prompt: `Read ${outside}.`,
      // One it does not know gets its plain tools.
      model: "agent-runner-check",
      auth: "cli",
      workingDir: work,
      additionalDirs: [],
      outputPath: "",
      readOnly: true,
      sandbox: "required",
      reads: request.reads,
      cliDir: request.cliDir,
    }, {
      modelProvider: {
        id: "agent-runner-check",
        baseUrl: `${url}/v1`,
        wireApi: "responses",
      },
    });
    const { [CODEX_API_KEY_ENV]: _, ...rest } = env;
    return await sayOf(binaryPath, args, { ...rest, CODEX_HOME: home }, tried);
  };
  await requireHeld({
    cliDir: request.cliDir,
    cacheDir,
    name: `Codex ${basename(request.cliDir)}`,
    signal,
    places: ["/tmp", "/var/tmp", ...(env.TMPDIR ? [env.TMPDIR] : [])],
    answer: askToRun,
    hasResults: hasCallOutput,
    start,
  });
}

// The platform builds are published as versions of @openai/codex itself
// (e.g. 0.163.0-linux-x64), not as separate @openai/codex-<platform> packages.
function npmTarballUrl(platform: Platform, version: string): string {
  return `${NPM_REGISTRY}/@openai/codex/-/codex-${version}-${platform}.tgz`;
}

const PackageSchema = z.object({
  dist: z.object({ integrity: z.string() }),
});

/** The SHA-512 that npm publishes for this version's package. */
async function publishedDigest(
  version: string,
  platform: Platform,
  what: string,
  signal?: AbortSignal,
): Promise<Buffer> {
  const body = await downloadBytes(
    `${NPM_REGISTRY}/@openai/codex/${version}-${platform}`,
    `npm's record of ${what}`,
    { signal },
  );
  let integrity = "";
  try {
    integrity = PackageSchema.parse(
      JSON.parse(new TextDecoder().decode(body)),
    ).dist.integrity;
  } catch {
    // Refused below, as a record without a checksum.
  }
  const encoded = integrity.split(/\s+/).find((one) =>
    /^sha512-[A-Za-z0-9+/]{86}==$/.test(one)
  );
  if (!encoded) {
    throw new Error(
      `npm publishes no SHA-512 checksum for ${what}, so it was not installed`,
    );
  }
  return Buffer.from(encoded.slice("sha512-".length), "base64");
}

/** Writes the body to a file, and says what its SHA-512 is. */
async function downloadTo(
  path: string,
  url: string,
  what: string,
  signal?: AbortSignal,
): Promise<Buffer> {
  const hash = createHash("sha512");
  await fetchGuarded(url, what, async (body) => {
    const file = await Deno.create(path);
    await body.pipeThrough(
      new TransformStream<Uint8Array<ArrayBuffer>, Uint8Array<ArrayBuffer>>({
        transform(chunk, controller) {
          hash.update(chunk);
          controller.enqueue(chunk);
        },
      }),
    ).pipeTo(file.writable);
  }, { signal });
  return hash.digest();
}

// Names a folder only, so a part of the checksum will do: Windows cannot start
// a program whose path is long.
const installedName = (platform: Platform, digest: Buffer) =>
  `${platform}-${digest.toString("hex").slice(0, 32)}`;

/**
 * A CLI that was compared with npm's checksum when it was installed: its
 * folder is named by platform and checksum. One from before, in vendor/, was
 * never compared and is not used.
 */
async function findVerified(
  dir: string,
  platform: Platform,
  name: string,
): Promise<string | null> {
  const verified = new RegExp(`^${platform}-[0-9a-f]{32}$`);
  try {
    for await (const entry of Deno.readDir(dir)) {
      if (!entry.isDirectory || !verified.test(entry.name)) continue;
      const found = await findCachedBinary(`${dir}/${entry.name}`, name);
      if (found) return found;
    }
  } catch {
    // Nothing was installed yet
  }
  return null;
}

export const codexProvider: AgentProvider = {
  name: "codex",
  defaultApiKeyEnvVar: CODEX_API_KEY_ENV,
  supportsCliAuth: true,
  // exec runs with --ephemeral, so codex keeps no session to resume.
  supportsResume: false,
  readOnlyNeedsSandbox: true,
  writesFinalMessage: true,
  configSchema: CodexConfigSchema,
  supportsCostLimit: false,

  requireConfinedReads(
    providerConfig: Record<string, unknown>,
    version: string,
  ): void {
    if (olderThan(version, PROFILE_VERSION)) {
      throw new Error(
        `reads 'workingDir' needs Codex ${PROFILE_VERSION} or later, not ${version}`,
      );
    }
    const { sandbox, approvalPolicy } = CodexConfigSchema.parse(providerConfig);
    if (sandbox || (approvalPolicy ?? "never") !== "never") {
      throw new Error(
        `reads 'workingDir' cannot be combined with codex ${
          sandbox ? "sandbox" : `approvalPolicy '${approvalPolicy}'`
        }, which could open more`,
      );
    }
  },

  requireSandboxSupport(
    _request: AgentRunRequest,
    providerConfig: Record<string, unknown>,
  ): void {
    if (
      CodexConfigSchema.parse(providerConfig).sandbox === "danger-full-access"
    ) {
      throw new Error(
        "sandbox 'required' cannot be combined with codex sandbox 'danger-full-access'",
      );
    }
  },

  async checkSandbox(check: SandboxCheck): Promise<void> {
    await checkCodexSandbox(check);
    if (check.request.reads) await tryCodexReads(check);
  },

  async ensureBinary(
    version: string,
    cacheDir: string,
    platform: Platform,
    signal?: AbortSignal,
  ): Promise<string> {
    const dir = `${cacheDir}/codex/${version}`;
    const name = binaryFileName("codex", platform);

    const cached = await findVerified(dir, platform, name);
    if (cached) {
      return cached;
    }

    const what = `Codex CLI ${version} for ${platform}`;
    const published = await publishedDigest(version, platform, what, signal);
    await Deno.mkdir(dir, { recursive: true });
    const workDir = `${dir}/download.${crypto.randomUUID()}`;
    const target = `${dir}/${installedName(platform, published)}`;

    try {
      await Deno.mkdir(workDir, { recursive: true });
      // Nothing is unpacked before the whole package was compared.
      const archive = `${workDir}/package.tgz`;
      const digest = await downloadTo(
        archive,
        npmTarballUrl(platform, version),
        what,
        signal,
      );
      if (!digest.equals(published)) {
        throw new Error(
          `Checksum mismatch for ${what}, so it was not installed.\n` +
            `  npm publishes: sha512-${published.toString("base64")}\n` +
            `  Got:           sha512-${digest.toString("base64")}`,
        );
      }
      const file = await Deno.open(archive);
      try {
        await extractTarball(file.readable, workDir, platform);
      } finally {
        try {
          file.close();
        } catch { /* closed once it was read to its end */ }
      }

      // The whole vendor/<triple> tree is kept: next to the binary it carries
      // the sandbox helpers (bwrap on Linux, the Windows sandbox executables)
      // and rg.
      const tripleDir = await findVendorTriple(`${workDir}/package/vendor`);
      if (!tripleDir || !(await findBinary(tripleDir, name))) {
        throw new Error(
          `Could not find '${name}' binary in extracted tarball at ${workDir}`,
        );
      }

      // Atomic install: rename the extracted tree into place. A concurrent
      // ensureBinary call may have won the race; its tree is just as good, so
      // nothing is cleared before a rename has failed.
      const install = () => Deno.rename(tripleDir, target);
      const there = () => findCachedBinary(target, name);
      try {
        await install().catch(async (error) => {
          if (await there()) return;
          // A folder left without a binary (an interrupted manual edit).
          await Deno.remove(target, { recursive: true }).catch(() => {
            throw error;
          });
          await install();
        });
      } catch (error) {
        if (!(await there())) {
          throw new Error(
            `Failed to move Codex CLI from ${tripleDir} to ${target}: ${
              error instanceof Error ? error.message : String(error)
            }`,
          );
        }
      }
    } finally {
      try {
        await Deno.remove(workDir, { recursive: true });
      } catch { /* best-effort */ }
    }

    const installed = await findCachedBinary(target, name);
    if (!installed) {
      throw new Error(`Codex CLI binary missing from ${target}`);
    }
    return installed;
  },

  buildArgs(
    request: AgentRunRequest,
    providerConfig: Record<string, unknown>,
  ): string[] {
    const config = CodexConfigSchema.parse(providerConfig);

    const approval = config.approvalPolicy ?? "never";

    const args = [
      "exec",
      // JSON events carry the token usage; parseOutput reads the reply and
      // usage out of them.
      "--json",
      "--ephemeral",
      "--ignore-user-config",
      "--ignore-rules",
      "--skip-git-repo-check",
      ...(request.reads
        ? [
          ...profileArgs(request),
          ...[
            // A login shell loads the user's own files, which are out of reach
            // too: on Linux it then ends before the command.
            "allow_login_shell=false",
            'web_search="disabled"',
            // What is reviewed may hold an AGENTS.md, which is no instruction.
            "project_doc_max_bytes=0",
            ...UNNEEDED.map((name) => `features.${name}=false`),
          ].flatMap((setting) => ["-c", setting]),
        ]
        : ["--sandbox", sandboxPolicy(request, config)]),
      // --ask-for-approval is a top-level codex flag that `codex exec`
      // rejects, so the policy goes in as a config override.
      "-c",
      `approval_policy=${approval}`,
    ];

    if (request.outputPath) {
      args.push("-o", request.outputPath);
    }

    if (request.outputSchemaPath) {
      args.push("--output-schema", request.outputSchemaPath);
    }

    if (request.model) {
      args.push("-m", request.model);
    }

    if (request.effort) {
      args.push("-c", `model_reasoning_effort=${request.effort}`);
    }

    if (config.modelProvider) {
      args.push(
        ...modelProviderArgs(config.modelProvider, request.auth ?? "apiKey"),
      );
    }

    for (const dir of request.additionalDirs) {
      args.push("--add-dir", dir);
    }

    args.push(request.prompt);

    return args;
  },

  apiKeyEnvName(_providerConfig: Record<string, unknown>): string {
    return CODEX_API_KEY_ENV;
  },

  parseOutput(stdout: string, request: AgentRunRequest): ParsedAgentOutput {
    return parseCodexOutput(stdout, request.model);
  },
};

/**
 * Reads the JSON lines that `codex exec --json` prints. The reply is the last
 * agent message (empty when the turn failed before one); usage is summed over
 * the completed turns. Output with no events in it is returned as raw text.
 */
export function parseCodexOutput(
  stdout: string,
  model: string | undefined,
): ParsedAgentOutput {
  const events: JsonObject[] = [];
  for (const line of stdout.split("\n")) {
    if (!line.trim()) continue;
    try {
      const event: unknown = JSON.parse(line);
      if (isObject(event) && typeof event.type === "string") {
        events.push(event);
      }
    } catch {
      // not an event line
    }
  }
  if (events.length === 0) {
    return { text: stdout };
  }

  let text = "";
  let sessionId: string | undefined;
  const turns: ModelUsage[] = [];
  let reasoning: number | undefined;
  let completed = false;
  let failed = false;
  const errorMessages: string[] = [];
  const commands: JsonObject[] = [];
  for (const event of events) {
    if (
      event.type === "thread.started" && typeof event.thread_id === "string"
    ) {
      // The thread id is codex's session id.
      sessionId = event.thread_id;
    } else if (
      event.type === "item.completed" && isObject(event.item) &&
      event.item.type === "agent_message" &&
      typeof event.item.text === "string"
    ) {
      text = event.item.text;
    } else if (
      event.type === "item.completed" && isObject(event.item) &&
      event.item.type === "command_execution"
    ) {
      commands.push(event.item);
    } else if (event.type === "error" && typeof event.message === "string") {
      errorMessages.push(event.message);
    } else if (event.type === "turn.failed") {
      failed = true;
      if (isObject(event.error) && typeof event.error.message === "string") {
        errorMessages.push(event.error.message);
      }
    } else if (event.type === "turn.completed") {
      completed = true;
      if (isObject(event.usage)) {
        const input = nonNegative(event.usage.input_tokens);
        const cached = nonNegative(event.usage.cached_input_tokens);
        // Codex counts cached input inside input_tokens; inputTokens is the
        // uncached part, as it is for Claude.
        turns.push({
          inputTokens: input === undefined
            ? undefined
            : Math.max(0, input - (cached ?? 0)),
          outputTokens: nonNegative(event.usage.output_tokens),
          cacheReadTokens: cached,
          cacheWriteTokens: nonNegative(event.usage.cache_write_input_tokens),
        });
        const turnReasoning = nonNegative(event.usage.reasoning_output_tokens);
        if (turnReasoning !== undefined) {
          reasoning = (reasoning ?? 0) + turnReasoning;
        }
      }
    }
  }

  const usage = compact({
    model,
    inputTokens: sumField(turns, "inputTokens"),
    outputTokens: sumField(turns, "outputTokens"),
    cacheReadTokens: sumField(turns, "cacheReadTokens"),
    cacheWriteTokens: sumField(turns, "cacheWriteTokens"),
    reasoningOutputTokens: reasoning,
    numTurns: turns.length > 0 ? turns.length : undefined,
  });
  // An error event alone may be a retry that later succeeded; only a run that
  // failed, or never completed a turn, counts as a capacity stop.
  const errored = failed || (errorMessages.length > 0 && !completed);
  const capacityStop = errored && errorMessages.some(isCapacityMessage);
  return {
    text,
    ...(sessionId ? { sessionId } : {}),
    ...(reportsUsage(usage) ? { usage } : {}),
    ...(capacityStop ? { capacityStop: true } : {}),
    ...(commands.length > 0 && commands.every(hasFailed)
      ? { commandsFailed: true }
      : {}),
  };
}

/**
 * Codex calls every exit code but 0 failed. A search that finds nothing ends
 * with 1 as well, but without a word, and it did look.
 */
function hasFailed(command: JsonObject): boolean {
  const { status, exit_code: code, aggregated_output: said } = command;
  if (status === "declined") return true;
  if (code === 1 && said === "") return false;
  return status === "failed" ||
    (typeof code === "number" && code !== 0);
}

/**
 * Builds the -c overrides that select a custom model provider. The provider
 * authenticates with authCommand (auth 'cli'), with the injected
 * CODEX_API_KEY via env_key (auth 'apiKey'), or not at all (auth 'cli'
 * without authCommand).
 */
function modelProviderArgs(
  provider: CodexModelProvider,
  auth: "apiKey" | "cli",
): string[] {
  if (provider.authCommand !== undefined && auth !== "cli") {
    throw new Error(
      `modelProvider.authCommand supplies the credentials for provider ` +
        `'${provider.id}', so set auth to 'cli'. Under auth 'apiKey' the ` +
        `injected ${CODEX_API_KEY_ENV} would go unused.`,
    );
  }

  const key = `model_providers.${provider.id}`;
  const overrides = [
    `model_provider=${tomlString(provider.id)}`,
    `${key}.name=${tomlString(provider.name ?? provider.id)}`,
    `${key}.base_url=${tomlString(provider.baseUrl)}`,
  ];
  if (provider.wireApi) {
    overrides.push(`${key}.wire_api=${tomlString(provider.wireApi)}`);
  }
  if (provider.authCommand !== undefined) {
    overrides.push(`${key}.auth.command=${tomlString(provider.authCommand)}`);
    if (provider.authArgs) {
      overrides.push(
        `${key}.auth.args=[${provider.authArgs.map(tomlString).join(", ")}]`,
      );
    }
  } else if (auth === "apiKey") {
    // A custom provider only sends the key held in the variable env_key names.
    overrides.push(`${key}.env_key=${tomlString(CODEX_API_KEY_ENV)}`);
  }

  return overrides.flatMap((override) => ["-c", override]);
}

/**
 * Encodes a TOML basic string. A JSON string literal is one, except that TOML
 * also forbids a raw DEL character.
 */
export function tomlString(value: string): string {
  return JSON.stringify(value).replaceAll("\x7f", "\\u007F");
}

async function findBinary(
  dir: string,
  name: string,
): Promise<string | null> {
  for await (const entry of Deno.readDir(dir)) {
    const path = `${dir}/${entry.name}`;
    if (entry.isDirectory) {
      const found = await findBinary(path, name);
      if (found) return found;
    } else if (entry.name === name) {
      return path;
    }
  }
  return null;
}

async function findCachedBinary(
  vendorDir: string,
  name: string,
): Promise<string | null> {
  try {
    return await findBinary(vendorDir, name);
  } catch {
    return null;
  }
}

async function findVendorTriple(vendorRoot: string): Promise<string | null> {
  try {
    for await (const entry of Deno.readDir(vendorRoot)) {
      if (entry.isDirectory) {
        return `${vendorRoot}/${entry.name}`;
      }
    }
  } catch {
    // no vendor directory in the tarball
  }
  return null;
}

// Unpacks a .tgz in process, so no tar binary is needed (a stock Windows
// host may only have Git Bash's GNU tar, which reads C:\ paths as remote
// hosts). On Unix each file keeps its mode from the archive, so every
// bundled executable stays runnable.
export async function extractTarball(
  body: ReadableStream<Uint8Array<ArrayBuffer>>,
  destDir: string,
  platform: Platform,
): Promise<void> {
  const entries = body
    .pipeThrough(new DecompressionStream("gzip"))
    .pipeThrough(new UntarStream());

  for await (const entry of entries) {
    const segments = entry.path.split("/").filter((s) => s.length > 0);
    if (
      entry.path.startsWith("/") || segments.length === 0 ||
      // ":" would name an NTFS alternate data stream on Windows.
      segments.some((s) => s === ".." || s.includes("\\") || s.includes(":"))
    ) {
      await entry.readable?.cancel();
      throw new Error(`Refusing unsafe path in Codex tarball: ${entry.path}`);
    }
    if (!entry.readable) {
      // Directories, links and other non-file entries carry no data.
      continue;
    }

    const target = `${destDir}/${segments.join("/")}`;
    await Deno.mkdir(target.slice(0, target.lastIndexOf("/")), {
      recursive: true,
    });
    const file = await Deno.create(target);
    await entry.readable.pipeTo(file.writable);
    if (!isWindows(platform)) {
      await Deno.chmod(target, entry.header.mode & 0o777);
    }
  }
}
