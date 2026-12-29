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

import {
  assert,
  assertEquals,
  assertStringIncludes,
} from "jsr:@std/assert@1.0.19";
import {
  type Access,
  type Datastore,
  filesWith,
  idIn,
  Model,
  type Result,
  tokensFor,
  until,
  withCopy,
  withRepo,
  withServe,
} from "./harness.ts";

/** as in serve_test.ts */
const datastore = JSON.parse(
  Deno.env.get("AI_AGENT_TEST_DATASTORE") ?? "null",
) as Datastore | null ?? undefined;

/** the names of the data that a query found */
const namesIn = ({ output }: Result): string[] =>
  JSON.parse(output.match(/\{[^]*\}/)![0]).results.map((
    { name }: { name: string },
  ) => name);

const LONG = "LONGANSWER ".repeat(3000);
const GONE = "is no longer there, so the answer was not saved";
const NONE = /You have no conversation with that id[^\n]*/;

/** answers at once, but for a SLOW question, which waits until it is let go */
class Slow {
  readonly #free = Promise.withResolvers<void>();
  readonly model = new Model(async (question, turn) => {
    if (this.model.asked.at(-1)!.text.includes("SLOW")) {
      await this.#free.promise;
    }
    if (question.includes("USE THE TOOL") && turn === 0) {
      return [{ tool: "wipe", input: { id: "x" } }];
    }
    return question.includes("LONG") ? LONG : "SHORTANSWER";
  });

  letGo(): void {
    this.#free.resolve();
  }

  async [Symbol.asyncDispose](): Promise<void> {
    this.letGo();
    await this.model[Symbol.asyncDispose]();
  }
}

const read = (who: Access, method: string, ...input: string[]) =>
  who.swamp(
    ...["behavior", "run", "helper", method, "--json"],
    ...input.flatMap((one) => ["--input", one]),
  );
const wipe = (who: Access, id: string) =>
  read(who, "delete_conversation", `id=${id}`);

/** the ids of someone's conversations, as their list gives them */
async function listed(who: Access): Promise<string[]> {
  const { ok, output } = await read(who, "conversations");
  assert(ok, output);
  return [...new Set(output.match(/answer-[0-9a-f-]{36}/g) ?? [])];
}

const must = (result: Result): Result => {
  assert(result.ok, result.output);
  return result;
};

/** the folders that hold a saved answer's versions */
async function foldersOf(dir: string, id: string): Promise<string[]> {
  const { stdout } = await new Deno.Command("sh", {
    args: ["-c", 'find "$0" -type d -name "$1"', dir, id],
  }).output();
  return new TextDecoder().decode(stdout).split("\n").filter(Boolean);
}

const waits = {
  // the kept connections are Deno's own
  sanitizeResources: false,
  sanitizeOps: false,
};

