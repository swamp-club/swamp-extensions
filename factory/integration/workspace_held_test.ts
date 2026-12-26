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
import { type Repo, until } from "./harness.ts";
import { atForge, gitIn, openItem, withRepo } from "./worker/set_up.ts";

const isThere = (path: string) => Deno.stat(path).then(() => true, () => false);

/** An item with a workspace, as it is before the first commit in it. */
async function prepared(repo: Repo, item: string) {
  const { plan, checkout } = await openItem(repo, item);
  const { remote } = await atForge(repo, item, checkout, "true\n");
  await repo.run(`${item}-evidence`, "repin", {
    settings: { requiredEvidence: { plan: [], commit: ["delivered"] } },
  });
  await repo.runType("@swamp/factory/lease", "open", `lease-${item}`, {
    settings: { workspace: { path: checkout }, term: 30 },
  });
  await repo.run(`lease-${item}`, "acquire", { subject: plan });
  await repo.create("@swamp/factory/workspace-git", `${item}-workspace`, {
    lease: `lease-${item}`,
    remote,
    base: "main",
    pushWhen: "true",
  });
  const prepare = () =>
    repo.run(`${item}-workspace`, "prepare", { subject: plan });
  await prepare();
  return { plan, checkout, remote, prepare };
}

Deno.test("a run keeps its folder while another process cleans up, however old it is", () =>
  withRepo(async (repo) => {
    const [one, two] = [
      await prepared(repo, "acme-1"),
      await prepared(repo, "acme-2"),
    ];
    await Deno.writeTextFile(join(one.checkout, "tracked.txt"), "first\n");
    await gitIn(one.checkout, "commit", "-qam", "first", "--no-gpg-sign");
    const commit = await gitIn(one.checkout, "rev-parse", "HEAD");
    await repo.advance("acme-1", "commit", commit);
    await repo.run("acme-1-workspace", "save", { subject: one.plan });

    // The remote takes the push, and answers when it is told to.
    const [asked, go] = [join(repo.dir, "asked"), join(repo.dir, "go")];
    await Deno.mkdir(join(one.remote, "hooks"), { recursive: true });
    await Deno.writeTextFile(
      join(one.remote, "hooks", "pre-receive"),
      `#!/bin/sh\ntouch '${asked}'\nuntil [ -e '${go}' ]; do sleep 0.1; done\n`,
      { mode: 0o755 },
    );
    const { subject } = await repo.data("acme-1", "subject-commit");
    const push = repo.start(
      ...["behavior", "run", "acme-1-workspace", "push"],
      ...["--input", `subject=${subject}`],
    );
    try {
      await until("the push reaches the remote", () => isThere(asked));
      const all = join(repo.dir, ".cache/swamp-factory/workspaces");
      const names = (await Array.fromAsync(Deno.readDir(all)))
        .map(({ name }) => name).filter((name) =>
          name.startsWith("run-") && !name.endsWith(".lock")
        );
      // One with what was saved, and git's own.
      assertEquals(names.length, 2, `${names}`);
      const held = names.map((name) => join(all, name));
      // The same, of a run that was killed.
      const left = join(all, `run-${crypto.randomUUID()}`);
      await Deno.mkdir(left);
      await Deno.writeTextFile(`${left}.lock`, "");
      const then = new Date(Date.now() - 48 * 60 * 60_000);
      for (const dir of [...held, left]) {
        await Deno.utime(`${dir}.lock`, then, then);
      }

      await two.prepare();
      assertEquals(await Promise.all(held.map(isThere)), [true, true]);
      assertEquals(await isThere(left), false);
      await Deno.writeTextFile(go, "");
      assert((await push.status).success, "the push must succeed");
      assertEquals(await gitIn(one.remote, "rev-parse", "acme-1"), commit);
      assertEquals(await Promise.all(held.map(isThere)), [false, false]);
    } finally {
      await Deno.writeTextFile(go, "");
      await push.status;
    }
  }));
