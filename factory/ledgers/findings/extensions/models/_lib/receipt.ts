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
import type { RecordsContext } from "./factory/context.ts";
import { FactoryError } from "./factory/errors.ts";

export const ReceiptSchema = z.object({
  behavior: z.string().min(1),
  name: z.string().min(1).describe("The name of the record it saved"),
}).strict();
export type Receipt = z.infer<typeof ReceiptSchema>;

/** Where an answer was copied from, as swamp recorded it. */
export const ProducedSchema = ReceiptSchema.extend({
  type: z.string(),
  version: z.number(),
  workflowRunId: z.string().optional(),
  createdAt: z.string(),
});
export type Produced = z.infer<typeof ProducedSchema>;

const AboutSchema = z.object({
  subject: z.string(),
  evidence: z.object({ name: z.string() }),
});

/**
 * What a run recorded about a subject as this verifier. The record must name
 * both, or a run about something else could stand in for it. Everything in the
 * answer comes from the record, so a real run cannot vouch for another verdict.
 */
export async function answerFrom<T>(
  context: RecordsContext,
  receipt: Receipt,
  { subject, verifier }: { subject: string; verifier: string },
  schema: z.ZodType<T>,
): Promise<{ answer: T; receipt: Produced }> {
  const refuse = (why: string) =>
    new FactoryError(
      "receipt_invalid",
      `The record "${receipt.name}" of "${receipt.behavior}" ${why}`,
    );
  if (!context.readModelData) throw refuse("cannot be read here");
  const record = (await context.readModelData(receipt.behavior))
    .find((r) => r.name === receipt.name);
  if (!record) throw refuse("does not exist");
  const about = AboutSchema.safeParse(record.attributes);
  if (!about.success) throw refuse("does not say which check it is");
  if (about.data.subject !== subject) throw refuse("is about another subject");
  if (about.data.evidence.name !== verifier) {
    throw refuse(`is from "${about.data.evidence.name}", not "${verifier}"`);
  }
  const answer = schema.safeParse(record.attributes);
  if (!answer.success) throw refuse("does not hold a verdict and findings");
  const createdAt = new Date(record.createdAt);
  if (Number.isNaN(createdAt.getTime())) throw refuse("has no valid time");
  return {
    answer: answer.data,
    receipt: {
      ...receipt,
      type: record.modelType,
      version: record.version,
      ...(record.workflowRunId ? { workflowRunId: record.workflowRunId } : {}),
      createdAt: createdAt.toISOString(),
    },
  };
}
