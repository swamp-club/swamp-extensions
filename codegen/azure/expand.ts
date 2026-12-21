// Resource types whose path spells a type segment as a parameter with known
// values (codegen/designs/azure.md §18): DNS record sets,
// dnsZones/{zoneName}/{recordType}/{relativeRecordSetName}, where recordType
// is A, AAAA, CNAME, ... ARM registers each value as its own resource type
// (dnsZones/A), so each becomes its own resource, and model:
// network-dns/dns-zone-a-record-set.

import type { IrProject } from "./ir.ts";
import { resourceSlug } from "./naming.ts";

type Resource = IrProject["resources"][number];

/** RecordSet -> record-set. */
const kebab = (s: string) =>
  s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").replace(
    /([A-Z])([A-Z][a-z])/g,
    "$1-$2",
  )
    .toLowerCase();

/** A slug for an expanded type, or undefined when the naming rules' is good. */
function slugOf(types: string[], at: number, what: string): string | undefined {
  if (at !== types.length - 1 || !what) return undefined;
  // An acronym (NS, DS) is not a plural: it keeps its last letter.
  const value = types[at];
  const slug = /^[A-Z0-9]+$/.test(value)
    ? [...(at ? [resourceSlug(types.slice(0, at))] : []), value.toLowerCase()]
      .join("-")
    : resourceSlug(types);
  const last = (x: string) => x.split("-").pop();
  return last(slug) === last(what) ? undefined : `${slug}-${what}`;
}

/**
 * One resource per value of each parameterised type segment with known
 * values; any other resource as it is. The value replaces the parameter in
 * the type, the instance path and every operation's path. The slug names the
 * value and the resource's model: dns-zone-a-record-set.
 */
export function expandSegmentValues(r: Resource, ir: IrProject): Resource[] {
  const entries = Object.entries(r.segmentValues ?? {});
  if (!entries.length) return [r];
  const [name, values] = entries[0];
  const param = `{${name}}`;
  const at = r.types.indexOf(param);
  if (at < 0) return [r];
  const model = ir.types[r.model];
  const what = model?.kind === "model" && model.name ? kebab(model.name) : "";
  const { segmentValues: _, ...rest } = r;
  const others = Object.fromEntries(entries.slice(1));
  return values.map((value) => {
    const fill = (p: string) => p.split(param).join(value);
    const types = r.types.map((t) => t === param ? value : t);
    const expanded: Resource = {
      ...rest,
      types,
      instancePath: fill(r.instancePath),
      operations: r.operations.map((o) => ({ ...o, path: fill(o.path) })),
      // The naming rules name it (domain-private-endpoint-connection,
      // trafficmanagerprofile-azure-endpoint); a value that ends the type and
      // says nothing of what it is (a record type: dns-zone-a) gets the
      // model's name too: dns-zone-a-record-set.
      ...(slugOf(types, at, what) ? { slug: slugOf(types, at, what) } : {}),
    };
    // Any further parameterised segment expands in turn.
    return Object.keys(others).length
      ? expandSegmentValues({ ...expanded, segmentValues: others }, ir)
      : [expanded];
  }).flat();
}
