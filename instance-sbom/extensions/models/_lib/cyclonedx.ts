// Builds one instance's CycloneDX 1.6 document from what was read on it. Pure:
// the same input always gives the same bytes, so the share's digest changes
// only when a fact does. No timestamp or random serial number for that reason;
// the app stamps metadata.timestamp from receivedAt on export.

import {
  parseSpdxExpression,
  SPDX_EXCEPTION_IDS,
  type SpdxExpression,
  spdxLeaves,
} from "jsr:@swamp-club/extension-scoring@0.20261215.13/licensing";
import {
  denoCpe,
  denoPurl,
  extensionPurl,
  packagePurl,
  swampPurl,
} from "./purl.ts";
import { CYCLONEDX_16_SPDX_IDS } from "./spdx_ids.ts";

export interface InventoryPackage {
  readonly registry: string;
  readonly name: string;
  readonly version: string;
  readonly direct?: boolean;
  readonly locked?: boolean;
}

export interface InventoryApp {
  readonly name: string;
  readonly packages: readonly InventoryPackage[];
  readonly problems?: readonly string[];
}

/** `swamp extension list --packages` per extension, and for the repo's own code */
export interface PackageInventory {
  readonly packages: readonly InventoryPackage[];
  readonly otherCode?: readonly string[];
  readonly apps?: readonly InventoryApp[];
  readonly completeness: string;
  readonly unrecognised?: number;
  readonly unversioned?: readonly string[];
}

export interface InventoryExtension {
  readonly name: string;
  readonly version: string;
  /** from the installed manifest, when it names one */
  readonly license?: string;
  readonly packages: PackageInventory;
}

export interface Inventory {
  readonly extensions: readonly InventoryExtension[];
  readonly local: PackageInventory | null;
}

export type InstanceRuntime = "host" | "container" | "kubernetes";

/** what this machine says about itself; never its hostname */
export interface MachineFacts {
  readonly instanceId: string | null;
  /** Deno.build.os: linux, darwin, windows */
  readonly os: string;
  readonly arch: string;
  readonly kernel: string | null;
  /** /etc/os-release ID or the platform's product name */
  readonly osName: string | null;
  readonly osVersion: string | null;
  readonly osPrettyName: string | null;
  readonly cpuCount: number | null;
  readonly memoryBytes: number | null;
  readonly runtime: InstanceRuntime;
}

export interface SbomInput {
  readonly toolVersion: string;
  readonly swampVersion: string;
  readonly denoVersion: string;
  readonly machine: MachineFacts;
  readonly inventory: Inventory;
}

export interface CdxProperty {
  name: string;
  value: string;
}

export interface CdxComponent {
  type: string;
  "bom-ref": string;
  name: string;
  version?: string;
  description?: string;
  cpe?: string;
  purl?: string;
  licenses?: CdxLicenses;
  properties?: CdxProperty[];
}

/** CycloneDX allows a list of licenses or exactly one expression, never both */
export type CdxLicenses =
  | ({ license: { id: string } } | { license: { name: string } })[]
  | [{ expression: string }];

export interface CdxDependency {
  ref: string;
  dependsOn: string[];
}

export interface CycloneDxBom {
  bomFormat: "CycloneDX";
  specVersion: "1.6";
  version: 1;
  metadata: {
    lifecycles: { phase: "operations" }[];
    tools: { components: CdxComponent[] };
    component: CdxComponent;
  };
  components: CdxComponent[];
  dependencies: CdxDependency[];
}

export const TOOL_NAME = "@swamp/instance-sbom";

export const SOURCE = {
  bundle: "extension bundle",
  installed: "installed source",
  bunLock: "bun.lock",
  binary: "swamp binary",
  machine: "machine",
} as const;

export const REF = {
  root: "instance",
  swamp: "swamp",
  deno: "deno",
  os: "os",
  local: "local",
} as const;

const EXCEPTION_IDS: ReadonlySet<string> = new Set(SPDX_EXCEPTION_IDS);
const LICENSE_REF =
  /^(?:DocumentRef-[A-Za-z0-9.-]+:)?LicenseRef-[A-Za-z0-9.-]+$/;

function parsedExpression(value: string): SpdxExpression | null {
  try {
    return parseSpdxExpression(value);
  } catch {
    return null;
  }
}

/** every leaf a 1.6 id or a LicenseRef, every exception a listed one */
function knownLeaves(expr: SpdxExpression): boolean {
  return spdxLeaves(expr).every((leaf) => {
    const id = leaf.kind === "with" ? leaf.license.id : leaf.id;
    if (!CYCLONEDX_16_SPDX_IDS.has(id) && !LICENSE_REF.test(id)) return false;
    return leaf.kind !== "with" || EXCEPTION_IDS.has(leaf.exception);
  });
}

