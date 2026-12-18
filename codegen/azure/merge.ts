// Merges built models into one set per namespace (codegen/designs/azure.md
// §2, §2a): TypeSpec first, Swagger only for types TypeSpec doesn't declare,
// and deterministic rules for two types that map to one model name.

import type { AzureModel } from "./extensionModelGenerator.ts";
import { namespaceSlug } from "./naming.ts";

export type ModelSource = "typespec" | "swagger";

export class ModelMerger {
  /** namespace -> file name -> model */
  readonly byNamespace = new Map<string, Map<string, AzureModel>>();
  readonly skipped: { resource: string; reason: string }[] = [];
  readonly errors: string[] = [];
  private readonly typeSpecKeys = new Set<string>();
  /** Every namespace a model was built for, filtered or not. */
  readonly seen = new Set<string>();

  /**
   * @param filter namespaces to keep (null for all)
   * @param failedNamespaces namespaces whose TypeSpec project failed: Swagger
   *   must not stand in for their types, so existing models are kept instead
   */
  constructor(
    private readonly filter: Set<string> | null,
    private readonly failedNamespaces: Set<string>,
  ) {}

  add(built: AzureModel, source: ModelSource): void {
    this.seen.add(built.namespace);
    if (this.filter && !this.filter.has(built.namespace)) return;
    const k = built.key.toLowerCase();
    // Per variant: TypeSpec at one scope doesn't hide Swagger at another.
    const variant = `${k}#${built.fileName}`;
    if (source === "swagger") {
      if (this.typeSpecKeys.has(variant)) return;
      if (
        this.failedNamespaces.has(built.namespace) ||
        this.failedNamespaces.has(namespaceSlug(built.key.split("/")[0]))
      ) {
        this.skipped.push({
          resource: built.key,
          reason:
            "its namespace's TypeSpec failed this run; existing models are kept",
        });
        return;
      }
    } else {
      this.typeSpecKeys.add(variant);
    }
    const models = this.byNamespace.get(built.namespace) ??
      new Map<string, AzureModel>();
    this.byNamespace.set(built.namespace, models);
    const prev = models.get(built.fileName);
    const sameType = prev && prev.key.toLowerCase() === k;
    if (!prev || (sameType && built.knownVersions > prev.knownVersions)) {
      // Two projects can declare the same type (a service-group project and
      // its child); keep the one covering more API versions.
      models.set(built.fileName, built);
      return;
    }
    if (sameType) return;
    if (source === "swagger") {
      // Two spellings of one type (apiVersionSets vs api-version-sets,
      // networkTrace vs networkTraces). TypeSpec always wins; between Swagger
      // types, a stable one, then the newest, then the most versions.
      const [keep, drop] = outranks(built, prev)
        ? [built, prev]
        : [prev, built];
      models.set(built.fileName, keep);
      this.skipped.push({
        resource: drop.key,
        reason: `same model name as ${keep.key}`,
      });
      return;
    }
    if (prev.hasStable !== built.hasStable) {
      // A preview-only type renamed when it went stable (containerApps/
      // labelHistory -> labelHistories): the stable type keeps the name.
      const [keep, drop] = prev.hasStable ? [prev, built] : [built, prev];
      models.set(built.fileName, keep);
      this.skipped.push({
        resource: drop.key,
        reason: `preview-only predecessor of ${keep.key}`,
      });
      return;
    }
    this.errors.push(
      `name clash in ${built.namespace}: ${prev.key} and ${built.key} both map to ${built.fileName}`,
    );
  }
}

function outranks(a: AzureModel, b: AzureModel): boolean {
  const rank = (m: AzureModel) =>
    [m.report.source === "typespec" ? 1 : 0, m.hasStable ? 1 : 0] as const;
  const [ra, rb] = [rank(a), rank(b)];
  if (ra[0] !== rb[0]) return ra[0] > rb[0];
  if (ra[1] !== rb[1]) return ra[1] > rb[1];
  if (a.newestVersion !== b.newestVersion) {
    return a.newestVersion > b.newestVersion;
  }
  return a.knownVersions > b.knownVersions;
}
