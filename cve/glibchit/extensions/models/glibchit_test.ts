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
  assertEquals,
  assertStringIncludes,
  assertThrows,
} from "jsr:@std/assert@1.0.19";
import {
  checkTargetArgs,
  type FileWriter,
  instanceName,
  model,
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
  assertEquals(probeCommand(buildTransport({})), ["sh", "-s"]);
  assertEquals(probeCommand(buildTransport({ dockerContainer: "c1" })), [
    "docker",
    "exec",
    "-i",
    "c1",
    "sh",
    "-s",
  ]);
});

Deno.test("instanceName strips path separators and ':'", () => {
  assertEquals(instanceName("a/b\\c..d"), "a_b_c_d");
  assertEquals(instanceName("postgres:17.2"), "postgres_17.2");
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
