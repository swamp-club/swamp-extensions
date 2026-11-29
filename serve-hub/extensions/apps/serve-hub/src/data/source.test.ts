// The data layer against the SDK's mock host, which refuses what the app's
// capabilities would. The mock host can reply with app_capability_denied or
// not_found but not with an arbitrary serve error, so unauthorized and
// not-a-hub replies are checked in errors/states.test.ts.

import { describe, expect, test } from "bun:test";
import { connectApp, createMockHost } from "@swamp-club/app-sdk";
import { HUB_VERSION, member, olderHubMember } from "../fixtures.ts";
import { classifyError } from "../errors/states.ts";
import {
  loadFleet,
  loadHistory,
  loadMember,
  MEMBER_DATA_NAME,
} from "./source.ts";

const CAPABILITIES = ["federation:read", "data:read"];

/** Requests the app's own reads may send: nothing writes. */
const READS = new Set([
  "federation.member.list",
  "federation.member.get",
  "data.versions",
  "data.get",
  "data.subscribe",
  "server.version",
]);

function recordingHost(
  responses: Record<string, unknown>,
  capabilities: string[] = CAPABILITIES,
) {
  const seen: { type: string; payload: unknown }[] = [];
  const wrapped = Object.fromEntries(
    Object.entries(responses).map(([type, reply]) => [
      type,
      (payload: unknown) => {
        seen.push({ type, payload });
        return typeof reply === "function"
          ? (reply as (p: unknown) => unknown)(payload)
          : reply;
      },
    ]),
  );
  const host = createMockHost({
    app: { capabilities },
    responses: wrapped,
  });
  return { host, seen };
}

describe("fleet", () => {
  test("lists members in every status with the hub's version", async () => {
    const members = [
      member("a"),
      member("b", { status: "stale" }),
      member("c", { status: "offline" }),
    ];
    const { host, seen } = recordingHost({
      "federation.member.list": { members },
      "server.version": { version: HUB_VERSION, gitSha: "88d06532" },
    });
    const { client } = await connectApp({}, host.port);
    const fleet = await loadFleet(client);
    expect(fleet.hubVersion).toBe(HUB_VERSION);
    expect(fleet.members.map((m) => m.status)).toEqual([
      "online",
      "stale",
      "offline",
    ]);
    expect(seen.every((s) => READS.has(s.type))).toBe(true);
  });

  test("an older hub's reply with no live view loads as is", async () => {
    const { host } = recordingHost({
      "federation.member.list": { members: [olderHubMember("old")] },
      "server.version": { version: HUB_VERSION, gitSha: "x" },
    });
    const { client } = await connectApp({}, host.port);
    const fleet = await loadFleet(client);
    expect("live" in fleet.members[0]).toBe(false);
  });

  test("an empty fleet", async () => {
    const { host } = recordingHost({
      "federation.member.list": { members: [] },
      "server.version": { version: HUB_VERSION, gitSha: "x" },
    });
    const { client } = await connectApp({}, host.port);
    expect((await loadFleet(client)).members).toEqual([]);
  });

  test("a hub that does not say its version still lists", async () => {
    // no server.version reply: the mock answers not_found
    const { host } = recordingHost({
      "federation.member.list": { members: [member("a")] },
    });
    const { client } = await connectApp({}, host.port);
    const fleet = await loadFleet(client);
    expect(fleet.hubVersion).toBeNull();
    expect(fleet.members).toHaveLength(1);
  });

  test("a failed server.version keeps the version already known", async () => {
    const { host } = recordingHost({
      "federation.member.list": { members: [member("a")] },
    });
    const { client } = await connectApp({}, host.port);
    expect((await loadFleet(client, HUB_VERSION)).hubVersion).toBe(HUB_VERSION);
  });

  test("an app approved without federation:read is refused, and says so", async () => {
    const { host } = recordingHost({
      "federation.member.list": { members: [] },
    }, ["data:read"]);
    const { client } = await connectApp({}, host.port);
    const error = await loadFleet(client).then(() => null, (e: unknown) => e);
    expect(classifyError(error, "federation.member.list").kind).toBe(
      "capability-denied",
    );
  });
});

describe("member and history", () => {
  test("gets one member by name", async () => {
    const { host, seen } = recordingHost({
      "federation.member.get": (p: unknown) => ({
        member: member((p as { name: string }).name),
      }),
    });
    const { client } = await connectApp({}, host.port);
    expect((await loadMember(client, "m1")).name).toBe("m1");
    expect(seen[0].payload).toEqual({ name: "m1" });
  });

  test("history reads every data version of the member's record", async () => {
    const { live: _live, ...base } = member("m1");
    const versions = [
      { ...base },
      { ...base, status: "stale" },
      { ...base, status: "offline" },
    ];
    const { host, seen } = recordingHost({
      "data.versions": {
        data: {
          dataName: MEMBER_DATA_NAME,
          modelId: "id",
          modelName: "m1",
          modelType: "swamp/serve-member",
          versions: versions.map((_, i) => ({
            version: i + 1,
            createdAt: `2026-11-26T1${i}:00:00.000Z`,
            isLatest: i === versions.length - 1,
          })),
          total: versions.length,
        },
      },
      "data.get": (p: unknown) => {
        const { version } = p as { version: number };
        return {
          data: {
            content: JSON.stringify(versions[version - 1]),
            contentEncoding: "utf-8",
          },
        };
      },
    });
    const { client } = await connectApp({}, host.port);
    const history = await loadHistory(client, "m1");
    expect(history.truncated).toBe(false);
    expect(history.entries.map((e) => e.version)).toEqual([3, 2, 1]);
    expect(history.entries[0].changes[0].summary).toBe(
      "status stale → offline",
    );
    expect(seen.find((s) => s.type === "data.versions")?.payload).toEqual({
      modelIdOrName: "m1",
      dataName: MEMBER_DATA_NAME,
    });
    expect(seen.every((s) => READS.has(s.type))).toBe(true);
  });

  test("a collected v1 is not shown as the join; a refused read is not 'unreadable'", async () => {
    const { live: _live, ...base } = member("m1");
    const versions = {
      data: {
        versions: [{ version: 4, createdAt: "t4", isLatest: true }],
        total: 1,
      },
    };
    const { host } = recordingHost({
      "data.versions": versions,
      "data.get": {
        data: { content: JSON.stringify(base), contentEncoding: "utf-8" },
      },
    });
    const { client } = await connectApp({}, host.port);
    const history = await loadHistory(client, "m1");
    expect(history.entries[0].kind).toBe("oldest-shown");

    const refusing = {
      request: <T>(type: string): Promise<T> =>
        type === "data.versions"
          ? Promise.resolve(versions as T)
          : Promise.reject(
            Object.assign(new Error("no"), { code: "unauthorized" }),
          ),
    };
    const error = await loadHistory(refusing, "m1").then(
      () => null,
      (e: unknown) => e,
    );
    expect(classifyError(error, "data.versions").title).toContain("history");
  });

  test("history without data:read is refused", async () => {
    const { host } = recordingHost({ "data.versions": {} }, [
      "federation:read",
    ]);
    const { client } = await connectApp({}, host.port);
    const error = await loadHistory(client, "m1").then(
      () => null,
      (e: unknown) => e,
    );
    expect(classifyError(error, "data.versions").kind).toBe(
      "capability-denied",
    );
  });
});