Deno.test({
  name: "through a serve: a conversation goes, and nobody else's",
  ...waits,
  fn: async (t) => {
    await using slow = new Slow();
    const { model } = slow;
    await withRepo(async (repo) => {
      const tokens = await tokensFor(repo, ["boss", "ann", "bob"]);
      const grant = (who: string, action: string, on: string) =>
        repo.must(
          ...["access", "grant", "create", "--subject", `user:${who}`],
          ...["--allow", action, "--on", on],
        );
      await repo.must("vault", "create", "local_encryption", "support");
      for (const who of ["ann", "bob"]) {
        await grant(who, "run", "behavior:helper");
        await grant(who, "read", "vault:support");
      }
      await withServe(repo, tokens, async (serve) => {
        const boss = serve.as("boss");
        const ann = serve.as("ann");
        const bob = serve.as("bob");
        await boss.create(
          "@swamp/swamp-ai-agent",
          "helper",
          model.settings({
            tools: [{
              name: "wipe",
              behavior: "helper",
              method: "delete_conversation",
            }],
          }),
        );
        const kept = idIn(must(await ann.ask("helper", "ANNKEEPS")));
        const one = idIn(must(await ann.ask("helper", "ANNONE LONG")));
        const two = idIn(
          must(await ann.ask("helper", "ANNTWO", { after: one })),
        );
        const side = idIn(
          must(await ann.ask("helper", "ANNSIDE", { after: one })),
        );
        const his = idIn(must(await bob.ask("helper", "BOBKEEPS")));

        await t.step("the agent can't be given it as a tool", async () => {
          must(await ann.ask("helper", "USE THE TOOL", { after: kept }));
          const { tools } = JSON.parse(model.asked.at(-1)!.text);
          assert(!JSON.stringify(tools ?? []).includes("wipe"));
          assert((await foldersOf(repo.dir, kept)).length > 0);
        });

        await t.step("nobody deletes somebody else's", async () => {
          const said: (string | undefined)[] = [];
          for (
            const [who, id] of [
              [bob, one],
              [boss, one],
              [ann, his],
              [ann, `answer-${crypto.randomUUID()}`],
              [ann, "price"],
            ] as const
          ) {
            const { ok, output } = await wipe(who, id);
            assertEquals(ok, false, output);
            said.push(output.match(NONE)?.[0]);
          }
          assert(said[0] !== undefined);
          assertEquals(new Set(said).size, 1);
          for (const id of [one, two, side, his]) {
            assert((await foldersOf(repo.dir, id)).length > 0, id);
          }
        });

        await t.step("every version of every turn goes", async () => {
          must(await wipe(ann, two));
          const query = ["data", "query"];
          const found = must(
            await boss.swamp(
              ...query,
              'modelName == "helper" && version >= 0',
              "--json",
            ),
          );
          const { output } = found;
          const names = namesIn(found);
          for (const id of [one, two, side]) {
            assertEquals(await foldersOf(repo.dir, id), []);
            // swamp's summary of a run still names what it wrote
            assert(!names.includes(id), id);
          }
          assert(!/ANNONE|ANNTWO|ANNSIDE|LONGANSWER/.test(output), output);
          for (const name of [kept, his, "price"]) assert(names.includes(name));
          assertEquals(await listed(ann), [kept]);
          assertEquals(await listed(bob), [his]);
          const again = await wipe(ann, two);
          assertEquals(again.ok, false);
          const asked = model.asked.length;
          const follow = await ann.ask("helper", "GOING ON", { after: two });
          assertEquals(follow.ok, false);
          assertEquals(model.asked.length, asked);
        });

        await t.step("what the README says stays, stays", async () => {
          const runs = must(
            await boss.swamp(
              ...["behavior", "output", "search", "helper", "--json"],
            ),
          );
          const { results } = JSON.parse(runs.output.match(/\{[^]*\}/)![0]) as {
            results: { id: string; methodName: string }[];
          };
          const logs = await Promise.all(
            results.map(async ({ id, methodName }) => ({
              methodName,
              log: must(
                await boss.swamp("behavior", "history", "logs", id),
              ).output,
            })),
          );
          assert(
            logs.some(({ methodName, log }) =>
              methodName === "ask" && log.includes("ANNONE")
            ),
          );
          for (const { methodName, log } of logs) {
            if (methodName !== "delete_conversation") continue;
            assert(!/ANN|SHORTANSWER|LONGANSWER/.test(log), log);
          }
        });

        await t.step(
          "it waits for the answer in progress, and deletes that too",
          async () => {
            const asking = ann.ask("helper", "SLOW ONE", { after: kept });
            await until(
              "the slow question began",
              () => model.sentFor("SLOW ONE") !== "",
            );
            let ended = false;
            const deleting = wipe(ann, kept).finally(() => ended = true);
            await new Promise((resolve) => setTimeout(resolve, 5000));
            assertEquals(ended, false);
            slow.letGo();
            must(await asking);
            must(await deleting);
            assertEquals(await listed(ann), []);
            assertEquals(await listed(bob), [his]);
          },
        );

        if (datastore !== undefined) {
          await t.step("a second node has none of it either", async () => {
            await withCopy(
              repo,
              (second) =>
                withServe(second, tokens, async (other) => {
                  assertEquals(await listed(other.as("ann")), []);
                  assertEquals(await listed(other.as("bob")), [his]);
                  for (const id of [one, two, side, kept]) {
                    assertEquals(await foldersOf(second.dir, id), []);
                  }
                }, { claimed: serve.url }),
            );
          });
        }
      });
    }, datastore);
  },
});

