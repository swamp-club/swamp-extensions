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

import { z } from "npm:zod@4.6.7";
import {
  type Attribution,
  attributionFrom,
  AttributionSchema,
} from "./_lib/factory/by.ts";
import type {
  CalledBy,
  CelContext,
  DataRecord,
  LedgerContext,
  RecordsContext,
} from "./_lib/factory/context.ts";
import { FactoryError } from "./_lib/factory/errors.ts";
import { kept } from "./_lib/factory/ledger.ts";
import {
  type Judgement,
  noteName,
  NoteSchema,
  oldestOf,
  saveAndNote,
  saveAndNoteAll,
} from "./_lib/factory/note.ts";
import { ownRecords } from "./_lib/factory/own_records.ts";
import { RuleSet, type RuleSpec } from "./_lib/factory/rules.ts";
import {
  effectiveSettings,
  keepSettings,
  openSettings,
  parseSettings,
  PinnedSettingsSchema,
  repinSettings,
  reportsKept,
  requireSavableSettings,
  SETTINGS_NAME,
  settingsCheck,
} from "./_lib/factory/settings.ts";
import {
  formatSubject,
  parseOwnSubject,
  parseSubject,
  type Subject,
} from "./_lib/factory/subject.ts";

const LEDGER = "approval";
/** The first swamp whose serve tells a method that it checked who started it. */
const NEEDS_SWAMP = "20261230.210914.0";
/** The first swamp whose serve tells a method that a linked app started it. */
const APPS_NEED_SWAMP = "20261231.121002.0";

const Name = z.string().regex(
  /^[a-z][a-z0-9_]*$/,
  "lowercase letters, digits and underscores",
);

const NeedSchema = z.object({
  /** Who may give it, by their names in `people`. */
  from: z.array(Name).min(1)
    .refine((all) => new Set(all).size === all.length, "lists one twice"),
  /** How many different people must approve. */
  need: z.number().int().min(1).default(1),
  /** The apps it takes answers through, each with how many people can count. */
  apps: z.record(z.string(), z.number().int().min(1)).default({}).refine(
    (apps) =>
      Object.keys(apps).every((id) => /^[a-z0-9][a-z0-9-]{0,62}$/.test(id)),
    "names each app by its integration's id, such as chat",
  ),
}).strict().refine(({ from, need }) => need <= from.length, {
  path: ["need"],
  message: "asks for more people than from lists",
}).refine(
  ({ need, apps }) => Object.values(apps).every((most) => most <= need),
  {
    path: ["apps"],
    message: "lets more people count through an app than need asks for",
  },
);
type Need = z.infer<typeof NeedSchema>;

/** Whether any approval takes answers through an app, also in what is damaged. */
function namesApps(settings: unknown): boolean {
  const inside = (value: unknown): unknown[] =>
    typeof value === "object" && value !== null ? Object.values(value) : [];
  const { approvals } = (settings ?? {}) as { approvals?: unknown };
  return inside(approvals).flatMap(inside).some((need) =>
    inside((need as { apps?: unknown } | null)?.apps).length > 0
  );
}

const SettingsSchema = z.object({
  /** Each person, with every principal they sign in as. */
  people: z.record(
    Name,
    z.array(z.string().regex(/^user:\S+$/, "a principal such as user:ann"))
      .min(1),
  ).optional(),
  /** The approvals each kind of subject needs. */
  approvals: z.record(
    Name,
    z.record(Name, NeedSchema).refine(
      (all) => Object.keys(all).length > 0,
      "needs at least one approval",
    ),
  ).optional(),
  /** Gives the principal whose own approval does not count. */
  author: z.string().optional(),
  /** Refuses an answer when it is true or fails. */
  refuseWhen: z.string().optional(),
  /** Whether serve must have checked who answers. */
  signIn: z.enum(["required", "not_checked"]).default("required"),
}).strict().superRefine(({ people = {}, approvals = {}, signIn }, context) => {
  if (signIn === "not_checked" && namesApps({ approvals })) {
    context.addIssue({
      code: "custom",
      path: ["signIn"],
      message:
        "not_checked takes an answer from anybody, so the numbers in apps would hold nobody back",
    });
  }
  const seen = new Map<string, string>();
  for (const [person, principals] of Object.entries(people)) {
    for (const principal of principals) {
      const other = seen.get(principal);
      if (other !== undefined) {
        context.addIssue({
          code: "custom",
          path: ["people", person],
          message: other === person
            ? `lists ${principal} twice`
            : `${principal} is ${other} already`,
        });
      }
      seen.set(principal, person);
    }
  }
  for (const [kind, all] of Object.entries(approvals)) {
    for (const [approval, { from }] of Object.entries(all)) {
      const unknown = from.filter((name) => !Object.hasOwn(people, name));
      if (unknown.length === 0) continue;
      context.addIssue({
        code: "custom",
        path: ["approvals", kind, approval, "from"],
        message: `${unknown.join(", ")} not in people`,
      });
    }
  }
});
type Settings = z.infer<typeof SettingsSchema>;

