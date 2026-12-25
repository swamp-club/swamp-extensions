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
import { DeciderHost, type DeciderHostOptions } from "./decider_host.ts";
import type { LedgerModel } from "./ledger_host.ts";
import { assertFirstNeverMasked, assertNeverMasked } from "./masked.ts";
import { assertPinned } from "./pinned.ts";
import type { Behavior } from "./slot_host.ts";

/** What to give the decider so that it ends one way. */
export interface DeciderSetUp {
  readonly settings: Record<string, unknown>;
  readonly inputs?: Record<string, unknown>;
  readonly behaviors?: Record<string, Behavior>;
}

export interface DeciderCase {
  readonly model: LedgerModel;
  readonly question: string;
  readonly outcomes: readonly string[];
  /** Decides `outcome`, surely enough for a threshold of 0.8. */
  readonly decides: DeciderSetUp & { readonly outcome: string };
  /** Decides another outcome by its settings alone, from the same inputs. */
  readonly swapped: Omit<DeciderSetUp, "inputs"> & { readonly outcome: string };
  /** Every way it can fail to answer: unavailable, too slow, no input. */
  readonly cannot: Readonly<Record<string, DeciderSetUp>>;
  /** Every way it can answer that a person must decide, as when no rule holds. */
  readonly asks?: Readonly<Record<string, DeciderSetUp>>;
  /** What only an AI must do. */
  readonly ai?: {
    /** The model it must name. */
    readonly model: string;
    /** Answers with a confidence under 0.8. */
    readonly unsure: DeciderSetUp;
  };
}

/**
 * `decider@1`: everything a filler of the decider slot must do, run in memory
 * against the real item and decision ledger.
 */
