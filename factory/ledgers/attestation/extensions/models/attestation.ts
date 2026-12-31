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
  attributionFrom,
  AttributionSchema,
  BySchema,
} from "./_lib/factory/by.ts";
import type {
  CelContext,
  DataRecord,
  LedgerContext,
  RecordsContext,
} from "./_lib/factory/context.ts";
import { FactoryError } from "./_lib/factory/errors.ts";
import { kept, SubjectStore } from "./_lib/factory/ledger.ts";
import {
  currentSubjectName,
  type Judgement,
  type Note,
  noteName,
  NoteSchema,
  oldestOf,
  saveAndNote,
  saveAndNoteAll,
} from "./_lib/factory/note.ts";
import { ownRecords } from "./_lib/factory/own_records.ts";
import { evidenceLabel } from "./_lib/factory/receipt.ts";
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
  ledgerInstanceName,
  parseOwnSubject,
  parseSubject,
  type Subject,
} from "./_lib/factory/subject.ts";

const LEDGER = "attestation";
/** The ledgers whose entries it copies. Of any other it keeps the note's time. */
const COPIED = ["findings", "evidence", "decision"];
/** What cannot be read when no note can; no note has such a name. */
const ITEM = "item";

const SubjectKind = z.string().regex(/^[a-z][a-z0-9_]*$/);
/** A note on the item, by its name without `note-`. */
const NoteRef = z.string().regex(
  /^[a-z][a-z0-9]*(-[a-z0-9]+)*-[a-z][a-z0-9_]*$/,
  "a note's name without note-, such as findings-commit",
).refine((name) => !name.startsWith(`${LEDGER}-`), {
  message: "an attestation cannot require itself",
});

const SettingsSchema = z.object({
  /** The notes each kind of subject needs. An empty list is a choice. */
  requires: z.record(SubjectKind, z.array(NoteRef)).optional(),
}).strict();
type Settings = z.infer<typeof SettingsSchema>;

const ProcessSchema = z.object({
  digest: z.string().min(1).describe("A hash of the process's rules"),
  version: z.string().min(1).optional(),
}).strict();
type ProcessRules = z.infer<typeof ProcessSchema>;

/**
 * What is copied of other ledgers' entries: facts, and none of their text, as
 * some of it is a stranger's. Zod drops every field that is not named here.
 */
const FactSchema = z.object({
  by: BySchema,
  verified: z.boolean(),
  /** The record it came from. */
  receipt: z.object({
    type: z.string(),
    behavior: z.string(),
    name: z.string(),
    version: z.number(),
  }).optional(),
  /** The id of the behavior that saved that record. */
  producedBy: z.string().optional(),
  settingsVersion: z.number().int(),
  at: z.string(),
});
const VerdictSchema = FactSchema.extend({
  verifier: z.string(),
  verdict: z.string(),
  /** How many findings it had, by what became of them. */
  findings: z.record(z.string(), z.number()),
  /** Who disposed of which, without the reason. */
  disposed: z.array(z.object({
    severity: z.string(),
    disposition: z.string(),
    by: BySchema,
    at: z.string(),
  })),
});
const EvidenceSchema = FactSchema.extend({
  kind: z.string(),
  name: z.string().optional(),
  ran: z.boolean(),
});
const AnswerSchema = FactSchema.extend({
  kind: z.string(),
  question: z.string(),
  outcome: z.string(),
  /** False when it came to no answer. */
  answered: z.boolean().optional(),
  confidence: z.number().optional(),
});

