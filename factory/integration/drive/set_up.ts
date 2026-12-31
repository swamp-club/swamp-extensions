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
import { assert, assertEquals } from "@std/assert";
import { join } from "@std/path";
import { withFolder } from "../../_shared/testing/outside_temporary.ts";
import { filesInReadme, filesOf, Repo, type Shared } from "../harness.ts";

export const ITEM = "acme-1";
export const DRIVE = [
  ...["workflow", "run", "@swamp/factory/drive"],
  ...["--input", `item=${ITEM}`, "--input", "next=acme_next"],
];

/** The lease README's guard of a step that works. */
export const KEPT =
  `\${{ !model.method('lease-' + inputs.item + '-stage-building', 'keep', {'turn': steps.claim.outputs.turn}).mayWork }}`;

/** The outputs README's workflow, as a step of a stage. */
const TELL = `- name: tell
  dependsOn: [{ step: work, condition: { type: succeeded } }]
  guard: "${KEPT}"
  task: { type: workflow, workflowIdOrName: outputs, inputs: { item: "\${{ inputs.item }}" } }
`;

/** The lease README's stage, with countable work and a move after it. */
export async function stage(
  state: string,
  move: string,
  isTold = false,
): Promise<string> {
  const readme = await Deno.readTextFile(
    new URL("../../ledgers/lease/README.md", import.meta.url),
  );
  const steps = readme.match(
    /^```yaml\n(- name: claim\n[\s\S]*?)^ {2}# \.\.\.\n```$/m,
  )
    ?.[1];
  const end = readme.match(/^```yaml\n(- name: failed\n[\s\S]*?)^```$/m)?.[1];
  if (!steps?.includes(KEPT) || !end) {
    throw new Error("The lease README has no stage");
  }
  const own = `${steps}  task:
    type: behavior
    behaviorType: "@demo/work"
    behaviorName: \${{ inputs.item }}-work
    methodName: work
    inputs: { item: "\${{ inputs.item }}", state: ${state} }
${isTold ? TELL : ""}- name: move
  dependsOn: [{ step: ${
    isTold ? "tell" : "work"
  }, condition: { type: succeeded } }]
  guard: "${KEPT}"
  task: { type: behavior, behavior: "\${{ inputs.item }}", methodName: ${move} }
${end}`;
  const whole = own.replaceAll("state: building", `state: ${state}`)
    .replaceAll("-stage-building", `-stage-${state}`)
    .replaceAll("!= 'building'", `!= '${state}'`);
  return `trigger: { signal: { key: stage, scope: item } }
inputs:
  properties: { item: { type: string }, id: { type: string, default: "" } }
  required: [item]
jobs:
  - name: stage
    steps:
${whole.replaceAll(/^(?=.)/gm, "      ")}`;
}

/** The same without `failed`, for a stage that may be tried again. */
export function triedAgain(whole: string): string {
  const other = whole.replace(
    /^ *- name: failed\n[\s\S]*?(?=^ *- name: end$)/m,
    "",
  )
    .replace("{ step: failed, ", "{ step: move, ");
  if (other.includes("failed") || other === whole) {
    throw new Error("The lease README's stage has no step that is left out");
  }
  return other;
}

/** The README's stages and its `next`, with a process that has no gates. */
export async function files(after = "2h"): Promise<Record<string, string>> {
  const readme = await filesInReadme();
  const own = await filesOf("drive", "acme_process.ts", "work.ts");
  const { "worker.ts": worker } = await filesOf("process", "worker.ts");
  return {
    "acme_stages.ts": readme["acme_stages.ts"],
    "acme_next.ts": readme["acme_next.ts"],
    "acme_process.ts": own["acme_process.ts"].replace("AFTER", after),
    "work.ts": own["work.ts"],
    "worker.ts": worker,
  };
}

/** Moves that wait while there is a file `hold-move`, to be cut off in one. */
export function heldMoves(own: Record<string, string>): Record<string, string> {
  const end = "return Promise.resolve({ dataHandles: [] });";
  const stages = own["acme_stages.ts"];
  if (stages.split(end).length !== 2) {
    throw new Error("The README's stage methods end in another way");
  }
  const held = `const { repoDir } = context as unknown as { repoDir: string };
    const there = () =>
      Deno.stat(repoDir + "/hold-move").then(() => true, () => false);
    return (async () => {
      while (await there()) {
        await Deno.writeTextFile(repoDir + "/moving", "");
        await new Promise((resolve) => setTimeout(resolve, 50));
      }
      return { dataHandles: [] };
    })();`;
  return { ...own, "acme_stages.ts": stages.replace(end, held) };
}

export async function withStages(
  test: (repo: Repo) => Promise<void>,
  after = "2h",
  datastore?: Shared,
  change = (own: Record<string, string>) => own,
): Promise<void> {
  await Repo.with(
    async (repo) => {
      await repo.workflow(
        "acme-planning",
        await stage("planning", "acme_planned"),
      );
      await repo.workflow(
        "acme-building",
        await stage("building", "acme_ship"),
      );
      await repo.runType("@swamp/factory/item", "open", ITEM, { title: "Fix" });
      await test(repo);
    },
    change(await files(after)),
    datastore,
  );
}

/** The step that works, up to its end. */
export const WORK =
  /task:\n +type: behavior\n +behaviorType: "@demo\/work"[\s\S]*?\}\n/;

const VERIFY = `task:
          type: workflow
          workflowIdOrName: "@swamp/factory/verify"
          inputs:
            item: \${{ inputs.item }}
            kind: plan
            checkers: ["\${{ inputs.item }}-tests"]
            since: \${{ steps.claim.outputs.entered }}
            lease: lease-\${{ inputs.item }}-stage-planning
            turn: \${{ steps.claim.outputs.turn }}
`;