const RULES: Record<"author" | "refuseWhen", RuleSpec> = {
  author: { variables: ["item", "notes"], failsAs: false },
  refuseWhen: {
    variables: ["actor", "item", "subject", "approval", "answer", "reason"],
    failsAs: true,
  },
};

const AnswerSchema = AttributionSchema.extend({
  approval: z.string(),
  answer: z.enum(["approved", "rejected"]),
  reason: z.string(),
  /** Who swamp says started the run. */
  principal: z.string(),
  /** How the token was issued, when serve checked it. */
  client: z.string().optional(),
  /**
   * The app that answered for them, and the link it did so under. Such an
   * answer is never `verified`, so a ledger that knows no apps takes none.
   */
  app: z.string().optional(),
  link: z.string().optional(),
  settingsVersion: z.number().int(),
  at: z.string(),
});
type Answer = z.infer<typeof AnswerSchema>;

const AskedSchema = AttributionSchema.extend({
  subject: z.string(),
  /** Which item it was, since a later one can have the same name. */
  itemId: z.string(),
  /** Whose own approval does not count, and the rule that said so. */
  author: z.object({ rule: z.string(), principal: z.string() }).optional(),
  settingsVersion: z.number().int(),
  at: z.string(),
  answers: z.array(AnswerSchema),
});
type Asked = z.infer<typeof AskedSchema>;

/**
 * Every subject that was asked about, by kind and in that order. Only the last
 * one of a kind takes answers, and its place says which that is, not a clock.
 */
const RequestsSchema = z.object({
  kinds: z.record(z.string(), z.array(AskedSchema)),
});
type Requests = z.infer<typeof RequestsSchema>;
const REQUESTS = "requests-main";

interface ApprovalContext extends LedgerContext, RecordsContext {
  readonly calledBy?: CalledBy;
  /** Set by serve when a user's own token started exactly this run. */
  readonly initiatorChecked?: { readonly client: string };
  /** Set by serve when an app started exactly this run for who linked it. */
  readonly initiatorLinked?: { readonly app: string; readonly link: string };
}

interface Rules {
  readonly settings: Settings;
  readonly rules: RuleSet;
}

function compile(context: CelContext, settings: Settings): Rules {
  const { author, refuseWhen } = settings;
  return {
    settings,
    rules: RuleSet.compile(context, RULES, { author, refuseWhen }),
  };
}

/** The same, for `open` and `repin`, which must say who approves what. */
function compileComplete(context: CelContext, settings: Settings): Rules {
  for (const name of ["people", "approvals"] as const) {
    if (Object.keys(settings[name] ?? {}).length > 0) continue;
    throw new FactoryError(
      "settings_invalid",
      `Settings are refused: ${name} is required`,
    );
  }
  return compile(context, settings);
}

/** The approvals of a kind. Without any, nothing would stand in the way. */
function approvalsOf(
  { approvals = {} }: Settings,
  kind: string,
): Record<string, Need> {
  if (Object.hasOwn(approvals, kind)) return approvals[kind];
  throw new FactoryError(
    "settings_invalid",
    `approvals says nothing about "${kind}"`,
  );
}

