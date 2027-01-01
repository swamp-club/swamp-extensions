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
/** A stage that asks for an approval in Slack, as the READMEs say. */
import { assert, assertEquals } from "@std/assert";
import { fromFileUrl } from "@std/path";
import { stage } from "../drive/set_up.ts";
import { filesInReadme, type Repo } from "../harness.ts";
import { block } from "./output_set_up.ts";
import type { Slack } from "./slack.ts";

export const ITEM = "acme-1";
const LEDGER = `${ITEM}-approval`;

const readme = (path: string) =>
  Deno.readTextFile(fromFileUrl(new URL(`../../${path}`, import.meta.url)));

/** The one part of a text that this finds. */
function part(text: string, found: RegExp): string {
  const all = [...text.matchAll(found)];
  assertEquals(all.length, 1, `${found} is there ${all.length} times`);
  return all[0][1];
}

/** The factory README's files, whose process also starts `outputs`. */
export async function files(): Promise<Record<string, string>> {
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
      fromFileUrl(new URL("../drive/work.ts", import.meta.url)),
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

/** One of the output's workflows, with the settings that ask in Slack. */
async function asking(name: "outputs" | "outputs-again"): Promise<string> {
  const purposes = (await block("slack-purpose"))
    .replaceAll(/^(?=.)/gm, " ".repeat(14));
  const whole = await block(name);
  return whole.replace(
    part(whole, /^ {12}settings:\n([\s\S]*?)^ +- name: render$/gm),
    () => purposes,
  );
}

/** The workflow on a schedule, every minute instead of every five. */
export async function outputsAgain(): Promise<string> {
  const text = (await asking("outputs-again"))
    .replaceAll('"incident-"', '"acme-"');
  const soon = text.replace("*/5 *", "* *");
  assert(soon !== text);
  return soon;
}

const approvalWorkflow = async (name: string) =>
  part(
    await readme("ledgers/approval/README.md"),
    new RegExp(
      `^\`\`\`yaml\\n# workflow: ${name}\\n([\\s\\S]*?)^\`\`\`$`,
      "gm",
    ),
  );

/** Sets an item up with a clean plan, and returns the plan's subject. */
export async function cleanPlan(
  repo: Repo,
  slack: Slack,
  change: (outputs: string) => string = (same) => same,
): Promise<string> {
  await slack.connect(repo);
  await repo.workflow("acme-planning", await planning());
  await repo.workflow("outputs", change(await asking("outputs")));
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
  return subject;
}