/** What each ledger's note comes to, without its text. */
const FindingsSummary = z.object({
  blocking: z.number(),
  open: z.number(),
  missingVerifiers: z.number(),
  errored: z.number(),
  /** The verdict that stands of each checker. */
  verifiers: z.record(z.string(), z.string()),
});
const EvidenceSummary = z.object({
  missing: z.array(z.string()),
  /** The evidence that counts, by kind and name. */
  kinds: z.record(
    z.string(),
    z.object({ at: z.string(), verified: z.boolean(), ran: z.boolean() }),
  ),
});
const DecisionSummary = z.object({
  outcomes: z.record(z.string(), z.string()),
  missing: z.array(z.string()),
  overridden: z.array(z.string()),
  /** By question, the outcome that a rule lowered. */
  capped: z.record(
    z.string(),
    z.object({ from: z.string(), to: z.string(), by: z.string() }),
  ),
  /** By question, what deciders of less weight said instead. */
  overruled: z.record(
    z.string(),
    z.array(z.object({ by: z.string(), outcome: z.string() })),
  ),
  /** By question, the entries that the outcome comes from. */
  restsOn: z.record(
    z.string(),
    z.array(z.object({
      at: z.string(),
      receipt: z.object({
        behavior: z.string(),
        name: z.string(),
        version: z.number(),
      }).optional(),
    })),
  ),
});

/** One note the document covers, and what its ledger holds behind it. */
interface Covered {
  readonly note: string;
  readonly subject: string;
  readonly judgedAt: string | null;
  /** The ledger's settings that the result was judged by. */
  readonly settingsVersion?: number;
  readonly result?: Record<string, unknown>;
  readonly entries?: readonly unknown[];
}

type Why =
  | "missing"
  | "pending"
  | "incomplete"
  | "another version"
  | "damaged"
  | "failed"
  | "unknown owner"
  | "older version"
  | "changed while it was read";

/** What the item's ledgers say now, or why some of it cannot be told. */
interface Standing {
  readonly covers: Covered[];
  /** By a note's name. */
  readonly faults: Record<string, Why>;
  /** Current notes that it neither copies nor was asked for. */
  readonly leftOut: string[];
}

const EntrySchema = AttributionSchema.extend({
  /** Whether there is a document. Without one, `missing` says why. */
  missing: z.array(z.string()),
  /** The notes it covers, and what each is about. */
  covers: z.array(z.object({ note: z.string(), subject: z.string() })),
  /** When the oldest judgement it relies on was made. */
  judgedAt: z.string().nullable(),
  document: z.string().optional(),
  /** The SHA-256 of the document's text, in hex. */
  digest: z.string().optional(),
  settingsVersion: z.number().int(),
  at: z.string(),
});
type Entry = z.infer<typeof EntrySchema>;

const store = new SubjectStore(EntrySchema);

type AttestationContext = LedgerContext & RecordsContext;

/** The records of a behavior, or why they cannot be taken for its own. */
async function recordsOf(
  context: AttestationContext,
  behavior: string,
): Promise<DataRecord[] | Why> {
  try {
    const { id, records } = await ownRecords(context, behavior);
    if (id === undefined) return "unknown owner";
    return records.length > 0 ? records : "missing";
  } catch {
    return "failed";
  }
}

const FoundSchema = z.object({
  findings: z.array(z.object({
    severity: z.string(),
    disposition: z.string(),
    disposed: z.object({ by: BySchema, at: z.string() }).optional(),
  })),
});

/** The same answer with its findings counted, without a word of them. */
function counted(entry: unknown): unknown {
  const { findings } = FoundSchema.parse(entry);
  const by: Record<string, number> = {};
  for (const { disposition } of findings) {
    by[disposition] = (by[disposition] ?? 0) + 1;
  }
  return {
    ...entry as object,
    findings: by,
    disposed: findings.flatMap(({ severity, disposition, disposed }) =>
      disposed ? [{ severity, disposition, ...disposed }] : []
    ),
  };
}

type Copy = Pick<Covered, "result" | "entries" | "settingsVersion">;

/** When it was judged, as its own ledger tells the time of it. */
const TimedSchema = z.object({
  at: z.string(),
  receipt: z.object({ createdAt: z.string() }).optional(),
});
function timeOf(entry: unknown): string {
  const { at, receipt } = TimedSchema.parse(entry);
  return receipt?.createdAt ?? at;
}

