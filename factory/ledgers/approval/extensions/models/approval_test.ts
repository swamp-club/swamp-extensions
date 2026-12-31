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

import { assert, assertEquals, assertRejects } from "@std/assert";
import { LedgerViewSchema } from "../../../../_shared/testing/ledger_conformance.ts";
import { LedgerHost } from "../../../../_shared/testing/ledger_host.ts";
import { assertNeverMasked } from "../../../../_shared/testing/masked.ts";
import { RealItem } from "../../../item/testing/suite_item.ts";
import { errorCodeOf } from "./_lib/factory/errors.ts";
import { model } from "./approval.ts";

const PEOPLE = {
  ann: ["user:ann", "user:ann-2"],
  bob: ["user:bob"],
  sam: ["user:sam"],
  // Somebody who writes and never approves.
  zoe: ["user:zoe"],
};
const TWO = {
  people: PEOPLE,
  approvals: { plan: { owner: { from: ["ann", "bob", "sam"], need: 2 } } },
};
const ONE = {
  people: PEOPLE,
  approvals: { plan: { owner: { from: ["ann", "bob"] } } },
};
const AUTHOR = "item.createdBy.initiatedBy";
const CLI = { client: "direct:cli" };
const CHAT = "slackwater";
/** Two people, of whom one may count through the chat. */
const APPS = {
  people: PEOPLE,
  approvals: {
    plan: {
      owner: { from: ["ann", "bob", "sam"], need: 2, apps: { [CHAT]: 1 } },
    },
  },
};
/** The same, with these for the apps. */
const withApps = (apps: Record<string, number>, need = 2) => ({
  people: PEOPLE,
  approvals: { plan: { owner: { from: ["ann", "bob", "sam"], need, apps } } },
});

interface Said {
  readonly approval?: string;
  readonly subject?: string;
  readonly reason?: string;
  readonly checked?: { client: string } | undefined;
  /** The app that answers for them. */
  readonly app?: string;
}

const linkTo = (app: string) => ({
  ...{ app, link: `link-to-${app}` },
  consentedAt: "2026-12-01T00:00:00.000Z",
});

async function setUp(
  settings: Record<string, unknown> = ONE,
  { createdBy = "user:zoe" }: { createdBy?: string } = {},
) {
  const item = new RealItem("wi-1");
  const host = new LedgerHost(model, "wi-1-approval", settings, item);
  host.checked = CLI;
  /** What the ledger can read of its item, as swamp has it now. */
  const sync = () =>
    host.records.set(
      "wi-1",
      [
        ["item-main", {
          title: "Fix it",
          createdBy: { initiatedBy: createdBy },
          fields: { risk: "low" },
        }] as const,
        ...[...item.data].filter(([name]) => /^(note|subject)-/.test(name)),
      ].map(([name, attributes]) => ({
        ...{ name, version: 1, modelType: "@swamp/factory/item" },
        createdAt: new Date(1),
        ...{ modelId: host.itemId, attributes },
      })),
    );
  sync();
  const subject = await item.advance("plan", "v1");
  const ask = async (about = subject) => {
    sync();
    await host.run({ method: "ask", arguments: { subject: about } });
    sync();
  };
  const answer = async (
    who: string,
    answer: "approved" | "rejected",
    { subject: about = subject, approval = "owner", ...said }: Said = {},
  ) => {
    const { app } = said;
    host.checked = app ? undefined : "checked" in said ? said.checked : CLI;
    host.linked = app ? linkTo(app) : undefined;
    await host.run({
      method: "answer",
      arguments: {
        ...{ subject: about, approval, answer },
        ...(said.reason === undefined ? {} : { reason: said.reason }),
      },
    }, who.includes(":") || who === "ghost" ? who : `user:${who}`)
      .finally(() => host.linked = undefined);
  };
  const repin = (settings: Record<string, unknown>) => {
    host.checked = CLI;
    return host.run({ method: "repin", arguments: { settings } });
  };
  const summary = () => item.noteOf("approval", "plan")?.summary;
  const state = () => summary()?.state;
  return { item, host, subject, ask, answer, repin, summary, state, sync };
}

/** Refuses, says why, and saves nothing. */
async function refused(
  { host }: Pick<Awaited<ReturnType<typeof setUp>>, "host">,
  run: () => Promise<unknown>,
  says: string,
  code = "not_allowed",
) {
  const before = JSON.stringify([...host.data]);
  const { message } = await assertRejects(run, Error, says);
  assertEquals(errorCodeOf(message), code);
  assertEquals(JSON.stringify([...host.data]), before);
}

/** The gate of the README, over what the item has. */
function opens({ item }: Awaited<ReturnType<typeof setUp>>): boolean {
  const note = item.noteOf("approval", "plan");
  return note !== undefined && note.current && note.summary !== undefined &&
    note.summary.state === "approved" && !note.summary.unchecked;
}

Deno.test("approval: opens the gate once enough different people approved", async () => {
  const at = await setUp(TWO);
  await at.ask();
  assertEquals([at.state(), opens(at)], ["waiting", false]);
  await at.answer("ann", "approved");
  // The same person under another principal is still one person.
  await at.answer("ann-2", "approved");
  assertEquals(at.summary()?.approvals, {
    owner: {
      ...{ state: "waiting", need: 2 },
      ...{ approvedBy: ["ann"], canAnswer: ["bob", "sam"] },
    },
  });
  assertEquals(at.item.noteOf("approval", "plan")?.judgedAt, null);
  await at.answer("bob", "approved");
  assertEquals([at.state(), opens(at)], ["approved", true]);
  assertEquals(at.summary()?.clients, ["direct:cli"]);
  const { entries: [first] } = (await shown(at)).subjects[0];
  assertEquals(at.item.noteOf("approval", "plan")?.judgedAt, first.at);
});

Deno.test("approval: every approval of a kind is needed", async () => {
  const at = await setUp({
    people: PEOPLE,
    approvals: {
      plan: { owner: { from: ["ann"] }, safety: { from: ["sam"] } },
    },
  });
  await at.ask();
  await at.answer("ann", "approved");
  assertEquals(at.state(), "waiting");
  await refused(
    at,
    () => at.answer("ann", "approved", { approval: "safety" }),
    "ann may not answer",
  );
  await at.answer("sam", "approved", { approval: "safety" });
  assertEquals(opens(at), true);
});

