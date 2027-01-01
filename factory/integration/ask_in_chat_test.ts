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
/** The READMEs' whole way from a clean plan to an answer, by itself. */
import { assert, assertEquals } from "@std/assert";
import { Repo, until } from "./harness.ts";
import { cleanPlan, files, ITEM } from "./process/ask_in_chat.ts";
import { Slack } from "./process/slack.ts";

Deno.test("a clean plan is asked about in Slack, the item waits, and an answer takes the button away", async () => {
  const slack = new Slack();
  try {
    await Repo.with(async (repo) => {
      const stateOf = async () => (await repo.data(ITEM, "_lifecycle")).state;
      const runsOf = async (workflow: string): Promise<{ status: string }[]> =>
        JSON.parse(
          await repo.must("workflow", "history", "search", workflow, "--json"),
        ).results;
      const subject = await cleanPlan(repo, slack);

      const done = async (state: string) =>
        await stateOf() === state &&
        (await runsOf("outputs")).every(({ status }) => status === "succeeded");
      await repo.must(
        ...["access", "grant", "create", "--subject", "user:ann"],
        ...["--allow", "run", "--on", "workflow:acme-answer"],
      );
      for (const workflow of ["acme-planning", "acme-approving", "outputs"]) {
        await repo.must(
          ...["access", "grant", "create"],
          ...["--subject", "service:lifecycle-trigger"],
          ...["--allow", "signal", "--on", `workflow:${workflow}`],
        );
      }
      await repo.serve({ ann: "no-such" }, async (_, run) => {
        await until(
          "the item waits",
          async () => await stateOf() === "approving",
        );
        // Asked before the wait began, so nobody waits for a schedule.
        assertEquals(slack.button(), `owner ${subject}`);
        const before = (await runsOf("outputs")).length;
        await until(
          "the wait has started outputs again",
          async () => (await runsOf("outputs")).length > before,
        );
        await until("which had nothing to change", () => done("approving"));
        assertEquals(slack.asked, ["chat.postMessage"]);

        const { ok, output } = await run(
          "ann",
          ...["workflow", "run", "acme-answer", "--input", `item=${ITEM}`],
          ...["--input", `subject=${subject}`, "--input", "approval=owner"],
          ...["--input", "answer=approved"],
        );
        assert(ok, output);
        await until("the button is gone", () => slack.button() === undefined);
        await until("and all is well", () => done("building"));
      });
      assertEquals(slack.asked, ["chat.postMessage", "chat.update"]);
      assertEquals(slack.messages.length, 1);
    }, await files());
  } finally {
    await slack.close();
  }
});