/**
 * A 1.6 SPDX id is an id, a valid expression (a lone LicenseRef included) is
 * an expression, and anything else is a name, so the document always passes
 * the 1.6 schema.
 */
export function licenses(value: string): CdxLicenses {
  if (CYCLONEDX_16_SPDX_IDS.has(value)) return [{ license: { id: value } }];
  const expr = parsedExpression(value);
  const lonePlainId = expr?.kind === "license" && !expr.orLater &&
    !LICENSE_REF.test(expr.id);
  if (expr !== null && !lonePlainId && knownLeaves(expr)) {
    return [{ expression: value }];
  }
  return [{ license: { name: value } }];
}

function byName(a: CdxProperty, b: CdxProperty): number {
  return a.name < b.name ? -1 : a.name > b.name ? 1 : 0;
}

function props(
  entries: Record<string, string | null | undefined>,
): CdxProperty[] {
  return Object.entries(entries)
    .filter((e): e is [string, string] => e[1] !== null && e[1] !== undefined)
    .map(([name, value]) => ({ name, value }))
    .sort(byName);
}

function compareStrings(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0;
}

/** a library reached from several places is one component; these collect its facts */
interface LibraryAccumulator {
  purl: string;
  name: string;
  version: string;
  registry: string;
  sources: Set<string>;
  direct: boolean;
  /** undefined until some introducer's record says */
  locked: boolean | undefined;
}

function lockedValue(a: boolean | undefined, b: boolean | undefined) {
  if (a === undefined) return b;
  if (b === undefined) return a;
  return a && b;
}

export function extensionRef(name: string, version: string): string {
  return extensionPurl(name, version);
}

/** `owner` is the extension's name, or `local` for the repository's own apps */
export function appRef(owner: string, app: string): string {
  return `app:${owner}/${app}`;
}

function machineDescription(m: MachineFacts): string {
  return m.osPrettyName ?? [m.osName ?? m.os, m.osVersion].filter(Boolean)
    .join(" ");
}