Deno.test("approval: only a person that serve checked can answer", async () => {
  const at = await setUp();
  await at.ask();
  const unchecked = { checked: undefined };
  await refused(
    at,
    () => at.answer("ann", "approved", unchecked),
    "swamp 20261230.210914.0 or later",
  );
  for (
    const who of ["ghost", "service:scheduler", "worker:w1", "integration:ops"]
  ) {
    await refused(at, () => at.answer(who, "approved"), "Only a person");
  }
  at.host.calledBy = { modelType: "@acme/bot", modelName: "bot" };
  await refused(at, () => at.answer("ann", "approved"), '"bot" called this');
  at.host.calledBy = undefined;
  await refused(at, () => at.answer("max", "approved"), "not in the setting");
  await refused(at, () => at.answer("zoe", "approved"), "zoe may not answer");
  await refused(at, () => at.answer("sam", "approved"), "sam may not answer");
  await refused(
    at,
    () => at.answer("ann", "approved", { approval: "other" }),
    'no approval "other"',
  );
  assertEquals(at.state(), "waiting");
});

Deno.test("approval: without a server a team can take unchecked answers, and the note says so", async () => {
  const loose = { ...ONE, signIn: "not_checked" };
  const at = await setUp(loose);
  await at.ask();
  const unchecked = { checked: undefined };
  await refused(at, () => at.answer("ghost", "approved", unchecked), "Only");
  await at.answer("ann", "approved", unchecked);
  assertEquals([at.state(), at.summary()?.unchecked], ["approved", true]);
  assertEquals(opens(at), false);
  // The same person again, now checked, takes its place.
  await at.answer("ann", "approved");
  assertEquals([at.summary()?.unchecked, opens(at)], [false, true]);

  // Requiring it later no longer counts what nobody checked.
  const later = await setUp(loose);
  await later.ask();
  await later.answer("ann", "approved", unchecked);
  await later.repin(ONE);
  assertEquals(later.state(), "waiting");
  await later.answer("ann", "approved");
  assertEquals(opens(later), true);
});

Deno.test("approval: one rejection closes it, and nobody takes one back", async () => {
  const at = await setUp(TWO);
  await at.ask();
  await at.answer("ann", "approved");
  await at.answer("ann", "rejected", { reason: "too risky" });
  assertEquals(
    [at.state(), at.summary()?.rejectedBy, at.summary()?.reason],
    ["rejected", "ann", "too risky"],
  );
  await refused(at, () => at.answer("bob", "approved"), "is rejected already");
  await refused(at, () => at.answer("ann", "approved"), "ann rejected it");
  await at.answer("ann-2", "rejected");
  // Even for one who may no longer answer.
  await at.repin({
    people: { bob: ["user:bob"] },
    approvals: { plan: { owner: { from: ["bob"] } } },
  });
  assertEquals([at.state(), at.summary()?.rejectedBy], [
    "rejected",
    "user:ann",
  ]);
});

Deno.test("approval: a rejection of an approval that a repin took out stays", async () => {
  const both = {
    people: PEOPLE,
    approvals: {
      plan: { owner: { from: ["ann"] }, safety: { from: ["sam"] } },
    },
  };
  const at = await setUp(both);
  await at.ask();
  await at.answer("sam", "rejected", { approval: "safety" });
  await at.repin(ONE);
  assertEquals([at.state(), at.summary()?.rejectedBy], ["rejected", "sam"]);
});

Deno.test("approval: an approved version is closed", async () => {
  const at = await setUp();
  await at.ask();
  await at.answer("ann", "approved");
  await refused(at, () => at.answer("bob", "rejected"), "is approved already");
  await refused(at, () => at.answer("ann", "rejected"), "is approved already");
  const before = JSON.stringify([...at.host.data]);
  await at.answer("ann", "approved", { reason: "again" });
  assertEquals(JSON.stringify([...at.host.data]), before);
});

Deno.test("approval: the author's own approval does not count", async () => {
  const at = await setUp({ ...TWO, author: AUTHOR }, {
    createdBy: "user:ann-2",
  });
  await at.ask();
  assertEquals(at.summary()?.author, {
    principal: "user:ann-2",
    person: "ann",
  });
  await refused(at, () => at.answer("ann", "approved"), "ann is the author");
  assertEquals(
    (at.summary()?.approvals as { owner: { canAnswer: string[] } }).owner
      .canAnswer,
    ["bob", "sam"],
  );
  await at.answer("bob", "approved");
  await at.answer("sam", "approved");
  assertEquals(opens(at), true);

  const own = await setUp({ ...TWO, author: AUTHOR }, {
    createdBy: "user:ann",
  });
  await own.ask();
  await own.answer("ann", "rejected");
  assertEquals(own.state(), "rejected");
});

Deno.test("approval: people that a repin finds to be one count once, also as the author", async () => {
  const at = await setUp({ ...TWO, author: AUTHOR });
  await at.ask();
  await at.answer("ann", "approved");
  await at.answer("bob", "approved");
  assertEquals(opens(at), true);
  const merged = {
    ...{ ann: ["user:ann", "user:bob"], sam: ["user:sam"] },
    ...{ max: ["user:max"], zoe: ["user:zoe"] },
  };
  const approvals = {
    plan: { owner: { from: ["ann", "sam", "max"], need: 2 } },
  };
  await at.repin({ people: merged, approvals, author: AUTHOR });
  assertEquals(at.state(), "waiting");
  await at.answer("sam", "approved");
  assertEquals(opens(at), true);
  // Sam turns out to be the author.
  const { zoe: _, ...others } = merged;
  const people = { ...others, sam: ["user:sam", "user:zoe"] };
  await at.repin({ people, approvals, author: AUTHOR });
  assertEquals(at.state(), "waiting");
  // Nobody would hear of it when too few were left.
  for (
    const settings of [
      {
        people,
        approvals: { plan: { owner: { from: ["ann", "sam"], need: 2 } } },
      },
      { people: others, approvals },
    ]
  ) {
    await refused(
      at,
      () => at.repin({ ...settings, author: AUTHOR }),
      settings.people === people
        ? "can never be approved"
        : "list it in people",
    );
  }
});

