// Sample hub data for the dev preview and the tests: two members, three
// instances, one of them not sharing. Values are invented; shapes are the
// hub's and the collector's.

import type { FederationMember } from "@swamp-club/app-sdk";
import { SHARE_NAME } from "../data/source.ts";

export const NEW_SWAMP = "20261218.014708.0-sha.c66f0828";
export const OLD_SWAMP = "20261210.101010.0-sha.aaaaaaaa";

export const uuid = (n: number) =>
  `00000000-0000-4000-8000-${n.toString(16).padStart(12, "0")}`;

const minutesAgo = (n: number) =>
  new Date(Date.now() - n * 60_000).toISOString();

function fingerprint(swampVersion: string) {
  return {
    swampVersion,
    platform: "linux",
    arch: "x86_64",
    serveYamlVersion: 2,
    deploymentMode: "durable",
    datastoreKind: "@swamp/s3-datastore",
    datastoreFormat: "v3",
    vaultKinds: ["@swamp/aws-sm"],
    authMode: "token",
    tls: true,
    remoteOnly: false,
    loopbackOnly: false,
    federationRole: "member",
    extensions: [{ name: "@swamp/instance-sbom", version: "2026.12.18.1" }],
    settingsHash: "a".repeat(64),
    workers: { total: 0, byVersion: {}, byLabelKey: {} },
    team: null,
    startedAt: minutesAgo(600),
    ready: true,
  };
}

function member(
  name: string,
  id: number,
  instanceIds: number[],
  swampVersion: string,
  role: "member" | "hub" = "member",
): FederationMember {
  return {
    memberId: uuid(id),
    name,
    role,
    status: "online",
    fingerprint: fingerprint(swampVersion),
    instances: role === "hub" ? [] : instanceIds.map((i) => ({
      instanceId: uuid(i),
      swampVersion,
      firstSeen: minutesAgo(3000),
    })),
    joinedAt: minutesAgo(5000),
    live: {
      lastSeenAt: minutesAgo(0.3),
      instances: instanceIds.map((i, n) => ({
        instanceId: uuid(i),
        lastSeenAt: minutesAgo(0.3 + n),
        runtime: null,
      })),
    },
  } as FederationMember;
}

export const SAMPLE_MEMBERS: FederationMember[] = [
  member("demo-hub", 1, [90], NEW_SWAMP, "hub"),
  member("payments", 2, [11, 12], NEW_SWAMP),
  member("edge-eu", 3, [21], OLD_SWAMP),
];

interface Pkg {
  registry: "npm" | "jsr";
  name: string;
  version: string;
  direct?: boolean;
}

interface Ext {
  name: string;
  version: string;
  license?: string;
  packages: Pkg[];
  app?: { name: string; packages: Pkg[] };
}

function purl(p: Pkg): string {
  const enc = (s: string) => s.split("/").map(encodeURIComponent).join("/");
  return p.registry === "npm"
    ? `pkg:npm/${enc(p.name)}@${p.version}`
    : `pkg:generic/jsr/${enc(p.name.replace(/^@/, ""))}@${p.version}`;
}

const prop = (name: string, value: string) => ({ name, value });

