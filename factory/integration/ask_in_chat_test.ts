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
import { fromFileUrl } from "@std/path";
import { stage } from "./drive/set_up.ts";
import { filesInReadme, Repo, until } from "./harness.ts";
import { block } from "./process/output_set_up.ts";
import { Slack } from "./process/slack.ts";

const ITEM = "acme-1";
const LEDGER = `${ITEM}-approval`;

const readme = (path: string) =>
  Deno.readTextFile(fromFileUrl(new URL(`../${path}`, import.meta.url)));

/** The one part of a text that this finds. */
function part(text: string, found: RegExp): string {
  const all = [...text.matchAll(found)];
  assertEquals(all.length, 1, `${found} is there ${all.length} times`);
  return all[0][1];
}

/** The factory README's files, whose process also starts `outputs`. */
async function files(): Promise<Record<string, string>> {
  const own = await filesInReadme();
  const shown = part(
    await readme("ledgers/outputs/README.md"),
    /^ {4}triggers: \["open", "closed"\](\.map\([\s\S]*?^ {4}\}\)\)),$/gm,
  );
  const process = own["acme_process.ts"];
  const stages = part(process, /^ {4}triggers: (\[[\s\S]*?^ {4}\}\)\)),$/gm);
  return {
    "acme_stages.ts": own["acme_stages.ts"],
    "acme_process.ts": process.replace(
      stages,
      () =>
        `[...${stages}, ...states.filter((state) => state !== "new")${shown}]`,
    ),
    "work.ts": await Deno.readTextFile(
      fromFileUrl(new URL("drive/work.ts", import.meta.url)),
    ),
  };
}

/** The lease README's stage, which ends as the approval README says. */
async function planning(): Promise<string> {
  const end = part(
    await readme("ledgers/approval/README.md"),
    /^```yaml\n(- name: ask\n[\s\S]*?)^```$/gm,
  ).replace("step: verify", "step: look");
  const whole = await stage("planning", "acme_planned");
  const move = part(
    whole,
    /^( {6}- name: move\n[\s\S]*?)^ {6}- name: failed/gm,
  );
  const look = `- name: look
  dependsOn: [{ step: work, condition: { type: succeeded } }]
  task: { type: behavior, behavior: "\${{ inputs.item }}", methodName: summary }
`;
  return whole.replace(
    move,
    () => `${look}${end}`.replaceAll(/^(?=.)/gm, "      "),
  );
}

/** The workflow `outputs`, with the settings that ask in Slack. */
async function outputs(): Promise<string> {
  const purposes = (await block("slack-purpose"))
    .replaceAll(/^(?=.)/gm, " ".repeat(14));
  const whole = await block("outputs");
  return whole.replace(
    part(whole, /^ {12}settings:\n([\s\S]*?)^ {6}- name: render$/gm),
    () => purposes,
  );
}

const approvalWorkflow = async (name: string) =>
  part(
    await readme("ledgers/approval/README.md"),
    new RegExp(
      `^\`\`\`yaml\\n# workflow: ${name}\\n([\\s\\S]*?)^\`\`\`$`,
      "gm",
    ),
  );

Deno.test("a clean plan is asked about in Slack, the item waits, and an answer takes the button away", async () => {
  const slack = new Slack();
  try {
    await Repo.with(async (repo) => {
      const stateOf = async () => (await repo.data(ITEM, "_lifecycle")).state;
      const runsOf = async (workflow: string): Promise<{ status: string }[]> =>
        JSON.parse(
          await repo.must("workflow", "history", "search", workflow, "--json"),
        ).results;
      await slack.connect(repo);
      await repo.workflow("acme-planning", await planning());
      await repo.workflow("outputs", await outputs());
      for (const name of ["acme-answer", "acme-approving"]) {
        await repo.workflow(name, await approvalWorkflow(name));
      }
      await repo.create("@swamp/factory/item", ITEM);
      await repo.create("@swamp/factory/findings", `${ITEM}-findings`);
      await repo.create("@swamp/factory/approval", LEDGER);
      await repo.run(ITEM, "open", { title: "Fix it" });
      await repo.run(`${ITEM}-findings`, "open", {
        settings: { requiredVerifiers: { plan: ["security"] } },
      });
      await repo.run(LEDGER, "open", {
        settings: {
          people: { ann: ["user:ann"] },
          approvals: { plan: { owner: { from: ["ann"] } } },
        },
      });
      const subject = await repo.advance(ITEM, "plan", "v1");
      await repo.run(`${ITEM}-findings`, "record", {
        ...{ subject, verifier: "security", verdict: "pass", findings: [] },
      });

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