Deno.test("approval: a repin refuses only what stands in the way of the current version", async () => {
  const both = {
    ...{ people: PEOPLE, author: AUTHOR },
    approvals: { plan: { owner: { from: ["ann", "bob"], need: 2 } } },
  };
  const from = { createdBy: "user:ann" };
  const no = "can never be approved";
  const at = await setUp({ ...TWO, author: AUTHOR }, from);
  await at.ask();
  await refused(at, () => at.repin(both), no);
  // Decided, or left behind: it stands in nobody's way.
  await at.answer("bob", "rejected");
  await at.repin(both);
  const left = await setUp({ ...TWO, author: AUTHOR }, from);
  await left.ask();
  await left.item.advance("plan", "v2");
  left.sync();
  await left.repin(both);
  // Judged by a new rule, the author is not known until somebody asks.
  const changed = await setUp({ ...TWO, author: AUTHOR }, from);
  await changed.ask();
  await changed.repin({ ...both, author: `${AUTHOR} + ""` });
  await refused(changed, () => changed.ask(), no);
});

Deno.test("approval: an answer to one approval is none to another", async () => {
  const shared = (need: number) => ({
    people: PEOPLE,
    approvals: {
      plan: {
        owner: { from: ["ann", "sam"], need },
        security: { from: ["ann", "sam"], need },
      },
    },
  });
  const states = ({ summary }: Awaited<ReturnType<typeof setUp>>) =>
    Object.values(summary()?.approvals as Record<string, { state: string }>)
      .map(({ state }) => state);
  const one = await setUp(shared(1));
  await one.ask();
  await one.answer("sam", "approved");
  assertEquals([states(one), opens(one)], [["approved", "waiting"], false]);
  await one.answer("sam", "approved", { approval: "security" });
  assertEquals(opens(one), true);

  const two = await setUp(shared(2));
  await two.ask();
  await two.answer("ann", "approved");
  await two.answer("sam", "approved", { approval: "security" });
  assertEquals([states(two), opens(two)], [["waiting", "waiting"], false]);
  await two.answer("ann", "rejected");
  assertEquals([states(two), two.state()], [
    ["rejected", "waiting"],
    "rejected",
  ]);

  const later = await setUp(ONE);
  await later.ask();
  await later.answer("ann", "approved");
  await later.repin({
    people: PEOPLE,
    approvals: {
      plan: { owner: { from: ["ann"] }, security: { from: ["ann"] } },
    },
  });
  assertEquals([states(later), opens(later)], [["approved", "waiting"], false]);
});

Deno.test("approval: an item that was made again under the same name starts without answers", async () => {
  const at = await setUp();
  await at.ask();
  await at.answer("ann", "approved");
  at.host.itemId = crypto.randomUUID();
  at.sync();
  assertEquals((await shown(at)).subjects, []);
  await refused(at, () => at.answer("ann", "approved"), "Nobody asked");
  await at.ask();
  assertEquals([at.state(), opens(at)], ["waiting", false]);
});

Deno.test("approval: when nobody can tell which item it is, nothing is judged", async () => {
  // Asked while nobody could tell: the next item must not get its answers.
  const blind = await setUp();
  blind.host.looksUp = false;
  await refused(blind, () => blind.ask(), "cannot be read here");

  for (const looksUp of [false, "fails"] as const) {
    const at = await setUp();
    await at.ask();
    await at.answer("ann", "approved");
    // Made again, with the same version in the same round.
    at.host.itemId = crypto.randomUUID();
    at.item.data.clear();
    assertEquals(await at.item.advance("plan", "v1"), at.subject);
    at.sync();
    at.host.looksUp = looksUp;
    const summary = { method: "summary", arguments: { subject: at.subject } };
    for (
      const run of [
        () => at.ask(),
        () => at.answer("ann", "approved"),
        () => at.host.run(summary),
        () => at.repin(TWO),
      ]
    ) {
      await refused(at, run, "cannot be read here");
      assertEquals(opens(at), false);
    }
    at.host.looksUp = true;
    await at.ask();
    assertEquals([at.state(), opens(at)], ["waiting", false]);
  }
});

Deno.test("approval: what nobody checked keeps out no answer that serve did", async () => {
  const at = await setUp({ ...ONE, signIn: "not_checked" });
  const unchecked = { checked: undefined };
  await at.ask();
  await at.answer("ann", "approved", unchecked);
  await refused(at, () => at.answer("bob", "rejected", unchecked), "already");
  await at.answer("bob", "rejected");
  assertEquals([at.state(), at.summary()?.unchecked], ["rejected", false]);

  // Enough checked ones are enough, whoever else approved.
  const more = await setUp({ ...ONE, signIn: "not_checked" });
  await more.ask();
  await more.answer("ann", "approved", unchecked);
  await more.answer("bob", "approved");
  assertEquals(opens(more), true);

  const no = await setUp({ ...ONE, signIn: "not_checked" });
  await no.ask();
  await no.answer("ann", "rejected", unchecked);
  assertEquals([no.state(), no.summary()?.unchecked], ["rejected", true]);
});

Deno.test("approval: the first run keeps the settings it was created with", async () => {
  const at = await setUp(TWO);
  await at.ask();
  // A run by type brings other ones.
  at.host.settings = ONE;
  await at.answer("ann", "approved");
  assertEquals(at.state(), "waiting");
});

Deno.test("approval: an author that nobody can tell is refused", async () => {
  for (
    const [author, createdBy] of [
      [AUTHOR, "ghost"],
      [AUTHOR, ""],
      ["item.nobody", "user:zoe"],
      ["item.fields", "user:zoe"],
      ["size(item.title)", "user:zoe"],
      ['notes["note-plan-plan"].summary.by', "user:zoe"],
    ]
  ) {
    const at = await setUp({ ...ONE, author }, { createdBy });
    await refused(at, () => at.ask(), "The author is unknown");
    await refused(at, () => at.answer("ann", "approved"), "Nobody asked");
  }
  const at = await setUp({ ...ONE, author: AUTHOR });
  at.host.looksUp = false;
  await refused(at, () => at.ask(), "cannot be read here");
  // It could be ann, under a principal that nobody listed.
  const hidden = await setUp({ ...ONE, author: AUTHOR }, {
    createdBy: "user:6af3",
  });
  await refused(hidden, () => hidden.ask(), "list it in people");
  const service = await setUp({ ...ONE, author: AUTHOR }, {
    createdBy: "service:scheduler",
  });
  await service.ask();
  assertEquals(service.summary()?.author, {
    ...{ principal: "service:scheduler", person: null },
  });
});

