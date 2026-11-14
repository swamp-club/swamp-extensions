/**
 * The `agent-sessions-probe` data item, version 1: what the probe found under
 * one root of another agent's history, with no content beyond redacted,
 * cut samples. It is this extension's own record; swamp core does not read
 * it, so it has no contract copy.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";

/** The data item's name prefix; the agent's slug follows. */
export const PROBE_DATA_PREFIX = "agent-sessions-probe";

/** The tag the item carries. */
export const PROBE_TYPE_TAG = "agent-sessions-probe";

const JsonSchema: z.ZodType<unknown> = z.lazy(() =>
  z.union([
    z.null(),
    z.boolean(),
    z.number(),
    z.string(),
    z.array(JsonSchema),
    z.record(z.string(), JsonSchema),
  ])
);

const Counts = z.record(z.string(), z.number().int().nonnegative());

export const KeyPathStatsSchema = z.strictObject({
  path: z.string(),
  count: z.number().int().nonnegative(),
  sessions: z.number().int().nonnegative(),
  types: Counts,
  shapes: Counts.optional(),
  lengths: Counts.optional(),
  min: z.number().optional(),
  max: z.number().optional(),
  tokens: z.array(z.strictObject({
    value: z.string(),
    sessions: z.number().int().nonnegative(),
  })).optional(),
});

export const AgentSessionsProbeV1Schema = z.strictObject({
  schemaVersion: z.literal(1),
  generatedAt: z.iso.datetime(),
  probeVersion: z.string(),
  agent: z.string(),
  label: z.string(),
  root: z.string(),
  note: z.string(),
  layout: z.strictObject({
    files: z.number().int().nonnegative(),
    totalBytes: z.number().int().nonnegative(),
    firstModified: z.iso.datetime().optional(),
    lastModified: z.iso.datetime().optional(),
    truncated: z.boolean(),
    extensions: z.array(z.strictObject({
      extension: z.string(),
      files: z.number().int().nonnegative(),
    })),
    patterns: z.array(z.strictObject({
      pattern: z.string(),
      files: z.number().int().nonnegative(),
      bytes: z.number().int().nonnegative(),
    })),
  }),
  formats: z.array(z.strictObject({
    format: z.string(),
    files: z.number().int().nonnegative(),
    read: z.number().int().nonnegative(),
  })),
  versions: z.array(z.strictObject({
    path: z.string(),
    values: z.array(z.string()),
  })),
  keyPaths: z.array(KeyPathStatsSchema),
  sqlite: z.array(z.strictObject({
    file: z.string(),
    tables: z.array(z.strictObject({
      name: z.string(),
      rows: z.number().int().nonnegative(),
      columns: z.array(z.strictObject({ name: z.string(), type: z.string() })),
    })),
  })),
  samples: z.array(z.strictObject({
    type: z.string(),
    session: z.string(),
    record: JsonSchema,
  })),
  turn: z.array(z.strictObject({ type: z.string(), record: JsonSchema }))
    .optional(),
  notes: z.array(z.string()),
  dropped: z.strictObject({
    samples: z.number().int().nonnegative(),
    keyPaths: z.number().int().nonnegative(),
    turn: z.boolean(),
  }),
});

export type AgentSessionsProbe = z.infer<typeof AgentSessionsProbeV1Schema>;
