// Reads a shared CycloneDX document into what the views show. A share is
// untrusted data from a member: every field is checked for its type here and
// anything malformed is left out, never thrown on.

export interface ComponentRow {
  readonly ref: string;
  readonly type: string;
  /** extension, app, local, library, or the CycloneDX type */
  readonly kind: string;
  readonly name: string;
  readonly version: string | null;
  readonly purl: string | null;
  readonly licenses: readonly string[];
  /** display names of what depends on it; "this instance" for the root */
  readonly introducedBy: readonly string[];
  readonly readFrom: string | null;
  readonly direct: boolean | null;
  readonly completeness: string | null;
}

export interface MachineSummary {
  readonly instanceId: string | null;
  readonly os: string | null;
  readonly osName: string | null;
  readonly osVersion: string | null;
  readonly kernel: string | null;
  readonly arch: string | null;
  readonly cpuCount: number | null;
  readonly memoryBytes: number | null;
  readonly runtime: string | null;
  /** worst inventory completeness */
  readonly completeness: string | null;
  /** a prototype collector's document recording a failed inventory; its reason is never shown */
  readonly inventoryIncomplete: boolean;
}

export interface ParsedSbom {
  readonly specVersion: string | null;
  readonly tool: string | null;
  readonly machine: MachineSummary;
  readonly osDescription: string | null;
  readonly swampVersion: string | null;
  readonly denoVersion: string | null;
  readonly extensionCount: number;
  readonly components: readonly ComponentRow[];
}

export const ROOT_LABEL = "this instance";

const LEGACY_INVENTORY_ERROR = "swamp:inventoryError";

type Json = Record<string, unknown>;

