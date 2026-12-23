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

import { assertEquals } from "@std/assert";
import { join } from "@std/path";
import { Repo } from "./harness.ts";

/**
 * Many verify runs at once in one repo: after each, the item's note must say what
 * the ledger's newest record says. It takes minutes, so it only runs when asked:
 *
 *     FACTORY_STALE_READ_MINUTES=5 deno task test stale_read_test.ts
 */
const MINUTES = Number(Deno.env.get("FACTORY_STALE_READ_MINUTES") ?? 0);
const REPOS = 2;
const ITEMS_PER_REPO = 8;
const COMMAND = "@swamp/factory/checker-command";

interface Tally {
  runs: number;
  /** Runs swamp could not finish, or a checker reported as an error. */
  errored: number;
  wrong: unknown[];
}

/** What the last versions of a record say, newest first. */
async function history(repo: Repo, behavior: string, name: string) {
  const { versions } = JSON.parse(
    await repo.must("data", "versions", behavior, name, "--json"),
  ) as { versions: { version: number }[] };
  const last = versions.map(({ version }) => version)
    .toSorted((a, b) => b - a).slice(0, 5);
  return await Promise.all(last.map(async (version) => {
    const { createdAt, content } = JSON.parse(
      await repo.must(
        "data",
        "get",
        behavior,
        name,
        "--version",
        String(version),
        "--json",
      ),
    );
    return { version, createdAt, content };
  }));
}

/** Both checkers pass, then both fail, and so on, on one subject. */
async function alternate(repo: Repo, item: string, until: number, to: Tally) {
  const findings = `${item}-findings`;
  const flag = join(repo.dir, `${item}.flag`);
  await repo.create("@swamp/factory/item", item);
  await repo.create("@swamp/factory/findings", findings);
  await repo.create("@swamp/factory/evidence", `${item}-evidence`);
  await repo.run(item, "open", { title: "Fix it" });
  await repo.run(findings, "open", {
    settings: {
      requiredVerifiers: {
        plan: ["one", "two"].map((name) => ({ name, type: COMMAND })),
      },
    },
  });
  await repo.run(`${item}-evidence`, "open", {
    settings: { requiredEvidence: { plan: [] } },
  });
  for (const verifier of ["one", "two"]) {
    await repo.create(COMMAND, `${item}-${verifier}`, {
      verifier,
      command: ["test", "!", "-e", flag],
    });
  }
  await repo.advance(item, "plan", "v1");
  for (let run = 0; Date.now() < until; run++) {
    const want = run % 2 ? "fail" : "pass";
    if (want === "fail") await Deno.writeTextFile(flag, "");
    else await Deno.remove(flag).catch(() => {});
    const { ok } = await repo.verify(item, "plan", [
      `${item}-one`,
      `${item}-two`,
    ]);
    to.runs++;
    const { verifiers } = await repo.summary(item, "findings", "plan") as {
      verifiers: Record<string, string>;
    };
    if (!ok || Object.values(verifiers).includes("error")) {
      to.errored++;
      continue;
    }
    if (verifiers.one === want && verifiers.two === want) continue;
    const list = await repo.must("data", "list", findings, "--json");
    const judged = list.match(/judged-plan[^"]*/)?.[0] ?? "";
    to.wrong.push({
      item,
      want,
      said: verifiers,
      note: await history(repo, item, "note-findings-plan"),
      ledger: await history(repo, findings, judged),
    });
  }
}

Deno.test({
  name: "under load, no note says something the ledger does not",
  ignore: !(MINUTES > 0),
  fn: async () => {
    const until = Date.now() + MINUTES * 60_000;
    const tally: Tally = { runs: 0, errored: 0, wrong: [] };
    await Promise.all(
      Array.from({ length: REPOS }, () =>
        Repo.with(async (repo) => {
          const ended = await Promise.allSettled(
            Array.from(
              { length: ITEMS_PER_REPO },
              (_, i) => alternate(repo, `demo-s${i}`, until, tally),
            ),
          );
          for (const end of ended) {
            if (end.status === "fulfilled") continue;
            tally.errored++;
            console.error(end.reason);
          }
        })),
    );
    const { runs, errored, wrong } = tally;
    console.log(`${runs} runs, ${errored} errored, ${wrong.length} wrong`);
    assertEquals(wrong, [], JSON.stringify(wrong, null, 2));
  },
});
