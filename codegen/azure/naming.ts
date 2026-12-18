// Naming rules for Azure extensions and models (codegen/designs/azure.md §4).

/**
 * Microsoft.Compute -> compute; Microsoft.Compute.Admin -> compute-admin;
 * PaloAltoNetworks.Cloudngfw -> paloaltonetworks-cloudngfw
 */
export function namespaceSlug(provider: string): string {
  const p = provider.toLowerCase();
  return (p.startsWith("microsoft.") ? p.slice("microsoft.".length) : p)
    .replace(/\./g, "-");
}

export function kebab(s: string): string {
  return s
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Z])([A-Z][a-z])/g, "$1-$2")
    .toLowerCase();
}

/** Words that are already singular, or have no singular, in ARM type names. */
const UNCHANGED =
  /(^|-)(data|metadata|series|species|news|status|alias|analysis|access|address|process|bus|redis)$/;

/** Plural endings, most specific first; the first match wins. */
const SINGULAR_RULES: [RegExp, string][] = [
  [/(status|alias|bus)es$/, "$1"],
  [/(analy|diagno|synop|cri)ses$/, "$1sis"],
  [/(ca|ni)ches$/, "$1che"],
  [/ies$/, "y"],
  [/(ss|x|ch|sh|zz)es$/, "$1"],
  [/ss$/, "ss"],
  [/s$/, ""],
];

/**
 * Singular of the last word of a kebab-case name. Self-contained rather than
 * the shared `pluralize` instance: other pipelines add global rules to it, and
 * Azure names must not depend on which modules happen to be loaded.
 */
export function singular(s: string): string {
  if (UNCHANGED.test(s)) return s;
  for (const [pattern, replacement] of SINGULAR_RULES) {
    if (pattern.test(s)) return s.replace(pattern, replacement);
  }
  return s;
}

/**
 * The model name for an ARM resource type path: each segment singular and
 * kebab-case, joined. A segment drops the leading words it shares with its
 * parent when they are two words or more, so nested types don't repeat their
 * parent's prefix:
 *
 *   ["virtualMachines", "extensions"]          -> virtual-machine-extension
 *   ["regulatoryComplianceStandards",
 *    "regulatoryComplianceControls"]           -> regulatory-compliance-standard-control
 *
 * One-word prefixes are kept (managedEnvironments/managedCertificates must not
 * become a second "certificate"), and no segment is ever dropped (ProviderHub
 * nests resourcetypeRegistrations as distinct types). The name depends only
 * on the type's own path, so a type added upstream never renames another.
 */
export function resourceSlug(types: string[]): string {
  const out: string[] = [];
  for (let i = 0; i < types.length; i++) {
    let words = singular(kebab(types[i])).split("-");
    if (i > 0 && types[i].toLowerCase() !== types[i - 1].toLowerCase()) {
      const parent = singular(kebab(types[i - 1])).split("-");
      let k = 0;
      while (
        k < words.length - 1 && k < parent.length && words[k] === parent[k]
      ) k++;
      if (k >= 2) words = words.slice(k);
    }
    out.push(words.join("-"));
  }
  return out.join("-");
}

/** virtual-machine-extension -> virtual_machine_extension.ts */
/**
 * The extension a resource type is published in: its namespace slug, except
 * where one namespace is too big for one extension (the registry allows 150
 * files). Microsoft.Network is split by the spec folder it comes from (DNS,
 * private DNS, DNS resolver, Front Door and Traffic Manager are separate
 * services that share the namespace), and its networkManagers/* types
 * (Virtual Network Manager) are their own extension; so are Microsoft.Web's
 * sites/* and Microsoft.Sql's managedInstances/* (SQL Managed Instance).
 */
export function extensionSlug(
  provider: string,
  types: string[],
  folder: string | undefined,
): string {
  const ns = namespaceSlug(provider);
  const top = types[0]?.toLowerCase();
  if (ns === "network" && folder && folder !== "network") {
    return NETWORK_FOLDERS[folder] ?? ns;
  }
  if (ns === "network" && top === "networkmanagers") return "network-manager";
  if (ns === "web" && top === "sites") return "web-site";
  if (ns === "sql" && top === "managedinstances") {
    return "sql-managed-instance";
  }
  return ns;
}

const NETWORK_FOLDERS: Record<string, string> = {
  dns: "network-dns",
  privatedns: "network-dns",
  dnsresolver: "network-dns-resolver",
  frontdoor: "network-front-door",
  trafficmanager: "network-traffic-manager",
};

/** Longest model file name kept as is (the archive format caps a name at 100 bytes). */
const MAX_FILE_NAME = 80;

/**
 * The model file: the snake_case slug. A name over MAX_FILE_NAME (deep
 * ProviderHub and RecoveryServices types) is cut and given a short hash of
 * the whole slug, so it stays unique and stable; the model type is unchanged.
 */
export function modelFileName(slug: string): string {
  const name = slug.replace(/-/g, "_");
  if (name.length + 3 <= MAX_FILE_NAME) return `${name}.ts`;
  return `${name.slice(0, MAX_FILE_NAME - 3 - 9)}_${fnv1a(slug)}.ts`;
}

/** 8 hex digits of the 32-bit FNV-1a hash: stable across runs and platforms. */
function fnv1a(s: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, "0");
}

export function lowerFirst(s: string): string {
  return s ? s[0].toLowerCase() + s.slice(1) : s;
}

export function upperFirst(s: string): string {
  return s ? s[0].toUpperCase() + s.slice(1) : s;
}
