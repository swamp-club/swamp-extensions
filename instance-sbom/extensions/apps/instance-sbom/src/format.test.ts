import { describe, expect, test } from "bun:test";
import {
  localTime,
  opensRow,
  osDisplayName,
  osLabel,
  runtimeLabel,
} from "./format.ts";

describe("osLabel", () => {
  test("gives every OS the same short form", () => {
    expect(osLabel({ os: "darwin", osName: "macos", osVersion: "27.0" })).toBe(
      "macOS 27.0",
    );
    expect(osLabel({ os: "linux", osName: "debian", osVersion: "12" })).toBe(
      "Debian 12",
    );
    expect(osLabel({ os: "linux", osName: "somedistro", osVersion: null }))
      .toBe("Somedistro");
    expect(osLabel({ os: null, osName: null, osVersion: null })).toBe("—");
  });
});

describe("runtimeLabel", () => {
  test("names where the instance runs", () => {
    expect(runtimeLabel("container")).toBe("Container");
    expect(runtimeLabel("host")).toBe("Host");
    expect(runtimeLabel(null)).toBe("—");
  });
});

describe("localTime", () => {
  test("is readable, to the minute", () => {
    const text = localTime("2026-12-18T17:42:35.157Z", "en-GB");
    expect(text).toContain("Dec 2026");
    expect(text).not.toContain("T17");
    expect(text).not.toContain(".157");
  });
  test("says unknown for a bad instant", () => {
    expect(localTime("nope", "en-GB")).toBe("unknown");
  });
});

describe("osDisplayName", () => {
  test("names an OS component as the tables do", () => {
    expect(osDisplayName("macos")).toBe("macOS");
    expect(osDisplayName("debian")).toBe("Debian");
  });
});

describe("opensRow", () => {
  test("Enter and Space open a focused row; other keys do not", () => {
    expect(opensRow("Enter")).toBe(true);
    expect(opensRow(" ")).toBe(true);
    expect(opensRow("Tab")).toBe(false);
    expect(opensRow("a")).toBe(false);
  });
});
