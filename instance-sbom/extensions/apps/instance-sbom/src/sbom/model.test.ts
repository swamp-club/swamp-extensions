import { describe, expect, test } from "bun:test";
import {
  compareVersions,
  componentMatches,
  parseSbom,
  ROOT_LABEL,
  stampedDocument,
} from "./model.ts";
import { SAMPLE_SHARES } from "../preview/sample.ts";

const DOC = SAMPLE_SHARES[1].document;

describe("parseSbom", () => {
  test("reads machine facts, versions and components", () => {
    const sbom = parseSbom(DOC)!;
    expect(sbom.machine.osName).toBe("alpine");
    expect(sbom.machine.runtime).toBe("kubernetes");
    expect(sbom.machine.completeness).toBe("versions-unknown");
    expect(sbom.swampVersion).toBe("20261210.101010.0-sha.aaaaaaaa");
    expect(sbom.denoVersion).toBe("2.9.9");
    expect(sbom.extensionCount).toBe(3);
  });

  test("introduced by comes from the dependencies", () => {
    const sbom = parseSbom(DOC)!;
    const d3 = sbom.components.find((c) => c.name === "d3-array")!;
    expect(d3.introducedBy).toEqual(["@swamp/serve-hub"]);
    expect(d3.readFrom).toBe("bun.lock");
    const ext = sbom.components.find((c) => c.name === "@swamp/aws-ec2")!;
    expect(ext.introducedBy).toEqual([ROOT_LABEL]);
    const zod = sbom.components.find((c) => c.name === "zod")!;
    expect(zod.introducedBy).toEqual(["@swamp/aws-ec2@2026.12.01.1"]);
  });

  test("anything that is not CycloneDX is null; bad fields are skipped", () => {
    expect(parseSbom({ hello: 1 })).toBeNull();
    expect(parseSbom("x")).toBeNull();
    const sbom = parseSbom({
      bomFormat: "CycloneDX",
      components: [7, {
        name: "<img src=x>",
        properties: "nope",
        licenses: [1],
      }],
      dependencies: [{ ref: 3 }],
    })!;
    expect(sbom.components.map((c) => c.name)).toEqual(["<img src=x>"]);
    expect(sbom.components[0].licenses).toEqual([]);
  });
});

describe("compareVersions", () => {
  test("numeric parts compare as numbers", () => {
    const sorted = ["4.5.0", "4.10.0", "4.6.7", "v4.6.8"].sort(compareVersions);
    expect(sorted).toEqual(["4.5.0", "4.6.7", "v4.6.8", "4.10.0"]);
  });
});

describe("componentMatches", () => {
  const row = parseSbom(DOC)!.components.find((c) =>
    c.name === "@aws-sdk/client-ec2"
  )!;
  test("a purl query is a prefix match", () => {
    expect(componentMatches(row, "pkg:npm/%40aws-sdk")).toBe(true);
    expect(componentMatches(row, "pkg:npm/aws")).toBe(false);
  });
  test("a name query is a case-insensitive substring", () => {
    expect(componentMatches(row, "CLIENT-EC2")).toBe(true);
    expect(componentMatches(row, " ")).toBe(false);
  });
});

describe("parseSbom: a prototype's failed inventory", () => {
  test("reads as incomplete, without its reason", () => {
    const doc = structuredClone(DOC) as {
      metadata: {
        component: { properties: { name: string; value: string }[] };
      };
    };
    doc.metadata.component.properties.push({
      name: "swamp:inventoryError",
      value: "swamp extension list exited 1: /home/alice/repo",
    });
    const sbom = parseSbom(doc)!;
    expect(sbom.machine.inventoryIncomplete).toBe(true);
    expect(JSON.stringify(sbom.machine)).not.toContain("alice");
    expect(parseSbom(DOC)!.machine.inventoryIncomplete).toBe(false);
  });
});

describe("stampedDocument", () => {
  test("sets metadata.timestamp without touching the original", () => {
    const out = stampedDocument(DOC, "2026-12-18T10:00:00.000Z") as {
      metadata: { timestamp: string };
    };
    expect(out.metadata.timestamp).toBe("2026-12-18T10:00:00.000Z");
    expect(JSON.stringify(DOC)).not.toContain("timestamp");
  });
});
