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

import { assert, assertEquals } from "@std/assert";
import { ITEM_HOUSEKEEPING } from "../lib/lifecycle.ts";

export interface ProcessLifecycle {
  states: readonly string[];
  transitions: Readonly<
    Record<string, {
      from: "*" | readonly string[];
      to?: string;
      limit?: unknown;
      requires?: { when: string };
    }>
  >;
}

const NOTE_READ = /self\.data\[\s*["'](note-[^"']*)["']\s*\]/g;
const NOTE_NAME = /^note-[a-z][a-z0-9]*(-[a-z0-9]+)*-[a-z][a-z0-9_]*$/;

/** The item's own methods; every other one is a stage method of the factory. */
const ITEM_METHODS: readonly string[] = [...ITEM_HOUSEKEEPING, "open"];

/**
 * Runs `process@1` on the lifecycle a factory attaches to the item. `prefix`
 * is the factory's own: stage methods are `<prefix>_<transition>`, since two
 * factories in one repository cannot both add a method of the same name.
 */
export function assertProcessConformance(
  lifecycle: ProcessLifecycle,
  prefix: string,
): void {
  const { states, transitions } = lifecycle;
  for (const method of ITEM_HOUSEKEEPING) {
    const transition = transitions[method];
    assert(transition, `housekeeping: "${method}" is not declared`);
    assert(
      transition.from !== "*",
      `housekeeping: "${method}" from "*" leaves out the final states; use itemHousekeeping(states)`,
    );
    const missing = states.filter((s) => !transition.from.includes(s));
    assertEquals(missing, [], `housekeeping: "${method}" cannot run in`);
    assert(
      transition.to === undefined && transition.requires === undefined &&
        transition.limit === undefined,
      `housekeeping: "${method}" must not move the item or have a condition`,
    );
  }
  for (const [method, { requires }] of Object.entries(transitions)) {
    if (!ITEM_METHODS.includes(method)) {
      assert(
        method.startsWith(`${prefix}_`),
        `stage methods: "${method}" does not start with "${prefix}_"`,
      );
    }
    for (const [, name] of (requires?.when ?? "").matchAll(NOTE_READ)) {
      assert(
        NOTE_NAME.test(name),
        `gates: "${method}" reads "${name}", which is not note-<ledger>-<subject kind>`,
      );
    }
  }
}
