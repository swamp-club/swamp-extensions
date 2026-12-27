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
import { fromFileUrl, join } from "@std/path";
import {
  gitIn,
  newRepository,
} from "../../_shared/testing/checker_conformance.ts";
import { withFolder } from "../../_shared/testing/outside_temporary.ts";
import {
  DONE,
  placeAgent,
  VERSION,
} from "../../slots/worker-agent/testing/stand_in.ts";
import { filesOf, Repo, type Shared, until } from "../harness.ts";

export { gitIn };
export const WORKER = "@swamp/factory/worker-agent";
const COMMAND = "@swamp/factory/checker-command";
const FACTORY = fromFileUrl(new URL("../../", import.meta.url));

export const SETTINGS = {
  approvedWhen: "notes.plan.missing == []",
  agent: { version: VERSION, auth: "cli" },
  scope: ["tracked.txt", "src/**"],
  budget: { usd: 1, minutes: 5, attempts: 3 },
};

/** A swamp repository outside every temporary folder. */
export const withRepo = async (
  test: (repo: Repo) => Promise<void>,
  datastore?: Shared,
) => {
  const files = await filesOf("lease", "process.ts");
  await withFolder((dir) => Repo.in(dir, test, files, datastore));
};

/**
 * The README's stage, with the CLI version of the stand-in. Each item has its
 * repository in this folder.
 */
export async function readmeStage(forge: string): Promise<string> {
  const readme = await Deno.readTextFile(
    join(FACTORY, "slots/worker-agent/README.md"),
  );
  const stage = readme.match(/^```yaml\n(inputs:[\s\S]*?)^```$/m)![1];
  const changed = stage.replace('version: "2.1.357"', `version: "${VERSION}"`);
  assert(changed !== stage, "The stage names no CLI version");
  const address = "git@example.com:acme/shop.git";
  assert(changed.includes(address), "The stage names no repository");
  return changed.replace(address, `${forge}/\${{ inputs.item }}.git`);
}

/** Puts an item's checkout at its forge, with this test, and nowhere else. */
export async function atForge(
  repo: Repo,
  item: string,
  checkout: string,
  test: string,
): Promise<{ remote: string; base: string }> {
  await Deno.writeTextFile(`${checkout}/test.sh`, test);
  await gitIn(checkout, "add", ".");
  await gitIn(checkout, "commit", "-qm", "test", "--no-gpg-sign");
  await gitIn(checkout, "branch", "-M", "main");
  const base = await gitIn(checkout, "rev-parse", "HEAD");
  const remote = join(repo.dir, "forge", `${item}.git`);
  await gitIn(repo.dir, "clone", "-q", "--bare", checkout, remote);
  await Deno.remove(checkout, { recursive: true });
  return { remote, base };
}

/** An open item with a plan and its ledgers, and a checkout. */
export async function openItem(
  repo: Repo,
  item: string,
): Promise<{ plan: string; checkout: string; base: string }> {
  const checkout = join(repo.dir, "work", item);
  await Deno.mkdir(checkout, { recursive: true });
  const base = await newRepository(checkout);
  await repo.create("@swamp/factory/item", item, { leases: [`lease-${item}`] });
  await repo.run(item, "open", { title: "Fix it" });
  await repo.runType("@swamp/factory/plan", "open", `${item}-plan`, {
    settings: { requiredSteps: [] },
  });
  await repo.runType("@swamp/factory/evidence", "open", `${item}-evidence`, {
    settings: {
      requiredEvidence: {
        plan: [],
        commit: [{ kind: "work", type: WORKER, checker: "worker" }],
      },
    },
  });
  await repo.run(`${item}-plan`, "write", {
    body: "What to do",
    steps: [{ id: "do", text: "change tracked.txt" }],
  });
  const { subject } = await repo.data(item, "subject-plan");
  return { plan: String(subject), checkout, base };
}