export async function assertDeciderConformance(
  decider: DeciderCase,
): Promise<void> {
  const { model, question, outcomes, decides, swapped, cannot, asks = {}, ai } =
    decider;
  const host = (
    setUp: DeciderSetUp,
    more: Partial<DeciderHostOptions> = {},
  ) => new DeciderHost({ model, question, outcomes, ...setUp, ...more });

  /** Asks about a new subject. */
  const ask = async (setUp: DeciderSetUp, h = host(setUp)) => {
    const subject = await h.item.advance("plan", "v1");
    await h.decide(subject, setUp.inputs);
    const outcome = await h.outcome(subject);
    const answers = await h.answers(subject);
    return { h, subject, outcome, answers };
  };
  /** It must say that it did not answer, so that it can be asked again. */
  const requireNoAnswer = async (
    what: string,
    setUp: DeciderSetUp,
    h?: DeciderHost,
  ) => {
    const { outcome, answers } = await ask(setUp, h);
    const last = answers.at(-1);
    assertEquals(
      [outcome, last?.answered, last?.outcome],
      [undefined, false, "needs_person"],
      `${what} must be recorded as not answered, and leave the question open`,
    );
    assert(last?.reason, `${what} must say why`);
  };

  // open: creates it, and at most pins its own settings.
  assert(model.methods.open, 'open: there is no "open"');
  const opened = host(decides);
  await opened.run("open");
  assertEquals(
    [
      [...opened.records.keys()].filter((name) => name !== SETTINGS_NAME),
      opened.called,
    ],
    [[], []],
    "open: it must call nothing, and save nothing but its settings",
  );

  // record: read from the decider's own run, or its type would not count.
  const decided = await ask(decides);
  const recordOf = (h: DeciderHost, subject: string) =>
    [...h.records.values()].find(({ attributes }) =>
      attributes.subject === subject
    )?.attributes;
  const record = recordOf(decided.h, decided.subject);
  assert(record, "record: no run record names the subject");
  assertEquals(
    record.evidence,
    { kind: "decision", name: question },
    "record: the run record must say which question it answers",
  );
  assertEquals(
    decided.outcome,
    decides.outcome,
    "record: what it decided must reach the item's note",
  );

  // version: the answer is the one this run saved, whatever was saved since.
  const raced = await ask(decides, host(decides, { overtaken: true }));
  assertEquals(
    raced.outcome,
    decides.outcome,
    "version: the receipt must name the version of the record it saved",
  );

  // remote: on another machine, what a call answers must be read by version.
  const away = host(decides);
  away.remote = true;
  assertEquals(
    (await ask(decides, away)).outcome,
    decides.outcome,
    "remote: it must decide where answers name only a record's version",
  );

  // by: who decided, and for an AI with which model and how surely.
  const [{ by, confidence }] = decided.answers;
  assertEquals(
    [by.kind, by.id],
    [ai ? "agent" : "rule", decided.h.name],
    "by: the answer must name the decider and what it is",
  );
  if (ai) {
    assertEquals(by.model, ai.model, "by: it must name the model");
    assert(
      confidence !== undefined,
      "confidence: an AI must say how sure it is",
    );
    const unsure = await ask(ai.unsure);
    assert(
      (unsure.answers[0].confidence ?? 1) < 0.8,
      "confidence: an unsure answer must say so",
    );
    assertEquals(
      unsure.outcome,
      "needs_person",
      "confidence: an unsure answer must not count",
    );
  }

  // cannot: it never guesses.
  for (const [what, setUp] of Object.entries(cannot)) {
    await requireNoAnswer(`cannot: ${what}`, setUp);
  }
  for (const [what, setUp] of Object.entries(asks)) {
    const { outcome, answers } = await ask(setUp);
    assertEquals(
      [outcome, answers.at(-1)?.answered],
      ["needs_person", true],
      `asks: ${what} is an answer that a person must decide`,
    );
  }
  const unread = host(decides);
  unread.refuseOnce.add("wi-1.show");
  await requireNoAnswer("cannot: an item it could not read", decides, unread);

  // refused: an answer the ledger does not take is never lost or left as it is.
  const busy = host(decides);
  busy.refuseOnce.add("wi-1-decision.record");
  await requireNoAnswer("refused: an answer refused once", decides, busy);
  for (const [what, setUp] of Object.entries(asks)) {
    const once = host(setUp);
    once.refuseOnce.add("wi-1-decision.record");
    await requireNoAnswer(`refused: ${what}, refused once`, setUp, once);
  }
  await requireNoAnswer(
    "refused: an outcome the question does not offer",
    decides,
    host(decides, { outcomes: ["something_else"] }),
  );

  // basis: which notes it could see. Only those about this very subject count.
  const informed = host(decides);
  const note = (subject: string, source: string) =>
    informed.item.run("note", {
      source,
      subject,
      summary: { blocking: 0 },
      judgedAt: "2026-12-22T10:00:00.000Z",
    }, {
      modelType: `@swamp/factory/${source}`,
      modelName: `wi-1-${source}`,
    });
  await note(await informed.item.advance("plan", "v0"), "evidence");
  const about = await informed.item.advance("plan", "v1");
  await note(about, "findings");
  await informed.decide(about, decides.inputs);
  assertEquals(
    (recordOf(informed, about)?.basis as { note: string }[] | undefined)
      ?.map((basis) => basis.note),
    ["note-findings-plan"],
    "basis: the run record must list the current notes it could see",
  );

  // repeat: the same question again changes nothing.
  await decided.h.decide(decided.subject, decides.inputs);
  assertEquals(
    await decided.h.outcome(decided.subject),
    decides.outcome,
    "repeat: a second run changes the outcome",
  );

  // inputs: kept, so a person sees what callers told it, and so no secrets.
  assertEquals(
    record.inputs,
    decides.inputs ?? {},
    "inputs: the run record must keep what the caller gave",
  );
  const told = host(decides);
  const secretly = await told.item.advance("plan", "v1");
  let kept = true;
  try {
    await told.decide(secretly, { ...decides.inputs, api_key: "k" });
  } catch {
    kept = recordOf(told, secretly) !== undefined;
  }
  assert(!kept, "inputs: one named like a secret must be refused, not saved");

  // subject: an old or malformed one is refused, and nothing is decided.
  const old = host(decides);
  const stale = await old.item.advance("plan", "v1");
  const current = await old.item.advance("plan", "v2");
  for (const subject of [stale, "not a subject"]) {
    let refused = false;
    try {
      await old.decide(subject, decides.inputs);
    } catch {
      refused = true;
    }
    assert(refused, `subject: "${subject}" must be refused`);
  }
  assertEquals(
    await old.outcome(current),
    undefined,
    "subject: a refused subject must not count for the current one",
  );

  // pinned: a run by type cannot bring other rules, or an AI that says yes.
  for (const first of ["open", "decide"] as const) {
    const h = host({
      settings: decides.settings,
      behaviors: { ...decides.behaviors, ...swapped.behaviors },
    });
    let version = 0;
    // About a new version each time, since answers about one combine.
    const answer = async () => {
      const subject = await h.item.advance("plan", `v${++version}`);
      await h.decide(subject, decides.inputs);
      return await h.outcome(subject);
    };
    await assertPinned(h, {
      first: first === "open" ? () => h.run("open") : answer,
      answer,
      swapped: swapped.settings,
      answers: [decides.outcome, swapped.outcome],
    });
  }

  // masked: no rule ever works with what swamp writes in place of a secret.
  await assertNeverMasked({
    model,
    settings: decides.settings,
    given: "created",
  });
  const h = host(decides);
  const subject = await h.item.advance("plan", "v1");
  await assertFirstNeverMasked(
    h,
    () => h.decide(subject, decides.inputs),
    () => String(h.lastRun.reason),
  );
  assertEquals(await h.outcome(subject), undefined, "masked: it answered");
}
