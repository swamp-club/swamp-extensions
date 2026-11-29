import { describe, expect, test } from "bun:test";
import {
  ago,
  authLabel,
  middle,
  parseRoute,
  routePath,
  splitVersion,
} from "./format.ts";

describe("routes", () => {
  test("views and an open member round-trip through the path", () => {
    for (
      const route of [
        { view: "map", member: null },
        { view: "table", member: null },
        { view: "map", member: "edge eu/1" },
        { view: "table", member: "payments" },
      ] as const
    ) {
      expect(parseRoute(routePath(route))).toEqual(route);
    }
    expect(routePath({ view: "map", member: null })).toBe("/");
  });

  test("an unknown or malformed path falls back to the map", () => {
    expect(parseRoute("/nope")).toEqual({ view: "map", member: null });
    expect(parseRoute("/member/%E0%A4%A")).toEqual({
      view: "map",
      member: null,
    });
  });
});

describe("versions", () => {
  test("a release splits into build and short sha", () => {
    expect(splitVersion("20261126.232111.0-sha.88d06532")).toEqual({
      build: "20261126.232111",
      sha: "88d06532",
    });
  });

  test("a local build with an empty sha has none", () => {
    expect(splitVersion("20260206.200442.0-sha.")).toEqual({
      build: "20260206.200442",
      sha: null,
    });
  });

  test("anything else is shown as given", () => {
    expect(splitVersion("dev")).toEqual({ build: "dev", sha: null });
  });

  test("long values keep both ends", () => {
    expect(middle("a".repeat(8) + "b".repeat(40) + "c".repeat(8))).toBe(
      "aaaaaaaa…cccccccc",
    );
    expect(middle("short")).toBe("short");
  });
});

describe("auth", () => {
  test("no auth reads as no auth, not none auth", () => {
    expect(authLabel("none")).toBe("no auth");
    expect(authLabel("token")).toBe("token auth");
    expect(authLabel("oauth")).toBe("oauth auth");
  });
});

describe("ages", () => {
  test("round down, so a check-in is never shown older than it is", () => {
    const t = Date.parse("2026-11-27T01:29:44.000Z");
    const now = Date.parse("2026-11-27T01:31:53.000Z"); // 2 min 9 s later
    expect(ago("2026-11-27T01:29:44.000Z", now)).toBe("2 min ago");
    expect(ago("2026-11-27T01:29:20.000Z", now)).toBe("2 min ago");
    expect(ago(new Date(t).toISOString(), t + 59_900)).toBe("59 s ago");
    expect(ago(new Date(t).toISOString(), t + 119 * 60_000)).toBe("1 h ago");
  });
});
