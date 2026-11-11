/**
 * The verdict a reader returns for one Swampify candidate (swamp-club#4642).
 *
 * The skill's reading workflow sends each top candidate's example sessions
 * to a reader on the harness and model the user chose, through
 * `@swamp/agent-runner`, and the reader must answer with this shape: claude
 * gets it as `--json-schema`, codex as `--output-schema`. A verdict holds the
 * reader's own words, never transcript text, and every bound comes from the
 * contract's limits, so a verdict maps onto an offer option or a considered
 * candidate without truncation.
 *
 * Every field is required and nullable where it may be absent, as codex's
 * strict structured output needs. codex 0.166.0 accepts this schema's
 * pattern, minLength, maxLength and anyOf-with-null keywords under
 * `--output-schema` (checked against a real run).
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  SWAMPIFY_LIMITS,
  SwampifyCandidateIdSchema,
} from "../contract/swampify.ts";

const L = SWAMPIFY_LIMITS;

/** Example sessions a reader opens per candidate, at most. */
export const SESSIONS_PER_CANDIDATE = 3;

/** Candidates read per offer, at most. */
export const CANDIDATES_READ = 10;

export const SwampifyVerdictSchema = z.strictObject({
  candidateId: SwampifyCandidateIdSchema.describe(
    "The candidate id this verdict is for, exactly as given",
  ),
  isChore: z.boolean().describe(
    "true when the user repeats a task worth automating; false for a conversational reply that happens to repeat",
  ),
  lowValue: z.boolean().describe(
    "true when it is a chore but too small or rare to be worth a behavior or workflow",
  ),
  mergeInto: SwampifyCandidateIdSchema.nullable().describe(
    "Another candidate id from the list that is the same chore, or null",
  ),
  name: z.string().min(1).max(L.labelLength).nullable().describe(
    "A plain-language name for the chore, in your own words; null when not a chore",
  ),
  why: z.string().min(1).max(L.whyLength).nullable().describe(
    "One line on why it is worth automating, in your own words, never quoting a prompt; null when not a chore",
  ),
  becomes: z.enum(["behavior", "workflow"]).nullable().describe(
    "behavior for one action, workflow for several steps in order; null when not a chore",
  ),
  registryType: z.string().min(1).max(L.nameLength).nullable().describe(
    "A registry extension type that fits, such as @swamp/git, or null",
  ),
  outline: z.array(z.string().min(1).max(L.stepLength)).min(1).max(L.steps)
    .nullable().describe(
      "The steps the swamp version would run, in your own words, or null",
    ),
  confidence: z.enum(["low", "medium", "high"]),
  sessionsRead: z.number().int().min(0).max(SESSIONS_PER_CANDIDATE).describe(
    "How many example sessions you actually read",
  ),
});

export type SwampifyVerdict = z.infer<typeof SwampifyVerdictSchema>;

/** The JSON Schema the reading workflow hands the reader. */
export function swampifyVerdictJsonSchema(): Record<string, unknown> {
  const schema = z.toJSONSchema(SwampifyVerdictSchema) as Record<
    string,
    unknown
  >;
  // The CLIs take a bare schema; the dialect marker is noise to them.
  delete schema.$schema;
  return schema;
}
