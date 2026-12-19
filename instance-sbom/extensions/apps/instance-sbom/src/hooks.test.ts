import { afterEach, describe, expect, spyOn, test } from "bun:test";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { buildRows, ShareCache, type ShareRef } from "./data/source.ts";
import { useExportText } from "./hooks.ts";
import { SAMPLE_MEMBERS, SAMPLE_SHARES } from "./preview/sample.ts";

function sharingRow() {
  const s = SAMPLE_SHARES[0];
  const ref: ShareRef = {
    modelId: s.modelId,
    memberName: s.memberName,
    dataName: s.dataName,
    instanceId: s.instanceId,
    memberId: s.memberId,
    digest: s.digest,
    withdrawn: false,
    createdAt: s.receivedAt,
  };
  const reads = new Map([[ShareCache.key(ref), { record: s, problem: null }]]);
  return buildRows(SAMPLE_MEMBERS, [ref], reads).find((r) =>
    r.state === "sharing"
  )!;
}

function serialisedDocuments(spy: ReturnType<typeof spyOn>): number {
  return spy.mock.calls.filter((c: unknown[]) =>
    typeof c[0] === "object" && c[0] !== null && "bomFormat" in c[0]
  ).length;
}

describe("useExportText", () => {
  let spy: ReturnType<typeof spyOn> | null = null;
  afterEach(() => spy?.mockRestore());

  test("serialises nothing while no instance is shown", () => {
    spy = spyOn(JSON, "stringify");
    let text: string | null = "unset";
    const Probe = () => {
      text = useExportText(null);
      return null;
    };
    renderToString(createElement(Probe));
    expect(text).toBeNull();
    expect(serialisedDocuments(spy)).toBe(0);
  });

  test("serialises the shown instance's document", () => {
    const row = sharingRow();
    spy = spyOn(JSON, "stringify");
    let text: string | null = null;
    const Probe = () => {
      text = useExportText(row);
      return null;
    };
    renderToString(createElement(Probe));
    expect(serialisedDocuments(spy)).toBe(1);
    expect(JSON.parse(text!).metadata.component.name).toBe("payments");
  });
});