Deno.test("approval: one that could never be given is refused when it is asked for", async () => {
  const at = await setUp({
    ...{ people: PEOPLE, author: AUTHOR },
    approvals: { plan: { owner: { from: ["ann", "bob"], need: 2 } } },
  }, { createdBy: "user:ann" });
  await refused(at, () => at.ask(), "can never be approved");
});

Deno.test("approval: a changed rule for the author holds everything until it is asked again", async () => {
  const at = await setUp(ONE, { createdBy: "user:ann" });
  await at.ask();
  await at.answer("ann", "approved");
  assertEquals(opens(at), true);
  await at.repin({ ...ONE, author: AUTHOR });
  assertEquals([at.state(), opens(at)], ["waiting", false]);
  assertEquals(
    at.summary()?.why,
    "The rule for the author changed: run ask again",
  );
  await refused(at, () => at.answer("bob", "approved"), "run ask first");
  await at.ask();
  assertEquals(at.state(), "waiting");
  await at.answer("bob", "approved");
  assertEquals(opens(at), true);
  assertEquals(at.summary()?.approvals, {
    owner: {
      ...{ state: "approved", need: 1, approvedBy: ["bob"], canAnswer: [] },
    },
  });
});

Deno.test("approval: asking again for a changed rule keeps what others answered", async () => {
  const at = await setUp(TWO, { createdBy: "user:ann" });
  await at.ask();
  await at.answer("bob", "approved");
  await at.repin({ ...TWO, author: AUTHOR });
  await at.ask();
  await at.answer("sam", "approved");
  assertEquals(opens(at), true);
});

Deno.test("approval: refuseWhen can refuse, and refuses when it fails", async () => {
  const cases = [
    ['actor.person == "ann"', true],
    ['actor.client == "x"', true],
    ['reason == "" && answer == "approved"', true],
    ['item.fields.risk == "low" && subject.digest == "v1"', true],
    ["item.fields.missing == 1", true],
    ['approval == "owner"', true],
    ['item.fields.risk == "high"', false],
    ["!actor.verified", false],
  ] as const;
  for (const [refuseWhen, refuses] of cases) {
    const at = await setUp({ ...ONE, refuseWhen });
    await at.ask();
    if (refuses) {
      await refused(at, () => at.answer("ann", "approved"), "refuseWhen");
    } else {
      await at.answer("ann", "approved");
      assertEquals(opens(at), true);
    }
  }
});

Deno.test("approval: only the version asked about last can be answered", async () => {
  const at = await setUp();
  await refused(at, () => at.answer("ann", "approved"), "Nobody asked");
  await at.ask();
  await at.answer("ann", "approved");
  const next = await at.item.advance("plan", "v2");
  assertEquals(opens(at), false);
  // The new one says nothing until it is asked about.
  await at.host.run({ method: "summary", arguments: { subject: next } });
  assertEquals([at.state(), at.summary()?.why], [
    "waiting",
    "Nobody asked for it yet: run ask",
  ]);
  await at.ask(next);
  const old = { subject: at.subject };
  const code = "subject_not_current";
  await refused(
    at,
    () => at.answer("ann", "approved", old),
    "is not the version to approve",
    code,
  );
  await refused(at, () => at.ask(at.subject), "asked about before", code);
  await at.answer("ann", "approved", { subject: next });
  assertEquals(opens(at), true);
  // The first text again is another round, and so another version.
  const again = await at.item.advance("plan", "v1");
  await at.ask(again);
  assertEquals([at.state(), opens(at)], ["waiting", false]);
});

Deno.test("approval: asking for an old version, or an answer to one, saves nothing", async () => {
  const at = await setUp();
  await at.ask();
  await at.item.advance("plan", "v2");
  const code = "subject_not_current";
  await refused(at, () => at.ask(), "is not the current plan", code);
  await refused(at, () => at.answer("ann", "approved"), "is not the", code);
});

Deno.test("approval: asking again writes nothing, or only the note that is missing", async () => {
  const at = await setUp();
  await at.ask();
  const before = JSON.stringify([[...at.host.data], [...at.item.data]]);
  at.host.called.length = 0;
  await at.ask();
  assertEquals(at.host.called, []);
  assertEquals(
    JSON.stringify([[...at.host.data], [...at.item.data]]),
    before,
  );
  // A run that was killed left the note without a summary.
  at.item.failNoteIn = 2;
  await assertRejects(() => at.answer("ann", "approved"));
  assertEquals([at.summary(), opens(at)], [undefined, false]);
  await at.ask();
  assertEquals(opens(at), true);
});

Deno.test("approval: whichever note fails, no gate opens on what was not saved", async () => {
  for (const failing of [1, 2]) {
    const at = await setUp();
    await at.ask();
    at.item.failNoteIn = failing;
    await assertRejects(() => at.answer("ann", "rejected"));
    assertEquals(opens(at), false);
    // The same answer again finishes it.
    await at.answer("ann", "rejected");
    assertEquals(at.state(), "rejected");
    const { subjects } = await shown(at);
    assertEquals(subjects[0].entries.length, 1);

    const pinned = await setUp();
    await pinned.ask();
    await pinned.answer("ann", "approved");
    pinned.item.failNoteIn = failing;
    await assertRejects(() => pinned.repin({ ...TWO }));
    // Nothing has changed yet when the first one fails.
    assertEquals(opens(pinned), failing === 1);
    await pinned.host.run({
      method: "summary",
      arguments: { subject: pinned.subject },
    });
    assertEquals(opens(pinned), failing === 1);
  }
});

