// Copyright (C) 2026 Elder Swamp Club, Inc.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program.  If not, see <https://www.gnu.org/licenses/>.
import { fromFileUrl, join } from "jsr:@std/path@1.1.4";

const HERE = fromFileUrl(new URL("../", import.meta.url));

/** made up; only its vault may ever hold it */
export const KEY = "made-up-key-Zq7";

/** a datastore extension of this repository, such as S3 on an emulator */
export interface Datastore {
  readonly type: string;
  /** the extension's folder in this repository */
  readonly source: string;
  readonly config: Readonly<Record<string, unknown>>;
}

/** a test that runs on it has it from here, as JSON, and otherwise uses a folder */
export const testDatastore = (): Datastore | undefined =>
  JSON.parse(Deno.env.get("AI_AGENT_TEST_DATASTORE") ?? "null") ?? undefined;

/** a folder in the test's own repo, in either of swamp's formats */
export interface Folder {
  readonly folder: string;
  readonly format: 2 | 3;
}

export interface Result {
  readonly ok: boolean;
  readonly output: string;
}

type Env = Record<string, string>;

/** verify-build runs these inside a swamp workflow, whose variables name another repo */
function environment(): Env {
  const kept = Object.entries(Deno.env.toObject()).filter(([name]) =>
    (!name.startsWith("SWAMP_") || name === "SWAMP_HOME") &&
    !/^(ANTHROPIC|OPENAI|VERCEL|AI_GATEWAY)(_|$)|_PROXY$/i.test(name)
  );
  return {
    ...Object.fromEntries(kept),
    NO_COLOR: "1",
    SWAMP_NO_TELEMETRY: "1",
    SWAMP_NO_UPDATE_CHECK: "1",
  };
}

