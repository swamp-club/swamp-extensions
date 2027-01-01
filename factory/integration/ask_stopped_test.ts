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
/** Serve ends while a stage asks for an approval in Slack. */
import { assert, assertEquals } from "@std/assert";
import { Repo, until } from "./harness.ts";
import { cleanPlan, files, ITEM, outputsAgain } from "./process/ask_in_chat.ts";
import { Slack } from "./process/slack.ts";

interface Run {
  status: string;
}
const runsOf = async (repo: Repo, workflow: string): Promise<Run[]> =>
  JSON.parse(
    await repo.must("workflow", "history", "search", workflow, "--json"),
  ).results;
const stateOf = async (repo: Repo) =>
  (await repo.data(ITEM, "_lifecycle")).state;

/** Ends serve when Slack has the message, and before it says so. */
async function cutOff(
  end: "restart" | "redeploy",
  test: (
    repo: Repo,
    slack: Slack,
    client: (...args: string[]) => Deno.ChildProcess,
  ) => Promise<void>,
  given: Record<string, string>,
  change?: (outputs: string) => string,
): Promise<void> {
  const slack = new Slack();
  const posted = Promise.withResolvers<void>();
  const answered = Promise.withResolvers<void>();
  slack.onPosted = () => {
    posted.resolve();
    return answered.promise;
  };
  try {
    await Repo.with(async (repo) => {
      await cleanPlan(repo, slack, change);
      await repo.workflow("outputs-again", await outputsAgain());
      await repo.crashing(async (server) => {
        await posted.promise;
        assertEquals(await stateOf(repo), "planning");
        await server[end](() => Promise.resolve(answered.resolve()));
        await test(repo, slack, server.client);
      });
    }, given);
  } finally {
    answered.resolve();
    await slack.close();
  }
}

for (
  const [what, end] of [["stopped", "redeploy"], ["killed", "restart"]] as const
) {
  Deno.test(`the stage goes on by itself when serve was ${what} while it asked`, async () => {
    await cutOff(end, async (repo, slack, client) => {
      // Others who start it meanwhile make no more messages.
      for (let time = 0; time < 2; time++) {
        client("workflow", "run", "acme-planning", "--input", `item=${ITEM}`);
      }
      await until(
        "the item waits",
        async () => await stateOf(repo) === "approving",
        240,
      );
      // Nothing else starts `outputs-again`, which settles the lost attempt.
      const delivered = async () =>
        (await repo.data(ITEM, "note-outputs-out_approval_owner") as {
          summary: { state: string };
        }).summary.state === "delivered";
      await until("what was delivered is known", delivered, 240);
      // Cut off in the middle, and the settings say `resend`.
      const posts = () =>
        slack.asked.filter((asked) => asked === "chat.postMessage").length;
      const before = posts();
      assertEquals(before, 2);
      await client("workflow", "run", "outputs", "--input", `item=${ITEM}`)
        .status;
      assertEquals(posts(), before, "a delivered message was sent again");
      // The search for `outputs` finds `outputs-again` too, which the end of
      // serve may have cut off as well.
      for (const workflow of ["acme-planning", "outputs"]) {
        await until(
          `serve goes on with each run of ${workflow}`,
          async () =>
            (await runsOf(repo, workflow))
              .every(({ status }) => status !== "interrupted"),
        );
      }
    }, await files());
  });
}

Deno.test("when swamp leaves the stage to a person, the state's timer tells them", async () => {
  const own = await files();
  const soon = own["acme_process.ts"].replace('after: "2h"', 'after: "1m"');
  assert(soon !== own["acme_process.ts"]);
  await cutOff(
    "redeploy",
    async (repo) => {
      await until(
        "a person looks",
        async () => await stateOf(repo) === "needs_attention",
        240,
      );
      const [stage] = await runsOf(repo, "acme-planning");
      assertEquals(stage.status, "interrupted");
    },
    { ...own, "acme_process.ts": soon },
    (outputs) => outputs.replaceAll(/^ +guard: .*\n/gm, ""),
  );
});
