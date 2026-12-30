// Generated from factory/_shared/slot_lib/ - do not edit this copy.
// Change the source, then run `deno task generate` in factory/_shared/.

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
import type {
  InitiatorContext,
  ReadContext,
  RecordsContext,
  ResourceHandle,
  WriteContext,
} from "../factory/context.ts";
import { FactoryError } from "../factory/errors.ts";
import { kept } from "../factory/ledger.ts";
import { ownRecords } from "../factory/own_records.ts";

/** The most events a payload can be allowed to have. */
const MOST_EVENTS = 1000;
/**
 * How many event ids an item's record remembers, to know a repeat. No fewer than
 * a payload can bring, or one sent again after a kill would count twice.
 */
const REMEMBERED = MOST_EVENTS;
/** How many events it holds in full, besides those that just arrived. */
const IN_FULL = 50;
const LEDGER = "signals";

export const StatusSchema = z.enum(["firing", "resolved"]);
export type Status = z.infer<typeof StatusSchema>;

/** An event as a source made it out of a payload. */
export interface MappedEvent {
  /** The same for the same event, however often it is sent. */
  readonly id: string;
  /** What it is about: the same for every event of one alert. */
  readonly signal: string;
  readonly status: Status;
  /** When it happened, by the sender's clock. When it arrived without it. */
  readonly at?: string;
  readonly title?: string;
  readonly url?: string;
  readonly fields?: Record<string, unknown>;
  /** Events with the same one share an item. The signal without it. */
  readonly correlation?: string;
}

/** The most of a sender's text that is kept. */
export const LimitsSchema = z.object({
  events: z.number().int().min(1).max(MOST_EVENTS).default(200),
  text: z.number().int().min(10).max(10_000).default(1000),
  fields: z.number().int().min(10).max(32_000).default(8000),
}).strict();
export type Limits = z.infer<typeof LimitsSchema>;

export const ItemPrefix = z.string().regex(
  /^(?!lease(-|$))[a-z][a-z0-9]*(-[a-z0-9]+)*$/,
  "lowercase letters, digits and hyphens, and not lease",
);

/** Where events go. */
export interface Routing {
  /** What the names of its items start with. */
  readonly prefix: string;
  /** How long after its last signal resolved an item can still be joined. */
  readonly windowMinutes: number;
  readonly limits: Limits;
}

/** An event as it is kept. All that is `untrusted` came from the sender. */
export const EventSchema = z.object({
  id: z.string(),
  signal: z.string(),
  status: StatusSchema,
  at: z.string(),
  receivedAt: z.string(),
  /** Counts the events of an item, from 1. */
  seq: z.number().int().min(1),
  /** The first event of its signal on this item. */
  isNewSignal: z.boolean(),
  /** It fired after everything on the item had been resolved. */
  reopened: z.boolean(),
  /** It happened before one already seen, so it changed no status. */
  late: z.boolean(),
  /** Set when somebody resolved the item, rather than the sender. */
  byHand: z.literal(true).optional(),
  untrusted: z.object({
    title: z.string().optional(),
    url: z.string().optional(),
    fields: z.record(z.string(), z.unknown()),
    /** Whether something was cut to fit the limits. */
    cut: z.boolean(),
  }),
});
export type Event = z.infer<typeof EventSchema>;

export const SignalSchema = z.object({
  status: StatusSchema,
  /** When the event that gave it that status happened. */
  at: z.string(),
  firstSeen: z.string(),
  lastSeen: z.string(),
});
export type Signal = z.infer<typeof SignalSchema>;

/**
 * What a source knows of one item. Each version holds every signal, and the
 * newest events: at least those that came with it.
 */
export const IntakeSchema = z.object({
  item: z.string(),
  correlation: z.string(),
  /** The `seq` of its newest event, which only goes up. */
  seq: z.number().int().min(1),
  signals: z.record(z.string(), SignalSchema),
  seen: z.array(z.string()),
  events: z.array(EventSchema),
  initiatedBy: z.string().optional(),
  at: z.string(),
});
export type Intake = z.infer<typeof IntakeSchema>;