/** Marks which of the entries the ledger's own summary goes by. */
function marked<E extends object>(
  entries: readonly unknown[],
  schema: z.ZodType<E>,
  counts: (entry: E, index: number, all: readonly E[]) => boolean,
): (E & { counts: boolean })[] {
  return entries.map((entry) => schema.parse(entry))
    .map((entry, index, all) => ({
      counts: counts(entry, index, all),
      ...entry,
    }));
}

function findingsOf(summary: unknown, entries: readonly unknown[]) {
  const result = FindingsSummary.parse(summary);
  const { verifiedAt } = z.object({
    verifiedAt: z.record(z.string(), z.string()),
  }).parse(summary);
  return {
    result,
    complete: result.missingVerifiers === 0,
    names: Object.keys(result.verifiers),
    entries: marked(
      entries.map(counted),
      VerdictSchema,
      ({ verifier, verdict }, index) =>
        result.verifiers[verifier] === verdict &&
        verifiedAt[verifier] === timeOf(entries[index]),
    ),
  };
}

function evidenceOf(summary: unknown, entries: readonly unknown[]) {
  const result = EvidenceSummary.parse(summary);
  return {
    result,
    complete: result.missing.length === 0,
    names: Object.keys(result.kinds),
    entries: marked(entries, EvidenceSchema, (entry, index) => {
      const told = result.kinds[evidenceLabel(entry)];
      return told?.at === timeOf(entries[index]) && told.ran === entry.ran &&
        told.verified === entry.verified;
    }),
  };
}

function decisionOf(summary: unknown, entries: readonly unknown[]) {
  const { restsOn, ...result } = DecisionSummary.parse(summary);
  return {
    result,
    complete: result.missing.length === 0,
    names: Object.keys(result.outcomes),
    // As the decision ledger says, since only it knows its rules.
    entries: marked(
      entries,
      AnswerSchema,
      ({ question, at, receipt }) =>
        restsOn[question]?.some((one) =>
          one.at === at &&
          one.receipt?.behavior === receipt?.behavior &&
          one.receipt?.name === receipt?.name &&
          one.receipt?.version === receipt?.version
        ) ?? false,
    ),
  };
}

const AboutSchema = z.object({ subject: z.string() });

/** What the ledger holds about the subject of its note. */
async function copyOf(
  context: AttestationContext,
  note: Note,
): Promise<Copy | Why> {
  const subject = parseSubject(note.subject);
  const records = await recordsOf(
    context,
    ledgerInstanceName(subject.id, note.source),
  );
  if (typeof records === "string") return records;
  // Before 2026.12.31.1 the note did not say which answers count.
  if (note.source === "decision" && !note.summary?.restsOn) {
    return "older version";
  }
  const judged = records.filter(({ name }) => name.startsWith("judged-"));
  const about = judged.find(({ attributes }) =>
    AboutSchema.safeParse(attributes).data?.subject === note.subject
  );
  if (
    !about &&
    judged.some(({ attributes }) => !AboutSchema.safeParse(attributes).success)
  ) return "damaged";
  try {
    const { settingsVersion } = PinnedSettingsSchema.parse(
      records.find(({ name }) => name === SETTINGS_NAME)?.attributes,
    );
    // A ledger that asks for nothing may have nothing to say.
    const { entries: saved } = z.object({ entries: z.array(z.unknown()) })
      .parse(about?.attributes ?? { entries: [] });
    const { result, complete, names, entries } = note.source === "findings"
      ? findingsOf(note.summary, saved)
      : note.source === "evidence"
      ? evidenceOf(note.summary, saved)
      : decisionOf(note.summary, saved);
    if (!about && names.length > 0) return "missing";
    return complete ? { settingsVersion, result, entries } : "incomplete";
  } catch {
    return "damaged";
  }
}

const isNote = ({ name }: DataRecord) =>
  name.startsWith("note-") && !name.startsWith(`note-${LEDGER}-`);

/**
 * What stands behind a subject now. A ledger makes its note pending before it
 * saves anything, so when a note is still the version that was read first, what
 * was read of its ledger in between belongs to it.
 */