Deno.test("approval: one person counts through an app, and the other has to sign in", async () => {
  const at = await setUp(APPS);
  await at.ask();
  await at.answer("ann", "approved", { app: CHAT });
  assertEquals([at.state(), at.summary()?.unchecked], ["waiting", false]);
  await refused(
    at,
    () => at.answer("bob", "approved", { app: CHAT }),
    'No more than 1 can approve "owner" through the app "slackwater"',
  );
  await at.answer("bob", "approved");
  // The gate of the README opens as it is.
  assertEquals([at.state(), opens(at)], ["approved", true]);
  assertEquals(at.summary()?.viaApps, { [CHAT]: 1 });
  assertEquals(at.summary()?.clients, [`integration:${CHAT}`, "direct:cli"]);
  const { entries: [first] } = (await shown(at)).subjects[0];
  const { at: _, ...entry } = first;
  assertEquals(entry, {
    by: { kind: "person", id: "ann" },
    // So a ledger that knows no apps does not count it.
    ...{ verified: false, initiatedBy: "user:ann", principal: "user:ann" },
    ...{ approval: "owner", answer: "approved", reason: "" },
    ...{ client: `integration:${CHAT}`, app: CHAT },
    ...{ link: `link-to-${CHAT}`, settingsVersion: 1 },
  });
});

Deno.test("approval: a team can let more people count through an app, or use two", async () => {
  const both = await setUp(withApps({ [CHAT]: 2 }));
  await both.ask();
  await both.answer("ann", "approved", { app: CHAT });
  // The same person again is still one.
  await both.answer("ann-2", "approved", { app: CHAT });
  assertEquals(both.state(), "waiting");
  await both.answer("bob", "approved", { app: CHAT });
  assertEquals([opens(both), both.summary()?.viaApps], [true, { [CHAT]: 2 }]);

  const two = await setUp(withApps({ [CHAT]: 1, other: 1 }));
  await two.ask();
  await two.answer("ann", "approved", { app: CHAT });
  await two.answer("bob", "approved", { app: "other" });
  assertEquals([opens(two), two.summary()?.viaApps], [
    true,
    { [CHAT]: 1, other: 1 },
  ]);
});

Deno.test("approval: an app that the approval does not list is refused, also for a rejection", async () => {
  for (const settings of [ONE, APPS]) {
    const at = await setUp(settings);
    await at.ask();
    for (const answer of ["approved", "rejected"] as const) {
      await refused(
        at,
        () => at.answer("ann", answer, { app: "other" }),
        '"owner" takes no answer through the app "other"',
      );
    }
  }
  const { approvals: { plan: { owner } } } = APPS;
  const mixed = await setUp({
    people: PEOPLE,
    approvals: { plan: { owner, security: { from: ["sam"] } } },
  });
  await mixed.ask();
  await refused(
    mixed,
    () => mixed.answer("sam", "approved", { approval: "security", app: CHAT }),
    '"security" takes no answer through the app',
  );
});

Deno.test("approval: signing in goes before an app, and gives its place back", async () => {
  const at = await setUp({
    ...APPS,
    approvals: {
      plan: {
        owner: { from: ["ann", "bob", "sam"], need: 3, apps: { [CHAT]: 1 } },
      },
    },
  });
  await at.ask();
  await at.answer("ann", "approved", { app: CHAT });
  await at.answer("ann", "approved");
  // Nothing to add to that.
  await at.answer("ann", "approved", { app: CHAT });
  assertEquals((await shown(at)).subjects[0].entries.length, 2);
  await at.answer("bob", "approved", { app: CHAT });
  await at.answer("sam", "approved");
  assertEquals([opens(at), at.summary()?.viaApps], [true, { [CHAT]: 1 }]);
});

Deno.test("approval: an app's rejection is final, and its limit holds none back", async () => {
  const at = await setUp(APPS);
  await at.ask();
  await at.answer("ann", "approved", { app: CHAT });
  await at.answer("bob", "rejected", { app: CHAT, reason: "no" });
  assertEquals(
    [at.state(), at.summary()?.rejectedBy, at.summary()?.unchecked],
    ["rejected", "bob", false],
  );
  assertEquals(at.summary()?.viaApps, { [CHAT]: 1 });
  await at.repin(TWO);
  assertEquals(at.state(), "rejected");
});

Deno.test("approval: a repin without the app stops its approvals, and a smaller number keeps the first", async () => {
  const at = await setUp(withApps({ [CHAT]: 2 }));
  await at.ask();
  await at.answer("ann", "approved", { app: CHAT });
  await at.answer("bob", "approved", { app: CHAT });
  assertEquals(opens(at), true);
  await at.repin(APPS);
  const owner = () =>
    (at.summary()?.approvals as { owner: { approvedBy: string[] } }).owner;
  assertEquals([at.state(), owner().approvedBy], ["waiting", ["ann"]]);
  // Told so, and not that it is saved already.
  await refused(
    at,
    () => at.answer("bob", "approved", { app: CHAT }),
    "No more than 1 can approve",
  );
  await at.repin(TWO);
  assertEquals([at.state(), owner().approvedBy], ["waiting", []]);
  await at.answer("ann", "approved");
  await at.answer("bob", "approved");
  assertEquals(opens(at), true);
});

Deno.test("approval: one that another app takes over still counts when the first is taken out", async () => {
  const at = await setUp(withApps({ [CHAT]: 1, other: 1 }));
  await at.ask();
  await at.answer("ann", "approved", { app: CHAT });
  await at.answer("ann", "approved", { app: "other" });
  await at.repin(withApps({ other: 1 }));
  await at.answer("bob", "approved");
  assertEquals([opens(at), at.summary()?.viaApps], [true, { other: 1 }]);
});

Deno.test("approval: an app answers by every other rule", async () => {
  const at = await setUp({
    ...APPS,
    author: AUTHOR,
    refuseWhen: 'actor.app != "" && item.fields.risk == "high"',
  }, { createdBy: "user:ann" });
  const old = at.subject;
  await at.ask();
  const app = CHAT;
  await refused(at, () => at.answer("ann", "approved", { app }), "the author");
  await refused(at, () => at.answer("zoe", "approved", { app }), "may not");
  at.host.calledBy = { modelType: "@acme/bot", modelName: "bot" };
  await refused(at, () => at.answer("bob", "approved", { app }), "called this");
  at.host.calledBy = undefined;
  const now = await at.item.advance("plan", "v2");
  await at.ask(now);
  await refused(
    at,
    () => at.answer("bob", "approved", { app, subject: old }),
    "not the version",
    "subject_not_current",
  );
  await at.answer("bob", "approved", { app, subject: now });
  await at.answer("sam", "approved", { subject: now });
  assertEquals(opens(at), true);

  const strict = await setUp({ ...APPS, refuseWhen: `actor.app == "${CHAT}"` });
  await strict.ask();
  await refused(
    strict,
    () => strict.answer("ann", "approved", { app }),
    "refuseWhen refuses",
  );
  await strict.answer("ann", "approved");
});