function isRecord(value: unknown): value is Json {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function str(value: unknown): string | null {
  return typeof value === "string" && value !== "" ? value : null;
}

function list(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [];
}

function properties(component: Json): Map<string, string> {
  const out = new Map<string, string>();
  for (const p of list(component.properties)) {
    if (!isRecord(p)) continue;
    const name = str(p.name);
    const value = typeof p.value === "string" ? p.value : null;
    if (name !== null && value !== null) out.set(name, value);
  }
  return out;
}

function licenses(component: Json): string[] {
  const out: string[] = [];
  for (const entry of list(component.licenses)) {
    if (!isRecord(entry)) continue;
    if (isRecord(entry.license)) {
      const id = str(entry.license.id) ?? str(entry.license.name);
      if (id !== null) out.push(id);
    } else {
      const expr = str(entry.expression);
      if (expr !== null) out.push(expr);
    }
  }
  return out;
}

function num(value: string | undefined): number | null {
  if (value === undefined) return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

function displayName(c: Json): string {
  const name = str(c.name) ?? str(c["bom-ref"]) ?? "?";
  const version = str(c.version);
  return version === null ? name : `${name}@${version}`;
}

export function parseSbom(document: unknown): ParsedSbom | null {
  if (!isRecord(document) || document.bomFormat !== "CycloneDX") return null;
  const metadata = isRecord(document.metadata) ? document.metadata : {};
  const root = isRecord(metadata.component) ? metadata.component : {};
  const rootRef = str(root["bom-ref"]);
  const rootProps = properties(root);
  const tools = isRecord(metadata.tools) ? list(metadata.tools.components) : [];
  const tool = tools.find(isRecord);

  const raw = list(document.components).filter(isRecord);
  const byRef = new Map<string, Json>();
  for (const c of raw) {
    const ref = str(c["bom-ref"]);
    if (ref !== null) byRef.set(ref, c);
  }
  const introducers = new Map<string, Set<string>>();
  for (const d of list(document.dependencies)) {
    if (!isRecord(d)) continue;
    const from = str(d.ref);
    if (from === null) continue;
    const label = from === rootRef
      ? ROOT_LABEL
      : byRef.has(from)
      ? displayName(byRef.get(from)!)
      : from;
    for (const to of list(d.dependsOn)) {
      const ref = str(to);
      if (ref === null) continue;
      let set = introducers.get(ref);
      if (set === undefined) introducers.set(ref, set = new Set());
      set.add(label);
    }
  }

  const components: ComponentRow[] = [];
  let swampVersion: string | null = null;
  let denoVersion: string | null = null;
  let osDescription: string | null = null;
  let extensionCount = 0;
  for (const c of raw) {
    const ref = str(c["bom-ref"]) ?? displayName(c);
    const props = properties(c);
    const type = str(c.type) ?? "library";
    const kind = props.get("swamp:kind") ?? type;
    const row: ComponentRow = {
      ref,
      type,
      kind,
      name: str(c.name) ?? ref,
      version: str(c.version),
      purl: str(c.purl),
      licenses: licenses(c),
      introducedBy: [...(introducers.get(ref) ?? [])].sort(),
      readFrom: props.get("swamp:source") ?? null,
      direct: props.has("swamp:direct")
        ? props.get("swamp:direct") === "true"
        : null,
      completeness: props.get("swamp:completeness") ?? null,
    };
    components.push(row);
    if (row.name === "swamp" && kind === "application" && ref === "swamp") {
      swampVersion = row.version;
    }
    if (ref === "deno") denoVersion = row.version;
    if (type === "operating-system") osDescription = str(c.description);
    if (kind === "extension") extensionCount++;
  }
  components.sort(compareRows);

  return {
    specVersion: str(document.specVersion),
    tool: tool ? displayName(tool) : null,
    machine: {
      instanceId: rootProps.get("swamp:instanceId") ?? null,
      os: rootProps.get("swamp:os") ?? null,
      osName: rootProps.get("swamp:osName") ?? null,
      osVersion: rootProps.get("swamp:osVersion") ?? null,
      kernel: rootProps.get("swamp:kernel") ?? null,
      arch: rootProps.get("swamp:arch") ?? null,
      cpuCount: num(rootProps.get("swamp:cpuCount")),
      memoryBytes: num(rootProps.get("swamp:memoryBytes")),
      runtime: rootProps.get("swamp:runtime") ?? null,
      completeness: rootProps.get("swamp:completeness") ?? null,
      inventoryIncomplete: rootProps.has(LEGACY_INVENTORY_ERROR),
    },
    osDescription,
    swampVersion,
    denoVersion,
    extensionCount,
    components,
  };
}

const KIND_ORDER = [
  "application",
  "framework",
  "operating-system",
  "extension",
  "local",
  "app",
  "library",
];

function kindRank(kind: string): number {
  const at = KIND_ORDER.indexOf(kind);
  return at === -1 ? KIND_ORDER.length : at;
}

function compareRows(a: ComponentRow, b: ComponentRow): number {
  return kindRank(a.kind) - kindRank(b.kind) ||
    a.name.localeCompare(b.name) ||
    compareVersions(b.version, a.version);
}

/** numeric where both parts are numbers; newer sorts greater */
export function compareVersions(a: string | null, b: string | null): number {
  if (a === b) return 0;
  if (a === null) return -1;
  if (b === null) return 1;
  const pa = a.replace(/^v/, "").split(/[.\-+]/);
  const pb = b.replace(/^v/, "").split(/[.\-+]/);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const x = pa[i];
    const y = pb[i];
    if (x === undefined) return -1;
    if (y === undefined) return 1;
    const nx = /^\d+$/.test(x) ? Number(x) : null;
    const ny = /^\d+$/.test(y) ? Number(y) : null;
    if (nx !== null && ny !== null) {
      if (nx !== ny) return nx - ny;
    } else if (x !== y) return x < y ? -1 : 1;
  }
  return 0;
}

export function componentMatches(row: ComponentRow, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (q === "") return false;
  if (q.startsWith("pkg:")) {
    return row.purl !== null && row.purl.toLowerCase().startsWith(q);
  }
  return row.name.toLowerCase().includes(q) ||
    (row.purl !== null && row.purl.toLowerCase().includes(q));
}

/** a copy for export, stamped with when the hub received it */
export function stampedDocument(
  document: unknown,
  receivedAt: string | null,
): unknown {
  if (!isRecord(document)) return document;
  const copy = structuredClone(document);
  if (receivedAt === null) return copy;
  const { timestamp: _replaced, ...rest } = isRecord(copy.metadata)
    ? copy.metadata
    : {};
  copy.metadata = { timestamp: receivedAt, ...rest };
  return copy;
}

/**
 * The exported document: stamped, its root named after the member (its version
 * is the instance id already), and a prototype's inventory error left out.
 */
export function exportDocument(
  document: unknown,
  memberName: string,
  receivedAt: string | null,
): unknown {
  const copy = stampedDocument(document, receivedAt);
  if (!isRecord(copy) || !isRecord(copy.metadata)) return copy;
  const root = copy.metadata.component;
  if (!isRecord(root)) return copy;
  if (memberName !== "") root.name = memberName;
  if (Array.isArray(root.properties)) {
    root.properties = root.properties.filter((p) =>
      !isRecord(p) || p.name !== LEGACY_INVENTORY_ERROR
    );
  }
  return copy;
}
