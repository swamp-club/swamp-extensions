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

/** What makes a finding the same one after a fix or on the next version. */
export interface Identity {
  /** The checker's name for the rule; the title stands in without one. */
  readonly rule?: string;
  readonly title: string;
  readonly location?: { readonly path: string };
}

/**
 * An id for each of a verifier's findings, in order: a fingerprint of the
 * verifier, rule and location. The line is left out, since any edit above
 * moves it. Findings that are alike get `-2`, `-3` and so on, by their order in
 * the answer, so which is which can change when one of them is fixed.
 */
export async function findingIds(
  verifier: string,
  findings: readonly Identity[],
): Promise<string[]> {
  const seen = new Map<string, number>();
  const ids: string[] = [];
  for (const { rule, title, location } of findings) {
    const identity = JSON.stringify([
      verifier,
      rule === undefined ? "title" : "rule",
      rule ?? title,
      location?.path ?? "",
    ]);
    const hash = new Uint8Array(
      await crypto.subtle.digest("SHA-256", new TextEncoder().encode(identity)),
    );
    const id = [...hash.slice(0, 6)]
      .map((byte) => byte.toString(16).padStart(2, "0")).join("");
    const count = (seen.get(id) ?? 0) + 1;
    seen.set(id, count);
    ids.push(count === 1 ? id : `${id}-${count}`);
  }
  return ids;
}
