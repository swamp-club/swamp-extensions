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

import { dirname, fromFileUrl, join } from "@std/path";
import { withFolder } from "../_shared/testing/outside_temporary.ts";

const FACTORY = fromFileUrl(new URL("../", import.meta.url));

/**
 * The environment for a swamp call. verify-build runs these tests inside a
 * swamp workflow, and its variables must not point this swamp at that repo.
 * SWAMP_HOME stays: it holds the runtime and caches, not a repo.
 */
function environment(dir: string): Record<string, string> {
  const env = Object.fromEntries(
    Object.entries(Deno.env.toObject()).filter(([name]) =>
      !name.startsWith("SWAMP_") || name === "SWAMP_HOME"
    ),
  );
  return {
    ...env,
    // So a test's agent is never the one that somebody uses here.
    XDG_CACHE_HOME: join(dir, ".cache"),
    NO_COLOR: "1",
    SWAMP_NO_TELEMETRY: "1",
    SWAMP_NO_UPDATE_CHECK: "1",
  };
}

/** A datastore that clones of a repo share, as `swamp datastore setup` takes it. */
export type Shared =
  | { readonly type: "filesystem"; readonly path: string }
  | {
    readonly type: string;
    /** The extension's folder in this repository. */
    readonly source: string;
    readonly config: Readonly<Record<string, unknown>>;
  };

export interface Result {
  readonly ok: boolean;
  readonly stdout: string;
  /** Standard output and errors together. */
  readonly output: string;
}

/** Reads files of a folder here, by name. */
export async function filesOf(
  folder: string,
  ...names: string[]
): Promise<Record<string, string>> {
  return Object.fromEntries(
    await Promise.all(
      names.map(async (name) => [
        name,
        await Deno.readTextFile(join(FACTORY, "integration", folder, name)),
      ]),
    ),
  );
}

/** A README's own extension files, by the name in their first line. */
export async function filesInReadme(
  readme = "README.md",
): Promise<Record<string, string>> {
  const text = await Deno.readTextFile(join(FACTORY, readme));
  const file = /^```ts\n\/\/ extensions\/models\/(\w+\.ts)\n([\s\S]*?)^```$/gm;
  return Object.fromEntries(
    [...text.matchAll(file)].map(([, name, source]) => [name, source]),
  );
}