/** a document shaped as @swamp/instance-sbom's collector writes it */
export function sampleSbom(opts: {
  instanceId: string;
  swamp: string;
  osName: string;
  osVersion: string;
  pretty: string;
  kernel: string;
  runtime: string;
  extensions: Ext[];
  completeness?: string;
}) {
  const components: Record<string, unknown>[] = [];
  const deps = new Map<string, Set<string>>();
  const link = (a: string, b: string) => {
    if (!deps.has(a)) deps.set(a, new Set());
    deps.get(a)!.add(b);
  };
  const libs = new Map<string, Record<string, unknown>>();
  const swampVersion = opts.swamp.replace(/-sha\..*$/, "");
  components.push({
    type: "application",
    "bom-ref": "swamp",
    name: "swamp",
    version: opts.swamp,
    purl: `pkg:generic/swamp-club/swamp@${swampVersion}`,
    licenses: [{ license: { id: "AGPL-3.0-or-later" } }],
    properties: [prop("swamp:source", "swamp binary")],
  });
  components.push({
    type: "framework",
    "bom-ref": "deno",
    name: "deno",
    version: "2.9.9",
    cpe: "cpe:2.3:a:deno:deno:2.9.9:*:*:*:*:*:*:*",
    purl: "pkg:github/denoland/deno@v2.9.9",
    licenses: [{ license: { id: "MIT" } }],
    properties: [prop("swamp:source", "swamp binary")],
  });
  components.push({
    type: "operating-system",
    "bom-ref": "os",
    name: opts.osName,
    version: opts.osVersion,
    description: opts.pretty,
    properties: [
      prop("swamp:kernel", opts.kernel),
      prop("swamp:source", "machine"),
    ],
  });
  for (const r of ["swamp", "deno", "os"]) link("instance", r);
  for (const e of opts.extensions) {
    const ref = `pkg:generic/swamp/${e.name.replace(/^@/, "")}@${e.version}`;
    components.push({
      type: "application",
      "bom-ref": ref,
      name: e.name,
      version: e.version,
      purl: ref,
      ...(e.license ? { licenses: [{ license: { id: e.license } }] } : {}),
      properties: [
        prop("swamp:completeness", opts.completeness ?? "complete"),
        prop("swamp:kind", "extension"),
        prop("swamp:source", "extension bundle"),
      ],
    });
    link("instance", ref);
    const addLib = (owner: string, p: Pkg, source: string) => {
      const u = purl(p);
      libs.set(u, {
        type: "library",
        "bom-ref": u,
        name: p.name,
        version: p.version,
        purl: u,
        properties: [
          prop("swamp:direct", String(p.direct === true)),
          prop("swamp:source", source),
        ],
      });
      link(owner, u);
    };
    for (const p of e.packages) addLib(ref, p, "extension bundle");
    if (e.app) {
      const appRef = `app:${e.name}/${e.app.name}`;
      components.push({
        type: "application",
        "bom-ref": appRef,
        name: e.app.name,
        properties: [
          prop("swamp:kind", "app"),
          prop("swamp:source", "bun.lock"),
        ],
      });
      link(ref, appRef);
      for (const p of e.app.packages) addLib(appRef, p, "bun.lock");
    }
  }
  components.push(...libs.values());
  return {
    bomFormat: "CycloneDX",
    specVersion: "1.6",
    version: 1,
    metadata: {
      lifecycles: [{ phase: "operations" }],
      tools: {
        components: [{
          type: "application",
          name: "@swamp/instance-sbom",
          version: "2026.12.18.1",
        }],
      },
      component: {
        type: "platform",
        "bom-ref": "instance",
        name: "swamp serve instance",
        version: opts.instanceId,
        properties: [
          prop("swamp:arch", "x86_64"),
          prop("swamp:completeness", opts.completeness ?? "complete"),
          prop("swamp:cpuCount", "8"),
          prop("swamp:instanceId", opts.instanceId),
          prop("swamp:kernel", opts.kernel),
          prop("swamp:memoryBytes", String(16 * 1024 ** 3)),
          prop("swamp:os", "linux"),
          prop("swamp:osName", opts.osName),
          prop("swamp:osVersion", opts.osVersion),
          prop("swamp:runtime", opts.runtime),
        ],
      },
    },
    components,
    dependencies: [...deps].map(([ref, set]) => ({
      ref,
      dependsOn: [...set].sort(),
    })),
  };
}

const AWS: Ext = {
  name: "@swamp/aws-ec2",
  version: "2026.12.01.1",
  license: "AGPL-3.0-or-later",
  packages: [
    {
      registry: "npm",
      name: "@aws-sdk/client-ec2",
      version: "3.712.0",
      direct: true,
    },
    { registry: "npm", name: "zod", version: "4.6.7", direct: true },
    { registry: "jsr", name: "@std/path", version: "1.1.4" },
  ],
};

const SBOM_EXT: Ext = {
  name: "@swamp/instance-sbom",
  version: "2026.12.18.1",
  license: "AGPL-3.0-or-later",
  packages: [],
};