async function current(context: ApprovalContext) {
  // The first run saves the settings it brings, and an app may bring none.
  if (context.initiatorLinked && !await context.readResource(SETTINGS_NAME)) {
    throw refused("An app cannot be the first to use a ledger: run open first");
  }
  const { settings, settingsVersion } = await effectiveSettings(
    context,
    SettingsSchema,
  );
  return { ...compile(context, settings), settingsVersion };
}

/** Going on without a damaged record could forget that somebody rejected. */
async function savedRequests(context: LedgerContext): Promise<Requests> {
  const stored = await context.readResource(REQUESTS);
  if (!stored) return { kinds: {} };
  const parsed = RequestsSchema.safeParse(stored);
  if (!parsed.success) {
    throw new FactoryError(
      "data_invalid",
      `The ledger's record "${REQUESTS}" is damaged`,
    );
  }
  return parsed.data;
}

const itemName = ({ definition }: LedgerContext) =>
  definition.name.slice(0, -`-${LEDGER}`.length);

/**
 * The requests about the item that has the name now, and its records. One that
 * was made again under the same name starts without answers, so nothing is
 * judged when nobody can tell which one it is.
 */
async function ownRequests(context: ApprovalContext) {
  const name = itemName(context);
  const { id, unknown, records } = await ownRecords(context, name);
  if (id === undefined) {
    throw refused(`The item "${name}" cannot be read here: ${unknown}`);
  }
  const { kinds } = await savedRequests(context);
  const requests: Requests = {
    kinds: Object.fromEntries(
      Object.entries(kinds)
        .map(([kind, all]) =>
          [kind, all.filter(({ itemId }) => itemId === id)] as const
        )
        .filter(([, all]) => all.length > 0),
    ),
  };
  return { id, records, requests };
}

const askedAbout = ({ kinds }: Requests, kind: string): readonly Asked[] =>
  Object.hasOwn(kinds, kind) ? kinds[kind] : [];

function personOf({ people = {} }: Settings, principal: string) {
  return Object.keys(people).find((name) => people[name].includes(principal));
}

const refused = (why: string) => new FactoryError("not_allowed", why);
const outdated = (why: string) => new FactoryError("subject_not_current", why);

interface Standing {
  readonly state: "waiting" | "approved" | "rejected";
  readonly need: number;
  readonly approvedBy: readonly string[];
  /** Who has not answered and could still approve. */
  readonly canAnswer: readonly string[];
  /** The answers the state rests on, one for each person. */
  readonly from: readonly Answer[];
  /** Whether it takes some that no server checked. */
  readonly unchecked: boolean;
}

/**
 * One answer for each person that counts: their own sign-in before an app, and
 * the earliest first while an app has room.
 */
function counted(
  { signIn }: Settings,
  { need, apps }: Need,
  valid: readonly (readonly [person: string, answer: Answer])[],
) {
  const checked = new Map<string, Answer>();
  for (const [person, answer] of valid) {
    if (answer.verified && !checked.has(person)) checked.set(person, answer);
  }
  const through = new Map<string, number>();
  for (const [person, answer] of valid) {
    const { app } = answer;
    if (app === undefined || !Object.hasOwn(apps, app)) continue;
    const already = through.get(app) ?? 0;
    if (checked.has(person) || already >= apps[app]) continue;
    checked.set(person, answer);
    through.set(app, already + 1);
  }
  const answers = new Map<string, Answer>();
  for (const [person, answer] of valid) {
    const best = checked.get(person) ??
      (signIn === "not_checked" ? answer : undefined);
    if (best && !answers.has(person)) answers.set(person, best);
  }
  return { answers, unchecked: checked.size < need };
}