async function standingOf(
  context: AttestationContext,
  subject: Subject,
  required: readonly string[],
): Promise<Standing> {
  const covers: Covered[] = [];
  const faults: Record<string, Why> = {};
  const leftOut: string[] = [];
  const ofItem = await recordsOf(context, subject.id);
  if (typeof ofItem === "string") {
    return { covers, faults: { [ITEM]: ofItem }, leftOut };
  }
  const read = new Map<string, number>();
  for (const { name, version, attributes } of ofItem.filter(isNote)) {
    const ref = name.slice("note-".length);
    const parsed = NoteSchema.safeParse(attributes);
    if (!parsed.success) {
      faults[ref] = "damaged";
      continue;
    }
    const note = parsed.data;
    if (ref !== `${note.source}-${note.kind}`) {
      faults[ref] = "damaged";
      continue;
    }
    const isCopied = COPIED.includes(note.source);
    if (!isCopied && !required.includes(ref)) {
      if (note.current) leftOut.push(ref);
      continue;
    }
    const isAboutThis = note.kind !== subject.kind ||
      note.subject === formatSubject(subject);
    if (!note.current || !isAboutThis) {
      faults[ref] = "another version";
      continue;
    }
    read.set(name, version);
    if (!note.summary) {
      faults[ref] = "pending";
      continue;
    }
    const { subject: about, judgedAt } = note;
    if (!isCopied) {
      const { missing } = note.summary;
      if (Array.isArray(missing) && missing.length > 0) {
        faults[ref] = "incomplete";
      } else covers.push({ note: ref, subject: about, judgedAt });
      continue;
    }
    const copied = await copyOf(context, note);
    if (typeof copied === "string") faults[ref] = copied;
    else covers.push({ note: ref, subject: about, judgedAt, ...copied });
  }
  for (const ref of required) {
    if (!covers.some(({ note }) => note === ref)) faults[ref] ??= "missing";
  }
  const again = await recordsOf(context, subject.id);
  const now = new Map(
    typeof again === "string"
      ? []
      : again.map(({ name, version }) => [name, version]),
  );
  for (const [name, version] of read) {
    if (now.get(name) !== version) {
      faults[name.slice("note-".length)] = "changed while it was read";
    }
  }
  return {
    covers: covers.filter(({ note }) => !Object.hasOwn(faults, note))
      .toSorted((a, b) => a.note < b.note ? -1 : 1),
    faults,
    leftOut: leftOut.toSorted(),
  };
}

async function sha256(text: string): Promise<string> {
  const hash = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(text),
  );
  return [...new Uint8Array(hash)]
    .map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

/** The parts of a stored document that a later one is compared by. */
const DocumentSchema = z.object({
  covers: z.array(z.looseObject({ note: z.string() })),
});

/** Whether two documents say the same, whenever and by whomever they were made. */
function saysTheSame(a: string, b: string): boolean {
  const said = (text: string) => {
    const { made: _made, leftOut: _leftOut, ...rest } = JSON.parse(text);
    return JSON.stringify(rest);
  };
  return said(a) === said(b);
}

/** Makes the document, or an entry that says why there is none. */
/**
 * Whether the item voids this ledger's note when anything it covers moves on.
 * One from before 2026.12.31.1 can take the note and leave it standing.
 */
function voidsCovered(ofItem: readonly DataRecord[], { kind }: Subject) {
  const name = noteName(LEDGER, kind);
  return ofItem.find((record) => record.name === name)?.attributes
    .voidsCovered === true;
}

