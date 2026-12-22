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

import { fromFileUrl, join } from "@std/path";

const FACTORY = fromFileUrl(new URL("../", import.meta.url));

/**
 * The environment for a swamp call. verify-build runs these tests inside a
 * swamp workflow, and its variables must not point this swamp at that repo.
 * SWAMP_HOME stays: it holds the runtime and caches, not a repo.
 */
function environment(): Record<string, string> {
  const env = Object.fromEntries(
    Object.entries(Deno.env.toObject()).filter(([name]) =>
      !name.startsWith("SWAMP_") || name === "SWAMP_HOME"
    ),
  );
  return {
    ...env,
    NO_COLOR: "1",
    SWAMP_NO_TELEMETRY: "1",
    SWAMP_NO_UPDATE_CHECK: "1",
  };
}

export interface Result {
  readonly ok: boolean;
  readonly stdout: string;
  /** Standard output and errors together. */
  readonly output: string;
}

/** A swamp repo in a temporary folder, with the ledgers and a process. */
export class Repo {
  private constructor(readonly dir: string) {}

  /** Runs `test` in a new repo, and removes it afterwards. */
  static async with(test: (repo: Repo) => Promise<void>): Promise<void> {
    const repo = new Repo(await Deno.makeTempDir({ prefix: "factory-it-" }));
    try {
      await repo.#setUp();
      await test(repo);
    } finally {
      await Deno.remove(repo.dir, { recursive: true });
    }
  }

  async #setUp(): Promise<void> {
    await this.must("init", "--tool", "none");
    const models = join(this.dir, "extensions/models");
    const lib = join(models, "_lib/factory");
    await Deno.mkdir(lib, { recursive: true });
    for (const name of ["process.ts", "stages.ts", "tests.ts"]) {
      const source = await Deno.readTextFile(
        join(FACTORY, "integration/process", name),
      );
      await Deno.writeTextFile(
        join(models, name),
        source.replaceAll("../../_shared/lib/", "./_lib/factory/"),
      );
    }
    const tests = await Deno.readTextFile(join(models, "tests.ts"));
    await Deno.writeTextFile(
      join(models, "echo.ts"),
      tests.replace("@demo/tests", "@demo/echo"),
    );
    const shared = join(FACTORY, "_shared/lib");
    for await (const { name } of Deno.readDir(shared)) {
      if (name.endsWith("_test.ts")) continue;
      await Deno.copyFile(join(shared, name), join(lib, name));
    }
    for (const ledger of ["item", "findings", "evidence"]) {
      await this.must(
        "extension",
        "source",
        "add",
        join(FACTORY, "ledgers", ledger),
      );
    }
  }

  async swamp(...args: string[]): Promise<Result> {
    const { success, stdout, stderr } = await new Deno.Command("swamp", {
      args,
      cwd: this.dir,
      env: environment(),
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

  /** The same, throwing when swamp fails. */
  async must(...args: string[]): Promise<string> {
    const { ok, stdout, output } = await this.swamp(...args);
    if (!ok) throw new Error(`swamp ${args.join(" ")} failed:\n${output}`);
    return stdout;
  }

  async create(type: string, name: string): Promise<void> {
    await this.must("behavior", "create", type, name, "--json");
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

  /** Runs a method that must succeed. */
  async run(
    behavior: string,
    method: string,
    args: Record<string, unknown> = {},
  ): Promise<void> {
    const { ok, output } = await this.try(behavior, method, args);
    if (!ok) throw new Error(`${behavior} ${method} failed:\n${output}`);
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
