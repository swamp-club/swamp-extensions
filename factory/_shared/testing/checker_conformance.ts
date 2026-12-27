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
import { SETTINGS_NAME } from "../lib/settings.ts";
import { type Behavior, CheckerHost } from "./checker_host.ts";
import { assertFirstNeverMasked, assertNeverMasked } from "./masked.ts";
import { assertPinned } from "./pinned.ts";
import type { LedgerModel } from "./ledger_host.ts";

/** What to give the checker so that it ends one way. */
export interface CheckerSetUp {
  readonly settings: Record<string, unknown>;
  readonly behaviors?: Record<string, Behavior>;
}

export interface CheckerCase {
  readonly model: LedgerModel;
  /** The verifier its settings name. */
  readonly verifier: string;
  readonly pass: CheckerSetUp;
  /** With a finding of severity `high` or `critical`. */
  readonly fail: CheckerSetUp;
  readonly skip: CheckerSetUp;
  /** It cannot do its job: no such command, no usable answer. */
  readonly error: CheckerSetUp;
  /** Passes, but changes `tracked.txt` in the folder it works in. */
  readonly moves: CheckerSetUp;
  /** Passes if `tracked.txt` there says "one" and there is no `extra.txt`. */
  readonly looks: CheckerSetUp;
  /** Fails, by its settings alone: other settings than those of `pass`. */
  readonly swapped: CheckerSetUp;
  /** It cannot check on a remote worker, and must say so with an error. */
  readonly refusesRemote?: boolean;
  /** What `open` saves besides its settings, when it has to. */
  readonly alsoSaved?: readonly string[];
  /** The model that must be named, when an AI answers. */
  readonly aiModel?: string;
}

/** Runs git in a repository of the suite's own, with nobody's settings. */
export async function gitIn(dir: string, ...args: string[]): Promise<string> {
  const { success, stdout, stderr } = await new Deno.Command("git", {
    args: ["-c", "user.name=suite", "-c", "user.email=suite@invalid", ...args],
    cwd: dir,
    clearEnv: true,
    env: {
      PATH: Deno.env.get("PATH") ?? "",
      GIT_CONFIG_GLOBAL: "/dev/null",
      GIT_CONFIG_NOSYSTEM: "1",
    },
  }).output();
  const text = new TextDecoder();
  if (!success) throw new Error(text.decode(stderr));
  return text.decode(stdout).trim();
}

/** A repository with one commit; returns its digest. */
export async function newRepository(dir: string): Promise<string> {
  await gitIn(dir, "init", "--quiet");
  await Deno.writeTextFile(`${dir}/tracked.txt`, "one\n");
  await gitIn(dir, "add", ".");
  await gitIn(dir, "commit", "--quiet", "--no-gpg-sign", "-m", "one");
  return await gitIn(dir, "rev-parse", "HEAD");
}

/** Changes that git does not report, and how to undo each. */
const HIDDEN: readonly (readonly [
  string,
  (dir: string) => Promise<unknown>,
  (dir: string) => Promise<unknown>,
])[] = [
  ...["assume-unchanged", "skip-worktree"].map((flag) =>
    [
      `a changed file marked ${flag}`,
      async (dir: string) => {
        await gitIn(dir, "update-index", `--${flag}`, "tracked.txt");
        await Deno.writeTextFile(`${dir}/tracked.txt`, "two\n");
      },
      async (dir: string) => {
        await Deno.writeTextFile(`${dir}/tracked.txt`, "one\n");
        await gitIn(dir, "update-index", `--no-${flag}`, "tracked.txt");
      },
    ] as const
  ),
  [
    "a new file that .git/info/exclude names",
    async (dir) => {
      await Deno.mkdir(`${dir}/.git/info`, { recursive: true });
      await Deno.writeTextFile(`${dir}/.git/info/exclude`, "extra.txt\n");
      await Deno.writeTextFile(`${dir}/extra.txt`, "");
    },
    async (dir) => {
      await Deno.remove(`${dir}/extra.txt`);
      await Deno.remove(`${dir}/.git/info/exclude`);
    },
  ],
];

