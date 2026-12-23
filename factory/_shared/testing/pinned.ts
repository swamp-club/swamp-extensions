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

import { assertEquals } from "@std/assert";
import { errorCodeOf } from "../lib/errors.ts";
import type { SlotHost } from "./slot_host.ts";

export interface Pinned {
  /** Whatever uses the filler first, which saves its settings. */
  first(): Promise<unknown>;
  /** Runs it and says what the ledger holds of its answer. */
  answer(): Promise<string | undefined>;
  /** Settings that change the answer. */
  readonly swapped: Record<string, unknown>;
  /** The answer by the first settings, and by the swapped ones. */
  readonly answers: readonly [string, string];
}

/**
 * What every slot owes its factory: it follows the settings it was first used
 * with, whatever a run brings, until somebody calls `repin`.
 */
export async function assertPinned(
  host: SlotHost,
  { first, answer, swapped, answers: [before, after] }: Pinned,
): Promise<void> {
  const own = host.settings;
  const version = () =>
    (host.lastRun.details as { settingsVersion?: number } | undefined)
      ?.settingsVersion;
  const openWith = async (settings: Record<string, unknown>) => {
    host.settings = settings;
    try {
      await host.run("open");
    } catch (error) {
      return errorCodeOf((error as Error).message);
    }
  };
  await first();
  host.settings = swapped;
  assertEquals(
    await answer(),
    before,
    "pinned: a run that brings other settings must not change the answer",
  );
  assertEquals(
    version(),
    1,
    "pinned: the run record must say details.settingsVersion",
  );
  assertEquals(
    await openWith(swapped),
    "already_open",
    "pinned: open must refuse other settings",
  );
  assertEquals(
    await openWith(own),
    undefined,
    "pinned: open must accept the settings it has",
  );
  await host.run("repin", { settings: swapped });
  assertEquals(
    [await answer(), version()],
    [after, 2],
    "pinned: repin must change the settings",
  );
  assertEquals(
    await openWith(own),
    "already_open",
    "pinned: open must refuse its first settings after a repin",
  );
  assertEquals(
    await openWith(swapped),
    undefined,
    "pinned: open must accept the repinned settings",
  );
  assertEquals(await answer(), after, "pinned: open must not undo a repin");
}
