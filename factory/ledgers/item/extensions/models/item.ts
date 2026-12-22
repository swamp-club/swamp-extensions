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
  type By,
  BySchema,
} from "./_lib/factory/by.ts";
import type {
  InitiatorContext,
  ProcessContext,
  ReadContext,
  ResourceHandle,
  WriteContext,
} from "./_lib/factory/context.ts";
import { FactoryError } from "./_lib/factory/errors.ts";
import { kept } from "./_lib/factory/ledger.ts";
import { requireProcess } from "./_lib/factory/lifecycle.ts";
import {
  currentSubjectName,
  type Note,
  noteAbout,
  noteName,
  NoteSchema,
  voidNote,
} from "./_lib/factory/note.ts";
import { formatSubject, parseSubject } from "./_lib/factory/subject.ts";
import { TeamData, TeamSchemaSchema } from "./_lib/factory/team_data.ts";

const SettingsSchema = z.object({
  /** The team's own fields; the ones it requires must be given to `open`. */
  fieldsSchema: TeamSchemaSchema.optional(),
}).strict();
type Settings = z.infer<typeof SettingsSchema>;

const Fields = z.record(z.string(), z.unknown());

const SourceSchema = z.object({
  /** Which system it came from, such as `github`. */
  slot: z.string().min(1),
  /** What it is called there. */
  ref: z.string().min(1),
  url: z.string().optional(),
}).strict();

const ItemSchema = z.object({
  title: z.string(),
  source: SourceSchema.optional(),
  createdBy: AttributionSchema,
  fields: Fields,
  fieldsSchemaVersion: z.string().optional(),
  openedAt: z.string(),
});
type Item = z.infer<typeof ItemSchema>;

const LinkSchema = AttributionSchema.extend({
  /** What the other thing is to this item: `duplicate_of`, `child`. */
  rel: z.string(),
  to: z.string(),
  url: z.string().optional(),
  at: z.string(),
});
const LinksSchema = z.object({ links: z.array(LinkSchema) });

const CurrentSchema = z.object({
  kind: z.string(),
  digest: z.string(),
  round: z.number().int().min(1),
  subject: z.string(),
});

/** Which ledgers have written a note about each kind of subject. */
const IndexSchema = z.object({
  kinds: z.record(z.string(), z.array(z.string())),
});
type Index = z.infer<typeof IndexSchema>;

interface ItemContext
  extends InitiatorContext, ProcessContext, ReadContext, WriteContext {
  globalArgs: Settings;
  definition: { name: string };
}

const ITEM = "item-main";
const LINKS = "links-main";
const INDEX = "index-main";

async function indexOf(context: ReadContext): Promise<Index["kinds"]> {
  const stored = await context.readResource(INDEX);
  return stored ? IndexSchema.parse(stored).kinds : {};
}

async function opened(context: ItemContext): Promise<Item> {
  const stored = await context.readResource(ITEM);
  if (!stored) {
    throw new FactoryError(
      "item_not_open",
      `"${context.definition.name}" has not been opened`,
    );
  }
  return ItemSchema.parse(stored);
}

/** The item with these fields, once they pass the team's schema. */
function withFields(
  item: Omit<Item, "fields" | "fieldsSchemaVersion">,
  fields: Record<string, unknown>,
  settings: Settings,
): Item {
  const version = TeamData.compile({ dataSchema: settings.fieldsSchema })
    .validate(fields);
  return {
    ...item,
    fields,
    ...(version ? { fieldsSchemaVersion: version } : {}),
  };
}

/** Everything a person or an app wants to know about the item. */
async function view(context: ItemContext) {
  const item = await context.readResource(ITEM);
  const links = await context.readResource(LINKS);
  const subjects: Record<string, string> = {};
  const notes: Record<string, Note> = {};
  for (const [kind, sources] of Object.entries(await indexOf(context))) {
    const current = await context.readResource(currentSubjectName(kind));
    if (current) subjects[kind] = CurrentSchema.parse(current).subject;
    for (const source of sources) {
      const name = noteName(source, kind);
      const note = await context.readResource(name);
      if (note) notes[name] = NoteSchema.parse(note);
    }
  }
  return {
    item: context.definition.name,
    state: context.lifecycle?.state ?? null,
    ...(item ? ItemSchema.parse(item) : {}),
    links: links ? LinksSchema.parse(links).links : [],
    subjects,
    notes,
  };
}