/** Where one approval stands, by the people the settings name now. */
function standing(
  settings: Settings,
  name: string,
  required: Need,
  all: readonly Answer[],
  author?: string,
): Standing {
  const { from, need } = required;
  const answers = all.filter(({ approval }) => approval === name);
  const rejections = answers.filter(({ answer }) => answer === "rejected");
  const valid = answers.flatMap((answer) => {
    const person = personOf(settings, answer.principal);
    return answer.answer === "approved" && person !== undefined &&
        from.includes(person) && person !== author
      ? [[person, answer] as const]
      : [];
  });
  const { answers: approvals, unchecked } = counted(settings, required, valid);
  const state = rejections.length > 0
    ? "rejected"
    : approvals.size >= need
    ? "approved"
    : "waiting";
  return {
    state,
    need,
    approvedBy: [...approvals.keys()],
    canAnswer: state === "waiting"
      ? from.filter((name) => name !== author && !approvals.has(name))
      : [],
    from: state === "rejected" ? [rejections[0]] : [...approvals.values()],
    unchecked,
  };
}

/** Whether the author was worked out by the rule in force. */
const authorKnown = ({ author: rule }: Settings, { author }: Asked) =>
  rule === undefined || author?.rule === rule;

function authorOf(settings: Settings, { author }: Asked): string | undefined {
  return settings.author !== undefined && author
    ? personOf(settings, author.principal)
    : undefined;
}

/** What the answers about a subject come to, for a gate to read. */
function judge(
  settings: Settings,
  subject: Subject,
  asked: Asked | undefined,
): Judgement & {
  readonly state: Standing["state"];
  /** Whether it is decided by an answer that no server checked. */
  readonly unchecked: boolean;
} {
  const author = asked && authorOf(settings, asked);
  const stands = Object.entries(approvalsOf(settings, subject.kind)).map((
    [name, need],
  ) =>
    [
      name,
      standing(settings, name, need, asked?.answers ?? [], author),
    ] as const
  );
  // An approval that was taken out of the settings can still have a rejection.
  const rejection = asked?.answers.find(({ answer }) => answer === "rejected");
  const unready = asked === undefined
    ? "Nobody asked for it yet: run ask"
    : authorKnown(settings, asked)
    ? undefined
    : "The rule for the author changed: run ask again";
  const all = stands.map(([, stand]) => stand);
  const state = rejection
    ? "rejected"
    : unready === undefined && all.every(({ state }) => state === "approved")
    ? "approved"
    : "waiting";
  const from = rejection
    ? [rejection]
    : state === "approved"
    ? all.flatMap(({ from }) => from)
    : [];
  // More people than needed can have approved, some of them unchecked.
  const unchecked = rejection
    ? !rejection.verified && rejection.app === undefined
    : state === "approved" && all.some(({ unchecked }) => unchecked);
  const viaApps: Record<string, number> = {};
  for (const { app } of from) {
    if (app !== undefined) viaApps[app] = (viaApps[app] ?? 0) + 1;
  }
  return {
    ...{ state, unchecked },
    summary: {
      state,
      subject: formatSubject(subject),
      approvals: Object.fromEntries(
        stands.map(([name, { from: _, unchecked: __, ...stand }]) => [
          name,
          stand,
        ]),
      ),
      author: settings.author !== undefined && asked?.author
        ? { principal: asked.author.principal, person: author ?? null }
        : null,
      authorRule: settings.author !== undefined,
      unchecked,
      clients: [...new Set(from.flatMap(({ client }) => client ?? []))],
      viaApps,
      rejectedBy: rejection
        ? personOf(settings, rejection.principal) ?? rejection.principal
        : null,
      reason: rejection?.reason ?? null,
      why: unready ?? null,
    },
    judgedAt: rejection?.at ??
      (state === "approved" ? oldestOf(from.map(({ at }) => at)) : null),
  };
}

function report(
  context: ApprovalContext,
  settings: Settings,
  subject: Subject,
  requests: Requests,
  isChanged = false,
): Promise<void> {
  return saveAndNote(context, LEDGER, subject, async () => {
    await keepSettings(context, SettingsSchema, attributionFrom(context));
    if (isChanged) await context.writeResource("requests", REQUESTS, requests);
    return judged(settings, subject, requests);
  });
}

function judged(
  settings: Settings,
  subject: Subject,
  requests: Requests,
): Judgement {
  const text = formatSubject(subject);
  const { summary, judgedAt } = judge(
    settings,
    subject,
    askedAbout(requests, subject.kind).find(({ subject }) => subject === text),
  );
  return { summary, judgedAt };
}