Deno.test("approval: no app gives a ledger its settings, nor what a workflow of an app starts", async () => {
  const at = await setUp({});
  const call = (method: string, settings: Record<string, unknown>) => () =>
    at.host.run({ method, arguments: { settings } }, "user:ann");
  at.host.checked = undefined;
  at.host.linked = linkTo(CHAT);
  await refused(at, call("open", ONE), "cannot give a ledger its settings");
  await refused(at, call("repin", ONE), "cannot give a ledger its settings");
  at.host.linked = undefined;
  await call("open", APPS)();
  // As in a nested workflow, where nothing tells of the app any more.
  for (const settings of [withApps({ [CHAT]: 2 }), APPS, TWO]) {
    await refused(at, call("repin", settings), "only a person can change");
  }
  at.host.checked = CLI;
  await call("repin", TWO)();
  // Without apps before and after, all is as it was.
  at.host.checked = undefined;
  await call("repin", ONE)();
  await refused(at, call("repin", APPS), "only a person can change");

  // What it was created with counts, too.
  const created = await setUp(APPS);
  created.host.checked = undefined;
  await refused(
    created,
    () => created.host.run({ method: "repin", arguments: { settings: TWO } }),
    "only a person can change",
  );
});

Deno.test("approval: an app is never the first to use a ledger", async () => {
  const at = await setUp(withApps({ [CHAT]: 2 }));
  at.sync();
  at.host.checked = undefined;
  at.host.linked = linkTo(CHAT);
  await refused(
    at,
    () => at.host.run({ method: "ask", arguments: { subject: at.subject } }),
    "cannot be the first",
  );
});

Deno.test("approval: a run that is both a person's own and an app's is refused", async () => {
  const at = await setUp(APPS);
  await at.ask();
  at.host.checked = CLI;
  at.host.linked = linkTo(CHAT);
  await refused(
    at,
    () =>
      at.host.run({
        method: "answer",
        arguments: {
          subject: at.subject,
          approval: "owner",
          answer: "approved",
        },
      }, "user:ann"),
    "only one can be true",
  );
});

Deno.test("approval: an app that names no approval there is hears which there are", async () => {
  const at = await setUp(APPS);
  await at.ask();
  await refused(
    at,
    () => at.answer("ann", "approved", { app: CHAT, approval: "other" }),
    'There is no approval "other" for "plan". There is owner',
  );
});

Deno.test("approval: without a server an app's answer is unchecked, and refuseWhen sees the app that is saved", async () => {
  const loose = { ...ONE, signIn: "not_checked" };
  const at = await setUp(loose);
  await at.ask();
  await at.answer("ann", "approved", { app: CHAT });
  assertEquals(
    [at.state(), at.summary()?.unchecked, opens(at)],
    ["approved", true, false],
  );
  const { entries: [{ app }] } = (await shown(at)).subjects[0];
  assertEquals(app, CHAT);
  // Only one that serve checked is taken after that.
  await refused(
    at,
    () => at.answer("bob", "approved", { app: CHAT }),
    "is approved already",
  );
  const strict = await setUp({ ...loose, refuseWhen: 'actor.app != ""' });
  await strict.ask();
  await refused(
    strict,
    () => strict.answer("ann", "approved", { app: CHAT }),
    "refuseWhen refuses",
  );
});

/**
 * A folder with `factory` as it was in a release before an approval had `apps`,
 * such as `git archive` makes. This test is skipped without one.
 */
const OLDER = Deno.env.get("FACTORY_TEST_KIT_BEFORE_APPS");

Deno.test({
  name:
    "approval: an older version of the ledger counts none that came through an app",
  ignore: OLDER === undefined,
  fn: async () => {
    const { model: older } = await import(
      `${OLDER}/factory/ledgers/approval/extensions/models/approval.ts`
    );
    const at = await setUp(withApps({ [CHAT]: 2 }));
    await at.ask();
    await at.answer("ann", "approved", { app: CHAT });
    await at.answer("bob", "approved", { app: CHAT });
    assertEquals(opens(at), true);

    const before = new LedgerHost(older, "wi-1-approval", {}, at.item);
    before.itemId = at.host.itemId;
    before.checked = CLI;
    for (const [name, value] of at.host.data) before.data.set(name, value);
    for (const [name, records] of at.host.records) {
      before.records.set(name, records);
    }
    const judge = () =>
      before.run({ method: "summary", arguments: { subject: at.subject } });
    const { message } = await assertRejects(judge, Error, '"apps"');
    assertEquals(errorCodeOf(message), "settings_invalid");
    await before.run({ method: "repin", arguments: { settings: TWO } });
    assertEquals([at.state(), opens(at)], ["waiting", false]);
    const answer = (who: string) =>
      before.run({
        method: "answer",
        arguments: {
          subject: at.subject,
          approval: "owner",
          answer: "approved",
        },
      }, who);
    before.checked = undefined;
    before.linked = linkTo(CHAT);
    await assertRejects(() => answer("user:ann"), Error, "has not checked");
    before.linked = undefined;
    before.checked = CLI;
    await answer("user:ann");
    assertEquals(at.state(), "waiting");
    await answer("user:bob");
    assertEquals(opens(at), true);
  },
});

Deno.test("approval: numbers for apps that mean nothing are refused", async () => {
  for (
    const [settings, says] of [
      [withApps({ [CHAT]: 3 }), "more people count through an app"],
      [withApps({ [CHAT]: 0 }), "apps"],
      [withApps({ "integration:slackwater": 1 }), "by its integration's id"],
      [{ ...APPS, signIn: "not_checked" }, "would hold nobody back"],
    ] as const
  ) {
    const at = await setUp({});
    await refused(
      at,
      () => at.host.run({ method: "open", arguments: { settings } }),
      says,
      "settings_invalid",
    );
  }
});

