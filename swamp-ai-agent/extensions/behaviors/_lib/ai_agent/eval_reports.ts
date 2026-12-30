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
import type { Checked } from "./eval_checks.ts";
import { PriceFromSchema } from "./conversation.ts";
import type { StoredRecord } from "./own_answers.ts";
import { SamplingSchema } from "./sampling.ts";

const PAGE = 50;
const REPORT_ID =
  /^eval-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

const count = z.number().int().nonnegative();
const cost = z.number().nonnegative().describe(
  "At the agent's price for the model; the provider's bill may differ",
);
const estimated = z.boolean().describe(
  "A call's use is not known, so the most it could have cost was counted",
);
const seconds = z.number().nonnegative();

const ResultSchema = z.object({
  name: z.string(),
  sent: z.string().describe("The question and input"),
  mocks: z.record(z.string(), z.unknown()).optional().describe(
    "What tools gave in place of running",
  ),
  status: z.enum(["passed", "failed", "not_run"]),
  answer: z.string().optional(),
  output: z.unknown().optional().describe(
    "The answer as data, when the agent has an output schema",
  ),
  reason: z.string().optional().describe("Why there is no answer"),
  note: z.string().optional().describe("What the answer had to do without"),
  checks: z.array(z.object({
    expression: z.string(),
    passed: z.boolean(),
    result: z.string().optional().describe("Why it did not pass"),
  })),
  toolCalls: z.array(z.object({
    tool: z.string(),
    arguments: z.unknown(),
    ok: z.boolean(),
    mocked: z.boolean(),
  })),
  modelCalls: count,
  inputTokens: count,
  outputTokens: count,
  costUsd: cost,
  estimated,
  seconds,
});

/** one eval, as it ran; it never changes once saved */
export const EvalReportSchema = z.object({
  askedBy: z.string(),
  startedAt: z.string(),
  provider: z.string(),
  model: z.string(),
  effort: z.string().optional(),
  priceFrom: PriceFromSchema.optional(),
  servedBy: z.string().optional().describe(
    "Which server answered, for gateway and openai-compatible",
  ),
  sampling: SamplingSchema.optional().describe("As the agent sets it"),
  samplingUnused: z.array(z.string()).optional().describe(
    "What of `sampling` is known not to have been used in at least one case",
  ),
  samplingNote: z.string().optional(),
  passed: count,
  failed: count,
  notRun: count,
  costUsd: cost,
  estimated,
  seconds,
  cases: z.array(ResultSchema),
});

const OwnReportSchema = EvalReportSchema.omit({ askedBy: true }).extend({
  id: z.string(),
});

export const EvalReportsSchema = z.object({
  reports: z.array(OwnReportSchema.omit({ cases: true })),
  more: z.boolean().describe("Older ones were left out"),
});
export { OwnReportSchema };

export type EvalReport = z.infer<typeof EvalReportSchema>;
export type CaseResult = z.infer<typeof ResultSchema>;
type OwnReport = z.infer<typeof OwnReportSchema>;

export const newReportId = () => `eval-${crypto.randomUUID()}`;

/** what a case that called no model used */
export const UNUSED = {
  checks: [] as Checked[],
  toolCalls: [] as CaseResult["toolCalls"],
  modelCalls: 0,
  inputTokens: 0,
  outputTokens: 0,
  costUsd: 0,
  estimated: false,
  seconds: 0,
};

/** says the same of someone else's report as of one that is not there */
export class NoSuchReportError extends Error {
  constructor() {
    super(
      "You have no eval report with that id. It may have expired, or been deleted",
    );
  }
}

/** finds one person's reports from one agent, and nothing of another behavior's */
export function ownReportsQuery(agent: string, askedBy: string): string {
  return `modelName == ${
    JSON.stringify(agent)
  } && specName == "evalReport" && ` +
    `attributes.askedBy == ${JSON.stringify(askedBy)}`;
}

/** The query is not trusted to have kept other people's out */
function ownOf(records: readonly StoredRecord[], askedBy: string): OwnReport[] {
  return records.flatMap(({ name, attributes }) => {
    const parsed = EvalReportSchema.safeParse(attributes);
    if (
      !REPORT_ID.test(name) || !parsed.success ||
      parsed.data.askedBy !== askedBy
    ) return [];
    const { askedBy: _, ...report } = parsed.data;
    return [{ id: name, ...report }];
  });
}

/** One person's reports without their cases, the latest first */
export function reportsOf(
  records: readonly StoredRecord[],
  askedBy: string,
  skip: number,
): z.infer<typeof EvalReportsSchema> {
  const all = ownOf(records, askedBy).sort((a, b) =>
    b.startedAt.localeCompare(a.startedAt)
  );
  return {
    reports: all.slice(skip, skip + PAGE).map(({ cases: _, ...rest }) => rest),
    more: all.length > skip + PAGE,
  };
}

export function reportWith(
  id: string,
  records: readonly StoredRecord[],
  askedBy: string,
): OwnReport {
  const found = ownOf(records, askedBy).find((report) => report.id === id);
  if (found === undefined) throw new NoSuchReportError();
  return found;
}