export function buildInstanceSbom(input: SbomInput): CycloneDxBom {
  const m = input.machine;
  const components = new Map<string, CdxComponent>();
  const deps = new Map<string, Set<string>>();
  const libraries = new Map<string, LibraryAccumulator>();

  const link = (from: string, to: string) => {
    let set = deps.get(from);
    if (set === undefined) deps.set(from, set = new Set());
    set.add(to);
  };
  const addLibrary = (
    owner: string,
    p: InventoryPackage,
    source: string,
  ) => {
    const purl = packagePurl(p.registry, p.name, p.version);
    if (purl === null) return;
    const lib = libraries.get(purl) ?? {
      purl,
      name: p.name,
      version: p.version,
      registry: p.registry,
      sources: new Set<string>(),
      direct: false,
      locked: undefined,
    };
    lib.sources.add(source);
    lib.direct ||= p.direct === true;
    lib.locked = lockedValue(lib.locked, p.locked);
    libraries.set(purl, lib);
    link(owner, purl);
  };
  const addApps = (
    owner: string,
    ownerName: string,
    apps: readonly InventoryApp[] | undefined,
  ) => {
    for (const app of apps ?? []) {
      const ref = appRef(ownerName, app.name);
      components.set(ref, {
        type: "application",
        "bom-ref": ref,
        name: app.name,
        properties: props({
          "swamp:kind": "app",
          "swamp:owner": ownerName,
          "swamp:source": SOURCE.bunLock,
          "swamp:problems": app.problems && app.problems.length > 0
            ? [...app.problems].sort().join("; ")
            : null,
        }),
      });
      link(owner, ref);
      for (const p of app.packages) addLibrary(ref, p, SOURCE.bunLock);
    }
  };
  const inventoryProps = (inv: PackageInventory) => ({
    "swamp:completeness": inv.completeness,
    "swamp:unrecognised": inv.unrecognised ? String(inv.unrecognised) : null,
    "swamp:unversioned": inv.unversioned && inv.unversioned.length > 0
      ? [...inv.unversioned].sort().join(", ")
      : null,
    "swamp:otherCode": inv.otherCode && inv.otherCode.length > 0
      ? [...inv.otherCode].sort().join(", ")
      : null,
  });

  components.set(REF.swamp, {
    type: "application",
    "bom-ref": REF.swamp,
    name: "swamp",
    version: input.swampVersion,
    purl: swampPurl(input.swampVersion),
    licenses: licenses("AGPL-3.0-or-later"),
    properties: props({ "swamp:source": SOURCE.binary }),
  });
  link(REF.root, REF.swamp);
  components.set(REF.deno, {
    type: "framework",
    "bom-ref": REF.deno,
    name: "deno",
    version: input.denoVersion,
    cpe: denoCpe(input.denoVersion),
    purl: denoPurl(input.denoVersion),
    licenses: licenses("MIT"),
    properties: props({ "swamp:source": SOURCE.binary }),
  });
  link(REF.root, REF.deno);
  components.set(REF.os, {
    type: "operating-system",
    "bom-ref": REF.os,
    name: m.osName ?? m.os,
    ...(m.osVersion ? { version: m.osVersion } : {}),
    ...(machineDescription(m) ? { description: machineDescription(m) } : {}),
    properties: props({
      "swamp:source": SOURCE.machine,
      "swamp:kernel": m.kernel,
      "swamp:platform": m.os,
    }),
  });
  link(REF.root, REF.os);

  for (const ext of input.inventory.extensions) {
    const ref = extensionRef(ext.name, ext.version);
    components.set(ref, {
      type: "application",
      "bom-ref": ref,
      name: ext.name,
      version: ext.version,
      purl: ref,
      ...(ext.license ? { licenses: licenses(ext.license) } : {}),
      properties: props({
        "swamp:kind": "extension",
        "swamp:source": SOURCE.bundle,
        ...inventoryProps(ext.packages),
      }),
    });
    link(REF.root, ref);
    for (const p of ext.packages.packages) addLibrary(ref, p, SOURCE.bundle);
    addApps(ref, ext.name, ext.packages.apps);
  }

  const local = input.inventory.local;
  if (
    local !== null &&
    (local.packages.length > 0 || (local.apps?.length ?? 0) > 0)
  ) {
    components.set(REF.local, {
      type: "application",
      "bom-ref": REF.local,
      name: "local",
      description: "this repository's own extension code",
      properties: props({
        "swamp:kind": "local",
        "swamp:source": SOURCE.installed,
        ...inventoryProps(local),
      }),
    });
    link(REF.root, REF.local);
    for (const p of local.packages) addLibrary(REF.local, p, SOURCE.installed);
    addApps(REF.local, "local", local.apps);
  }

  for (const lib of libraries.values()) {
    components.set(lib.purl, {
      type: "library",
      "bom-ref": lib.purl,
      name: lib.name,
      version: lib.version,
      purl: lib.purl,
      properties: props({
        "swamp:registry": lib.registry,
        "swamp:direct": String(lib.direct),
        "swamp:locked": lib.locked === undefined ? null : String(lib.locked),
        "swamp:source": [...lib.sources].sort().join(", "),
      }),
    });
  }

  const extensionCount = input.inventory.extensions.length;
  const root: CdxComponent = {
    type: "platform",
    "bom-ref": REF.root,
    name: "swamp serve instance",
    ...(m.instanceId ? { version: m.instanceId } : {}),
    properties: props({
      "swamp:instanceId": m.instanceId,
      "swamp:os": m.os,
      "swamp:osName": m.osName,
      "swamp:osVersion": m.osVersion,
      "swamp:kernel": m.kernel,
      "swamp:arch": m.arch,
      "swamp:cpuCount": m.cpuCount === null ? null : String(m.cpuCount),
      "swamp:memoryBytes": m.memoryBytes === null
        ? null
        : String(m.memoryBytes),
      "swamp:runtime": m.runtime,
      "swamp:extensions": String(extensionCount),
      "swamp:completeness": worstCompleteness(input.inventory),
    }),
  };

  const sortedComponents = [...components.values()].sort((a, b) =>
    compareStrings(a["bom-ref"], b["bom-ref"])
  );
  const dependencies: CdxDependency[] = [REF.root, ...components.keys()]
    .sort(compareStrings)
    .map((ref) => ({
      ref,
      dependsOn: [...(deps.get(ref) ?? [])].sort(compareStrings),
    }));

  return {
    bomFormat: "CycloneDX",
    specVersion: "1.6",
    version: 1,
    metadata: {
      lifecycles: [{ phase: "operations" }],
      tools: {
        components: [{
          type: "application",
          "bom-ref": `tool:${TOOL_NAME}`,
          name: TOOL_NAME,
          version: input.toolVersion,
        }],
      },
      component: root,
    },
    components: sortedComponents,
    dependencies,
  };
}

const COMPLETENESS_ORDER = [
  "complete",
  "versions-unknown",
  "modules-unrecognised",
  "no-module-comments",
  "bundle-unreadable",
  "bundle-missing",
  "not-installed",
];

function rank(value: string): number {
  const at = COMPLETENESS_ORDER.indexOf(value);
  return at === -1 ? COMPLETENESS_ORDER.length : at;
}

/** the worst completeness any inventory reports; an unknown value counts as worst */
export function worstCompleteness(inventory: Inventory): string {
  let worst = "complete";
  const all = [
    ...inventory.extensions.map((e) => e.packages.completeness),
    ...(inventory.local ? [inventory.local.completeness] : []),
  ];
  for (const c of all) if (rank(c) > rank(worst)) worst = c;
  return worst;
}
