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
import { join } from "@std/path";
import type { Shared } from "./harness.ts";
import { atForge, gitIn, openItem, withRepo } from "./worker/set_up.ts";

const ITEM = "acme-1";
const WORKSPACE = `${ITEM}-workspace`;
const LEASE = `lease-${ITEM}`;

/** As in `worker_clones_test.ts`: a folder, and what this variable names. */
const datastores = JSON.parse(
  Deno.env.get("FACTORY_TEST_DATASTORES") ?? "[]",
) as Exclude<Shared, { path: string }>[];

/** Large enough for a kill to meet the file on its way into swamp. */
const LARGE = 20 * 1024 * 1024;

const crashing = (shared: Shared) =>
  withRepo(async (first) => {
    const checkout = join(first.dir, "work", ITEM);
    const opened = await openItem(first, ITEM);
    const { remote, base } = await atForge(first, ITEM, checkout, "true\n");
    const { plan } = opened;
    await first.run(`${ITEM}-evidence`, "repin", {
      settings: { requiredEvidence: { plan: [], commit: ["delivered"] } },
    });
    await first.runType("@swamp/factory/lease", "open", LEASE, {
      settings: { workspace: { path: checkout }, term: 30 },
    });
    await first.run(LEASE, "acquire", { subject: plan });
    await first.create("@swamp/factory/workspace-git", WORKSPACE, {
      lease: LEASE,
      remote,
      base: "main",
      pushWhen: "true",
    });
    await first.clone(async (second) => {
      const kills = async (method: string, after: number) => {
        const { subject } = method === "push"
          ? await first.data(ITEM, "subject-commit")
          : { subject: plan };
        await first.crashing(async ({ client, restart }) => {
          client(
            ...["behavior", "run", WORKSPACE, method],
            ...["--input", `subject=${subject}`],
          );
          await new Promise((resolve) => setTimeout(resolve, after));
          await restart();
        });
        // The other clone goes on, whatever it sees of the killed one.
        await second.run(WORKSPACE, method, { subject });
      };
      let last = base;
      for (const [round, after] of [500, 1_100, 1_800].entries()) {
        await kills("prepare", after);
        assertEquals(await gitIn(checkout, "rev-parse", "HEAD"), last);
        const large = new Uint8Array(LARGE);
        for (let i = 0; i < LARGE; i += 65_536) {
          crypto.getRandomValues(large.subarray(i, i + 65_536));
        }
        await Deno.writeFile(join(checkout, "large.bin"), large);
        await gitIn(checkout, "add", ".");
        await gitIn(checkout, "commit", "-qm", `${round}`, "--no-gpg-sign");
        const commit = await gitIn(checkout, "rev-parse", "HEAD");
        await second.advance(ITEM, "commit", commit);
        await kills("save", after);
        await kills("push", after);
        assertEquals(await gitIn(remote, "rev-parse", ITEM), commit);
        for (const clone of [first, second]) {
          const note = await clone.summary(ITEM, "evidence", "commit");
          assertEquals(note.missing, []);
        }
        assertEquals(await gitIn(checkout, "rev-parse", "HEAD^"), last);
        last = commit;
      }
      const { turn } = await second.data(LEASE, "lease-main");
      await second.run(LEASE, "release", { subject: plan, turn });
      await first.run(WORKSPACE, "tidy");
      assert(!await Deno.stat(checkout).then(() => true, () => false));
    });
  }, shared);

Deno.test("killed with its server in one clone, a workspace goes on in the other", async () => {
  const path = await Deno.makeTempDir({ prefix: "factory-store-" });
  try {
    await crashing({ type: "filesystem", path });
  } finally {
    await Deno.remove(path, { recursive: true });
  }
});

for (const { config, ...rest } of datastores) {
  Deno.test(`the same on ${rest.type}`, () =>
    crashing({ ...rest, config: { ...config, prefix: crypto.randomUUID() } }));
}