async function assembled(
  context: AttestationContext,
  settings: Settings,
  settingsVersion: number,
  subject: Subject,
  process: ProcessRules | undefined,
): Promise<Entry> {
  const required = requiredFor(settings, subject.kind);
  const { covers, faults, leftOut } = await standingOf(
    context,
    subject,
    required,
  );
  const attribution = attributionFrom(context);
  const at = new Date().toISOString();
  const base = { ...attribution, settingsVersion, at };
  const without = (missing: string[]): Entry => {
    context.logger?.warning(
      `There is no attestation for ${formatSubject(subject)}: ${
        missing.join(", ")
      }`,
    );
    return { ...base, missing, covers: [], judgedAt: null };
  };
  const missing = [ITEM, ...required].filter((ref) =>
    Object.hasOwn(faults, ref)
  )
    .map((ref) => `${ref} (${faults[ref]})`);
  if (missing.length > 0) return without(missing);
  const ofItem = await recordsOf(context, subject.id);
  if (typeof ofItem === "string") return without([`${ITEM} (${ofItem})`]);
  if (!voidsCovered(ofItem, subject)) {
    return without([`${ITEM} (older version)`]);
  }
  const document = JSON.stringify(
    {
      format: "@swamp/factory/attestation@1",
      subject: formatSubject(subject),
      made: { ...attribution, at },
      settingsVersion,
      requires: required,
      process: process ?? null,
      covers,
      unread: Object.entries(faults)
        .map(([note, why]) => ({ note, why }))
        .toSorted((a, b) => a.note < b.note ? -1 : 1),
      leftOut,
    },
    null,
    2,
  );
  // Swamp would write *** for it, and the digest would be of another text.
  if (context.redactor && context.redactor.redact(document) !== document) {
    return without(["document (holds the text of a vault value)"]);
  }
  return {
    ...base,
    missing: [],
    covers: covers.map(({ note, subject }) => ({ note, subject })),
    judgedAt: oldestOf(
      covers.filter(({ note, entries }) =>
        // One that asks for nothing and has nothing has no age.
        entries?.length !== 0 &&
        (required.length === 0 || required.includes(note))
      ).map(({ judgedAt }) => judgedAt ?? undefined),
    ),
    document,
    digest: await sha256(document),
  };
}

function compile(_context: CelContext, settings: Settings): Settings {
  return settings;
}

/** The same, for `open` and `repin`, which must say what is needed. */
function compileComplete(_context: CelContext, settings: Settings): Settings {
  if (Object.keys(settings.requires ?? {}).length === 0) {
    throw new FactoryError(
      "settings_invalid",
      "Settings are refused: requires must name each kind of subject",
    );
  }
  return settings;
}

/**
 * The notes a kind of subject needs. A kind the settings leave out is refused,
 * since with nothing required it would look complete from the start.
 */
function requiredFor(settings: Settings, kind: string): string[] {
  const { requires } = settings;
  if (!requires || !Object.hasOwn(requires, kind)) {
    throw new FactoryError(
      "settings_invalid",
      `requires says nothing about "${kind}"; list the notes it needs, such as findings-${kind}, or an empty list for none`,
    );
  }
  return requires[kind];
}

/** What a gate reads about the last attempt, by the settings in force. */
function judge(
  settings: Settings,
  entry: Entry | undefined,
  subject: Subject,
): Judgement {
  const required = requiredFor(settings, subject.kind);
  const missing = entry?.document === undefined
    ? entry?.missing ?? ["document (not assembled)"]
    : required.filter((ref) => !entry.covers.some(({ note }) => note === ref))
      .map((ref) => `${ref} (not in the document)`);
  const complete = missing.length === 0;
  return {
    summary: {
      complete,
      missing,
      digest: complete ? entry?.digest : null,
      at: complete ? entry?.at : null,
      // The item voids the note when one of these is no longer current.
      subjects: complete
        ? Object.fromEntries(
          [formatSubject(subject), ...entry!.covers.map((c) => c.subject)]
            .map((covered) => [parseSubject(covered).kind, covered]),
        )
        : {},
    },
    judgedAt: complete ? entry?.judgedAt ?? null : null,
  };
}

const lastOf = async (context: LedgerContext, subject: Subject) =>
  (await store.entries(context, subject)).at(-1);

/**
 * The same entry, or why its document counts no more: its text is not the one
 * it was saved with, or the item has moved on from something it covers.
 */
