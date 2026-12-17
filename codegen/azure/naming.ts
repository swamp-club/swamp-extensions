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
export function modelFileName(slug: string): string {
  return `${slug.replace(/-/g, "_")}.ts`;
}

export function lowerFirst(s: string): string {
  return s ? s[0].toLowerCase() + s.slice(1) : s;
}

export function upperFirst(s: string): string {
  return s ? s[0].toUpperCase() + s.slice(1) : s;
}