/**
 * A review that says when it starts and ends, and which earlier ones still run
 * at its start. It takes as long as `<hold>` is there, or `<hold>-<n>` for the
 * nth, and fails with `<hold>-fails-<n>`, or while its second argument names a
 * file that is not there.
 */
const REVIEW = `
n=$(( $(grep -c "^start" "$0" 2>/dev/null) + 1 ))
beside=$(for p in $(sed -n "s/^start \\([0-9]*\\).*/\\1/p" "$0" 2>/dev/null); do
  kill -0 $p 2>/dev/null && printf "%s," $p; done)
echo "start $$ $(date +%T) beside:$beside" >> "$0"
while [ -e "$1" ] || [ -e "$1-$n" ]; do sleep 0.2; done
echo "end $$ $(date +%T)" >> "$0"
[ ! -e "$1-fails-$n" ] && { [ -z "$2" ] || [ -e "$2" ]; }
`;

/** Has the stage review the item's plan, by a checker that counts its runs. */
export async function reviewing(
  repo: Repo,
  change: (whole: string) => string = (whole) => whole,
  /** What must be there before it passes. */
  needs = "",
) {
  for (
    const [ledger, settings] of [
      ["findings", { requiredVerifiers: { plan: ["tests"] } }],
      ["evidence", {
        requiredEvidence: { plan: [{ kind: "check_run", name: "tests" }] },
      }],
    ] as const
  ) {
    await repo.runType(
      `@swamp/factory/${ledger}`,
      "open",
      `${ITEM}-${ledger}`,
      { settings },
    );
  }
  await repo.advance(ITEM, "plan", "v1");
  const log = join(repo.dir, "reviews");
  const settings = {
    verifier: "tests",
    command: ["sh", "-c", REVIEW, log, join(repo.dir, "hold-review"), needs],
  };
  await repo.runType(
    "@swamp/factory/checker-command",
    "open",
    `${ITEM}-tests`,
    settings,
  );
  const history = async () =>
    (await Deno.readTextFile(log).catch(() => "")).split("\n").filter(Boolean);
  const reviews = async () =>
    (await history()).filter((line) => line.startsWith("start")).length;
  await repo.must("workflow", "delete", "acme-planning", "--force");
  await repo.workflow(
    "acme-planning",
    change((await stage("planning", "acme_planned")).replace(WORK, VERIFY)),
  );

  return { reviews, history, settings };
}

export const next = (repo: Repo) => repo.data(ITEM, "view-next");
export const lines = async (repo: Repo, state: string) =>
  (await Deno.readTextFile(join(repo.dir, `work-${ITEM}-${state}`)).catch(() =>
    ""
  )).split("\n").filter(Boolean);
export const hold = (repo: Repo) =>
  Deno.writeTextFile(join(repo.dir, "hold"), "");
export const letGo = (repo: Repo) => Deno.remove(join(repo.dir, "hold"));
export const claimed = (repo: Repo, state = "planning") =>
  repo.data(`lease-${ITEM}-stage-${state}`, "claim-main");

/** Every run of a workflow, newest first. */
export async function runsOf(repo: Repo, workflow?: string) {
  const { results } = JSON.parse(
    await repo.must("workflow", "history", "search", "--json"),
  );
  return (results as { runId: string; workflowName: string; status: string }[])
    .filter((
      { workflowName },
    ) => !workflow || workflowName === workflow);
}

/**
 * A folder, and whatever this variable names as a JSON list, such as S3 and GCS
 * emulators. See `output_clones_test.ts`.
 */
export const datastores = [
  undefined,
  ...JSON.parse(
    Deno.env.get("FACTORY_TEST_DATASTORES") ?? "[]",
  ) as Exclude<Shared, { path: string }>[],
];

/** Runs a test on a datastore of its own, in that folder or that bucket. */
export const onItsOwn = (
  datastore: typeof datastores[number],
  test: (shared: Shared) => Promise<void>,
): Promise<void> =>
  datastore
    ? test({
      ...datastore,
      config: { ...datastore.config, prefix: crypto.randomUUID() },
    })
    : withFolder((dir) =>
      test({ type: "filesystem", path: join(dir, "data") })
    );

export const nameOf = (datastore: typeof datastores[number]) =>
  datastore?.type ?? "a shared folder";

/** The files of a process whose approvals count without a server. */
export function withoutServer(
  own: Record<string, string>,
): Record<string, string> {
  const checked = "  `!${answered}.unchecked`,\n";
  const process = own["acme_process.ts"];
  assertEquals(process.split(checked).length, 2);
  return { ...own, "acme_process.ts": process.replace(checked, "") };
}

/** The approval ledger and its stage, with whoever runs this as the owner. */
export async function openApproval(repo: Repo) {
  const text = await Deno.readTextFile(
    new URL("../../ledgers/approval/README.md", import.meta.url),
  );
  const approving = text.split("```yaml\n# workflow: acme-approving\n")[1]
    ?.split("\n```")[0];
  assert(approving, "the approval README has no stage");
  await repo.workflow("acme-approving", `${approving}\n`);
  const { createdBy } = await repo.data(ITEM, "item-main") as {
    createdBy: { initiatedBy: string };
  };
  await repo.create("@swamp/factory/approval", `${ITEM}-approval`, {
    people: { me: [createdBy.initiatedBy] },
    approvals: { plan: { owner: { from: ["me"] } } },
    signIn: "not_checked",
  });
}

/** The plan has its approval, so its stage lets the item go on by itself. */
export async function approve(repo: Repo, subject: string) {
  const ledger = `${ITEM}-approval`;
  await repo.run(ledger, "ask", { subject });
  await repo.run(ledger, "answer", {
    ...{ subject, approval: "owner", answer: "approved" },
  });
}
