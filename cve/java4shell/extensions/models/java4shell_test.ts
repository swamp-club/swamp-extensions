// Copyright (C) 2026 Elder Swamp Club, Inc.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version. See the LICENSE file.

import { assert, assertEquals, assertThrows } from "jsr:@std/assert@1.0.19";
import {
  errorStatus,
  failedMitigation,
  fleetLogClash,
  hostList,
  instanceName,
  logName,
  logStatusClash,
  mapLimit,
  model,
  splitList,
} from "./java4shell.ts";
import { StatusSchema } from "./_lib/schemas.ts";

Deno.test("model export has the expected shape", () => {
  assertEquals(model.type, "@swamp/cve/java4shell");
  assertEquals(
    new Set(Object.keys(model.methods)),
    new Set(["scan", "scanFleet", "mitigate"]),
  );
  assertEquals(Object.keys(model.resources), ["status"]);
  assertEquals(model.reports, ["@swamp/cve/java4shell-report"]);
  assertEquals(model.files.log.streaming, true);
  assert(model.files.script);
});

Deno.test("globalArguments default to localhost as root", () => {
  const g = model.globalArguments.parse({});
  assertEquals(g.targetHost, "localhost");
  assertEquals(g.sshUser, "root");
});

Deno.test("mitigate defaults: restart steps on, no dry-run concept (never mutates)", () => {
  const a = model.methods.mitigate.arguments.parse({});
  assertEquals(a.restartServices, true);
  // mitigate never changes the host, so there is no dryRun/apply switch.
  assertEquals("dryRun" in a, false);
});

Deno.test("upgrade from 2026.11.17.1 (which saved searchPaths) validates at the new version", () => {
  // On 2026.11.17.1 searchPaths had a default, so every behavior file saved it.
  // Walk the whole upgrade chain, as swamp does for an instance on that version.
  let args: Record<string, unknown> = {
    targetHost: "web01",
    sshUser: "ops",
    searchPaths: "",
  };
  for (const u of model.upgrades) args = u.upgradeAttributes(args);
  // The removed argument is gone (swamp rejects unknown args), and the rest are
  // preserved and valid against the current schema.
  assertEquals("searchPaths" in args, false);
  assertEquals(args.targetHost, "web01");
  assertEquals(args.sshUser, "ops");
  assertEquals(model.globalArguments.safeParse(args).success, true);
});

Deno.test("every upgrade entry strips searchPaths and the last matches the model version", () => {
  // Also covers a behavior already stepped to 2026.11.18.1 by the broken upgrade:
  // the 2026.11.18.2 entry strips the leftover searchPaths so it runs again.
  for (const u of model.upgrades) {
    const out = u.upgradeAttributes({ targetHost: "x", searchPaths: "" });
    assertEquals("searchPaths" in out, false);
  }
  assertEquals(
    model.upgrades[model.upgrades.length - 1].toVersion,
    model.version,
  );
});

Deno.test("scanFleet requires hosts and bounds concurrency", () => {
  assertEquals(model.methods.scanFleet.arguments.safeParse({}).success, false);
  assertEquals(
    model.methods.scanFleet.arguments.parse({ hosts: "a" }).concurrency,
    10,
  );
  assertEquals(
    model.methods.scanFleet.arguments.safeParse({ hosts: "a", concurrency: 0 })
      .success,
    false,
  );
});

Deno.test("hostList and splitList trim, dedupe and fold local aliases", () => {
  assertEquals(hostList(" a, b,a,localhost,127.0.0.1,", "root"), [
    { host: "a" },
    { host: "b" },
    { host: "localhost" },
  ]);
  assertEquals(splitList("/srv, /opt ,,/srv"), ["/srv", "/opt"]);
  assertEquals(splitList(undefined), []);
});

Deno.test("hostList: user@host carries its user; refuses two users for one host", () => {
  assertEquals(
    hostList("ops@192.0.2.10, 192.0.2.11", "root"),
    [{ host: "192.0.2.10", sshUser: "ops" }, { host: "192.0.2.11" }],
  );
  assertThrows(() => hostList("@h", "root"), Error, "invalid SSH user");
  assertThrows(
    () => hostList("a@h,b@h", "root"),
    Error,
    "list each host once",
  );
});

Deno.test("log and status names never collide silently", () => {
  assertEquals(instanceName("a/b"), "a_b");
  assertEquals(logName("web01", "linux"), "web01-log");
  assertEquals(logStatusClash(["a", "a-log"]) !== null, true);
  assertEquals(logStatusClash(["web01", "web02"]), null);
  assertEquals(fleetLogClash("fleet") !== null, true);
});

Deno.test("instanceName makes image refs Windows-safe only on Windows", () => {
  // A name:tag image ref keeps its colon off Windows, but is sanitized on it.
  assertEquals(
    instanceName("eclipse-temurin:21-jre", "linux"),
    "eclipse-temurin:21-jre",
  );
  assertEquals(
    instanceName("eclipse-temurin:21-jre", "windows"),
    "eclipse-temurin_21-jre",
  );
  assertEquals(instanceName('a:b*c?d"e<f>g|h', "windows"), "a_b_c_d_e_f_g_h");
});

Deno.test("mapLimit keeps order and caps concurrency", async () => {
  let inFlight = 0;
  let peak = 0;
  const results = await mapLimit([1, 2, 3, 4, 5], 2, async (n) => {
    inFlight++;
    peak = Math.max(peak, inFlight);
    await new Promise((r) => setTimeout(r, 1));
    inFlight--;
    return n * 2;
  });
  assertEquals(results.map((r) => r.status === "fulfilled" ? r.value : null), [
    2,
    4,
    6,
    8,
    10,
  ]);
  assertEquals(peak <= 2, true);
});

Deno.test("errorStatus is a valid, unreachable status", () => {
  const s = errorStatus("db01", new Error("connection refused"));
  StatusSchema.parse(s);
  assertEquals(s.action, "unreachable");
  assertEquals(s.riskLevel, "unknown");
  assertEquals(s.cpu.status, "unknown");
  assert(s.error?.includes("connection refused"));
});

Deno.test("failedMitigation records an error outcome with the run's options", () => {
  const s = failedMitigation(errorStatus("db01", new Error("x")), {
    restartServices: true,
  });
  assertEquals(s.mitigation?.outcome, "error");
  assertEquals(s.mitigation?.restartServices, true);
  StatusSchema.parse(s);
});
