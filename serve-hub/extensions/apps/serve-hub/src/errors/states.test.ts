import { describe, expect, test } from "bun:test";
import { SwampClientError } from "@swamp-club/app-sdk";
import { classifyError } from "./states.ts";

const err = (code: string, message = "refused") =>
  new SwampClientError(code, message);

describe("refusals", () => {
  test("the broker's capability refusal", () => {
    const s = classifyError(
      err("app_capability_denied"),
      "federation.member.list",
    );
    expect(s.kind).toBe("capability-denied");
    expect(s.message).toContain("federation:read");
  });

  test("a viewer without read on access:swamp/federation", () => {
    const s = classifyError(err("unauthorized"), "federation.member.list");
    expect(s.kind).toBe("access-denied");
    expect(s.message).toContain("access:swamp/federation");
  });

  test("a viewer without data read sees why history is missing", () => {
    const s = classifyError(err("unauthorized"), "data.versions");
    expect(s.kind).toBe("access-denied");
    expect(s.message).toContain("swamp/serve-member");
  });

  test("a serve that is not a hub, either way serve says it", () => {
    expect(
      classifyError(err("invalid_request"), "federation.member.list").kind,
    ).toBe("not-a-hub");
    expect(
      classifyError(err("unsupported_operation"), "federation.member.get")
        .kind,
    ).toBe("not-a-hub");
  });

  test("a malformed member name is not mistaken for a serve that is no hub", () => {
    expect(
      classifyError(err("invalid_request"), "federation.member.get").kind,
    ).toBe("error");
  });

  test("an invalid data request is a plain error, not a hub problem", () => {
    expect(classifyError(err("invalid_request"), "data.get").kind).toBe(
      "error",
    );
  });

  test("anything else keeps its message, never a blank page", () => {
    const s = classifyError(
      new Error("socket closed"),
      "federation.member.list",
    );
    expect(s).toMatchObject({
      kind: "error",
      message: "socket closed",
      code: null,
    });
  });
});