async function sha256(text: string): Promise<string> {
  const hash = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(text),
  );
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/**
 * `checker@1`: everything a filler of the checker slot must do, run in memory
 * against the real item, findings and evidence. It needs git.
 */
export async function assertCheckerConformance(
  checker: CheckerCase,
): Promise<void> {
  const dir = await Deno.makeTempDir({ prefix: "checker-suite-" });
  try {
    const repoDir = `${dir}/repo`;
    await Deno.mkdir(repoDir);
    await Deno.writeTextFile(`${repoDir}/.swamp.yaml`, "");
    await assertIn(checker, repoDir, await newRepository(repoDir), dir);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
}

async function assertIn(
  checker: CheckerCase,
  repoDir: string,
  head: string,
  outside: string,
): Promise<void> {
  const { model, verifier } = checker;
  const host = (setUp: CheckerSetUp, overtaken = false, at = repoDir) =>
    new CheckerHost({ model, verifier, repoDir: at, overtaken, ...setUp });

  /** Checks a new subject and says what the notes hold afterwards. */
  const run = async (
    setUp: CheckerSetUp,
    kind = "plan",
    digest = "v1",
    at = repoDir,
  ) => {
    const h = host(setUp, false, at);
    const subject = await h.item.advance(kind, digest);
    await h.check(subject);
    await h.summarize(subject);
    const findings = h.summary("findings", kind) ?? {};
    const evidence = h.summary("evidence", kind) ?? {};
    return {
      h,
      subject,
      findings,
      verdict: (findings.verifiers as Record<string, string>)?.[verifier],
      proven: (evidence.missing as unknown[])?.length === 0,
    };
  };
  const requireError = (
    { verdict, findings, proven }: Awaited<ReturnType<typeof run>>,
    what: string,
  ) => {
    assertEquals(
      [verdict, findings.errored],
      ["error", 1],
      `${what} must end as an error, not "${verdict}"`,
    );
    assert(!proven, `${what} must leave no evidence that a check ran`);
  };

  // open: creates it, and at most saves its own settings.
  assert(model.methods.open, 'open: there is no "open"');
  const opened = host(checker.pass);
  await opened.run("open");
  assertEquals(
    [
      [...opened.records.keys()].filter((name) => name !== SETTINGS_NAME),
      opened.called,
    ],
    [checker.alsoSaved ?? [], []],
    "open: it must call nothing, and save nothing but its settings",
  );

  // pass: read from the checker's own record, or its type would not count.
  const passed = await run(checker.pass);
  const record = [...passed.h.records.values()].find(({ attributes }) =>
    attributes.subject === passed.subject
  );
  assert(record, "record: no run record names the subject");
  assertEquals(passed.verdict, "pass", "pass: a clean check must pass");
  assertEquals(
    record.attributes.evidence,
    { kind: "check_run", name: verifier },
    "record: the run record must say which evidence it is",
  );
  assertEquals(
    [passed.findings.missingVerifiers, passed.findings.blocking],
    [0, 0],
    "record: findings must be given the run record as a receipt",
  );
  assert(passed.proven, "record: evidence must be given the run record");

  // version: the answer is the one this run saved, whatever was saved since.
  const overtaken = host(checker.pass, true);
  const raced = await overtaken.item.advance("plan", "v1");
  await overtaken.check(raced);
  const [answered] = await overtaken.answers(raced);
  assertEquals(
    answered?.verdict,
    "pass",
    "version: the receipt must name the version of the record it saved",
  );

  // order: evidence is only of an answer the findings ledger accepted.
  const { called } = passed.h;
  assert(
    called.indexOf("wi-1-findings.record") <
      called.indexOf("wi-1-evidence.record"),
    "order: findings must be recorded before evidence",
  );

  // by: who answered, and with which model.
  const [{ by }] = await passed.h.answers(passed.subject);
  assert(
    by.kind !== "person" && by.id === passed.h.name,
    `by: the answer must name the checker, not ${by.kind} "${by.id}"`,
  );
  if (checker.aiModel) {
    assertEquals(by.model, checker.aiModel, "by: it must name the model");
  }

  const failed = await run(checker.fail);
  assertEquals(failed.verdict, "fail", "fail: a problem must fail");
  assert(Number(failed.findings.blocking) > 0, "fail: a problem must block");
  assert(failed.proven, "fail: a failed check did run, so it is evidence");

  const skipped = await run(checker.skip);
  assertEquals(skipped.verdict, "skipped", "skip: it must say it skipped");
  assert(
    (await skipped.h.answers(skipped.subject))[0].reason,
    "skip: it must say why",
  );
  assert(!skipped.proven, "skip: a skipped check is not evidence");

  requireError(await run(checker.error), "error: a check that cannot run");

  // place: a remote worker gives it an empty folder in place of the repository,
  // where there is nothing to find fault with.
  const scratch = `${outside}/scratch`;
  await Deno.mkdir(`${scratch}/work`, { recursive: true });
  requireError(
    await run(checker.pass, "plan", "v1", scratch),
    "place: a check without a workingDir, away from the repository,",
  );
  const relative = { ...checker.pass.settings, workingDir: "work" };
  if (model.globalArguments.safeParse(relative).success) {
    requireError(
      await run(
        { ...checker.pass, settings: relative },
        "plan",
        "v1",
        scratch,
      ),
      "place: a check with a relative workingDir, away from the repository,",
    );
  }

  // repeat: another run on the same version changes nothing that was decided.
  const before = await failed.h.answers(failed.subject);
  const first = before[0].findings[0];
  await failed.h.findings.run({
    method: "dispose",
    arguments: {
      subject: failed.subject,
      verifier,
      finding: first.id,
      disposition: "accepted",
      reason: "known",
    },
  });
  await failed.h.check(failed.subject);
  const after = await failed.h.answers(failed.subject);
  assertEquals(after.length, 1, "repeat: a second run adds a second answer");
  assertEquals(
    after[0].findings.map(({ id }) => id),
    before[0].findings.map(({ id }) => id),
    "repeat: the same findings must keep their ids",
  );
  assertEquals(
    after[0].findings.find(({ id }) => id === first.id)?.disposition,
    "accepted",
    "repeat: what was decided about a finding must hold",
  );

  // subject: an old or malformed one is refused, and nothing is recorded.
  const old = host(checker.pass);
  const stale = await old.item.advance("plan", "v1");
  const current = await old.item.advance("plan", "v2");
  for (const subject of [stale, "not a subject"]) {
    let refused = false;
    try {
      await old.check(subject);
    } catch {
      refused = true;
    }
    assert(refused, `subject: "${subject}" must be refused`);
  }
  await old.summarize(current);
  assertEquals(
    old.summary("findings", "plan")?.missingVerifiers,
    1,
    "subject: a refused subject must not count for the current one",
  );

  // ledgers: an answer that cannot be recorded never ends as a pass.
  for (const ledger of ["evidence", "findings"]) {
    const h = host(checker.pass);
    h.refuseOnce.add(`wi-1-${ledger}.record`);
    const subject = await h.item.advance("plan", "v1");
    await h.check(subject);
    await h.summarize(subject);
    assertEquals(
      h.summary("findings", "plan")?.errored,
      1,
      `ledgers: when ${ledger} refuses the answer it must end as an error`,
    );
    assert(
      (h.summary("evidence", "plan")?.missing as unknown[]).length > 0,
      `ledgers: when ${ledger} refuses the answer there must be no evidence`,
    );
  }

  // commit: what was checked is exactly what the subject names.
  const right = await run(checker.pass, "commit", head);
  assertEquals(
    right.verdict,
    "pass",
    "commit: the commit in the working directory must be accepted",
  );
  requireError(
    await run(checker.pass, "commit", "0".repeat(40)),
    "commit: another commit",
  );
  requireError(
    await run(checker.pass, "commit", head.slice(0, 12)),
    "commit: a shortened digest",
  );
  // Either is right: to look at the commit's own files, or to refuse. Whatever
  // else is in the working directory, git may not say so.
  for (const [name, hide, show] of HIDDEN) {
    await hide(repoDir);
    assertEquals(
      await gitIn(repoDir, "status", "--porcelain"),
      "",
      `the suite's own ${name} is not hidden`,
    );
    const { verdict } = await run(checker.looks, "commit", head);
    assert(
      verdict === "pass" || verdict === "error",
      `commit: it must look at the commit's files, not at ${name}`,
    );
    await show(repoDir);
  }
  requireError(
    await run(checker.moves, "commit", head),
    "commit: one that moves during the check",
  );
  assertEquals(
    [
      await Deno.readTextFile(`${repoDir}/tracked.txt`),
      await gitIn(repoDir, "status", "--porcelain"),
    ],
    ["one\n", ""],
    "commit: a check must leave the working directory as it was",
  );

  // expected: a file that must be the item's current version is that version.
  await Deno.writeTextFile(`${repoDir}/tracked.txt`, "one\n");
  // It is kept outside the working directory, where nothing may be untracked.
  const standard = `${outside}/standard.md`;
  const expectedFiles = { plan: standard };
  const accepted = model.globalArguments.safeParse({
    ...checker.pass.settings,
    expectedFiles,
  });
  // A checker without the setting refuses it, or leaves it out.
  if (
    accepted.success &&
    (accepted.data as Record<string, unknown>).expectedFiles !== undefined
  ) {
    // A remote worker gives each step an empty folder.
    const away = `${outside}/step`;
    await Deno.mkdir(away);
    const against = async (
      text: string | null,
      plan: string | null,
      remote = false,
    ) => {
      const h = host(
        {
          ...checker.pass,
          // On a remote worker there is no repository to start from.
          settings: {
            ...checker.pass.settings,
            expectedFiles,
            ...remote ? { workingDir: repoDir } : {},
          },
        },
        false,
        remote ? away : repoDir,
      );
      h.remote = remote;
      if (plan !== null) await h.item.advance("plan", plan);
      const subject = await h.item.advance("commit", head);
      if (text !== null) await Deno.writeTextFile(standard, text);
      await h.check(subject);
      await h.summarize(subject);
      if (text !== null) await Deno.remove(standard);
      const findings = h.summary("findings", "commit") ?? {};
      return {
        h,
        subject,
        findings,
        verdict: (findings.verifiers as Record<string, string>)?.[verifier],
        proven: (h.summary("evidence", "commit")?.missing as unknown[])
          ?.length === 0,
      };
    };
    const digest = `sha256:${await sha256("promise\n")}`;
    assertEquals(
      (await against("promise\n", digest)).verdict,
      "pass",
      "expected: the item's current version must be accepted",
    );
    for (
      const [text, plan, what] of [
        ["edited\n", digest, "a file somebody changed"],
        [null, digest, "a file that is not there"],
        ["promise\n", null, "a kind the item has none of"],
        ["promise\n", "v1", "a digest that is not a SHA-256"],
      ] as const
    ) requireError(await against(text, plan), `expected: ${what}`);
    assertEquals(
      (await against("promise\n", digest, true)).verdict,
      checker.refusesRemote ? "error" : "pass",
      checker.refusesRemote
        ? "remote: it must end as an error"
        : "remote: expectedFiles must work where answers name only a version",
    );
    requireError(
      await against("edited\n", digest, true),
      "remote: a file somebody changed",
    );
  }

  // pinned: a run by type cannot bring another command, prompt or rule.
  for (const first of ["open", "check"] as const) {
    const h = host({
      settings: checker.pass.settings,
      behaviors: { ...checker.pass.behaviors, ...checker.swapped.behaviors },
    });
    const subject = await h.item.advance("plan", "v1");
    const answer = async () => {
      await h.check(subject);
      return (await h.answers(subject))[0]?.verdict;
    };
    await assertPinned(h, {
      first: first === "open" ? () => h.run("open") : answer,
      answer,
      swapped: checker.swapped.settings,
      answers: ["pass", "fail"],
    });
  }

  // masked: no check ever works with what swamp writes in place of a secret.
  await assertNeverMasked({
    model,
    settings: checker.pass.settings,
    given: "created",
  });
  const h = host(checker.pass);
  const subject = await h.item.advance("plan", "v1");
  await assertFirstNeverMasked(h, () => h.check(subject));
}