/** Waits until `done`, and fails after a minute and a half, or `seconds`. */
export async function until(
  what: string,
  done: () => boolean | Promise<boolean>,
  seconds = 90,
): Promise<void> {
  const end = Date.now() + seconds * 1_000;
  while (!await done()) {
    if (Date.now() > end) throw new Error(`Timed out: ${what}`);
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
}

/** The process for `demo-*` items, and behaviors to use with it. */
export async function demo(): Promise<Record<string, string>> {
  const files = await filesOf(
    "process",
    "process.ts",
    "stages.ts",
    "tests.ts",
    "worker.ts",
    "crash.ts",
    "approval.ts",
    "oracle.ts",
    "classifier.ts",
  );
  // Another behavior type that saves the same record.
  const echo = files["tests.ts"].replace("@demo/tests", "@demo/echo");
  return { ...files, "echo.ts": echo };
}

/** A swamp repo in a temporary folder, with the ledgers and a process. */
export class Repo {
  private constructor(readonly dir: string) {}

  /**
   * Runs `test` in a new repo, and removes it afterwards. `files` are the
   * repo's own extensions, by name.
   */
  static async with(
    test: (repo: Repo) => Promise<void>,
    files?: Record<string, string>,
    datastore?: Shared,
  ): Promise<void> {
    // Its cache is in it, and the kit refuses one in a temporary folder.
    await withFolder((dir) => Repo.in(dir, test, files, datastore));
  }

  /** The same in a folder that is there, and stays. */
  static async in(
    dir: string,
    test: (repo: Repo) => Promise<void>,
    files?: Record<string, string>,
    datastore?: Shared,
  ): Promise<void> {
    const repo = new Repo(dir);
    await repo.#setUp(files ?? await demo(), datastore);
    await test(repo);
  }

  /**
   * Runs `test` in another checkout of this repo, as `git clone` makes it. Only
   * the vault's key and secrets come along besides, which a team hands on.
   */
  async clone(test: (repo: Repo) => Promise<void>): Promise<void> {
    // So a behavior that a workflow makes later is known in every clone.
    await this.must("datastore", "config", "migrate");
    const clone = new Repo(
      await Deno.makeTempDir({ dir: dirname(this.dir), prefix: "factory-it-" }),
    );
    try {
      await this.sh(
        `tar -cf - --exclude ./.swamp . | tar -xf - -C '${clone.dir}'
         mkdir -p '${clone.dir}/.swamp'
         cp -R .swamp/secrets '${clone.dir}/.swamp/secrets'`,
      );
      await test(clone);
    } finally {
      await Deno.remove(clone.dir, { recursive: true });
    }
  }

  async #share(shared: Shared): Promise<void> {
    const setup = ["datastore", "setup"];
    if ("path" in shared) {
      await this.must(
        ...[...setup, "filesystem", "--path", shared.path, "--format", "3"],
      );
    } else {
      await this.must(
        ...["extension", "source", "add", join(FACTORY, "..", shared.source)],
      );
      await this.must(
        ...[...setup, "extension", shared.type, "--format", "3"],
        ...["--config", JSON.stringify(shared.config)],
      );
    }
  }

  async #setUp(
    files: Record<string, string>,
    datastore?: Shared,
  ): Promise<void> {
    await this.must("init", "--tool", "none");
    if (datastore) await this.#share(datastore);
    const models = join(this.dir, "extensions/models");
    const lib = join(models, "_lib/factory");
    await Deno.mkdir(lib, { recursive: true });
    for (const [name, source] of Object.entries(files)) {
      await Deno.writeTextFile(
        join(models, name),
        source.replaceAll("../../_shared/lib/", "./_lib/factory/")
          .replaceAll("../../_shared/slot_lib/", "./_lib/factory_slot/"),
      );
    }
    const shared = join(FACTORY, "_shared/lib");
    for await (const { name } of Deno.readDir(shared)) {
      if (name.endsWith("_test.ts")) continue;
      await Deno.copyFile(join(shared, name), join(lib, name));
    }
    // As a filler gets it, importing the shared code from its own copy.
    const slot = "extensions/models/_lib/factory_slot";
    await Deno.mkdir(join(this.dir, slot), { recursive: true });
    await Deno.copyFile(
      join(FACTORY, "slots/decider-rules", slot, "decider.ts"),
      join(this.dir, slot, "decider.ts"),
    );
    for (
      const extension of [
        "ledgers/item",
        "ledgers/findings",
        "ledgers/evidence",
        "ledgers/decision",
        "ledgers/plan",
        "ledgers/lease",
        "ledgers/signals",
        "ledgers/outputs",
        "ledgers/outcome",
        "ledgers/approval",
        "ledgers/attestation",
        "slots/checker-command",
        "slots/checker-lens",
        "slots/decider-rules",
        "slots/decider-method",
        "slots/source-payload",
        "slots/learner-rules",
        "slots/output-http",
        "slots/worker-agent",
        "slots/workspace-git",
        "workflows",
      ]
    ) {
      await this.must("extension", "source", "add", join(FACTORY, extension));
    }
  }

  async swamp(...args: string[]): Promise<Result> {
    const { success, stdout, stderr } = await new Deno.Command("swamp", {
      args,
      cwd: this.dir,
      env: environment(this.dir),
      clearEnv: true,
      stdin: "null",
    }).output();
    const text = new TextDecoder();
    const out = text.decode(stdout);
    return {
      ok: success,
      stdout: out,
      output: `${out}\n${text.decode(stderr)}`,
    };
  }

  /** Stands for the machine of a remote worker: its user's cache is there. */
  get builder(): string {
    return join(this.dir, "builder");
  }

  /**
   * Starts a swamp command that a test means to kill. Its output is not kept:
   * wait for what it does.
   */
  start(...args: string[]): Deno.ChildProcess {
    return this.#startOn(this.dir, args);
  }

  /** Starts swamp here, with the user's cache of another machine. */
  #startOn(machine: string, args: string[]): Deno.ChildProcess {
    return new Deno.Command("swamp", {
      args,
      cwd: this.dir,
      env: environment(machine),
      clearEnv: true,
      stdin: "null",
      stdout: "null",
      stderr: "null",
    }).spawn();
  }

  /** The same, keeping its output in a file for a test to watch. */
  startInto(file: string, ...args: string[]): Deno.ChildProcess {
    return this.#into(file, ["swamp", ...args]);
  }

  #into(file: string, command: string[]): Deno.ChildProcess {
    Deno.writeTextFileSync(file, "");
    return new Deno.Command("sh", {
      args: ["-c", 'file=$1; shift; exec "$@" >"$file" 2>&1', "sh", file]
        .concat(command),
      cwd: this.dir,
      env: environment(this.dir),
      clearEnv: true,
      stdin: "null",
    }).spawn();
  }

  /** The same, throwing when swamp fails. */
  async must(...args: string[]): Promise<string> {
    const { ok, stdout, output } = await this.swamp(...args);
    if (!ok) throw new Error(`swamp ${args.join(" ")} failed:\n${output}`);
    return stdout;
  }

  async create(
    type: string,
    name: string,
    settings: Record<string, unknown> = {},
  ): Promise<void> {
    const args = Object.entries(settings).flatMap(([key, value]) => [
      "--global-arg",
      `${key}:json=${JSON.stringify(value)}`,
    ]);
    await this.must("behavior", "create", type, name, ...args, "--json");
  }

  /** Adds a workflow with these jobs. */
  async workflow(name: string, jobs: string): Promise<void> {
    const { path } = JSON.parse(
      await this.must("workflow", "create", name, "--json"),
    );
    const file = path.startsWith("/") ? path : join(this.dir, path);
    const id = (await Deno.readTextFile(file)).match(/^id: .*$/m)![0];
    await Deno.writeTextFile(
      file,
      `${id}\nname: ${name}\ndescription: For a test\n${jobs}version: 1\n`,
    );
  }

  /** Runs shell commands in the repo. */
  async sh(script: string): Promise<void> {
    const { success, stdout, stderr } = await new Deno.Command("sh", {
      args: ["-ec", script],
      cwd: this.dir,
      env: environment(this.dir),
      clearEnv: true,
      stdin: "null",
    }).output();
    const text = new TextDecoder();
    if (!success) {
      throw new Error(
        `${script}\n${text.decode(stdout)}${text.decode(stderr)}`,
      );
    }
  }

  /** Runs the verify workflow, whatever comes of it. */
  verify(
    item: string,
    kind: string,
    checkers: string[],
    repairWith?: string,
  ): Promise<Result> {
    return this.swamp(
      "workflow",
      "run",
      "@swamp/factory/verify",
      "--input",
      `item=${item}`,
      "--input",
      `kind=${kind}`,
      "--input",
      `checkers:json=${JSON.stringify(checkers)}`,
      ...(repairWith ? ["--input", `repairWith=${repairWith}`] : []),
    );
  }

  /** The summary in the note a ledger left on an item. */
  async summary(
    item: string,
    ledger: string,
    kind: string,
  ): Promise<Record<string, unknown>> {
    const note = await this.data(item, `note-${ledger}-${kind}`);
    return note.summary as Record<string, unknown>;
  }

  /** Runs a method, whatever comes of it. */
  try(
    behavior: string,
    method: string,
    args: Record<string, unknown> = {},
  ): Promise<Result> {
    const inputs = Object.entries(args).flatMap(([name, value]) => [
      "--input",
      `${name}:json=${JSON.stringify(value)}`,
    ]);
    return this.swamp("behavior", "run", behavior, method, ...inputs);
  }

  /** Runs a method of a behavior by its type, which makes it if need be. */
  async runType(
    type: string,
    method: string,
    behavior: string,
    args: Record<string, unknown> = {},
  ): Promise<void> {
    const { ok, output } = await this.tryType(type, method, behavior, args);
    if (!ok) throw new Error(`${type} ${method} failed:\n${output}`);
  }

  /** The same, whatever comes of it. */
  tryType(
    type: string,
    method: string,
    behavior: string,
    args: Record<string, unknown> = {},
  ): Promise<Result> {
    const inputs = Object.entries(args).flatMap(([name, value]) => [
      "--input",
      `${name}:json=${JSON.stringify(value)}`,
    ]);
    return this.swamp("behavior", "run", type, method, behavior, ...inputs);
  }

  /** Runs a method that must succeed. */
  async run(
    behavior: string,
    method: string,
    args: Record<string, unknown> = {},
  ): Promise<void> {
    const { ok, output } = await this.try(behavior, method, args);
    if (!ok) throw new Error(`${behavior} ${method} failed:\n${output}`);
  }

  /** Gives a behavior another name, as a person does. */
  async rename(name: string, to: string): Promise<void> {
    await this.sh(
      `f=$(grep -rl '^name: ${name}$' .swamp/auto-definitions models 2>/dev/null | head -1)
[ -n "$f" ] || { echo "nothing defines ${name}"; exit 1; }
sed 's/^name: ${name}$/name: ${to}/' "$f" > renamed.yaml
swamp behavior edit ${name} --allow-rename < renamed.yaml`,
    );
  }

  /** Changes some of the settings a ledger or slot goes by. */
  async repin(
    behavior: string,
    changes: Record<string, unknown>,
  ): Promise<void> {
    const { settings } = await this.data(behavior, "settings-main");
    await this.run(behavior, "repin", {
      settings: { ...settings as Record<string, unknown>, ...changes },
    });
  }

  /** Runs a method that must be refused with this text in the message. */
  async refused(
    behavior: string,
    method: string,
    args: Record<string, unknown>,
    message: string,
  ): Promise<void> {
    const { ok, output } = await this.try(behavior, method, args);
    if (ok) throw new Error(`${behavior} ${method} was not refused`);
    if (!output.includes(message)) {
      throw new Error(`${behavior} ${method}: no "${message}" in:\n${output}`);
    }
  }

  /** The latest version of a record. */
  async data(
    behavior: string,
    name: string,
  ): Promise<Record<string, unknown>> {
    const { content } = JSON.parse(
      await this.must("data", "get", behavior, name, "--json"),
    );
    return typeof content === "string" ? JSON.parse(content) : content;
  }

  /**
   * Serves the repo with sign-in on. `as` runs a method as somebody who may
   * run only what `grants` names for them, and `run` any command.
   */
  async serve(
    grants: Record<string, string>,
    test: (
      as: (
        who: string,
        behavior: string,
        method: string,
        args: Record<string, unknown>,
      ) => Promise<Result>,
      run: (who: string, ...args: string[]) => Promise<Result>,
    ) => Promise<void>,
    flags: string[] = [],
  ): Promise<void> {
    const tokens = new Map<string, string>();
    for (const [who, behavior] of Object.entries(grants)) {
      const principal = `user:${who}`;
      const token = ["access", "token"];
      await this.must(...token, "mint", who, "--principal", principal);
      const shown = await this.must(...token, "reveal", who, "--json");
      const secret = shown.match(new RegExp(`${who}\\.[\\w-]+`))?.[0];
      if (!secret) throw new Error(`No token for ${who}`);
      tokens.set(who, secret);
      await this.must(
        ...["access", "grant", "create", "--subject", principal],
        ...["--allow", "run", "--on", `behavior:${behavior}`],
      );
    }
    const free = Deno.listen({ hostname: "127.0.0.1", port: 0 });
    const { port } = free.addr;
    free.close();
    const server = new Deno.Command("swamp", {
      args: [
        ...["serve", "--host", "127.0.0.1", "--port", String(port)],
        ...["--auth-mode", "token", "--admins", "user:nobody", ...flags],
      ],
      cwd: this.dir,
      env: environment(this.dir),
      clearEnv: true,
      stdin: "null",
      stdout: "null",
      stderr: "null",
    }).spawn();
    try {
      const up = () =>
        fetch(`http://127.0.0.1:${port}/health`).then(async (response) => {
          await response.body?.cancel();
          return response.ok;
        }, () => false);
      const deadline = Date.now() + 60_000;
      while (!await up()) {
        if (Date.now() > deadline) throw new Error("swamp serve did not start");
        await new Promise((resolve) => setTimeout(resolve, 200));
      }
      const run = (who: string, ...args: string[]) =>
        this.swamp(
          ...args,
          ...["--server", `ws://127.0.0.1:${port}`],
          ...["--token", tokens.get(who) ?? ""],
        );
      await test((who, behavior, method, args) =>
        run(
          who,
          ...["behavior", "run", behavior, method],
          ...Object.entries(args).flatMap(([name, value]) => [
            "--input",
            `${name}:json=${JSON.stringify(value)}`,
          ]),
        ), run);
    } finally {
      server.kill("SIGTERM");
      await server.status;
    }
  }

  /**
   * Starts a server without sign-in and waits until it is ready. It picks a
   * free port itself: one picked here could be taken before it listens. It is
   * not ready while its datastore does not answer, so this waits that out.
   */
  async #startServe(
    started: (process: Deno.ChildProcess) => void,
    hidden?: string,
  ): Promise<{ process: Deno.ChildProcess; port: number }> {
    const log = join(this.dir, `serve-${crypto.randomUUID()}.log`);
    // Only a Mac has a way to hide a folder that needs nothing installed.
    const without = hidden && Deno.build.os === "darwin"
      ? [
        ...["sandbox-exec", "-p"],
        `(version 1)(allow default)(deny file-read* file-write* (subpath ${
          JSON.stringify(hidden)
        }))`,
      ]
      : [];
    const process = this.#into(log, [
      ...without,
      ...["swamp", "serve", "--port", "0", "--auth-mode", "none"],
      ...["--shutdown-drain-timeout", "5s"],
    ]);
    started(process);
    let ended: Deno.CommandStatus | undefined;
    process.status.then((status) => ended = status);
    let port = 0;
    try {
      await until("serve is ready", async () => {
        if (ended) throw new Error(`serve ended with ${ended.code}`);
        const said = await Deno.readTextFile(log);
        port = Number(
          said.match(/listening on "ws:\/\/[^"]*:(\d+)"/)?.[1] ?? 0,
        );
        return port > 0 &&
          await fetch(`http://127.0.0.1:${port}/ready`).then(
            async (response) => {
              await response.body?.cancel();
              return response.ok;
            },
            () => false,
          );
      }, 300);
    } catch (error) {
      const said = (await Deno.readTextFile(log)).slice(-8_000);
      throw new Error(`${(error as Error).message}. It said:\n${said}`);
    }
    return { process, port };
  }

  /**
   * Runs `test` against a server without sign-in, which `restart` kills the
   * hard way before starting another, on a port of its own. `client` runs swamp
   * through it without waiting.
   */
  async crashing(
    test: (
      server: {
        client(...args: string[]): Deno.ChildProcess;
        restart(between?: () => Promise<void>): Promise<void>;
        /** The same, stopped as a deploy does it, with 5 seconds to finish. */
        redeploy(between?: () => Promise<void>): Promise<void>;
        /** The process of the server that runs now. */
        pid(): number;
      },
    ) => Promise<void>,
  ): Promise<void> {
    const started: Deno.ChildProcess[] = [];
    try {
      const serve = () => this.#startServe((process) => started.push(process));
      let server = await serve();
      const again = async (
        signal: Deno.Signal,
        between?: () => Promise<void>,
      ) => {
        server.process.kill(signal);
        await server.process.status;
        await between?.();
        server = await serve();
      };
      await test({
        pid: () => server.process.pid,
        client: (...args) => {
          const client = this.start(
            ...args,
            ...["--server", `ws://127.0.0.1:${server.port}`],
          );
          started.push(client);
          return client;
        },
        restart: (between) => again("SIGKILL", between),
        redeploy: (between) => again("SIGTERM", between),
      });
    } finally {
      for (const process of started) {
        try {
          process.kill("SIGKILL");
        } catch {
          // It has ended by itself.
        }
        await process.status;
      }
    }
  }

  /**
   * Serves the repo without sign-in and connects a worker with this label to
   * it, on this machine. `run` runs swamp through the server. What the worker
   * and serve send each other takes `roundTripMs`, and goes through `line`.
   * `restart` kills serve and starts another. `connect` adds a worker of that
   * name, on a machine of that name, and returns what kills it.
   */
  async withRemote(
    label: string,
    test: (
      run: (...args: string[]) => Promise<Result>,
      line: Line,
      restart: () => Promise<void>,
      connect: (name: string, label: string) => Promise<() => Promise<void>>,
    ) => Promise<void>,
    { roundTripMs = 0, hidden }: {
      roundTripMs?: number;
      /** A folder of the worker's machine alone, which serve cannot see. */
      hidden?: string;
    } = {},
  ): Promise<void> {
    const started: Deno.ChildProcess[] = [];
    const line = new Line(roundTripMs);
    let server: Deno.ChildProcess;
    const serve = async () => {
      const { process, port } = await this.#startServe(
        (process) => started.push(process),
        hidden,
      );
      server = process;
      line.port = port;
    };
    const direct = () => ["--server", `ws://127.0.0.1:${line.port}`];
    const isThere = async (name = "builder") =>
      (await this.must("worker", "list", ...direct(), "--json"))
        .includes(name);
    let ended = false;
    const kept: Promise<void>[] = [];
    const connect = async (name: string, label: string) => {
      const minted = await this.must(
        ...["worker", "token", "create", name, "--duration", "1h"],
        ...[...direct(), "--json"],
      );
      const token = minted.match(new RegExp(`${name}\\.[\\w-]+`))?.[0];
      if (!token) throw new Error("No token for the worker");
      let lost = false;
      let worker: Deno.ChildProcess;
      // It gives up when it cannot connect, and a service manager, which this
      // is, starts it again.
      const keep = async () => {
        while (!ended && !lost) {
          worker = this.#startOn(join(this.dir, name), [
            ...["worker", "connect", line.url, "--token", token],
            ...["--label", label],
            ...["--cache-dir", join(this.dir, `remote-${name}`)],
          ]);
          started.push(worker);
          await worker.status;
          await new Promise((resolve) => setTimeout(resolve, 500));
        }
      };
      const keeping = keep();
      kept.push(keeping);
      await until("the worker is there", () => isThere(name));
      return async () => {
        lost = true;
        try {
          worker.kill("SIGKILL");
        } catch {
          // It has ended by itself.
        }
        await keeping;
      };
    };
    /** Kills serve as a crash would, and has the worker come back to a new one. */
    const restart = async () => {
      server.kill("SIGKILL");
      await server.status;
      await serve();
      await until("the worker is back", () => isThere());
    };
    try {
      await serve();
      await connect("builder", label);
      await test(
        (...args) => this.swamp(...args, ...direct()),
        line,
        restart,
        connect,
      );
    } finally {
      ended = true;
      line.end();
      for (const process of started.reverse()) {
        try {
          process.kill("SIGTERM");
        } catch {
          // It has ended by itself.
        }
        await process.status;
      }
      await Promise.all(kept);
    }
  }

  /** Moves something to a new version and returns its subject. */
  async advance(item: string, kind: string, digest: string): Promise<string> {
    await this.run(item, "advance", { kind, digest });
    return String((await this.data(item, `subject-${kind}`)).subject);
  }
}

