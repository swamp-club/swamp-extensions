import { assertEquals } from "@std/assert";
import { expandSegmentValues } from "./expand.ts";
import type { IrOperation, IrProject } from "./ir.ts";

const ZONE =
  "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/dnsZones/{zoneName}";
const RS = `${ZONE}/{recordType}/{relativeRecordSetName}`;

const op = (
  kind: IrOperation["kind"],
  verb: IrOperation["verb"],
  path: string,
): IrOperation => ({
  name: kind,
  group: "RecordSets",
  kind,
  verb,
  path,
  lro: false,
  query: [],
  versions: [],
});

const ir: IrProject = {
  schemaVersion: 1,
  project: "dns",
  namespaceVersions: [],
  resources: [],
  types: {
    RecordSet: {
      kind: "model",
      name: "RecordSet",
      props: [],
      polymorphic: false,
    },
  },
  warnings: [],
};

Deno.test("a parameterised type segment with known values is one resource per value", () => {
  const recordSets = {
    provider: "Microsoft.Network",
    types: ["dnsZones", "{recordType}"],
    kind: "Swagger",
    singleton: false,
    instancePath: RS,
    model: "RecordSet",
    versions: [],
    operations: [
      op("read", "GET", RS),
      op("createOrUpdate", "PUT", RS),
      op("list", "GET", `${ZONE}/{recordType}`),
    ],
    segmentValues: { recordType: ["A", "CNAME", "NS", "DS"] },
  };
  const out = expandSegmentValues(recordSets, ir);
  assertEquals(out.map((r) => [r.types, r.slug]), [
    [["dnsZones", "A"], "dns-zone-a-record-set"],
    [["dnsZones", "CNAME"], "dns-zone-cname-record-set"],
    // Acronyms keep their last letter: NS is no plural of N.
    [["dnsZones", "NS"], "dns-zone-ns-record-set"],
    [["dnsZones", "DS"], "dns-zone-ds-record-set"],
  ]);
  // The value is in every path; nothing is left to expand.
  const [a] = out;
  assertEquals(a.instancePath, `${ZONE}/A/{relativeRecordSetName}`);
  assertEquals(a.operations.map((o) => o.path), [
    `${ZONE}/A/{relativeRecordSetName}`,
    `${ZONE}/A/{relativeRecordSetName}`,
    `${ZONE}/A`,
  ]);
  assertEquals(a.segmentValues, undefined);
});

Deno.test("a resource with no parameterised segment values is left as it is", () => {
  const zone = {
    provider: "Microsoft.Network",
    types: ["dnsZones"],
    kind: "Swagger",
    singleton: false,
    instancePath: ZONE,
    model: "RecordSet",
    versions: [],
    operations: [op("read", "GET", ZONE)],
  };
  const out = expandSegmentValues(zone, ir);
  assertEquals(out.length, 1);
  assertEquals(out[0], zone);
});

Deno.test("an expanded value in the middle of a type, or naming itself, keeps the rules' name", () => {
  const pec = {
    provider: "Microsoft.EventGrid",
    types: ["{parentType}", "privateEndpointConnections"],
    kind: "Swagger",
    singleton: false,
    instancePath:
      "/subscriptions/{s}/resourceGroups/{r}/providers/Microsoft.EventGrid/{parentType}/{parentName}/privateEndpointConnections/{name}",
    model: "RecordSet",
    versions: [],
    operations: [],
    segmentValues: { parentType: ["domains", "partnerNamespaces"] },
  };
  assertEquals(
    expandSegmentValues(pec, ir).map((r) => [r.types, r.slug]),
    [
      [["domains", "privateEndpointConnections"], undefined],
      [["partnerNamespaces", "privateEndpointConnections"], undefined],
    ],
  );
  const endpoints = {
    ...pec,
    provider: "Microsoft.Network",
    types: ["trafficmanagerprofiles", "{endpointType}"],
    model: "Endpoint",
    segmentValues: { endpointType: ["AzureEndpoints"] },
  };
  const withEndpoint = {
    ...ir,
    types: {
      Endpoint: {
        kind: "model" as const,
        name: "Endpoint",
        props: [],
        polymorphic: false,
      },
    },
  };
  assertEquals(expandSegmentValues(endpoints, withEndpoint)[0].slug, undefined);
});