const own = (text: string, context: LedgerContext) =>
  parseOwnSubject(text, context.definition.name, LEDGER);

/** What the team's rules may read of the item. */
function itemOf(name: string, records: readonly DataRecord[]) {
  const item = records.findLast(({ name }) => name === "item-main");
  if (!item) {
    throw new FactoryError("item_not_open", `"${name}" has not been opened`);
  }
  return {
    item: { name, ...item.attributes },
    notes: Object.fromEntries(
      records.filter(({ name }) => name.startsWith("note-"))
        .map(({ name, attributes }) => [name, attributes]),
    ),
  };
}

/** Whose version this is, by the team's rule. Unless it says, nobody approves. */
function findAuthor(
  context: ApprovalContext,
  rule: string,
  item: string,
  records: readonly DataRecord[],
): NonNullable<Asked["author"]> {
  let principal: unknown;
  try {
    principal = context.createCelEnvironment().parse(rule)(
      itemOf(item, records),
    );
  } catch (error) {
    if (error instanceof FactoryError) throw error;
    const [why] = String(error instanceof Error ? error.message : error)
      .split("\n");
    throw refused(`The author is unknown: the rule author failed: ${why}`);
  }
  if (
    typeof principal === "string" &&
    /^(user|service|worker):\S+$/.test(principal)
  ) return { rule, principal };
  throw refused(
    `The author is unknown: the rule author gives "${
      String(principal)
    }", which is no principal such as user:ann`,
  );
}

/** Refuses what could never be approved, since nobody would hear of it. */
function requirePossible(
  settings: Settings,
  kind: string,
  author: Asked["author"],
): void {
  if (settings.author === undefined || !author) return;
  const person = personOf(settings, author.principal);
  if (person === undefined) {
    if (!author.principal.startsWith("user:")) return;
    // It can be somebody in from, under a principal that nobody listed.
    throw refused(
      `Nobody can tell whether the author "${author.principal}" may approve: list it in people, under who it is`,
    );
  }
  for (
    const [name, { from, need }] of Object.entries(approvalsOf(settings, kind))
  ) {
    if (from.filter((other) => other !== person).length >= need) continue;
    throw refused(
      `"${name}" can never be approved: it needs ${need} of ${
        from.join(", ")
      }, and ${person} is the author`,
    );
  }
}

/**
 * The person who started this very run, and the app that did it for them if
 * one did, or why nobody can say who that is.
 */
function requirePerson(
  context: ApprovalContext,
  { signIn }: Settings,
  approval: string,
  { apps }: Need,
): { principal: string; app?: string } {
  const { calledBy, initiatedBy = "", initiatorChecked, initiatorLinked } =
    context;
  if (calledBy) {
    throw refused(
      `Only a person can answer, and "${calledBy.modelName}" called this. Run answer itself`,
    );
  }
  if (!/^user:\S+$/.test(initiatedBy)) {
    throw refused(
      `Only a person can answer, and swamp says that "${
        initiatedBy || "nobody"
      }" started this run`,
    );
  }
  if (initiatorLinked) {
    const { app } = initiatorLinked;
    if (initiatorChecked) {
      throw refused(
        `Swamp says that you started this run yourself and that the app "${app}" did, and only one can be true`,
      );
    }
    if (signIn === "required" && !Object.hasOwn(apps, app)) {
      throw refused(
        `"${approval}" takes no answer through the app "${app}". Run this yourself with --server. The factory's owner can list the app in the approval's apps`,
      );
    }
    return { principal: initiatedBy, app };
  }
  if (signIn === "required" && !initiatorChecked) {
    throw refused(
      "swamp serve has not checked who answers. Run this yourself with --server, on a serve with sign-in that runs swamp " +
        `${NEEDS_SWAMP} or later. It must be a run of its own: not a nested workflow, not after a wait or a gate, and not from an agent. ` +
        `An app that the approval lists needs swamp ${APPS_NEED_SWAMP} or later on every serve. ` +
        "Without a server, a team can choose signIn: not_checked",
    );
  }
  return { principal: initiatedBy };
}

