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
  assertFalse,
  assertThrows,
} from "jsr:@std/assert@1.0.19";
import {
  findAppleContainer,
  firstInspectEntry,
  inspectEntryName,
  parseAppleContainer,
  parseDockerInspect,
  parsePsNames,
} from "./inspect.ts";
import { InspectDetailsSchema } from "./schemas.ts";
import {
  APPLE_CREATED,
  APPLE_RUNNING,
  DOCKER_CREATED,
  DOCKER_RUNNING,
  FIXTURE_SECRET,
  PODMAN_RUNNING,
} from "./inspect_fixtures.ts";

function assertNoSecret(value: unknown): void {
  const text = JSON.stringify(value);
  assertFalse(text.includes(FIXTURE_SECRET), `secret leaked: ${text}`);
  assertFalse(text.includes("SECRET_TOKEN"), `env key leaked: ${text}`);
  assertFalse(text.includes("sleep"), `command leaked: ${text}`);
}

Deno.test("parsePsNames - one name per line", () => {
  assertEquals(parsePsNames("db\ndb-old\n"), ["db", "db-old"]);
});

Deno.test("parsePsNames - splits comma-joined names on one line", () => {
  assertEquals(parsePsNames("web,app/web\ndb\n"), ["web", "app/web", "db"]);
});

Deno.test("parsePsNames - empty output is no names", () => {
  assertEquals(parsePsNames(""), []);
  assertEquals(parsePsNames("\n"), []);
});

Deno.test("parseDockerInspect - maps the running Docker fixture", () => {
  const details = InspectDetailsSchema.parse(
    parseDockerInspect(DOCKER_RUNNING),
  );
  assertEquals(details.id, DOCKER_RUNNING.Id);
  assertEquals(details.image, "denoland/deno:2.9.7");
  assertEquals(details.status, "running");
  assertEquals(details.running, true);
  assertEquals(details.exitCode, undefined, "running has no exit code");
  assertEquals(details.networkMode, "none");
  assertEquals(details.networks, ["none"]);
  assertEquals(details.readOnly, true);
  assertEquals(details.privileged, false);
  assertEquals(details.autoRemove, false);
  assertEquals(details.memoryBytes, 268435456);
  assertEquals(details.cpus, 1.5);
  assertEquals(details.mounts, [{
    type: "bind",
    source: "/srv/restore",
    destination: "/data",
    readOnly: true,
  }]);
  assertNoSecret(details);
});

Deno.test("parseDockerInspect - created container has no exit code", () => {
  const details = parseDockerInspect(DOCKER_CREATED);
  assertEquals(details.status, "created");
  assertEquals(details.running, false);
  assertEquals(details.exitCode, undefined);
});

Deno.test("parseDockerInspect - exited container reports its exit code", () => {
  const exited = {
    ...DOCKER_RUNNING,
    State: { Status: "exited", Running: false, ExitCode: 3 },
  };
  const details = parseDockerInspect(exited);
  assertEquals(details.status, "exited");
  assertEquals(details.exitCode, 3);
});

Deno.test("parseDockerInspect - maps the running Podman fixture", () => {
  const details = InspectDetailsSchema.parse(
    parseDockerInspect(PODMAN_RUNNING),
  );
  assertEquals(details.status, "running");
  assertEquals(details.networkMode, "none");
  assertEquals(details.readOnly, true);
  assertEquals(details.memoryBytes, 268435456);
  assertEquals(details.cpus, 1.5);
  assertEquals(details.mounts?.[0].readOnly, true);
  assertEquals(details.mounts?.[0].destination, "/data");
  assertNoSecret(details);
});

Deno.test("parseDockerInspect - zero limits read as no limit", () => {
  const unlimited = {
    ...DOCKER_RUNNING,
    HostConfig: { ...DOCKER_RUNNING.HostConfig, Memory: 0, NanoCpus: 0 },
  };
  const details = parseDockerInspect(unlimited);
  assertEquals(details.memoryBytes, undefined);
  assertEquals(details.cpus, undefined);
});

