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

import {
  assert,
  assertEquals,
  assertMatch,
  assertNotEquals,
  assertRejects,
  assertStringIncludes,
  assertThrows,
} from "jsr:@std/assert@1.0.19";
import { StatusSchema } from "./_lib/schemas.ts";
import {
  checkTargetArgs,
  type FileWriter,
  instanceName,
  model,
  unscannableStatus,
  verdictLine,
  writeScanLog,
} from "./glibchit.ts";
import {
  POSTGRES_17_2,
  POSTGRES_LISTS,
  statusFrom,
} from "./_lib/fixture_test_helpers.ts";
import { buildTransport, probeCommand, targetLabel } from "./_lib/transport.ts";

Deno.test("model export has only the read-only scan method", () => {
  assertEquals(model.type, "@swamp/cve/glibchit");
  assertEquals(Object.keys(model.methods), ["scan"]);
  assertEquals(Object.keys(model.resources), ["status"]);
  assertEquals(model.reports, ["@swamp/cve/glibchit-report"]);
  assertEquals(model.files.log.streaming, true);
});

Deno.test("globalArguments name the target only", () => {
  const keys = Object.keys(model.globalArguments.shape);
  assertEquals(keys.sort(), ["dockerContainer", "dockerImage"]);
  assertEquals(model.globalArguments.parse({}), {});
});

Deno.test("a container label keeps the full name", () => {
  assertEquals(
    targetLabel({ dockerContainer: "db-production-1" }),
    "docker-db-production-1",
  );
});

Deno.test("transport is local by default and docker exec for a container", () => {
  const local = probeCommand(buildTransport({}));
  assertEquals(local.slice(0, 2), ["sh", "-c"]);
  assertEquals(
    probeCommand(buildTransport({ dockerContainer: "c1" })).slice(0, 4),
    ["docker", "exec", "-i", "c1"],
  );
});

Deno.test("instanceName is portable and never shared by two targets", () => {
  assertEquals(instanceName("localhost", "local"), "localhost");
  assertEquals(instanceName("docker-db-1", "container"), "docker-db-1");
  assertMatch(
    instanceName("postgres", "image"),
    /^image-postgres-[0-9a-f]{8}$/,
  );
  const a = instanceName("postgres:17", "image");
  const b = instanceName("postgres_17", "image");
  assertMatch(a, /^image-postgres_17-[0-9a-f]{8}$/);
  assertMatch(b, /^image-postgres_17-[0-9a-f]{8}$/);
  assertNotEquals(a, b);
  // A reference spelled like another's hashed name gets its own hash too.
  assertNotEquals(instanceName(a.slice("image-".length), "image"), a);
  // An image named like a container label no longer collides with it.
  assertNotEquals(
    instanceName("docker-foo", "image"),
    instanceName("docker-foo", "container"),
  );
  assertMatch(
    instanceName("a/b\\c..d", "image"),
    /^image-a_b_c_d-[0-9a-f]{8}$/,
  );
  // Stable across runs, so a target's versions stay together.
  assertEquals(instanceName("postgres:17", "image"), a);
});

Deno.test("the scan refuses method inputs", () => {
  assertEquals(model.inputsSchema.safeParse({}).success, true);
  assertEquals(
    model.inputsSchema.safeParse({ dockerImage: "postgres:17" }).success,
    false,
  );
});

Deno.test("the upgrade entry steps to the model's own version", () => {
  assertEquals(model.upgrades.at(-1)!.toVersion, model.version);
  const old = { dockerImage: "postgres:17" };
  assertEquals(model.upgrades.at(-1)!.upgradeAttributes(old), old);
});

Deno.test("an unscannable target gets an unknown status, not a failure", () => {
  const s = unscannableStatus(
    "gcr.io/distroless/base-debian12",
    "image",
    "the target has no sh to run the probe (a distroless image?)",
  );
  StatusSchema.parse(s);
  assertEquals(s.verdict, "unknown");
  assertEquals(s.action, "investigate");
  assertStringIncludes(s.summary, "no sh");
});

Deno.test("verdictLine reports vulnerable, not vulnerable and unknown", () => {
  assertEquals(
    verdictLine(statusFrom(POSTGRES_17_2, POSTGRES_LISTS)),
    "VULNERABLE",
  );
  assertEquals(
    verdictLine(
      statusFrom(POSTGRES_17_2, {
        ...POSTGRES_LISTS,
        PKG_VERSION: ["2.36-9+deb12u15"],
      }),
    ),
    "NOT VULNERABLE",
  );
  assertEquals(
    verdictLine(
      statusFrom({ ...POSTGRES_17_2, OS_CODENAME: "bullseye", OS_VER: "11" }, {
        ...POSTGRES_LISTS,
        PKG_VERSION: ["2.31-13+deb11u14"],
      }),
    ),
    "UNKNOWN",
  );
});

Deno.test("writeScanLog leads with the verdict and names the fix", async () => {
  const lines: string[] = [];
  const log: FileWriter = {
    writeLine: (l) => {
      lines.push(l);
      return Promise.resolve();
    },
    finalize: () => Promise.resolve(),
  };
  await writeScanLog(log, statusFrom(POSTGRES_17_2, POSTGRES_LISTS));
  assertStringIncludes(lines[0], "VULNERABLE");
  assertStringIncludes(lines.join("\n"), "2.36-9+deb12u15");
});

Deno.test("dockerImage and dockerContainer together are refused", () => {
  checkTargetArgs({ dockerImage: "postgres:17.2" });
  checkTargetArgs({ dockerContainer: "c1" });
  checkTargetArgs({});
  assertThrows(() =>
    checkTargetArgs({ dockerImage: "postgres:17.2", dockerContainer: "c1" })
  );
});

/** A scan context whose writes and log close can be made to fail. */
function scanContext(opts: { writeFails?: boolean; closeFails?: boolean }) {
  const logged: string[] = [];
  return {
    logged,
    context: {
      globalArgs: {},
      logger: { info: (m: string) => logged.push(m), debug: () => {} },
      createFileWriter: () => ({
        writeLine: () => Promise.resolve(),
        finalize: () =>
          opts.closeFails
            ? Promise.reject(new Error("log close failed"))
            : Promise.resolve(),
      }),
      writeResource: (_spec: string, name: string) =>
        opts.writeFails
          ? Promise.reject(new Error("resource write failed"))
          : Promise.resolve({ name }),
    },
  };
}

Deno.test("a failing log close never hides the scan's own error", async () => {
  const both = scanContext({ writeFails: true, closeFails: true });
  await assertRejects(
    () => model.methods.scan.execute({}, both.context),
    Error,
    "resource write failed",
  );
  assert(both.logged.some((l) => l.includes("log close failed")));
  // With nothing else wrong, the close failure itself is reported.
  await assertRejects(
    () =>
      model.methods.scan.execute({}, scanContext({ closeFails: true }).context),
    Error,
    "log close failed",
  );
  const ok = await model.methods.scan.execute({}, scanContext({}).context);
  assertEquals(ok.dataHandles, [{ name: "localhost" }]);
});