export const BUG = { rule: "sql", severity: "high", title: "Unsafe query" };

export const FINDINGS = { requiredVerifiers: { plan: ["security", "style"] } };
export const EVIDENCE = {
  requiredEvidence: {
    commit: [{ kind: "check_run", name: "tests", type: "@demo/tests" }],
  },
};

/** An open item with its two ledgers. */
export async function openItem(repo: Repo, item: string): Promise<void> {
  await repo.create("@swamp/factory/item", item);
  await repo.create("@swamp/factory/findings", `${item}-findings`);
  await repo.create("@swamp/factory/evidence", `${item}-evidence`);
  await repo.run(item, "open", { title: "Fix it" });
  await repo.run(`${item}-findings`, "open", { settings: FINDINGS });
  await repo.run(`${item}-evidence`, "open", { settings: EVIDENCE });
}

/** The network between a worker and serve, which can be slow and can break. */
export class Line {
  readonly #listener = Deno.listen({ hostname: "127.0.0.1", port: 0 });
  readonly #open = new Set<Deno.TcpConn>();
  #down = false;

  /** Where new connections go: a server that starts again has another. */
  port = 0;

  constructor(readonly roundTripMs: number) {
    this.#accept();
  }

  get url(): string {
    return `ws://127.0.0.1:${this.#listener.addr.port}`;
  }