for (const format of datastore === undefined ? [2, 3] as const : [3] as const) {
  const where = datastore === undefined
    ? { folder: "store", format }
    : datastore;

  Deno.test({
    name:
      `with no serve, format ${format}: an answer in progress doesn't outlive the delete`,
    ...waits,
    fn: async () => {
      await using slow = new Slow();
      const { model } = slow;
      await withRepo(async (repo) => {
        await repo.create("@swamp/swamp-ai-agent", "helper", model.settings());
        const one = idIn(must(await repo.ask("helper", "FIRST")));
        const asking = repo.ask("helper", "SLOW TWO", { after: one });
        await until(
          "the slow question began",
          () => model.sentFor("SLOW TWO") !== "",
        );
        let ended = false;
        const deleting = wipe(repo, one).finally(() => ended = true);
        if (datastore === undefined) {
          must(await deleting);
          slow.letGo();
          const { ok, output } = await asking;
          assertEquals(ok, false, output);
          assertStringIncludes(output, GONE);
          assert(!output.includes("SHORTANSWER"), output);
        } else {
          // a command holds a bucket's writer lease until it ends
          await new Promise((resolve) => setTimeout(resolve, 5000));
          assertEquals(ended, false);
          slow.letGo();
          must(await asking);
          must(await deleting);
        }
        assertEquals(await listed(repo), []);
      }, where);
    },
  });

  Deno.test({
    name:
      `with no serve, format ${format}: one that fails halfway is finished by the same id`,
    ...waits,
    fn: async () => {
      await using model = new Model(() => "SHORTANSWER");
      await withRepo(async (repo) => {
        await repo.create("@swamp/swamp-ai-agent", "helper", model.settings());
        const ids: string[] = [];
        for (const question of ["A", "B", "C"]) {
          const after = ids.at(-1);
          ids.push(idIn(must(
            await repo.ask("helper", question, after ? { after } : {}),
          )));
        }
        const [stuck] = await foldersOf(repo.dir, ids[1]);
        await Deno.chmod(stuck, 0o500);
        const failed = await wipe(repo, ids[2]);
        await Deno.chmod(stuck, 0o700);
        assertEquals(failed.ok, false, failed.output);
        assertEquals(await foldersOf(repo.dir, ids[0]), []);
        const query = ["data", "query", 'name.startsWith("answer-")', "--json"];
        const names = namesIn(must(await repo.swamp(...query)));
        assertEquals(names.toSorted(), ids.slice(1).toSorted());
        must(await wipe(repo, ids[2]));
        assertEquals(await listed(repo), []);
        for (const id of ids) {
          assertEquals(await foldersOf(repo.dir, id), []);
        }
      }, where);
    },
  });
}

Deno.test({
  name:
    "two checkouts with no serve: a follow-up that outlives the delete can be deleted too",
  ignore: datastore === undefined,
  ...waits,
  fn: async () => {
    await using slow = new Slow();
    const { model } = slow;
    await withRepo(async (repo) => {
      await repo.create("@swamp/swamp-ai-agent", "helper", model.settings());
      const one = idIn(must(await repo.ask("helper", "FIRST")));
      await withCopy(repo, async (second) => {
        assertEquals(await listed(second), [one]);
        const asking = second.ask("helper", "SLOW TWO", { after: one });
        await until(
          "the slow question began",
          () => model.sentFor("SLOW TWO") !== "",
        );
        // lets go in time if the delete has to wait for the other checkout
        const timer = setTimeout(() => slow.letGo(), 10_000);
        must(await wipe(repo, one));
        clearTimeout(timer);
        slow.letGo();
        const { ok, output } = await asking;
        console.log(`the follow-up was ${ok ? "saved" : "refused"}`);
        if (!ok) assertStringIncludes(output, GONE);
        for (const id of await listed(repo)) must(await wipe(repo, id));
        assertEquals(await listed(repo), []);
        assertEquals(await listed(second), []);
        assertEquals(
          (await filesWith(second.dir, one)).filter((file) =>
            file.includes(`/${one}/`)
          ),
          [],
        );
      });
    }, datastore);
  },
});