async function standingEntry(
  context: AttestationContext,
  entry: Entry | undefined,
  subject: Subject,
): Promise<Entry | undefined> {
  if (entry?.document === undefined) return entry;
  const without = (missing: string[]) => ({
    ...entry,
    ...{ document: undefined, missing },
  });
  if (await sha256(entry.document) !== entry.digest) {
    return without(["document (damaged)"]);
  }
  const ofItem = await recordsOf(context, subject.id);
  if (typeof ofItem === "string") return without([`${ITEM} (${ofItem})`]);
  const about = { note: ITEM, subject: formatSubject(subject) };
  const left = [about, ...entry.covers].filter(({ subject: covered }) => {
    const name = currentSubjectName(parseSubject(covered).kind);
    return ofItem.find((record) => record.name === name)?.attributes
      .subject !== covered;
  });
  if (left.length > 0) {
    return without(left.map(({ note }) => `${note} (another version)`));
  }
  return voidsCovered(ofItem, subject)
    ? entry
    : without([`${ITEM} (older version)`]);
}

function own(text: string, context: LedgerContext): Subject {
  return parseOwnSubject(text, context.definition.name, LEDGER);
}

const SettingsArgument = z.record(z.string(), z.unknown());
const SubjectArgument = z.string().describe("<kind>:<item>@<digest>#<round>");
const done = () => ({ dataHandles: [] });