export async function until(
  what: string,
  done: () => boolean | Promise<boolean>,
  seconds = 60,
): Promise<void> {
  const end = Date.now() + seconds * 1000;
  while (!await done()) {
    if (Date.now() > end) throw new Error(`Timed out: ${what}`);
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
}

/** a behavior that hands out what it was made with, and one that only claims to read */
const PROBE = `import { z } from "npm:zod@4.6.7";
const found = {
  description: "What was found",
  schema: z.object({ host: z.string(), mark: z.string() }),
  lifetime: "1d",
  garbageCollection: 5,
};
export const behavior = {
  type: "@probe/web",
  version: "2026.12.29.1",
  globalArguments: z.object({ mark: z.string() }),
  resources: { found },
  methods: {
    look_up: {
      description: "Looks a host up.",
      kind: "read",
      arguments: z.object({ host: z.string() }),
      execute: async ({ host }, context) => ({
        dataHandles: [
          await context.writeResource("found", "found-main", {
            host,
            mark: context.globalArgs.mark,
          }),
        ],
      }),
    },
  },
};
`;

export type Values = Record<string, unknown>;

const flags = (flag: string, values: Values) =>
  Object.entries(values).flatMap(([name, value]) => [
    flag,
    typeof value === "string"
      ? `${name}=${value}`
      : `${name}:json=${JSON.stringify(value)}`,
  ]);

/** how somebody reaches a repo: straight, or through a serve with their token */
export class Access {
  constructor(
    readonly dir: string,
    readonly through: readonly string[] = [],
    readonly turn: () => Promise<void> = () => Promise.resolve(),
    readonly env: Env = {},
  ) {}

  /** the same, on a machine that also has these variables */
  having(env: Env): Access {
    return new Access(this.dir, this.through, this.turn, env);
  }

  async start(...args: string[]): Promise<Deno.ChildProcess> {
    await this.turn();
    return new Deno.Command("swamp", {
      args: [...args, ...this.through],
      cwd: this.dir,
      env: { ...environment(), ...this.env },
      clearEnv: true,
      stdin: "null",
      stdout: "piped",
      stderr: "piped",
    }).spawn();
  }

  async swamp(...args: string[]): Promise<Result> {
    const run = await this.start(...args);
    const { success, stdout, stderr } = await run.output();
    const text = new TextDecoder();
    const output = `${text.decode(stdout)}\n${text.decode(stderr)}`;
    // or it would pass for somebody who may not see a thing
    if (output.includes("Rate-limited by server")) {
      throw new Error("serve refused the connection: too many in a minute");
    }
    return { ok: success, output };
  }

  async must(...args: string[]): Promise<string> {
    const { ok, output } = await this.swamp(...args);
    if (!ok) throw new Error(`swamp ${args.join(" ")} failed:\n${output}`);
    return output;
  }

  create(type: string, name: string, settings: Values): Promise<string> {
    const given = flags("--global-arg", settings);
    return this.must("behavior", "create", type, name, ...given);
  }

  run(behavior: string, method: string, input: Values): Promise<Result> {
    const given = flags("--input", input);
    return this.swamp("behavior", "run", behavior, method, ...given);
  }

  ask(agent: string, question: string, more: Values = {}): Promise<Result> {
    return this.run(agent, "ask", { question, ...more });
  }
}

export const idIn = ({ output }: Result): string => {
  const id = output.match(/answer-[0-9a-f-]{36}/)?.[0];
  if (id === undefined) throw new Error(`No answer in:\n${output}`);
  return id;
};

/** runs swamp with this as its input */
export async function feed(
  dir: string,
  text: string,
  ...args: string[]
): Promise<void> {
  const process = new Deno.Command("swamp", {
    args,
    cwd: dir,
    env: environment(),
    clearEnv: true,
    stdin: "piped",
    stdout: "null",
    stderr: "null",
  }).spawn();
  const writer = process.stdin.getWriter();
  await writer.write(new TextEncoder().encode(text));
  await writer.close();
  if (!(await process.status).success) {
    throw new Error(`swamp ${args.join(" ")} failed`);
  }
}

/** the README's workflow, as it stands there but for the agent's name */
export async function readmeWorkflow(
  repo: Access,
  name: string,
  agent: string,
): Promise<void> {
  const readme = await Deno.readTextFile(join(HERE, "README.md"));
  const jobs = readme.match(/^```yaml\n(jobs:\n[\s\S]*?)^```$/m)?.[1];
  if (jobs === undefined) throw new Error("The README has no workflow");
  await workflow(
    repo,
    name,
    jobs.replace("behavior: helper", `behavior: ${agent}`),
  );
}

/** a workflow with these jobs */
export async function workflow(
  repo: Access,
  name: string,
  jobs: string,
): Promise<void> {
  const { path } = JSON.parse(
    await repo.must("workflow", "create", name, "--json"),
  );
  const made = await Deno.readTextFile(path);
  const edited = made.replace(
    /^jobs:\n[\s\S]*?(?=^version:)/m,
    () => jobs,
  );
  // written by swamp, which is what brings it to a shared datastore
  await feed(repo.dir, edited, "workflow", "edit", name);
}

/** a workflow's runs so far, the latest first, as the admin sees them */
export async function runsOf(boss: Access, name: string) {
  const { ok, output } = await boss.swamp(
    ...["workflow", "history", "search", name, "--json"],
  );
  if (!ok) throw new Error(output);
  const found = JSON.parse(output.match(/[[{][^]*[\]}]/)![0]);
  return found.results as {
    runId: string;
    status: string;
    triggerSource?: string;
    failureReason?: string;
  }[];
}

/** an answer's form that the README's workflow can use */
export const HOST_ANSWER = {
  type: "object",
  properties: { host: { type: "string" } },
  required: ["host"],
  additionalProperties: false,
};

/** the temporary repo of a test, with this extension's own files in it */
export async function withRepo(
  test: (repo: Access) => Promise<void>,
  datastore?: Datastore | Folder,
): Promise<void> {
  const dir = await Deno.makeTempDir({ prefix: "ai-agent-it-" });
  try {
    const repo = new Access(await Deno.realPath(dir));
    await repo.must("repo", "init", "--tool", "none");
    if (datastore !== undefined && "folder" in datastore) {
      const { folder, format } = datastore;
      await repo.must(
        ...["datastore", "setup", "filesystem", "--format", String(format)],
        ...["--path", join(repo.dir, folder)],
      );
    } else if (datastore !== undefined) {
      const { source, type, config } = datastore;
      await repo.must("extension", "source", "add", join(HERE, "..", source));
      const own = { ...config, prefix: `ai-agent-${crypto.randomUUID()}` };
      await repo.must(
        ...["datastore", "setup", "extension", type, "--format", "3"],
        ...["--config", JSON.stringify(own)],
      );
      // so that a second serve finds the behaviors too
      await repo.must("datastore", "config", "migrate");
    }
    const to = join(repo.dir, "extensions/behaviors");
    await copy(join(HERE, "extensions/behaviors"), to);
    await Deno.writeTextFile(join(to, "probe.ts"), PROBE);
    await feed(repo.dir, KEY, "vault", "put", "default", "anthropic-key");
    await test(repo);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
}

/** the README's own grants */
export async function readmeGrants(): Promise<string[][]> {
  const readme = await Deno.readTextFile(
    new URL("../README.md", import.meta.url),
  );
  const lines = readme.match(/^swamp access grant create .*$/gm) ?? [];
  if (lines.length !== 6) throw new Error(`${lines.length} grants`);
  return lines.map((line) => line.replaceAll("'", "").split(" ").slice(1));
}

/** puts the chat app, as it was last built, in a test's repo and turns it on */
export async function withApp(repo: Access): Promise<void> {
  const app = "extensions/apps/agent-chat";
  await Deno.mkdir(join(repo.dir, app), { recursive: true });
  await Deno.copyFile(
    join(HERE, app, "app.yaml"),
    join(repo.dir, app, "app.yaml"),
  );
  await copy(join(HERE, app, "dist"), join(repo.dir, app, "dist"));
  await repo.must("app", "approve", "@swamp/agent-chat", "--yes");
}

/** without the tests, which hold a made-up key of their own */
async function copy(from: string, to: string): Promise<void> {
  await Deno.mkdir(to, { recursive: true });
  for await (const { name, isDirectory } of Deno.readDir(from)) {
    if (isDirectory) {
      if (name !== "testdata") await copy(join(from, name), join(to, name));
    } else if (!name.endsWith("_test.ts")) {
      await Deno.copyFile(join(from, name), join(to, name));
    }
  }
}

/** the files under a folder that hold any of these */
export async function filesWith(
  dir: string,
  ...words: string[]
): Promise<string[]> {
  const { stdout } = await new Deno.Command("grep", {
    args: ["-rlaF", ...words.flatMap((word) => ["-e", word]), dir],
    stderr: "null",
  }).output();
  return new TextDecoder().decode(stdout).split("\n").filter(Boolean);
}

/** serve takes 50 connections a minute from one address */
function turns(most = 45, windowMs = 61_000): () => Promise<void> {
  const taken: number[] = [];
  let last = Promise.resolve();
  return () =>
    last = last.then(async () => {
      const wait = (taken.at(-most) ?? -Infinity) + windowMs - Date.now();
      if (wait > 0) await new Promise((resolve) => setTimeout(resolve, wait));
      taken.push(Date.now());
    });
}

export interface Serve {
  readonly url: string;
  as(who: string): Access;
}

/** the run an agent is doing now, as an admin sees it */
export async function runOf(
  { url }: Serve,
  admin: string,
  agent: string,
): Promise<string> {
  const response = await fetch(`${url}/api/v1/health/stream`, {
    headers: { authorization: `Bearer ${admin}` },
  });
  let text = "";
  for await (
    const part of response.body!.pipeThrough(new TextDecoderStream())
  ) {
    text += part;
    if (text.includes("\n\n")) break;
  }
  const { activeRuns } = JSON.parse(text.match(/^data: ?(.*)$/m)?.[1] ?? "{}");
  const run = activeRuns?.find((run: { resourceName: string }) =>
    run.resourceName === agent
  );
  if (run === undefined) throw new Error(`No run of ${agent}: ${text}`);
  return run.runId;
}

/** all that somebody is sent who follows this run: what it did so far, or a refusal */
export async function follow(
  { url }: Serve,
  token: string,
  runId: string,
): Promise<string> {
  const socket = new WebSocket(url.replace("http", "ws"), [`bearer.${token}`]);
  const sent: string[] = [];
  socket.onopen = () =>
    socket.send(JSON.stringify({
      type: "run.attach",
      id: "follow",
      payload: { runId },
    }));
  socket.onmessage = ({ data }) => sent.push(data);
  try {
    await until("an answer to following", () => sent.length > 0);
    // what the run did so far is sent at once
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return sent.join("\n");
  } finally {
    socket.close();
  }
}

/** tokens for these people, made before any serve starts */
export async function tokensFor(
  repo: Access,
  people: readonly string[],
): Promise<ReadonlyMap<string, string>> {
  const tokens = new Map<string, string>();
  for (const who of people) {
    const token = ["access", "token"];
    await repo.must(...token, "mint", who, "--principal", `user:${who}`);
    const shown = await repo.must(...token, "reveal", who, "--json");
    const secret = shown.match(new RegExp(`${who}\\.[\\w-]+`))?.[0];
    if (secret === undefined) throw new Error(`No token for ${who}`);
    tokens.set(who, secret);
  }
  return tokens;
}

function freePort(): number {
  const listener = Deno.listen({ hostname: "127.0.0.1", port: 0 });
  const { port } = listener.addr;
  listener.close();
  return port;
}

/** serves a repo with sign-in on. `boss` is its admin; `claimed` is the first node of a team */
export async function withServe(
  { dir }: Access,
  tokens: ReadonlyMap<string, string>,
  test: (serve: Serve) => Promise<void>,
  { claimed, dashboard = false }: { claimed?: string; dashboard?: boolean } =
    {},
): Promise<void> {
  const port = freePort();
  const origin = `http://127.0.0.1:${port}`;
  const process = new Deno.Command("sh", {
    args: [
      ...["-c", 'exec "$@" >"serve-$0.log" 2>&1', String(port)],
      ...["swamp", "serve", "--host", "127.0.0.1", "--port", String(port)],
      ...["--auth-mode", "token", "--admins", "user:boss"],
      ...["--address", claimed ?? origin, "--advertise-address", origin],
      ...(dashboard ? ["--dashboard"] : []),
    ],
    cwd: dir,
    env: environment(),
    clearEnv: true,
    stdin: "null",
  }).spawn();
  let ended = false;
  process.status.then(() => ended = true);
  try {
    try {
      await until("serve is ready", () => {
        if (ended) throw new Error("serve ended");
        return fetch(`${origin}/ready`).then(async (response) => {
          await response.body?.cancel();
          return response.ok;
        }, () => false);
      }, 90);
    } catch (error) {
      const log = await Deno.readTextFile(join(dir, `serve-${port}.log`));
      throw new Error(`${(error as Error).message}:\n${log.slice(-4000)}`);
    }
    const turn = turns();
    await test({
      url: origin,
      as: (who) =>
        new Access(dir, [
          ...["--server", `ws://127.0.0.1:${port}`],
          ...["--token", tokens.get(who) ?? ""],
        ], turn),
    });
  } finally {
    if (!ended) process.kill("SIGTERM");
    await process.status;
  }
}

/** another checkout of the same repo, for a second node; it takes the vault's key along */
export async function withCopy(
  repo: Access,
  test: (copy: Access) => Promise<void>,
): Promise<void> {
  const dir = await Deno.makeTempDir({ prefix: "ai-agent-it-" });
  try {
    const { success } = await new Deno.Command("sh", {
      args: [
        "-ec",
        `tar -cf - --exclude ./.swamp . | tar -xf - -C "$0"
         mkdir -p "$0/.swamp"
         cp -R .swamp/secrets "$0/.swamp/secrets"`,
        dir,
      ],
      cwd: repo.dir,
    }).output();
    if (!success) throw new Error("the repo could not be copied");
    await test(new Access(await Deno.realPath(dir)));
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
}

export interface Use {
  readonly tool: string;
  readonly input: unknown;
}

export type Say = string | readonly Use[] | "HANG";

export interface Asked {
  /** the whole request, as it was sent */
  readonly text: string;
  /** whoever sent it has gone away */
  gone: boolean;
}

const SPACE = new TextEncoder().encode(" ");

/** a price list, and a model that does what a question's script says */
export class Model implements AsyncDisposable {
  readonly #server: Deno.HttpServer<Deno.NetAddr>;
  readonly #stop = new AbortController();
  readonly asked: Asked[] = [];

  /** `script` gets the question, and how many times it was asked something in it */
  constructor(
    script: (question: string, turn: number) => Say | Promise<Say>,
  ) {
    this.#server = Deno.serve(
      { port: 0, hostname: "127.0.0.1", onListen: () => {} },
      async (request) => {
        const { pathname } = new URL(request.url);
        if (pathname === "/list") return Response.json(LIST);
        if (pathname.endsWith("/count_tokens")) {
          return Response.json({ input_tokens: 500 });
        }
        const text = await request.text();
        const asked = { text, gone: false };
        this.asked.push(asked);

        const { messages } = JSON.parse(text) as {
          messages: { role: string; content: { text?: string }[] }[];
        };
        const turn = messages.filter(({ role }) => role === "assistant").length;
        const question = messages[0].content.map(({ text }) => text).join("\n");
        const say = await script(question, turn);
        if (say === "HANG") {
          // spaces may lead a JSON reply, and one that can't be sent shows that nobody is there
          let beat: ReturnType<typeof setInterval> | undefined;
          return new Response(
            new ReadableStream({
              start: (reply) => {
                beat = setInterval(() => reply.enqueue(SPACE), 200);
                this.#stop.signal.addEventListener("abort", () => {
                  clearInterval(beat);
                  if (!asked.gone) reply.close();
                });
              },
              cancel: () => {
                clearInterval(beat);
                asked.gone = true;
              },
            }),
            { headers: { "content-type": "application/json" } },
          );
        }
        return Response.json({
          type: "message",
          id: "msg",
          role: "assistant",
          model: "claude-test-1",
          content: typeof say === "string"
            ? [{ type: "text", text: say }]
            : say.map(({ tool, input }, index) => ({
              type: "tool_use",
              id: `t${turn}-${index}`,
              name: tool,
              input,
            })),
          stop_reason: typeof say === "string" ? "end_turn" : "tool_use",
          usage: {
            input_tokens: 500,
            output_tokens: 20,
            inference_geo: "global",
          },
        });
      },
    );
  }

  get url(): string {
    return `http://127.0.0.1:${this.#server.addr.port}`;
  }

  /** an agent's settings for this model */
  settings(over: Values = {}): Values {
    return {
      "model.provider": "anthropic",
      "model.id": "claude-test-1",
      "model.apiKey": '${{ vault.get("default", "anthropic-key") }}',
      "model.baseURL": `${this.url}/v1`,
      "model.priceList": `${this.url}/list`,
      instructions: "Answer from what the tools return.",
      ...over,
    };
  }

  /** all that was sent for the questions that hold this */
  sentFor(question: string): string {
    return this.asked.filter(({ text }) => text.includes(question))
      .map(({ text }) => text).join("\n");
  }

  async [Symbol.asyncDispose](): Promise<void> {
    this.#stop.abort();
    await this.#server.shutdown();
  }
}

const LIST = {
  data: [{
    id: "anthropic/claude-test-1",
    type: "language",
    tags: ["tool-use"],
    max_tokens: 8000,
    pricing: { input: "0.000003", output: "0.000015" },
  }],
};