const RouteSchema = z.object({
  correlation: z.string(),
  n: z.number().int().min(1),
  /** Where it was before the call that moved it, which may come again. */
  from: z.number().int().min(1),
});

const TouchedSchema = z.object({
  item: z.string(),
  /** Which record to give the item's ledger, at exactly this version. */
  receipt: z.object({
    behavior: z.string(),
    name: z.string(),
    version: z.number().int().min(1),
  }),
  /** How many of its events were new. None for a repeat. */
  accepted: z.number().int(),
});

/** What one call took in, for the workflow that hands it on. */
export const DeliverySchema = z.object({
  delivery: z.string(),
  /** Repeats included: a run that was killed may not have handed them on. */
  items: z.array(TouchedSchema),
  accepted: z.number().int(),
  repeated: z.number().int(),
  /** Resolved events of signals that no item has. */
  unmatched: z.array(z.object({ id: z.string(), signal: z.string() })),
  at: z.string(),
});

export const DeliveryName = z.string().regex(
  /^[A-Za-z0-9][A-Za-z0-9_-]{0,99}$/,
  "letters, digits, hyphens and underscores, such as the workflow's run id",
);

/** The resources every source has. */
export const sourceResources = {
  intake: {
    ...kept("What came in for one item, all of it", IntakeSchema),
    garbageCollection: 20,
  },
  route: kept("Which item takes a signal's events now", RouteSchema),
  delivery: {
    description: "What one call took in",
    schema: DeliverySchema,
    lifetime: "30d" as const,
    garbageCollection: 5,
  },
};

export interface SourceContext
  extends ReadContext, WriteContext, InitiatorContext {
  definition: { name: string };
}

