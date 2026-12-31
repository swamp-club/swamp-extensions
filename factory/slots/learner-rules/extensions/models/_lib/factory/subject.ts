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

import { FactoryError } from "./errors.ts";

/**
 * Exactly what was judged: `<kind>:<id>@<digest>#<round>`.
 *
 * `id` is the item's behavior name, `digest` the version judged, and `round`
 * a count the item keeps per kind that only ever increases.
 */
export interface Subject {
  readonly kind: string;
  readonly id: string;
  readonly digest: string;
  readonly round: number;
}

const KIND = /^[a-z][a-z0-9_]*$/;
const RESERVED = /[:@#\s]/;
const RESERVED_IN_DIGEST = /[@#\s]/;
const ROUND = /^[1-9][0-9]*$/;

function invalid(text: string, why: string): FactoryError {
  return new FactoryError(
    "subject_invalid",
    `Invalid subject "${text}": ${why}. Expected <kind>:<id>@<digest>#<round>.`,
  );
}

/** Why these parts are not a subject, or undefined when they are. */
function problem(subject: Subject): string | undefined {
  if (!KIND.test(subject.kind)) {
    return "the kind must be lowercase letters, digits and underscores";
  }
  if (subject.id === "" || RESERVED.test(subject.id)) {
    return "the id must not be empty or contain ':', '@', '#' or spaces";
  }
  if (subject.digest === "" || RESERVED_IN_DIGEST.test(subject.digest)) {
    return "the digest must not be empty or contain '@', '#' or spaces";
  }
  if (!Number.isSafeInteger(subject.round) || subject.round < 1) {
    return "the round must be a whole number from 1";
  }
  return undefined;
}

export function formatSubject(subject: Subject): string {
  const text =
    `${subject.kind}:${subject.id}@${subject.digest}#${subject.round}`;
  const why = problem(subject);
  if (why) throw invalid(text, why);
  return text;
}

/** Splits on the first ':', the last '#', then the last '@'. */
export function parseSubject(text: string): Subject {
  const colon = text.indexOf(":");
  const hash = text.lastIndexOf("#");
  const at = text.lastIndexOf("@", hash);
  if (colon < 0 || hash < 0 || at < colon) {
    throw invalid(text, "a part is missing");
  }
  const round = text.slice(hash + 1);
  if (!ROUND.test(round)) {
    throw invalid(text, "the round must be a whole number from 1");
  }
  const subject = {
    kind: text.slice(0, colon),
    id: text.slice(colon + 1, at),
    digest: text.slice(at + 1, hash),
    round: Number(round),
  };
  const why = problem(subject);
  if (why) throw invalid(text, why);
  return subject;
}

export function sameSubject(a: Subject, b: Subject): boolean {
  return a.kind === b.kind && a.id === b.id && a.digest === b.digest &&
    a.round === b.round;
}

/**
 * Whether two subjects are about the same thing at different versions or
 * rounds, so what was said of one does not count for the other. Symmetric, and
 * not transitive: v1 and v2 differ, v2 and v1 differ, v1 and v1 do not.
 */
export function isStale(a: Subject, b: Subject): boolean {
  return a.kind === b.kind && a.id === b.id && !sameSubject(a, b);
}

/** A data name for what a ledger keeps about one subject. */
export async function subjectKey(subject: Subject): Promise<string> {
  const bytes = new TextEncoder().encode(formatSubject(subject));
  const hash = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
  const hex = [...hash.slice(0, 8)].map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return `${subject.kind}-r${subject.round}-${hex}`;
}

/** The behavior name of an item's ledger: one instance per item. */
export function ledgerInstanceName(item: string, ledger: string): string {
  return `${item}-${ledger}`;
}

/** Parses a subject, refusing one that belongs to another item's ledger. */
export function parseOwnSubject(
  text: string,
  instanceName: string,
  ledger: string,
): Subject {
  const subject = parseSubject(text);
  const expected = ledgerInstanceName(subject.id, ledger);
  if (instanceName !== expected) {
    throw new FactoryError(
      "subject_other_item",
      `Subject "${text}" belongs in the ledger "${expected}", not "${instanceName}"`,
    );
  }
  return subject;
}