  /** Ends every connection, and refuses new ones until `mend`. */
  cut(): void {
    this.#down = true;
    for (const connection of this.#open) this.#close(connection);
  }

  mend(): void {
    this.#down = false;
  }

  end(): void {
    this.cut();
    this.#listener.close();
  }

  #close(connection: Deno.TcpConn): void {
    if (this.#open.delete(connection)) connection.close();
  }

  async #accept(): Promise<void> {
    try {
      for await (const near of this.#listener) this.#join(near);
    } catch {
      // The listener was closed.
    }
  }

  async #join(near: Deno.TcpConn): Promise<void> {
    this.#open.add(near);
    if (this.#down) return this.#close(near);
    let far: Deno.TcpConn;
    try {
      far = await Deno.connect({ hostname: "127.0.0.1", port: this.port });
    } catch {
      return this.#close(near);
    }
    this.#open.add(far);
    if (this.#down) this.cut();
    await Promise.all([this.#carry(near, far), this.#carry(far, near)]);
    this.#close(near);
    this.#close(far);
  }

  /** Each piece arrives half a round trip later, in order. */
  async #carry(from: Deno.TcpConn, to: Deno.TcpConn): Promise<void> {
    let last = Promise.resolve();
    const buffer = new Uint8Array(65_536);
    try {
      for (let n; (n = await from.read(buffer)) !== null;) {
        const piece = buffer.slice(0, n);
        const due = Date.now() + this.roundTripMs / 2;
        last = last.then(async () => {
          await new Promise((resolve) => setTimeout(resolve, due - Date.now()));
          for (let sent = 0; sent < piece.length;) {
            sent += await to.write(piece.subarray(sent));
          }
        });
        last.catch(() => {});
      }
      await last;
      await to.closeWrite();
    } catch {
      this.#close(from);
      this.#close(to);
    }
  }
}

/** Who swamp says runs the commands of this test. */
export async function me(repo: Repo, item: string): Promise<string> {
  const { createdBy } = await repo.data(item, "item-main");
  return (createdBy as { initiatedBy: string }).initiatedBy;
}