async function shown(
  { host }: Pick<Awaited<ReturnType<typeof setUp>>, "host">,
) {
  await host.run({ method: "show", arguments: {} });
  return LedgerViewSchema.parse(host.data.get("view-main"));
}

Deno.test("approval: show has every version, with who answered and how they signed in", async () => {
  const at = await setUp();
  await at.ask();
  await at.answer("ann", "approved", { reason: "fine" });
  const next = await at.item.advance("plan", "v2");
  await at.ask(next);
  const view = await shown(at);
  assertEquals(
    view.subjects.map(({ subject, entries, summary }) => [
      subject,
      entries.length,
      summary.state,
    ]),
    [[at.subject, 1, "approved"], [next, 0, "waiting"]],
  );
  const { at: _, ...entry } = view.subjects[0].entries[0];
  assertEquals(entry, {
    by: { kind: "person", id: "ann" },
    ...{ verified: true, initiatedBy: "user:ann", principal: "user:ann" },
    ...{ approval: "owner", answer: "approved", reason: "fine" },
    ...{ client: "direct:cli", settingsVersion: 1 },
  });
  assertEquals(
    (at.host.data.get("view-main") as { subjects: { last: boolean }[] })
      .subjects.map(({ last }) => last),
    [false, true],
  );
});

Deno.test("approval: settings that cannot work are refused, also without checks", async () => {
  const plan = (owner: unknown) => ({
    people: PEOPLE,
    approvals: { plan: { owner } },
  });
  const bad: [Record<string, unknown>, string][] = [
    [plan({ from: ["ann"], need: 2 }), "settings_invalid"],
    [plan({ from: ["ann"], need: 0 }), "settings_invalid"],
    [plan({ from: [] }), "settings_invalid"],
    [plan({ from: ["ann", "ann"] }), "settings_invalid"],
    [plan({ from: ["kim"] }), "settings_invalid"],
    [{ ...ONE, approvals: { plan: {} } }, "settings_invalid"],
    [{ ...ONE, people: { ...PEOPLE, bob: ["user:ann"] } }, "settings_invalid"],
    [{ ...ONE, people: { ...PEOPLE, bob: ["service:x"] } }, "settings_invalid"],
    [{ ...ONE, people: { ...PEOPLE, bob: ["ghost"] } }, "settings_invalid"],
    [{ ...ONE, signIn: "no" }, "settings_invalid"],
    [{ ...ONE, integrations: ["ops"] }, "settings_invalid"],
    [{ ...ONE, author: "item ==" }, "rule_invalid"],
    [{ ...ONE, author: "actor.id" }, "rule_invalid"],
    [{ ...ONE, refuseWhen: "notes == 1" }, "rule_invalid"],
  ];
  for (const [settings, code] of bad) {
    const { host, item, subject } = await setUp(settings);
    assert((await host.checkErrors()).length > 0, JSON.stringify(settings));
    const calls = [
      { method: "ask", arguments: { subject } },
      { method: "open", arguments: { settings } },
      { method: "repin", arguments: { settings } },
    ];
    for (const call of calls) {
      const other = call.method === "ask" ? host : new LedgerHost(
        ...[model, "wi-1-approval", {}, item] as const,
      );
      const { message } = await assertRejects(() => other.run(call), Error);
      assertEquals(errorCodeOf(message), code, JSON.stringify(settings));
      assertEquals(other.data.size, 0);
    }
  }
  for (const settings of [{}, { people: PEOPLE }]) {
    const { host, subject } = await setUp(settings);
    assertEquals(await host.checkErrors(), []);
    for (
      const call of [
        { method: "open", arguments: { settings } },
        { method: "repin", arguments: { settings } },
        { method: "ask", arguments: { subject } },
      ]
    ) {
      const { message } = await assertRejects(() => host.run(call), Error);
      assertEquals(errorCodeOf(message), "settings_invalid");
    }
  }
});

Deno.test("approval: settings are opened once, and a repin keeps every kind asked about", async () => {
  const at = await setUp({});
  const open = (settings: Record<string, unknown>) =>
    at.host.run({ method: "open", arguments: { settings } });
  await open(TWO);
  await open(TWO);
  await at.ask();
  await refused(at, () => open(ONE), "already has other", "already_open");
  // A run by type brings other creation settings, which loosen nothing.
  at.host.settings = ONE;
  await at.answer("ann", "approved");
  assertEquals(at.state(), "waiting");
  const noted = JSON.stringify([...at.item.data]);
  await refused(
    at,
    () =>
      at.repin({
        people: PEOPLE,
        approvals: { commit: { owner: { from: ["ann"] } } },
      }),
    'says nothing about "plan"',
    "settings_invalid",
  );
  assertEquals(JSON.stringify([...at.item.data]), noted);
  await at.repin(ONE);
  assertEquals([opens(at), (await shown(at)).settingsVersion], [true, 2]);
});

Deno.test("approval: another item's subject and an unknown kind are refused", async () => {
  const at = await setUp();
  for (
    const [subject, code] of [
      ["plan:wi-1@v1", "subject_invalid"],
      ["plan:other@v1#1", "subject_other_item"],
      ["commit:wi-1@v1#1", "settings_invalid"],
    ]
  ) {
    await refused(at, () => at.ask(subject), "", code);
    await refused(
      at,
      () => at.answer("ann", "approved", { subject }),
      "",
      code,
    );
  }
});

Deno.test("approval: a damaged record stops it", async () => {
  const at = await setUp();
  await at.ask();
  at.host.data.set("requests-main", { kinds: { plan: [{}] } });
  await refused(
    at,
    () => at.answer("ann", "approved"),
    "damaged",
    "data_invalid",
  );
});

Deno.test("approval: calls only its item, so two locks are never taken in opposite orders", async () => {
  const at = await setUp({ ...TWO, author: AUTHOR });
  await at.ask();
  await at.answer("ann", "approved");
  await at.repin({ ...ONE, author: AUTHOR });
  assertEquals([...new Set(at.host.called)], ["wi-1.note"]);
});