/** What let one exact version of an item through, in one document. */
export const model = {
  type: "@swamp/factory/attestation",
  version: "2026.12.31.1",
  globalArguments: SettingsSchema,
  resources: {
    ...store.resources,
    settings: kept("The settings in force", PinnedSettingsSchema),
    view: {
      description: "What show and check return",
      schema: z.record(z.string(), z.unknown()),
      lifetime: "infinite" as const,
      garbageCollection: 5,
    },
  },
  checks: { settings: settingsCheck(SettingsSchema, compile) },
  methods: {
    open: {
      description: "Give the ledger its settings, before anything is assembled",
      arguments: z.object({ settings: SettingsArgument }),
      execute: reportsKept(async (
        args: { settings: Record<string, unknown> },
        context: LedgerContext,
      ) => {
        await openSettings(
          context,
          SettingsSchema,
          compileComplete,
          args.settings,
          attributionFrom(context),
          !await store.isEmpty(context),
        );
        return done();
      }),
    },
    assemble: {
      description:
        "Write the document about a subject. When something it needs is missing there is none, and the note says what",
      arguments: z.object({
        subject: SubjectArgument,
        process: ProcessSchema.optional().describe(
          "The process rules in force, as the caller says",
        ),
      }),
      execute: reportsKept(async (
        args: { subject: string; process?: ProcessRules },
        context: AttestationContext,
      ) => {
        const subject = own(args.subject, context);
        const { settings, settingsVersion } = await effectiveSettings(
          context,
          SettingsSchema,
        );
        requiredFor(settings, subject.kind);
        await saveAndNote(context, LEDGER, subject, async () => {
          await keepSettings(context, SettingsSchema, attributionFrom(context));
          const next = await assembled(
            context,
            settings,
            settingsVersion,
            subject,
            args.process,
          );
          const last = await lastOf(context, subject);
          if (
            last?.document !== undefined && next.document !== undefined &&
            await sha256(last.document) === last.digest &&
            saysTheSame(last.document, next.document)
          ) return judge(settings, last, subject);
          await store.save(context, subject, [next]);
          return judge(settings, next, subject);
        });
        return done();
      }),
    },
    check: {
      description:
        "Compare a document with what the ledgers say now. Saved as view-check",
      kind: "read" as const,
      arguments: z.object({ subject: SubjectArgument }),
      execute: async (
        args: { subject: string },
        context: AttestationContext,
      ) => {
        const subject = own(args.subject, context);
        const { settings } = await effectiveSettings(context, SettingsSchema);
        const entry = await lastOf(context, subject);
        const { summary } = judge(
          settings,
          await standingEntry(context, entry, subject),
          subject,
        );
        const { document, digest } = entry ?? {};
        const answer = {
          subject: args.subject,
          missing: summary.missing,
          digest: digest ?? null,
          intact: false,
          changed: [] as string[],
        };
        if (document !== undefined) {
          answer.intact = await sha256(document) === digest;
          answer.changed = answer.intact
            ? await changedSince(context, subject, document)
            : [];
        }
        const handle = await context.writeResource("view", "view-check", {
          ...answer,
          matches: summary.complete === true && answer.intact &&
            answer.changed.length === 0,
        });
        return { dataHandles: [handle] };
      },
    },
    summary: {
      description: "Write the subject's note again, after something failed",
      arguments: z.object({ subject: z.string() }),
      execute: reportsKept(
        async (args: { subject: string }, context: AttestationContext) => {
          const subject = own(args.subject, context);
          const { settings } = await effectiveSettings(context, SettingsSchema);
          requiredFor(settings, subject.kind);
          await saveAndNote(context, LEDGER, subject, async () => {
            await keepSettings(
              context,
              SettingsSchema,
              attributionFrom(context),
            );
            const entry = await lastOf(context, subject);
            return judge(
              settings,
              await standingEntry(context, entry, subject),
              subject,
            );
          });
          return done();
        },
      ),
    },
    repin: {
      description:
        "Change the settings. A document stays as it is, and counts while it covers what they ask for",
      arguments: z.object({ settings: SettingsArgument }),
      execute: reportsKept(async (
        args: { settings: Record<string, unknown> },
        context: AttestationContext,
      ) => {
        const settings = compileComplete(
          context,
          parseSettings(SettingsSchema, args.settings),
        );
        const all = await store.all(context);
        const subjects = all.map((judged) => own(judged.subject, context));
        for (const { kind } of subjects) requiredFor(settings, kind);
        const attribution = attributionFrom(context);
        await requireSavableSettings(
          context,
          SettingsSchema,
          args.settings,
          attribution,
        );
        await saveAndNoteAll(context, LEDGER, subjects, async () => {
          await repinSettings(
            context,
            SettingsSchema,
            compileComplete,
            args.settings,
            attribution,
          );
          return async (subject) => {
            const entry = await lastOf(context, subject);
            return judge(
              settings,
              await standingEntry(context, entry, subject),
              subject,
            );
          };
        });
        return done();
      }),
    },
    show: {
      description: "Every subject with its document",
      kind: "read" as const,
      arguments: z.object({}),
      execute: async (_args: unknown, context: AttestationContext) => {
        const { settings, settingsVersion } = await effectiveSettings(
          context,
          SettingsSchema,
        );
        const handle = await context.writeResource("view", "view-main", {
          ledger: LEDGER,
          item: context.definition.name.slice(0, -`-${LEDGER}`.length),
          settingsVersion,
          subjects: await Promise.all(
            (await store.all(context)).map(async (judged) => {
              const subject = parseSubject(judged.subject);
              const entry = judged.entries.at(-1);
              return {
                ...judged,
                summary: judge(
                  settings,
                  await standingEntry(context, entry, subject),
                  subject,
                ).summary,
              };
            }),
          ),
        });
        return { dataHandles: [handle] };
      },
    },
  },
};

/** The notes that no longer say what the document has of them. */
async function changedSince(
  context: AttestationContext,
  subject: Subject,
  document: string,
): Promise<string[]> {
  const then = new Map(
    DocumentSchema.parse(JSON.parse(document)).covers
      .map((covered) => [covered.note, JSON.stringify(covered)]),
  );
  const { covers, faults } = await standingOf(
    context,
    subject,
    [...then.keys()],
  );
  const now = new Map(
    covers.map((covered) => [covered.note, JSON.stringify(covered)]),
  );
  const unread = Object.keys(faults).filter((ref) => then.has(ref));
  const differing = [...new Set([...then.keys(), ...now.keys()])]
    .filter((ref) => then.get(ref) !== now.get(ref));
  return [...new Set([...unread, ...differing])].toSorted();
}
