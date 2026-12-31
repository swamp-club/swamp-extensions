// Generated from factory/_shared/lib/ - do not edit this copy.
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
import type { DataRecord, RecordsContext } from "./context.ts";
import { FactoryError } from "./errors.ts";
import { onlyOwn, type OwnRecords, ownRecords } from "./own_records.ts";

/** Names the record a behavior saved about a check, a deploy or the like. */
export const ReceiptSchema = z.object({
  behavior: z.string().min(1),
  name: z.string().min(1).describe("The name of the record it saved"),
  version: z.number().int().min(1).optional().describe(
    "The version it saved. The latest one without it",
  ),
}).strict();
export type Receipt = z.infer<typeof ReceiptSchema>;

/** Where something was copied from, as swamp recorded it. */
export const ProducedSchema = ReceiptSchema.extend({
  type: z.string(),
  version: z.number(),
  workflowRunId: z.string().optional(),
  createdAt: z.string(),
});
export type Produced = z.infer<typeof ProducedSchema>;

/** Which evidence something is. */
export interface EvidenceLabel {
  readonly kind: string;
  readonly name?: string;
}

const AboutSchema = z.object({
  subject: z.string(),
  evidence: z.object({ kind: z.string(), name: z.string().optional() }),
});

export function evidenceLabel({ kind, name }: EvidenceLabel): string {
  return name === undefined ? kind : `${kind}:${name}`;
}

/**
 * The record at exactly the version the receipt names, so what "latest" means
 * at that moment plays no part. Every behavior counts its versions from 1, so
 * one that had the name before may have saved the same version.
 */
async function exactly(
  context: RecordsContext,
  { behavior, name, version }: Receipt,
): Promise<OwnRecords> {
  const wanted = {
    modelName: behavior,
    name,
    version,
    namespace: context.dataRepository?.namespace ?? "",
  };
  const records = await context.queryData!([
    `modelName == ${JSON.stringify(behavior)}`,
    `name == ${JSON.stringify(name)}`,
    `version == ${version}`,
    `ns == ${JSON.stringify(wanted.namespace)}`,
  ].join(" && ")) as DataRecord[];
  return await onlyOwn(
    context,
    behavior,
    records.filter((record) =>
      record.modelName === wanted.modelName && record.name === wanted.name &&
      record.version === wanted.version &&
      (record.namespace ?? "") === wanted.namespace
    ).toSorted((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt)),
  );
}

/**
 * The record a receipt names. It must itself say which subject it is about and
 * which evidence it is, or a record about something else, such as a note, could
 * stand in for it.
 */
export async function recordFrom(
  context: RecordsContext,
  receipt: Receipt,
  { subject, evidence }: { subject: string; evidence: EvidenceLabel },
): Promise<{
  attributes: Record<string, unknown>;
  receipt: Produced;
  /** The id of the behavior that saved it. Older ledgers refuse it in a receipt. */
  producedBy: string;
}> {
  const refuse = (why: string) => receiptRefused(receipt, why);
  const named = receipt.version !== undefined;
  if (named ? !context.queryData : !context.readModelData) {
    throw refuse("cannot be read here");
  }
  const { id, records, unknown } = named
    ? await exactly(context, receipt)
    : await ownRecords(context, receipt.behavior);
  const record = records.find((r) => r.name === receipt.name);
  if (!record) throw refuse("does not exist");
  if (!id) throw refuse(`may be of another one that had this name: ${unknown}`);
  const about = AboutSchema.safeParse(record.attributes);
  if (!about.success) {
    throw refuse("does not say which subject and evidence it is");
  }
  if (about.data.subject !== subject) throw refuse("is about another subject");
  const [is, wanted] = [about.data.evidence, evidence].map(evidenceLabel);
  if (is !== wanted) throw refuse(`is evidence of ${is}, not ${wanted}`);
  const createdAt = new Date(record.createdAt);
  if (Number.isNaN(createdAt.getTime())) throw refuse("has no valid time");
  return {
    attributes: record.attributes,
    producedBy: id,
    receipt: {
      behavior: receipt.behavior,
      name: receipt.name,
      type: record.modelType,
      version: record.version,
      ...(record.workflowRunId ? { workflowRunId: record.workflowRunId } : {}),
      createdAt: createdAt.toISOString(),
    },
  };
}

export function receiptRefused(
  { behavior, name, version }: Receipt,
  why: string,
): FactoryError {
  const which = version === undefined ? "" : `version ${version} of `;
  return new FactoryError(
    "receipt_invalid",
    `The record ${which}"${name}" of "${behavior}" ${why}`,
  );
}