const SERVE_HUB: Ext = {
  name: "@swamp/serve-hub",
  version: "2026.11.29.2",
  license: "AGPL-3.0-or-later",
  packages: [],
  app: {
    name: "@swamp/serve-hub",
    packages: [
      { registry: "npm", name: "d3-array", version: "3.2.5" },
      { registry: "npm", name: "react", version: "19.3.1" },
    ],
  },
};

export interface SampleShare {
  memberName: string;
  memberId: string;
  modelId: string;
  instanceId: string;
  dataName: string;
  digest: string;
  withdrawn: boolean;
  receivedAt: string;
  document: unknown;
}

const share = (
  memberName: string,
  memberN: number,
  instanceN: number,
  digestChar: string,
  receivedMinutesAgo: number,
  document: unknown,
  withdrawn = false,
): SampleShare => ({
  memberName,
  memberId: uuid(memberN),
  modelId: uuid(100 + memberN),
  instanceId: uuid(instanceN),
  dataName: `share-e6dcf8425fa6b9e6759ea3ebb11392e9-${uuid(instanceN)}`,
  digest: digestChar.repeat(64),
  withdrawn,
  receivedAt: minutesAgo(receivedMinutesAgo),
  document,
});

export const SAMPLE_SHARES: SampleShare[] = [
  share(
    "payments",
    2,
    11,
    "a",
    42,
    sampleSbom({
      instanceId: uuid(11),
      swamp: NEW_SWAMP,
      osName: "debian",
      osVersion: "12",
      pretty: "Debian GNU/Linux 12 (bookworm)",
      kernel: "6.1.0-18-amd64",
      runtime: "container",
      extensions: [AWS, SBOM_EXT],
    }),
  ),
  share(
    "payments",
    2,
    12,
    "b",
    180,
    sampleSbom({
      instanceId: uuid(12),
      swamp: OLD_SWAMP,
      osName: "alpine",
      osVersion: "3.20.1",
      pretty: "Alpine Linux v3.20",
      kernel: "6.6.32",
      runtime: "kubernetes",
      extensions: [
        {
          ...AWS,
          packages: AWS.packages.map((p) =>
            p.name === "zod" ? { ...p, version: "4.5.0" } : p
          ),
        },
        SBOM_EXT,
        SERVE_HUB,
      ],
      completeness: "versions-unknown",
    }),
  ),
];

/** the data.query reply for a select over the sample shares */
export function sampleQueryReply() {
  return {
    data: {
      predicate: "",
      results: [],
      projected: {
        shape: "map",
        columns: ["modelId", "modelName", "name", "createdAt", "tags"],
        rows: SAMPLE_SHARES.map((s) => ({
          modelId: s.modelId,
          modelName: s.memberName,
          name: s.dataName,
          createdAt: s.receivedAt,
          tags: {
            share: SHARE_NAME,
            instanceId: s.instanceId,
            memberId: s.memberId,
            digest: s.digest,
            withdrawn: String(s.withdrawn),
          },
        })),
      },
      total: SAMPLE_SHARES.length,
      limited: false,
    },
  };
}

/** a `select: "content"` query for one share, as readShare sends it */
export function sampleContentReply(predicate: string) {
  const name = /name == "([^"]+)"/.exec(predicate)?.[1];
  const s = SAMPLE_SHARES.find((x) => x.dataName === name);
  const values = s === undefined ? [] : [{
    memberName: s.memberName,
    memberId: s.memberId,
    instanceId: s.instanceId,
    share: SHARE_NAME,
    digest: s.digest,
    receivedAt: s.receivedAt,
    withdrawn: s.withdrawn,
    document: s.document,
  }];
  return {
    data: {
      predicate,
      select: "content",
      results: [],
      projected: { shape: "scalar", values },
      total: values.length,
      limited: false,
    },
  };
}

/** answers both queries the app sends: the share list, and one share's content */
export function sampleQuery(payload: unknown) {
  const p = payload as { predicate: string; select?: string };
  return p.select === "content"
    ? sampleContentReply(p.predicate)
    : sampleQueryReply();
}