Deno.test("parseDockerInspect - cpus from --cpu-quota and --cpu-period", () => {
  const quota = {
    ...DOCKER_RUNNING,
    HostConfig: {
      ...DOCKER_RUNNING.HostConfig,
      NanoCpus: 0,
      CpuQuota: 150000,
      CpuPeriod: 100000,
    },
  };
  assertEquals(parseDockerInspect(quota).cpus, 1.5);
});

Deno.test("parseDockerInspect - quota without a period uses the kernel default", () => {
  // Docker 29 and Podman 5.6 both report CpuPeriod 0 for --cpu-quota alone.
  const quota = {
    ...DOCKER_RUNNING,
    HostConfig: {
      ...DOCKER_RUNNING.HostConfig,
      NanoCpus: 0,
      CpuQuota: 50000,
      CpuPeriod: 0,
    },
  };
  assertEquals(parseDockerInspect(quota).cpus, 0.5);
});

Deno.test("parseDockerInspect - --cpus wins over a quota", () => {
  const both = {
    ...DOCKER_RUNNING,
    HostConfig: { ...DOCKER_RUNNING.HostConfig, CpuQuota: 50000 },
  };
  assertEquals(parseDockerInspect(both).cpus, 1.5);
});

Deno.test("parseDockerInspect - mount without RW leaves readOnly unset", () => {
  const noRw = {
    ...DOCKER_RUNNING,
    Mounts: [{ Type: "volume", Source: "pgdata", Destination: "/var/lib/pg" }],
  };
  assertEquals(parseDockerInspect(noRw).mounts, [{
    type: "volume",
    source: "pgdata",
    destination: "/var/lib/pg",
  }]);
});

Deno.test("parseDockerInspect - writable mount reads readOnly false", () => {
  const rw = {
    ...DOCKER_RUNNING,
    Mounts: [{ Type: "bind", Source: "/srv", Destination: "/data", RW: true }],
  };
  assertEquals(parseDockerInspect(rw).mounts?.[0].readOnly, false);
});

Deno.test("parseDockerInspect - networkMode and networks stay separate", () => {
  const bridged = {
    ...DOCKER_RUNNING,
    HostConfig: { ...DOCKER_RUNNING.HostConfig, NetworkMode: "restore-net" },
    NetworkSettings: { Networks: { "restore-net": {}, "audit-net": {} } },
  };
  const details = parseDockerInspect(bridged);
  assertEquals(details.networkMode, "restore-net");
  assertEquals(details.networks, ["restore-net", "audit-net"]);
});

Deno.test("parseDockerInspect - unexpected shape leaves fields unset", () => {
  assertEquals(parseDockerInspect(undefined), {});
  assertEquals(parseDockerInspect("nope"), {});
  assertEquals(parseDockerInspect({ State: [], HostConfig: null }), {});
});

Deno.test("inspectEntryName - strips Docker's leading slash", () => {
  assertEquals(inspectEntryName(DOCKER_RUNNING), "swamp-4451-fixture");
  assertEquals(inspectEntryName(PODMAN_RUNNING), "swamp-4451-fixture");
  assertEquals(inspectEntryName({}), undefined);
});

Deno.test("firstInspectEntry - first element of a JSON array", () => {
  assertEquals(firstInspectEntry('[{"Id":"a"},{"Id":"b"}]'), { Id: "a" });
  assertEquals(firstInspectEntry("[]"), undefined);
  assertEquals(firstInspectEntry("{}"), undefined);
  assertEquals(firstInspectEntry("[null]"), undefined);
  assertEquals(firstInspectEntry('["x"]'), undefined);
  assertEquals(firstInspectEntry("not json"), undefined);
});

Deno.test("parseAppleContainer - maps the running Apple fixture", () => {
  const details = InspectDetailsSchema.parse(
    parseAppleContainer(APPLE_RUNNING),
  );
  assertEquals(details.id, "swamp-4451-fixture");
  assertEquals(details.image, "docker.io/library/alpine:3.20");
  assertEquals(details.status, "running");
  assertEquals(details.running, true);
  assertEquals(details.networks, ["default"]);
  assertEquals(details.readOnly, true);
  assertEquals(details.memoryBytes, 268435456);
  assertEquals(details.cpus, 2);
  assertEquals(details.mounts, [{
    type: "virtiofs",
    source: "/srv/restore",
    destination: "/data",
    readOnly: false,
  }]);
  // Apple Containers reports none of these.
  assertEquals(details.networkMode, undefined);
  assertEquals(details.privileged, undefined);
  assertEquals(details.autoRemove, undefined);
  assertEquals(details.exitCode, undefined);
  assertNoSecret(details);
});