export async function sha256(text: string): Promise<string> {
  const bytes = new TextEncoder().encode(text);
  const hash = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
  return [...hash].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export const intakeName = (item: string) => `intake-${item}`;

/** Cuts text without leaving half a character behind. */
function cutText(text: string, most: number): string {
  if (text.length <= most) return text;
  const end = /[\uD800-\uDBFF]/.test(text[most - 1]) ? most - 1 : most;
  return text.slice(0, end);
}

/** The sender's own text, made to fit. An alert is never lost for its length. */
function untrusted(event: MappedEvent, limits: Limits): Event["untrusted"] {
  let cut = false;
  const fit = (value: unknown): unknown => {
    if (typeof value === "string") {
      const short = cutText(value, limits.text);
      if (short !== value) cut = true;
      return short;
    }
    if (Array.isArray(value)) return value.map(fit);
    if (typeof value !== "object" || value === null) return value;
    return Object.fromEntries(
      Object.entries(value).map(([key, inner]) => [key, fit(inner)]),
    );
  };
  const title = event.title && String(fit(event.title));
  const url = event.url && String(fit(event.url));
  let fields = fit(event.fields ?? {}) as Record<string, unknown>;
  if (JSON.stringify(fields).length > limits.fields) {
    fields = {};
    cut = true;
  }
  return {
    ...(title ? { title } : {}),
    ...(url ? { url } : {}),
    fields,
    cut,
  };
}

const Id = z.string().min(1).max(500).refine(
  (id) => id.trim() !== "" && id !== "__proto__",
);

/**
 * All of the events, or none: refuses the first one that lacks something. It
 * says which one and what, never the sender's text.
 */
function checked(
  events: readonly MappedEvent[],
  { events: most }: Limits,
): MappedEvent[] {
  const refuse = (why: string) => new FactoryError("data_invalid", why);
  if (events.length > most) {
    throw refuse(
      `The payload is refused: it has ${events.length} events, and the limit is ${most}`,
    );
  }
  return events.map((event, i) => {
    const wrong = (what: string) =>
      refuse(`The payload is refused: event ${i + 1} has no usable ${what}`);
    if (!Id.safeParse(event.id).success) throw wrong("id");
    if (!Id.safeParse(event.signal).success) throw wrong("signal");
    if (!StatusSchema.safeParse(event.status).success) throw wrong("status");
    if (
      event.correlation !== undefined &&
      !Id.safeParse(event.correlation).success
    ) throw wrong("correlation");
    if (event.at === undefined) return event;
    const at = new Date(event.at);
    // Beyond the year 9999 text no longer sorts as the times do.
    if (Number.isNaN(+at) || !/^\d{4}-/.test(at.toISOString())) {
      throw wrong("time");
    }
    return { ...event, at: at.toISOString() };
  });
}

async function read<T>(
  context: ReadContext,
  schema: z.ZodType<T>,
  name: string,
): Promise<T | undefined> {
  const stored = await context.readResource(name);
  if (!stored) return undefined;
  const parsed = schema.safeParse(stored);
  if (parsed.success) return parsed.data;
  throw new FactoryError("data_invalid", `The record "${name}" is damaged`);
}

/** When the last of an item's signals resolved; undefined while one fires. */
function resolvedAt({ signals }: Intake): string | undefined {
  const all = Object.values(signals);
  if (all.some(({ status }) => status === "firing")) return undefined;
  return all.map(({ at }) => at).sort().at(-1);
}

/** The record with one more event on it. */
function withEvent(
  intake: Intake,
  event: Pick<
    Event,
    "id" | "signal" | "status" | "at" | "untrusted" | "byHand"
  >,
  receivedAt: string,
): Intake {
  const known = Object.hasOwn(intake.signals, event.signal)
    ? intake.signals[event.signal]
    : undefined;
  const late = known !== undefined && event.at < known.at;
  const wasResolved = intake.seq > 0 && resolvedAt(intake) !== undefined;
  const seq = intake.seq + 1;
  return {
    ...intake,
    seq,
    signals: {
      ...intake.signals,
      [event.signal]: {
        status: late ? known.status : event.status,
        at: late ? known.at : event.at,
        firstSeen: known?.firstSeen ?? receivedAt,
        lastSeen: receivedAt,
      },
    },
    seen: [...intake.seen, event.id].slice(-REMEMBERED),
    events: [...intake.events, {
      ...event,
      receivedAt,
      seq,
      isNewSignal: known === undefined,
      reopened: wasResolved && event.status === "firing" && !late,
      late,
    }],
    at: receivedAt,
  };
}

/** Saves an item's record, holding only the newest events in full. */
async function saveIntake(
  context: SourceContext,
  intake: Intake,
  added: number,
): Promise<ResourceHandle> {
  const { initiatedBy } = context;
  return await context.writeResource("intake", intakeName(intake.item), {
    ...intake,
    events: intake.events.slice(-Math.max(IN_FULL, added)),
    ...(initiatedBy ? { initiatedBy } : {}),
  });
}

function touched(
  context: SourceContext,
  item: string,
  { version }: ResourceHandle,
  accepted: number,
): z.infer<typeof TouchedSchema> {
  if (version === undefined) {
    throw new Error("swamp did not say which version of the record it saved");
  }
  const receipt = {
    behavior: context.definition.name,
    name: intakeName(item),
    version,
  };
  return { item, receipt, accepted };
}

/** The item a correlation is at now, and what is known of it. */
interface Place {
  readonly correlation: string;
  readonly hash: string;
  n: number;
  /** Where its route was when this call began. */
  readonly from: number;
  /** Its record; undefined when it has none yet. */
  intake?: Intake;
  /** The ones before that it knows of, whose late repeats are still known. */
  readonly before: Intake[];
}

const minutes = (from: string, to: string) =>
  (Date.parse(to) - Date.parse(from)) / 60_000;

/**
 * Takes events in: finds the item of each and saves them, calling nothing. Swamp
 * runs one method of a source at a time, so no two calls choose at once.
 *
 * Killed after any of its writes, the same call again comes to the same items
 * and adds no event twice. It lists repeats as well, because whoever was killed
 * may have saved an event and told nobody.
 */
export async function takeIn(
  context: SourceContext,
  delivery: string,
  mapped: readonly MappedEvent[],
  routing: Routing,
): Promise<{ dataHandles: ResourceHandle[] }> {
  const now = new Date().toISOString();
  const nameOf = ({ hash, n }: Place) => `${routing.prefix}-${hash}-${n}`;
  const places = new Map<string, Place>();
  const added = new Map<string, number>();
  const intakes = new Map<string, Intake>();
  const reached = new Set<string>();
  const unmatched: { id: string; signal: string }[] = [];
  let repeated = 0;

  const placeOf = async (correlation: string): Promise<Place> => {
    const found = places.get(correlation);
    if (found) return found;
    // Two sources with one prefix never share an item.
    const hash = (await sha256(
      JSON.stringify([context.definition.name, correlation]),
    )).slice(0, 16);
    const route = await read(context, RouteSchema, `route-${hash}`);
    const place: Place = {
      correlation,
      hash,
      n: route?.n ?? 1,
      from: route?.n ?? 1,
      before: [],
    };
    const intakeOf = (n: number) =>
      read(context, IntakeSchema, intakeName(nameOf({ ...place, n })));
    place.intake = await intakeOf(place.n);
    for (let n = route?.from ?? place.n; n < place.n; n++) {
      const earlier = await intakeOf(n);
      if (earlier) place.before.push(earlier);
    }
    // Runs that were killed can leave newer items' records without a route.
    while (place.intake) {
      const next = await intakeOf(place.n + 1);
      if (!next) break;
      place.before.push(place.intake);
      place.intake = next;
      place.n++;
    }
    places.set(correlation, place);
    return place;
  };

  for (const event of checked(mapped, routing.limits)) {
    const place = await placeOf(event.correlation ?? event.signal);
    // A clock that runs ahead must not hold later events back.
    const at = event.at && event.at < now ? event.at : now;
    const holder = [place.intake, ...place.before].find((intake) =>
      intake?.seen.includes(event.id)
    );
    if (holder) {
      repeated++;
      reached.add(holder.item);
      intakes.set(holder.item, holder);
      continue;
    }
    if (!place.intake && event.status === "resolved") {
      unmatched.push({ id: event.id, signal: event.signal });
      continue;
    }
    if (place.intake && event.status === "firing") {
      const since = resolvedAt(place.intake);
      if (since && minutes(since, at) > routing.windowMinutes) {
        place.before.push(place.intake);
        place.intake = undefined;
        place.n++;
      }
    }
    const item = nameOf(place);
    place.intake = withEvent(
      place.intake ??
        {
          item,
          correlation: place.correlation,
          seq: 0,
          signals: {},
          seen: [],
          events: [],
          at: now,
        },
      {
        id: event.id,
        signal: event.signal,
        status: event.status,
        at,
        untrusted: untrusted(event, routing.limits),
      },
      now,
    );
    intakes.set(item, place.intake);
    reached.add(item);
    added.set(item, (added.get(item) ?? 0) + 1);
  }

  const items = [];
  for (const item of reached) {
    const count = added.get(item) ?? 0;
    // Saved again without a change, a repeat gets a version to name.
    const handle = await saveIntake(context, intakes.get(item)!, count);
    items.push(touched(context, item, handle, count));
  }
  // After the records: a route to an item without one would lose the last.
  for (const { hash, n, from, correlation, intake } of places.values()) {
    if (!intake || n === 1) continue;
    const route = await read(context, RouteSchema, `route-${hash}`);
    if (route?.n !== n) {
      await context.writeResource("route", `route-${hash}`, {
        correlation,
        n,
        from,
      });
    }
  }
  return done(
    await context.writeResource("delivery", `delivery-${delivery}`, {
      delivery,
      items,
      accepted: [...added.values()].reduce((sum, n) => sum + n, 0),
      repeated,
      unmatched,
      at: now,
    }),
  );
}

const done = (...dataHandles: ResourceHandle[]) => ({ dataHandles });

/**
 * Marks everything on an item as resolved, because a person closed it. The
 * window starts then, and the item's ledger hears of it as of any event.
 */
export async function resolveByHand(
  context: SourceContext,
  delivery: string,
  item: string,
  when?: string,
): Promise<{ dataHandles: ResourceHandle[] }> {
  const now = new Date().toISOString();
  let intake = await read(context, IntakeSchema, intakeName(item));
  if (!intake) {
    throw new FactoryError(
      "data_invalid",
      `This source has no item "${item}"`,
    );
  }
  const at = when && when < now ? when : now;
  let accepted = 0;
  for (
    const [signal, { status, at: since }] of Object.entries(intake.signals)
  ) {
    if (status !== "firing") continue;
    intake = withEvent(intake, {
      id: `resolved-by-hand/${await sha256(JSON.stringify([signal, since]))}`,
      signal,
      status: "resolved",
      // Never before it fired, or it would count as late.
      at: at > since ? at : since,
      byHand: true,
      untrusted: { fields: {}, cut: false },
    }, now);
    accepted++;
  }
  const handle = await saveIntake(context, intake, accepted);
  return done(
    await context.writeResource("delivery", `delivery-${delivery}`, {
      delivery,
      items: [touched(context, item, handle, accepted)],
      accepted,
      repeated: 0,
      unmatched: [],
      at: now,
    }),
  );
}

const ReportedSchema = z.object({ seq: z.number().int() });

/**
 * Lists the items whose ledger has not reported everything that came in, so a
 * scheduled run can hand it on again.
 */
export async function findUndelivered(
  context: SourceContext & RecordsContext,
  delivery: string,
  { minutes: recent, limit }: { minutes: number; limit: number },
): Promise<{ dataHandles: ResourceHandle[] }> {
  if (!context.readModelData) {
    throw new Error("Other behaviors' records cannot be read here");
  }
  const now = new Date().toISOString();
  const own = (await ownRecords(context, context.definition.name)).records
    .filter(({ name }) => name.startsWith("intake-"))
    .flatMap(({ name, version, attributes }) => {
      const intake = IntakeSchema.safeParse(attributes).data;
      return intake && minutes(intake.at, now) <= recent
        ? [{ name, version, intake }]
        : [];
    })
    .toSorted((a, b) => a.intake.at < b.intake.at ? -1 : 1);
  const items = [];
  for (const { version, intake } of own) {
    if (items.length === limit) break;
    // When nobody can tell which ledger is this one, all of that name have to
    // have reported it. One that this checkout does not know is still a ledger:
    // to hand on what it has would never end.
    const { records } = await ownRecords(context, `${intake.item}-${LEDGER}`);
    const bySeq = [...new Set(records.map(({ modelId }) => modelId))].map((
      ledger,
    ) => {
      const reported = records.find(({ name, modelId }) =>
        name === "reported-main" && modelId === ledger
      );
      return ReportedSchema.safeParse(reported?.attributes).data?.seq ?? 0;
    });
    const seq = bySeq.length > 0 ? Math.min(...bySeq) : 0;
    if (seq >= intake.seq) continue;
    items.push(
      touched(
        context,
        intake.item,
        { name: "", version },
        intake.seq - seq,
      ),
    );
  }
  return done(
    await context.writeResource("delivery", `delivery-${delivery}`, {
      delivery,
      items,
      accepted: 0,
      repeated: 0,
      unmatched: [],
      at: now,
    }),
  );
}