Deno.test("approval: settings are never pinned with a mask in them", () =>
  assertNeverMasked({
    model,
    settings: { ...TWO, author: AUTHOR, refuseWhen: 'reason == ""' },
    given: "argument",
  }));

/** Numbers that look random and are the same in every run. */
function numbers(seed: number) {
  let last = seed;
  return (below: number) => {
    last = (last * 1103515245 + 12345) % 2147483648;
    return Math.floor(last / 65536) % below;
  };
}

interface Pin {
  people: Record<string, string[]>;
  approvals: {
    plan: Record<
      string,
      { from: string[]; need?: number; apps?: Record<string, number> }
    >;
  };
  author?: string;
  signIn?: string;
}

Deno.test("approval: whatever happens in whatever order, the gate is open only when the rules say so", async () => {
  const everybody = ["ann", "bob", "sam"];
  const owner = { from: everybody, need: 2 };
  const pins: Pin[] = [
    { people: PEOPLE, approvals: { plan: { owner } } },
    ONE,
    {
      people: { ...PEOPLE, ann: ["user:ann", "user:bob"], bob: ["user:ann-2"] },
      approvals: { plan: { owner } },
    },
    {
      people: PEOPLE,
      approvals: { plan: { owner, security: { from: everybody } } },
    },
    { people: PEOPLE, approvals: { plan: { owner } }, author: AUTHOR },
    { ...TWO, signIn: "not_checked" },
    APPS,
    withApps({ [CHAT]: 2 }),
    withApps({ [CHAT]: 1, other: 1 }),
  ];
  const AUTHOR_IS = "user:sam";
  let [opened, viaApps, waited] = [0, 0, 0];
  const run = async (seed: number) => {
    const next = numbers(seed);
    let settings = pins[next(pins.length)];
    const at = await setUp({ ...settings }, { createdBy: AUTHOR_IS });
    let subject = at.subject;
    let digest = 1;
    // The simple model: what was saved about the version that is current now.
    let asked: { author?: string } | undefined;
    let said: {
      principal: string;
      approval: string;
      no: boolean;
      checked: boolean;
      app?: string;
    }[] = [];
    const steps: string[] = [];
    for (let step = 0; step < 16; step++) {
      const kill = next(6) === 0 ? 1 + next(2) : 0;
      const what = next(11);
      const kept = (name: string) => JSON.stringify(at.host.data.get(name));
      const [saved, pinned] = [kept("requests-main"), kept("settings-main")];
      const principal = ["user:ann", "user:ann-2", "user:bob", "user:sam"][
        next(4)
      ];
      const approval = next(3) === 0 ? "security" : "owner";
      const no = next(14) === 0;
      const app = [undefined, undefined, CHAT, "other"][next(4)];
      const checked = app === undefined && next(5) !== 0;
      const pin = pins[next(pins.length)];
      steps.push(
        `${what} ${principal} ${approval} ${no} ${checked} ${app} ${kill}`,
      );
      at.item.failNoteIn = what === 0 || what === 10 ? 0 : kill;
      at.host.looksUp = next(8) !== 0;
      steps.push(`looks up: ${at.host.looksUp}`);
      try {
        if (what === 0) {
          subject = await at.item.advance("plan", `v${++digest}`);
          [asked, said] = [undefined, []];
        } else if (what === 10) {
          // Another item under the same name, in the same version and round.
          at.host.itemId = crypto.randomUUID();
          at.item.data.clear();
          subject = await at.item.advance("plan", `v${digest = 1}`);
          [asked, said] = [undefined, []];
          at.sync();
        } else if (what === 1) {
          await at.repin({ ...pin });
        } else if (what <= 3) {
          await at.ask(subject);
        } else {
          await at.answer(principal, no ? "rejected" : "approved", {
            ...{ subject, approval, checked: checked ? CLI : undefined, app },
          });
        }
      } catch {
        // A refusal or a kill: what was saved says how far it came.
      }
      if (what === 1 && kept("settings-main") !== pinned) settings = pin;
      if (kept("requests-main") !== saved) {
        if (what > 3) said.push({ principal, approval, no, checked, app });
        else asked = { author: settings.author };
      }
      const { people, approvals: { plan }, author, signIn } = settings;
      const isGiven = (
        [name, { from, need = 1, apps = {} }]: [
          string,
          Pin["approvals"]["plan"][string],
        ],
      ) => {
        const may = from.filter((person) =>
          !(author && people[person].includes(AUTHOR_IS))
        );
        const yes = (
          person: string,
          counts: (one: typeof said[0]) => boolean,
        ) =>
          said.some((one) =>
            one.approval === name && !one.no && counts(one) &&
            people[person].includes(one.principal)
          );
        const alone = may.filter((person) =>
          yes(person, ({ checked }) => checked || signIn !== undefined)
        );
        const rest = may.filter((person) => !alone.includes(person));
        // Most that any choice of one app for each person could give.
        const most = (left: string[], room: Record<string, number>): number =>
          left.length === 0 ? 0 : Math.max(
            most(left.slice(1), room),
            ...Object.keys(room).filter((app) =>
              room[app] > 0 && yes(left[0], (one) => one.app === app)
            ).map((app) =>
              1 + most(left.slice(1), { ...room, [app]: room[app] - 1 })
            ),
          );
        return alone.length + most(rest, apps) >= need;
      };
      const yes = asked !== undefined &&
        (author === undefined || asked.author === author) &&
        Object.entries(plan).every(isGiven) && !said.some(({ no }) => no);
      const note = at.item.noteOf("approval", "plan");
      if (note?.current && note.summary) {
        const where = `seed ${seed}: ${steps.join("; ")}`;
        assertEquals(note.subject, subject, where);
        const isApproved = note.summary.state === "approved";
        assert(!isApproved || yes, where);
        // Taking them in order can leave room unused, and then it waits.
        if (yes && !isApproved) waited++;
        if (isApproved) opened++;
        if (isApproved && Object.keys(note.summary.viaApps ?? {}).length > 0) {
          viaApps++;
        }
      }
    }
  };
  for (let seed = 1; seed <= 600; seed++) await run(seed);
  assert(opened > 300, `only ${opened} were approved`);
  assert(viaApps > 50, `only ${viaApps} were approved through an app`);
  assert(waited < 5, `${waited} waited though enough had approved`);
});