const done = (...dataHandles: ResourceHandle[]) => ({ dataHandles });

/**
 * The thing moving through a factory. It has no states of its own: a process
 * attaches a lifecycle to it, whose gates read the notes ledgers write here.
 * It calls no ledger, so two locks are never taken in opposite orders.
 */
export const model = {
  type: "@swamp/factory/item",
  version: "2026.12.22.1",
  globalArguments: SettingsSchema,
  resources: {
    item: kept("The item: its title, source and fields", ItemSchema),
    links: kept("What the item is linked to", LinksSchema),
    subject: kept("The current version of one kind of subject", CurrentSchema),
    note: kept("One ledger's summary about one kind of subject", NoteSchema),
    index: kept("The kinds of subject and who wrote about each", IndexSchema),
    view: {
      description: "What show and summary return",
      schema: Fields,
      lifetime: "infinite" as const,
      garbageCollection: 5,
    },
  },
  checks: {
    settings: {
      description: "The team's schema for the item's fields is valid",
      execute: (context: { globalArgs: Settings }) => {
        try {
          TeamData.compile({ dataSchema: context.globalArgs.fieldsSchema });
          return Promise.resolve({ pass: true });
        } catch (error) {
          return Promise.resolve({
            pass: false,
            errors: [(error as Error).message],
          });
        }
      },
    },
  },
  methods: {
    open: {
      description: "Start the item: the first transition of its process",
      arguments: z.object({
        title: z.string().min(1),
        source: SourceSchema.optional(),
        createdBy: BySchema.optional().describe(
          "Who asked for it, when that is not who runs this",
        ),
        fields: Fields.optional(),
      }),
      execute: async (
        args: {
          title: string;
          source?: z.infer<typeof SourceSchema>;
          createdBy?: By;
          fields?: Record<string, unknown>;
        },
        context: ItemContext,
      ) => {
        requireProcess(context);
        // It may write over an open item: a try that saved and then failed must
        // be able to run again. The process says when open may run.
        const item = withFields(
          {
            title: args.title,
            ...(args.source ? { source: args.source } : {}),
            createdBy: attributionFrom(context, args.createdBy),
            openedAt: new Date().toISOString(),
          },
          args.fields ?? {},
          context.globalArgs,
        );
        return done(await context.writeResource("item", ITEM, item));
      },
    },
    advance: {
      description:
        "Make a version of something the current one, which voids the notes about the last",
      arguments: z.object({
        kind: z.string(),
        digest: z.string(),
        newRound: z.boolean().optional().describe(
          "Start a new round even when the digest is the current one",
        ),
      }),
      execute: async (
        args: { kind: string; digest: string; newRound?: boolean },
        context: ItemContext,
      ) => {
        requireProcess(context);
        const { kind, digest } = args;
        const name = currentSubjectName(kind);
        const stored = await context.readResource(name);
        const current = stored ? CurrentSchema.parse(stored) : undefined;
        if (current?.digest === digest && !args.newRound) {
          // Written again only so the caller gets the subject back.
          return done(await context.writeResource("subject", name, current));
        }
        const round = (current?.round ?? 0) + 1;
        const subject = formatSubject({
          kind,
          id: context.definition.name,
          digest,
          round,
        });
        // The notes go first: if this stops half way, gates are closed rather
        // than open on what was said about the last version.
        const kinds = await indexOf(context);
        const handles: ResourceHandle[] = [];
        for (const source of kinds[kind] ?? []) {
          const note = await context.readResource(noteName(source, kind));
          if (!note) continue;
          handles.push(
            await context.writeResource(
              "note",
              noteName(source, kind),
              voidNote(NoteSchema.parse(note)),
            ),
          );
        }
        if (!Object.hasOwn(kinds, kind)) {
          await context.writeResource("index", INDEX, {
            kinds: { ...kinds, [kind]: [] },
          });
        }
        const next = { kind, digest, round, subject };
        return done(
          await context.writeResource("subject", name, next),
          ...handles,
        );
      },
    },
    note: {
      description:
        "Store a ledger's summary for gates to read. Ledgers call this, people do not",
      arguments: z.object({
        source: z.string().describe("The ledger's name"),
        subject: z.string(),
        summary: Fields.optional().describe(
          "Left out while the ledger is still writing",
        ),
        judgedAt: z.iso.datetime().nullable().optional(),
      }),
      execute: async (
        args: {
          source: string;
          subject: string;
          summary?: Record<string, unknown>;
          judgedAt?: string | null;
        },
        context: ItemContext,
      ) => {
        requireProcess(context);
        const subject = parseSubject(args.subject);
        const name = noteName(args.source, subject.kind);
        const current = await context.readResource(
          currentSubjectName(subject.kind),
        );
        if (current?.subject !== args.subject) {
          throw new FactoryError(
            "subject_not_current",
            `"${args.subject}" is not the current ${subject.kind} of "${context.definition.name}"`,
          );
        }
        // The index goes first, so no note exists that advance would miss.
        const kinds = await indexOf(context);
        const sources = kinds[subject.kind] ?? [];
        if (!sources.includes(args.source)) {
          await context.writeResource("index", INDEX, {
            kinds: { ...kinds, [subject.kind]: [...sources, args.source] },
          });
        }
        return done(
          await context.writeResource(
            "note",
            name,
            noteAbout(
              args.source,
              subject,
              args.summary &&
                { summary: args.summary, judgedAt: args.judgedAt ?? null },
            ),
          ),
        );
      },
    },
    link: {
      description: "Link the item to something else, once",
      arguments: z.object({
        rel: z.string().regex(/^[a-z][a-z0-9_]*$/),
        to: z.string().min(1),
        url: z.string().optional(),
        by: BySchema.optional(),
      }),
      execute: async (
        args: { rel: string; to: string; url?: string; by?: By },
        context: ItemContext,
      ) => {
        requireProcess(context);
        const stored = await context.readResource(LINKS);
        const others = (stored ? LinksSchema.parse(stored).links : [])
          .filter((link) => link.rel !== args.rel || link.to !== args.to);
        const link = {
          rel: args.rel,
          to: args.to,
          ...(args.url ? { url: args.url } : {}),
          ...attributionFrom(context, args.by),
          at: new Date().toISOString(),
        };
        return done(
          await context.writeResource("links", LINKS, {
            links: [...others, link],
          }),
        );
      },
    },
    set_field: {
      description: "Set one of the team's fields, or remove it",
      arguments: z.object({
        name: z.string().min(1),
        value: z.unknown().optional().describe("Leave it out to remove it"),
      }),
      execute: async (
        args: { name: string; value?: unknown },
        context: ItemContext,
      ) => {
        requireProcess(context);
        const { fields, fieldsSchemaVersion: _, ...item } = await opened(
          context,
        );
        const { [args.name]: _old, ...others } = fields;
        const next = args.value === undefined
          ? others
          : { ...others, [args.name]: args.value };
        return done(
          await context.writeResource(
            "item",
            ITEM,
            withFields(item, next, context.globalArgs),
          ),
        );
      },
    },
    show: {
      description: "Everything about the item: state, fields, links and notes",
      kind: "read" as const,
      arguments: z.object({}),
      execute: async (_args: unknown, context: ItemContext) =>
        done(
          await context.writeResource("view", "view-main", await view(context)),
        ),
    },
    summary: {
      description: "The item in short: its title, state and what gates read",
      kind: "read" as const,
      arguments: z.object({}),
      execute: async (_args: unknown, context: ItemContext) => {
        const { item, state, subjects, notes, ...rest } = await view(context);
        return done(
          await context.writeResource("view", "summary-main", {
            item,
            title: "title" in rest ? rest.title : null,
            state,
            subjects,
            notes: Object.fromEntries(
              Object.entries(notes).map((
                [name, note],
              ) => [name, note.summary ?? null]),
            ),
          }),
        );
      },
    },
  },
};