/** An item with a workspace that this rule guards, before its first commit. */
export async function prepared(repo: Repo, item: string, pushWhen = "true") {
  const { plan, checkout } = await openItem(repo, item);
  const { remote } = await atForge(repo, item, checkout, "true\n");
  await repo.run(`${item}-evidence`, "repin", {
    settings: { requiredEvidence: { plan: [], commit: ["delivered"] } },
  });
  await repo.runType("@swamp/factory/lease", "open", `lease-${item}`, {
    settings: { workspace: { path: checkout }, term: 30 },
  });
  await repo.run(`lease-${item}`, "acquire", { subject: plan });
  await repo.create("@swamp/factory/workspace-git", `${item}-workspace`, {
    lease: `lease-${item}`,
    remote,
    base: "main",
    pushWhen,
  });
  const prepare = () =>
    repo.run(`${item}-workspace`, "prepare", { subject: plan });
  await prepare();
  return { plan, checkout, remote, prepare };
}

/** Commits in an item's workspace and saves it. Returns the commit. */
export async function committed(
  repo: Repo,
  item: string,
  { plan, checkout }: { plan: string; checkout: string },
): Promise<string> {
  await Deno.writeTextFile(join(checkout, "tracked.txt"), "first\n");
  await gitIn(checkout, "commit", "-qam", "first", "--no-gpg-sign");
  const commit = await gitIn(checkout, "rev-parse", "HEAD");
  await repo.advance(item, "commit", commit);
  await repo.run(`${item}-workspace`, "save", { subject: plan });
  return commit;
}

/** The same, with the lease held and a worker of these settings. */
export async function readyToWork(
  repo: Repo,
  item: string,
  settings: Record<string, unknown> = {},
  workspace: Record<string, unknown> = {},
) {
  const opened = await openItem(repo, item);
  const lease = `lease-${item}`;
  await repo.runType("@swamp/factory/lease", "open", lease, {
    settings: {
      workspace: { path: `work/${item}`, ...workspace },
      term: 30,
    },
  });
  await repo.run(lease, "acquire", { subject: opened.plan });
  await repo.create(WORKER, `${item}-worker`, {
    ...SETTINGS,
    lease,
    ...settings,
  });
  return opened;
}

/**
 * Has the agent write how often it was started, so each time something else,
 * and gives the item a check that passes from the start `passes` on.
 */
export async function countsUp(repo: Repo, item: string, passes: number) {
  await placeAgent(
    repo.dir,
    `wc -c <"$here/starts" | tr -d ' ' >tracked.txt; ${DONE}`,
  );
  await checksFor(repo, item, passes);
}

export async function checksFor(repo: Repo, item: string, passes: number) {
  await repo.runType("@swamp/factory/findings", "open", `${item}-findings`, {
    settings: { requiredVerifiers: { commit: ["tests"] } },
  });
  await repo.runType(COMMAND, "open", `${item}-tests`, {
    verifier: "tests",
    workingDir: join(repo.dir, "work", item),
    command: ["sh", "-c", `test "$(cat tracked.txt)" -ge ${passes}`],
  });
}

/** What the last verify came to. */
export async function outcomeOf(repo: Repo, item: string) {
  const { result, why } = await repo.data(`${item}-findings`, "outcome-main");
  return { result, why: String(why) };
}

/** The evidence of work, or of its repair, on the item's current subject. */
export async function workOn(
  repo: Repo,
  item: string,
  kind: string,
  of = "work",
) {
  await repo.run(`${item}-evidence`, "show");
  const view = await repo.data(`${item}-evidence`, "view-main") as {
    subjects: {
      subject: string;
      entries: { kind: string; data: Record<string, unknown> }[];
    }[];
  };
  const { subject } = await repo.data(item, `subject-${kind}`);
  return view.subjects.find((one) => one.subject === subject)?.entries
    .find(({ kind }) => kind === of)?.data;
}

export const there = (path: string) =>
  Deno.stat(path).then(() => true, () => false);

/** Ends a run as a crash would. */
export async function kill(run: Deno.ChildProcess): Promise<void> {
  run.kill("SIGKILL");
  assertEquals((await run.status).signal, "SIGKILL", "It ended by itself");
}

/** Keeps the item busy, so whatever calls it waits, until it is let go. */
export async function busy(
  repo: Repo,
  item: string,
): Promise<() => Promise<void>> {
  const file = join(repo.dir, "busy");
  const hang = repo.start(
    ...["behavior", "run", item, "acme_hang", "--input", `file=${file}`],
  );
  await until("the item is busy", () => there(file));
  return async () => {
    await Deno.remove(file);
    await hang.status;
  };
}
