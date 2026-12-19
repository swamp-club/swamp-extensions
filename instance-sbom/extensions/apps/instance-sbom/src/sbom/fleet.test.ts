import { describe, expect, test } from "bun:test";
import { buildRows, ShareCache, type ShareRef } from "../data/source.ts";
import { SAMPLE_MEMBERS, SAMPLE_SHARES } from "../preview/sample.ts";
import { exportText, findComponent } from "./fleet.ts";
import { parseSbom } from "./model.ts";

function rows() {
  const refs: ShareRef[] = SAMPLE_SHARES.map((s) => ({
    modelId: s.modelId,
    memberName: s.memberName,
    dataName: s.dataName,
    instanceId: s.instanceId,
    memberId: s.memberId,
    digest: s.digest,
    withdrawn: false,
    createdAt: s.receivedAt,
  }));
  const reads = new Map(refs.map((r, i) => [ShareCache.key(r), {
    record: { ...SAMPLE_SHARES[i], document: SAMPLE_SHARES[i].document },
    problem: null,
  }]));
  return buildRows(SAMPLE_MEMBERS, refs, reads);
}

describe("findComponent", () => {
  test("groups by version, newest first, naming what introduced it", () => {
    const groups = findComponent(rows(), "zod");
    expect(groups.map((g) => g.version)).toEqual(["4.6.7", "4.5.0"]);
    expect(groups[0].hits[0].row.memberName).toBe("payments");
    expect(groups[0].hits[0].component.introducedBy).toEqual([
      "@swamp/aws-ec2@2026.12.01.1",
    ]);
  });

  test("instances not sharing are never hits", () => {
    const all = findComponent(rows(), "deno");
    expect(all.flatMap((g) => g.hits).every((h) => h.row.state === "sharing"))
      .toBe(true);
  });
});

describe("exportText", () => {
  test("differs from the stored document only in the root name and the timestamp", () => {
    const row = rows().find((r) => r.state === "sharing")!;
    const doc = JSON.parse(exportText(row)!);
    expect(parseSbom(doc)).not.toBeNull();
    expect(doc.metadata.component.name).toBe("payments");
    expect(doc.metadata.component.version).toBe(row.instanceId);
    expect(doc.metadata.timestamp).toBe(row.receivedAt);
    const stored = structuredClone(row.document) as {
      metadata: Record<string, unknown> & { component: { name: string } };
    };
    stored.metadata = { timestamp: row.receivedAt, ...stored.metadata };
    stored.metadata.component.name = "payments";
    expect(doc).toEqual(stored);
  });

  test("a prototype document's inventory error is left out", () => {
    const row = rows().find((r) => r.state === "sharing")!;
    const legacy = structuredClone(row.document) as {
      metadata: {
        component: { properties: { name: string; value: string }[] };
      };
    };
    legacy.metadata.component.properties.push({
      name: "swamp:inventoryError",
      value: "swamp extension list exited 1: /home/alice/repo",
    });
    const text = exportText({ ...row, document: legacy });
    expect(text).not.toContain("inventoryError");
    expect(text).not.toContain("alice");
  });

  test("an instance with no document has no export", () => {
    const row = rows().find((r) => r.state === "not-sharing")!;
    expect(exportText(row)).toBeNull();
  });
});
