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
import { Forge } from "./process/forge.ts";
import { openItem, withRepo } from "./worker/set_up.ts";

const ITEM = "acme-1";

const cutOff = (kind: "github" | "forgejo") =>
  withRepo(async (repo) => {
    const forge = new Forge();
    try {
      await openItem(repo, ITEM);
      await repo.run(`${ITEM}-evidence`, "repin", {
        settings: { requiredEvidence: { plan: [], commit: ["delivered"] } },
      });
      const commit = await repo.advance(ITEM, "commit", "a".repeat(40));
      await forge.connect(repo, kind);
      await forge.outputs(repo, ITEM);
      assertEquals([forge.pulls.length, forge.asked], [0, []]);

      await repo.run(`${ITEM}-evidence`, "record", {
        subject: commit,
        kind: "delivered",
      });
      // It makes the pull request, and its answer is lost on the way.
      forge.breaksNext = true;
      await forge.outputs(repo, ITEM);
      const note = () => repo.summary(ITEM, "outputs", "out_pull_request");
      assertEquals([forge.pulls.length, (await note()).unsure], [1, true]);
      // It looks for it at its next try, a minute later.
      const { purposes } = await repo.data(`${ITEM}-outputs`, "state-main") as {
        purposes: Record<string, { nextAt: string }>;
      };
      const due = Date.parse(purposes.pull_request.nextAt) + 50;
      await new Promise((go) => setTimeout(go, Math.max(0, due - Date.now())));
      await forge.outputs(repo, ITEM);
      const { state, id, reason } = await note();
      assertEquals(
        [forge.pulls.length, state, id],
        [1, "delivered", "1"],
        String(reason),
      );
      assertEquals(
        forge.asked.filter((one) => one.startsWith("POST")).length,
        1,
      );
    } finally {
      await forge.close();
    }
  });

Deno.test("a pull request waits for the push, and is found again after a cut-off", () =>
  Promise.all([cutOff("github"), cutOff("forgejo")]).then(() => {}));
