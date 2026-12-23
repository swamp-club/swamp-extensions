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
import { BUG, FINDINGS, openItem, Repo } from "./harness.ts";

Deno.test("after a repin, a ledger opens only with the settings in force", async () => {
  await Repo.with(async (repo) => {
    const item = "demo-1";
    const ledger = `${item}-findings`;
    await openItem(repo, item);
    const subject = await repo.advance(item, "plan", "v1");
    await repo.run(ledger, "record", {
      subject,
      verifier: "security",
      verdict: "fail",
      findings: [BUG],
    });
    const repinned = { ...FINDINGS, blocking: ["critical"] };
    await repo.run(ledger, "repin", { settings: repinned });
    const note = await repo.data(item, "note-findings-plan");
    assertEquals((note.summary as { blocking: number }).blocking, 0);

    await repo.run(ledger, "open", { settings: repinned });
    await repo.refused(
      ledger,
      "open",
      { settings: FINDINGS },
      "[factory:already_open]",
    );
    await repo.refused(
      ledger,
      "open",
      { settings: { ...FINDINGS, blocking: ["low"] } },
      "[factory:already_open]",
    );
    await repo.refused(
      ledger,
      "repin",
      { settings: { requiredVerifiers: { commit: [] } } },
      "[factory:settings_invalid]",
    );
    const { settings, settingsVersion } = await repo.data(
      ledger,
      "settings-main",
    );
    assertEquals([settings, settingsVersion], [repinned, 2]);
    assertEquals(await repo.data(item, "note-findings-plan"), note);
  });
});