Deno.test("parseAppleContainer - stopped container is not running", () => {
  const details = parseAppleContainer(APPLE_CREATED);
  assertEquals(details.status, "stopped");
  assertEquals(details.running, false);
});

Deno.test("parseAppleContainer - 'ro' mount option reads as read-only", () => {
  const ro = {
    ...APPLE_RUNNING,
    configuration: {
      ...APPLE_RUNNING.configuration,
      mounts: [{
        destination: "/data",
        options: ["ro"],
        source: "/srv/restore",
        type: { virtiofs: {} },
      }],
    },
  };
  assertEquals(parseAppleContainer(ro).mounts?.[0].readOnly, true);
});

Deno.test("parseAppleContainer - mount without options leaves readOnly unset", () => {
  const noOptions = {
    ...APPLE_RUNNING,
    configuration: {
      ...APPLE_RUNNING.configuration,
      mounts: [{ destination: "/data", source: "/srv/restore" }],
    },
  };
  assertEquals(parseAppleContainer(noOptions).mounts, [{
    source: "/srv/restore",
    destination: "/data",
  }]);
});

/** The shape Apple Containers 0.4.x to 0.10.x lists: no top-level id. */
function appleZeroX(entry: typeof APPLE_RUNNING) {
  const { id: _id, status, ...rest } = entry;
  return { ...rest, status: status.state, networks: [] };
}

Deno.test("parseAppleContainer - 0.x shape: id from configuration, string status", () => {
  const details = parseAppleContainer(appleZeroX(APPLE_RUNNING));
  assertEquals(details.id, "swamp-4451-fixture");
  assertEquals(details.status, "running");
  assertEquals(details.running, true);
  assertEquals(details.networks, ["default"]);
  assertEquals(details.readOnly, true);
});

Deno.test("parseAppleContainer - plain-string networks are read", () => {
  const strings = {
    ...APPLE_RUNNING,
    configuration: { ...APPLE_RUNNING.configuration, networks: ["default"] },
  };
  assertEquals(parseAppleContainer(strings).networks, ["default"]);
});

Deno.test("parseAppleContainer - an unreadable network entry leaves networks unset", () => {
  const odd = {
    ...APPLE_RUNNING,
    configuration: {
      ...APPLE_RUNNING.configuration,
      networks: [{ network: "default" }, { name: "renamed-key" }],
    },
  };
  assertEquals(parseAppleContainer(odd).networks, undefined);
});

Deno.test("findAppleContainer - finds a 0.x entry by configuration.id", () => {
  const list = JSON.stringify([appleZeroX(APPLE_RUNNING)]);
  assert(findAppleContainer(list, "swamp-4451-fixture") !== undefined);
  assertEquals(findAppleContainer(list, "other"), undefined);
});

Deno.test("findAppleContainer - an entry with no id anywhere throws", () => {
  const list = JSON.stringify([{ status: "running", configuration: {} }]);
  assertThrows(
    () => findAppleContainer(list, "db"),
    Error,
    "no container id",
  );
});

Deno.test("findAppleContainer - exact id match only", () => {
  const list = JSON.stringify([
    { ...APPLE_RUNNING, id: "db-old" },
    APPLE_RUNNING,
  ]);
  const found = findAppleContainer(list, "swamp-4451-fixture");
  assert(found !== undefined);
  assertEquals(findAppleContainer(list, "db"), undefined);
  assertEquals(findAppleContainer("[]", "db"), undefined);
});

Deno.test("findAppleContainer - output that is not a JSON array throws", () => {
  assertThrows(() => findAppleContainer("oops", "db"), Error, "not JSON");
  assertThrows(() => findAppleContainer("{}", "db"), Error, "not an array");
});
