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
import { until } from "./harness.ts";
import { block, Incidents, PURPOSE } from "./process/output_set_up.ts";

/**
 * Serves the repo, with a grant needed for each step. `run` runs a method as
 * its admin, through the server.
 */
async function serving(
  incidents: Incidents,
  test: (
    run: (behavior: string, method: string, input?: string) => Promise<void>,
  ) => Promise<void>,
): Promise<void> {
  const { repo } = incidents;
  const token = ["access", "token"];
  await repo.must(...token, "mint", "owner", "--principal", "user:owner");
  const shown = await repo.must(...token, "reveal", "owner", "--json");
  const secret = shown.match(/owner\.[\w-]+/)?.[0] ?? "";
  const free = Deno.listen({ hostname: "127.0.0.1", port: 0 });
  const { port } = free.addr;
  free.close();
  const server = repo.start(
    ...["serve", "--host", "127.0.0.1", "--port", String(port)],
    ...["--auth-mode", "token", "--admins", "user:owner"],
    "--steps-require-explicit-grant",
  );
  try {
    await until(
      "swamp serve is ready",
      () =>
        fetch(`http://127.0.0.1:${port}/ready`).then(async (response) => {
          await response.body?.cancel();
          return response.ok;
        }, () => false),
    );
    await test(async (behavior, method, input) => {
      await repo.must(
        ...["behavior", "run", behavior, method],
        ...(input ? ["--input", input] : []),
        ...["--server", `ws://127.0.0.1:${port}`, "--token", secret],
      );
    });
  } finally {
    server.kill("SIGTERM");
    await server.status;
  }
}

Deno.test("serve shows each state by itself, with only the README's grants", async () => {
  await Incidents.with("webhook", async (incidents) => {
    const { repo, discord } = incidents;
    // Every minute instead of every five.
    const again = (await block("outputs-again")).replace("*/5 *", "* *");
    await repo.must("workflow", "delete", "outputs-again", "--force");
    await repo.workflow("outputs-again", again);
    const reconcile = (await block("outputs-reconcile"))
      .replace("17 * * * *", "* * * * *");
    await repo.must("workflow", "delete", "outputs-reconcile", "--force");
    await repo.workflow("outputs-reconcile", reconcile);
    const grants = (await block("grants")).trim().split("\n");
    for (const grant of grants) {
      await repo.must(...grant.replaceAll("'", "").split(" ").slice(1));
    }
    // One that moved before anybody listened, which only the schedule finds.
    await incidents.open("incident-0", "Before");
    await incidents.create("incident-1");
    await serving(incidents, async (run) => {
      await run("incident-1", "open", "title=Disk full");
      await until(
        "the trigger shows it",
        () => discord.texts().includes("**Disk full**\nopen"),
      );
      await run("incident-1", "incident_close");
      await until(
        "the trigger shows that it is closed",
        () => discord.texts().includes("**Disk full**\nclosed"),
      );
      await until(
        "the schedule shows the other",
        () => discord.texts().includes("**Before**\nopen"),
      );
      await until("the schedule compares what is there", async () => {
        const report = await repo.data(
          "incident-0-outputs",
          `reconciled-${PURPOSE}`,
        ).catch(() => undefined);
        return report?.found === "same";
      });
    });
    assertEquals(discord.messages.length, 2);
    assertEquals((await incidents.note("incident-0")).state, "delivered");
  });
});