/** Whoever could change the settings through an app could lift its limit. */
function requireNoApp({ initiatorLinked }: ApprovalContext): void {
  if (!initiatorLinked) return;
  throw refused(
    `The app "${initiatorLinked.app}" cannot give a ledger its settings. Run this yourself`,
  );
}

const SettingsArgument = z.record(z.string(), z.unknown());
const done = () => ({ dataHandles: [] });

/** Who approved or rejected exactly which version, and whether it is enough. */
export const model = {
  type: "@swamp/factory/approval",
  version: "2027.01.01.1",
  upgrades: [{
    toVersion: "2026.12.31.1",
    description:
      "An approval can name the apps it takes answers from, none by default; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.31.2",
    description:
      "The README says what an app has to do; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.31.3",
    description:
      "The README says when to ask in a chat; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2027.01.01.1",
    description:
      "The README says what sends a question that did not arrive; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }],
  globalArguments: SettingsSchema,
  resources: {
    requests: kept(
      "What was asked about, oldest first, with each answer",
      RequestsSchema,
    ),
    settings: kept("The settings in force", PinnedSettingsSchema),
    view: {
      description: "What show returns",
      schema: z.record(z.string(), z.unknown()),
      lifetime: "infinite" as const,
      garbageCollection: 5,
    },
  },
  checks: { settings: settingsCheck(SettingsSchema, compile) },
  methods: {
    open: {
      description: "Give the ledger its settings, before anything is asked",
      arguments: z.object({ settings: SettingsArgument }),
      execute: reportsKept(async (
        args: { settings: Record<string, unknown> },
        context: ApprovalContext,
      ) => {
        requireNoApp(context);
        await openSettings(
          context,
          SettingsSchema,
          compileComplete,
          args.settings,
          attributionFrom(context),
          Object.keys((await savedRequests(context)).kinds).length > 0,
        );
        return done();
      }),
    },
    ask: {
      description:
        "Ask for the approvals of the item's current version. Asking again changes nothing",
      arguments: z.object({
        subject: z.string().describe("<kind>:<item>@<digest>#<round>"),
      }),
      execute: reportsKept(async (
        args: { subject: string },
        context: ApprovalContext,
      ) => {
        const subject = own(args.subject, context);
        const { settings, settingsVersion } = await current(context);
        compileComplete(context, settings);
        approvalsOf(settings, subject.kind);
        const { id, records, requests } = await ownRequests(context);
        const before = askedAbout(requests, subject.kind);
        const last = before.at(-1);
        const again = last?.subject === args.subject;
        if (!again && before.some((one) => one.subject === args.subject)) {
          throw outdated(
            `"${args.subject}" was asked about before "${last?.subject}". Only the newest version can be approved`,
          );
        }
        if (again && authorKnown(settings, last)) {
          const { summary } = judged(settings, subject, requests);
          const note = NoteSchema.safeParse(
            records.findLast(({ name }) =>
              name === noteName(LEDGER, subject.kind)
            )?.attributes,
          );
          const right = note.success &&
            note.data.current && note.data.subject === args.subject &&
            JSON.stringify(note.data.summary) === JSON.stringify(summary);
          if (!right) await report(context, settings, subject, requests);
          return done();
        }
        const author = settings.author === undefined
          ? undefined
          : findAuthor(context, settings.author, subject.id, records);
        requirePossible(settings, subject.kind, author);
        const next: Asked = {
          ...attributionFrom(context),
          subject: args.subject,
          itemId: id,
          ...(author ? { author } : {}),
          settingsVersion,
          at: new Date().toISOString(),
          answers: again ? last.answers : [],
        };
        const kinds = {
          ...requests.kinds,
          [subject.kind]: [...(again ? before.slice(0, -1) : before), next],
        };
        await report(context, settings, subject, { kinds }, true);
        return done();
      }),
    },
    answer: {
      description:
        "Approve or reject as yourself, in a run of its own that you start through swamp serve",
      arguments: z.object({
        subject: z.string().describe(
          "The version you looked at: <kind>:<item>@<digest>#<round>",
        ),
        approval: Name.describe("Which approval, by its name in the settings"),
        answer: z.enum(["approved", "rejected"]),
        reason: z.string().default(""),
      }),
      execute: reportsKept(async (
        args: {
          subject: string;
          approval: string;
          answer: "approved" | "rejected";
          reason: string;
        },
        context: ApprovalContext,
      ) => {
        const subject = own(args.subject, context);
        const { settings, rules, settingsVersion } = await current(context);
        const { kind } = subject;
        const approvals = approvalsOf(settings, kind);
        const { approval, answer, reason } = args;
        if (!Object.hasOwn(approvals, approval)) {
          throw refused(
            `There is no approval "${approval}" for "${kind}". There is ${
              Object.keys(approvals).join(", ")
            }`,
          );
        }
        const { principal, app } = requirePerson(
          context,
          settings,
          approval,
          approvals[approval],
        );
        const { records, requests } = await ownRequests(context);
        const before = askedAbout(requests, kind);
        const last = before.at(-1);
        if (last?.subject !== args.subject) {
          throw before.some((one) => one.subject === args.subject)
            ? outdated(
              `"${args.subject}" is not the version to approve any more. That is "${last?.subject}": look at it first`,
            )
            : refused(`Nobody asked for approval of "${args.subject}"`);
        }
        const { from } = approvals[approval];
        const person = personOf(settings, principal);
        if (person === undefined || !from.includes(person)) {
          throw refused(
            person === undefined
              ? `"${principal}" is not in the setting people`
              : `${person} may not answer for "${approval}". These may: ${
                from.join(", ")
              }`,
          );
        }
        if (!authorKnown(settings, last)) {
          throw refused("The rule for the author changed: run ask first");
        }
        if (answer === "approved" && person === authorOf(settings, last)) {
          throw refused(`${person} is the author, and cannot approve it`);
        }
        const attribution: Attribution = {
          ...attributionFrom(context),
          verified: Boolean(context.initiatorChecked),
        };
        if (rules.has("refuseWhen")) {
          const { by, ...rest } = attribution;
          const { item } = itemOf(subject.id, records);
          const outcome = rules.evaluate("refuseWhen", {
            actor: { ...by, ...rest, person, app: app ?? "" },
            ...{ item, subject, approval, answer, reason },
          });
          if (outcome?.value) {
            throw refused(outcome.failure ?? "refuseWhen refuses this answer");
          }
        }
        const mine = last.answers.filter((one) =>
          one.approval === approval &&
          personOf(settings, one.principal) === person
        );
        if (
          answer === "approved" && mine.some((one) => one.answer === "rejected")
        ) {
          throw refused(
            `${person} rejected it, and cannot approve it any more`,
          );
        }
        const same = mine.filter((one) => one.answer === answer);
        // One that serve checked still counts for more than one it did not, and
        // an app can lose its place where another one keeps it.
        const isKnown = same.some((one) =>
          one.verified ||
          !attribution.verified && (app === undefined || one.app === app)
        );
        /** Its place can be taken, also by a repin that left fewer. */
        const requirePlace = (all: readonly Answer[]) => {
          if (app === undefined || answer === "rejected") return;
          const { approvedBy } = standing(
            settings,
            approval,
            approvals[approval],
            all,
            authorOf(settings, last),
          );
          if (approvedBy.includes(person)) return;
          throw refused(
            `No more than ${
              approvals[approval].apps[app]
            } can approve "${approval}" through the app "${app}". Run this yourself with --server`,
          );
        };
        // What no server checked does not keep out an answer that one did.
        const { state, unchecked } = judge(settings, subject, last);
        if (isKnown) {
          if (state === "waiting") requirePlace(last.answers);
          await report(context, settings, subject, requests);
          return done();
        }
        const isOpen = state === "waiting" ||
          state === "approved" && unchecked && attribution.verified;
        if (!isOpen && same.length === 0) {
          throw refused(`"${args.subject}" is ${state} already`);
        }
        const next: Answer = {
          ...attribution,
          ...{ approval, answer, reason, principal },
          ...(context.initiatorChecked
            ? { client: context.initiatorChecked.client }
            : {}),
          ...(context.initiatorLinked
            ? {
              client: `integration:${context.initiatorLinked.app}`,
              app: context.initiatorLinked.app,
              link: context.initiatorLinked.link,
            }
            : {}),
          settingsVersion,
          at: new Date().toISOString(),
        };
        const answered = { ...last, answers: [...last.answers, next] };
        requirePlace(answered.answers);
        const kinds = {
          ...requests.kinds,
          [kind]: [...before.slice(0, -1), answered],
        };
        await report(context, settings, subject, { kinds }, true);
        return done();
      }),
    },
    summary: {
      description: "Write the subject's note again, after something failed",
      arguments: z.object({ subject: z.string() }),
      execute: reportsKept(
        async (args: { subject: string }, context: ApprovalContext) => {
          const subject = own(args.subject, context);
          const { settings } = await current(context);
          approvalsOf(settings, subject.kind);
          const { requests } = await ownRequests(context);
          await report(context, settings, subject, requests);
          return done();
        },
      ),
    },
    repin: {
      description: "Change the settings, and judge everything by the new ones",
      arguments: z.object({ settings: SettingsArgument }),
      execute: reportsKept(async (
        args: { settings: Record<string, unknown> },
        context: ApprovalContext,
      ) => {
        requireNoApp(context);
        const { settings } = compileComplete(
          context,
          parseSettings(SettingsSchema, args.settings),
        );
        const stored = await context.readResource(SETTINGS_NAME);
        // An app can start a workflow that starts this one, and nothing here
        // would show it. So only a sign-in of one's own will do.
        if (
          !context.initiatorChecked &&
          (namesApps(settings) ||
            namesApps(stored ? stored.settings : context.globalArgs))
        ) {
          throw refused(
            "An approval names apps, so only a person can change the settings: run repin yourself with --server, as a run of its own",
          );
        }
        const attribution = attributionFrom(context);
        await requireSavableSettings(
          context,
          SettingsSchema,
          args.settings,
          attribution,
        );
        const { records, requests } = await ownRequests(context);
        for (const [kind, all] of Object.entries(requests.kinds)) {
          approvalsOf(settings, kind);
          const last = all[all.length - 1];
          const { state } = judge(settings, own(last.subject, context), last);
          const now = records.findLast(({ name }) => name === `subject-${kind}`)
            ?.attributes.subject;
          // Nobody needs an answer about a version the item has left.
          if (now !== undefined && now !== last.subject) continue;
          if (state === "rejected" || !authorKnown(settings, last)) continue;
          requirePossible(settings, kind, last.author);
        }
        const subjects = Object.values(requests.kinds).flatMap((asked) =>
          asked.map(({ subject }) => own(subject, context))
        );
        await saveAndNoteAll(context, LEDGER, subjects, async () => {
          await repinSettings(
            context,
            SettingsSchema,
            compileComplete,
            args.settings,
            attribution,
          );
          return (subject) =>
            Promise.resolve(judged(settings, subject, requests));
        });
        return done();
      }),
    },
    show: {
      description: "Every version asked about, with each answer",
      kind: "read" as const,
      arguments: z.object({}),
      execute: async (_args: unknown, context: ApprovalContext) => {
        const { settings, settingsVersion } = await current(context);
        const { requests: { kinds } } = await ownRequests(context);
        const handle = await context.writeResource("view", "view-main", {
          ledger: LEDGER,
          item: itemName(context),
          settingsVersion,
          subjects: Object.values(kinds).flatMap((all) =>
            all.map(({ answers, ...asked }, index) => ({
              ...asked,
              /** Only the last one of its kind takes answers. */
              last: index === all.length - 1,
              entries: answers,
              summary: judge(settings, parseSubject(asked.subject), {
                ...asked,
                answers,
              }).summary,
            }))
          ),
        });
        return { dataHandles: [handle] };
      },
    },
  },
};
