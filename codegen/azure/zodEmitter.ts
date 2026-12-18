// IR types -> Zod source code for Azure models.
//
// Variants of every model:
//   "in"     – desired state (global arguments): fields the API accepts on
//              create or update (Create/Update visibility); required-ness
//              preserved.
//   "out"    – stored state as ARM returns it: every field optional, unknown
//              fields kept (z.looseObject) so newer API versions round-trip.
//   "create" – the PUT request body (Create or Update visibility, as
//              TypeSpec's HTTP rules give a PUT), "update" the PATCH request
//              body (Update visibility): built from the global arguments by
//              parsing them with this schema, so each body carries exactly the
//              fields it takes, at every depth. Polymorphic models are unions
//              of their subtypes.
// Fields marked @secret carry `.meta({ sensitive: true })` in both, so swamp
// stores them in a vault. Recursive models are referenced through z.lazy, and
// a file with any recursion gives every schema an explicit z.ZodType so the
// TypeScript compiler doesn't try to infer arbitrarily deep types.

import type { IrModel, IrParam, IrProp, IrType, IrTypeRef } from "./ir.ts";

export type Variant = "in" | "out" | "create" | "update";

const SUFFIX: Record<Variant, string> = {
  in: "Input",
  out: "",
  create: "Create",
  update: "Update",
};

/** True when the field belongs in this variant. */
export function visibleIn(
  p: IrProp,
  variant: Variant,
  root = false,
): boolean {
  // An embedded child's key name is sent; the root's comes from the URL.
  if (p.key && !root && variant !== "out") return true;
  switch (variant) {
    case "in":
      return isWritable(p);
    // A PUT creates or replaces, so it carries Create and Update fields
    // (TypeSpec's HTTP rule for PUT); a PATCH carries Update fields only.
    case "create":
      return p.visibility.includes("Create") || p.visibility.includes("Update");
    case "update":
      return p.visibility.includes("Update");
    default:
      return true;
  }
}

const isBody = (v: Variant) => v === "create" || v === "update";

interface Decl {
  name: string;
  body: string;
  /** Body schemas are always typed z.ZodType: inferring them can run too deep. */
  typed: boolean;
}

const q = (s: string) => JSON.stringify(s);

/**
 * A schema name usable as a TypeScript const: Swagger definition names can be
 * dotted or hyphenated (LiftrBase.OfferDetails, Microsoft.Common.Context).
 */
export function identifier(name: string): string {
  const id = name.split(/[^A-Za-z0-9_$]+/).filter(Boolean)
    .map((p) => p[0].toUpperCase() + p.slice(1)).join("");
  if (!/^[A-Za-z_$]/.test(id)) return `Schema${id}`;
  // A spec model named like a JavaScript global (Stream Analytics' Function)
  // would shadow it, and the registry's safety scan reads `Function` as code
  // construction.
  return JS_GLOBALS.has(id) ? `${id}Schema` : id;
}

const JS_GLOBALS = new Set([
  "Array",
  "ArrayBuffer",
  "BigInt",
  "Boolean",
  "DataView",
  "Date",
  "Deno",
  "Error",
  "Function",
  "Infinity",
  "Intl",
  "JSON",
  "Map",
  "Math",
  "NaN",
  "Number",
  "Object",
  "Promise",
  "Proxy",
  "Reflect",
  "RegExp",
  "Set",
  "String",
  "Symbol",
  "URL",
  "WeakMap",
  "WeakRef",
  "WeakSet",
]);

/**
 * Field names that hold credentials even when the spec doesn't mark them
 * secret. Explicit names only: a generic "token" would also match paging and
 * continuation tokens.
 */
export const CREDENTIAL_NAME =
  /(accesssas|sasuri|sasurl|sastoken|password|connectionstring|primarykey|secondarykey|accesskey|sharedkey|clientsecret|secret|kubeconfig)s?$/i;

/**
 * Result fields that are bearer URLs in practice (boot-diagnostics
 * screenshot and serial-log blobs carry SAS signatures). Applied to action
 * results only, so ordinary input URIs aren't forced into a vault.
 */
const RESULT_CREDENTIAL_NAME = /bloburis?$/i;

export function isWritable(p: IrProp): boolean {
  return !!p.key || p.visibility.includes("Create") ||
    p.visibility.includes("Update");
}

export class ZodEmitter {
  private readonly decls: Decl[] = [];
  private readonly names = new Map<string, string>(); // `${variant}:${id}` -> const
  private readonly used = new Set<string>();
  private readonly inProgress = new Set<string>();
  private readonly lazyTargets = new Set<string>();
  secretFields = 0;
  polymorphicModels = 0;
  /** True once a body schema drops excluded keys from an open model. */
  usesDropKeys = false;

  constructor(private readonly types: Record<IrTypeRef, IrType>) {}

  get(id: IrTypeRef): IrType {
    const t = this.types[id];
    if (!t) throw new Error(`IR type ${id} not found`);
    return t;
  }

  model(id: IrTypeRef): IrModel | null {
    const t = this.get(id);
    return t.kind === "model" ? t : null;
  }

  /**
   * Reference to the named schema for a model, emitting it on first use.
   * `literal` pins a subtype's discriminator to its value (body variants).
   */
  ref(id: IrTypeRef, variant: Variant, literal?: [string, string]): string {
    const key = `${variant}:${id}${literal ? `@${literal[1]}` : ""}`;
    const known = this.names.get(key);
    if (known) {
      if (this.inProgress.has(known)) {
        this.lazyTargets.add(known);
        return `z.lazy(() => ${known})`;
      }
      return known;
    }
    const m = this.model(id)!;
    const base = identifier(m.name || "Anonymous") + SUFFIX[variant];
    let name = base;
    for (let i = 2; this.used.has(name); i++) name = `${base}${i}`;
    this.used.add(name);
    this.names.set(key, name);
    this.inProgress.add(name);
    const body = isBody(variant) && m.discriminator && !literal
      ? this.union(m, variant, false)
      : this.object(m, variant, false, literal);
    this.inProgress.delete(name);
    this.decls.push({ name, body, typed: isBody(variant) });
    return name;
  }

  /**
   * A request body's root schema: a plain object (unknown keys dropped, since
   * it is parsed from every global argument), or for a polymorphic model a
   * union of its subtypes. `omit` names identity arguments the body leaves out.
   */
  body(id: IrTypeRef, variant: "create" | "update", omit: Set<string>): string {
    const m = this.model(id);
    if (!m) return this.type(id, variant);
    return m.discriminator
      ? this.union(m, variant, true, omit)
      : this.object(m, variant, true, undefined, omit);
  }

  /**
   * A polymorphic model in a body: each known subtype with its discriminator
   * pinned, then the base model for values no subtype matches.
   */
  private union(
    m: IrModel,
    variant: Variant,
    root: boolean,
    omit?: Set<string>,
  ): string {
    const d = m.discriminator!;
    const options = Object.entries(d.subtypes).map(([value, sub]) =>
      root
        ? this.object(
          this.model(sub)!,
          variant,
          true,
          [d.property, value],
          omit,
        )
        : this.ref(sub, variant, [d.property, value])
    );
    options.push(this.object(m, variant, root, undefined, omit));
    return `z.union([\n${options.map((o) => `  ${o},`).join("\n")}\n])`;
  }

  object(
    m: IrModel,
    variant: Variant,
    root = false,
    literal?: [string, string],
    omit?: Set<string>,
  ): string {
    if (m.polymorphic && !isBody(variant)) this.polymorphicModels++;
    const fields: string[] = [];
    const excluded: string[] = [];
    for (const p of m.props) {
      if (omit?.has(p.name)) continue;
      if (literal && p.name === literal[0]) {
        fields.push(`  ${q(p.name)}: z.literal(${q(literal[1])}),`);
        continue;
      }
      if (!visibleIn(p, variant, root)) {
        excluded.push(p.name);
        continue;
      }
      fields.push(
        isBody(variant)
          ? `  ${q(p.name)}: ${this.type(p.type, variant)}.nullish(),`
          : `  ${q(p.name)}: ${this.prop(p, variant, variant === "out")},`,
      );
    }
    if (isBody(variant)) {
      const body = fields.length ? `{\n${fields.join("\n")}\n}` : "{}";
      // The root is parsed from all global arguments: only its own fields.
      // A nested open model keeps keys it doesn't name (extra properties, an
      // unknown subtype's fields) but never a known field of another variant.
      const open = !root &&
        (m.additionalProperties || (m.polymorphic && !m.discriminator));
      if (!open) return `z.object(${body})`;
      if (!excluded.length) return `z.looseObject(${body})`;
      this.usesDropKeys = true;
      return `z.preprocess(dropKeys(${
        JSON.stringify(excluded)
      }), z.looseObject(${body}))`;
    }
    // Inputs drop unknown keys, except where the spec allows more than the
    // modelled fields: subtypes of a polymorphic model, additional properties.
    const ctor = variant === "in" && !m.polymorphic && !m.additionalProperties
      ? "z.object"
      : "z.looseObject";
    return fields.length
      ? `${ctor}({\n${fields.join("\n")}\n})`
      : `${ctor}({})`;
  }

  /** Field expression with description, sensitivity and optionality. */
  prop(p: IrProp, variant: Variant, optional: boolean): string {
    return this.decorate(p, this.type(p.type, variant), variant, optional);
  }

  /**
   * One input schema accepting the writable fields of several models: a
   * property the PUT and PATCH bodies, or a polymorphic body's subtypes, carry
   * with different models (storage account `properties`, each Kusto data
   * connection's `properties`). Each request body keeps only its own fields.
   */
  merged(ids: IrTypeRef[], seen = new Set<string>()): string {
    // A polymorphic model contributes its subtypes' fields too: merged with a
    // PATCH model, the PUT's subtype fields must not be stripped.
    const unique = [
      ...new Set(ids.flatMap((id) => {
        const m = this.types[id];
        return m?.kind === "model" && m.discriminator
          ? [id, ...Object.values(m.discriminator.subtypes)]
          : [id];
      })),
    ];
    const models = unique.map((id) => this.model(id));
    const key = unique.join("|");
    if (unique.length === 1 || seen.has(key)) {
      return this.type(unique[0], "in");
    }
    if (models.some((m) => !m)) {
      // Not all models: a discriminator that is a string on the base and a
      // literal on each subtype ("GitHub", "AzureDevOps") accepts any of them.
      const alts = [...new Set(unique.map((id) => this.type(id, "in")))];
      return alts.length === 1 ? alts[0] : `z.union([${alts.join(", ")}])`;
    }
    const next = new Set(seen).add(key);
    const byName = new Map<string, IrProp[]>();
    for (const m of models) {
      for (const p of m!.props.filter(isWritable)) {
        byName.set(p.name, [...(byName.get(p.name) ?? []), p]);
      }
    }
    const fields = [...byName].map(([n, ps]) =>
      `  ${q(n)}: ${
        this.decorate(
          ps[0],
          this.merged(ps.map((p) => p.type), next),
          "in",
          true,
        )
      },`
    );
    const open = models.some((m) => m!.polymorphic || m!.additionalProperties);
    return `${open ? "z.looseObject" : "z.object"}({\n${fields.join("\n")}\n})`;
  }

  /** Sensitivity, description and optionality for a field expression. */
  decorate(
    p: IrProp,
    expr: string,
    variant: Variant,
    optional: boolean,
  ): string {
    let z = expr;
    const t = this.types[p.type];
    const credentialString = t?.kind === "scalar" && t.scalar === "string" &&
      CREDENTIAL_NAME.test(p.name);
    if (p.secret || credentialString) {
      z += ".meta({ sensitive: true })";
      this.secretFields++;
    }
    const parts: string[] = [];
    if (p.doc) parts.push(p.doc);
    const known = this.knownValues(p.type);
    if (variant === "in" && known) parts.push(`Known values: ${known}.`);
    if (
      variant === "in" && p.visibility.includes("Create") &&
      !p.visibility.includes("Update")
    ) {
      parts.push("Set at create; cannot change.");
    }
    if (parts.length) z += `.describe(${q(parts.join(" "))})`;
    // ARM uses null both ways: a PATCH clears a field with it, and responses
    // carry it for unset fields.
    // A key name is optional: a reference to an existing child gives its id.
    if (optional || p.optional || p.key) z += ".nullish()";
    return z;
  }

  param(p: IrParam, optional: boolean): string {
    let z = this.type(p.type, "in");
    if (p.secret) z += ".meta({ sensitive: true })";
    const parts: string[] = [];
    if (p.doc) parts.push(p.doc);
    const known = this.knownValues(p.type);
    if (known) parts.push(`Known values: ${known}.`);
    if (parts.length) z += `.describe(${q(parts.join(" "))})`;
    return optional ? `${z}.optional()` : z;
  }

  private knownValues(id: IrTypeRef): string | null {
    const t = this.get(id);
    return t.kind === "enum" && t.open && t.values.length
      ? t.values.join(", ")
      : null;
  }

  type(id: IrTypeRef, variant: Variant): string {
    const t = this.get(id);
    switch (t.kind) {
      case "scalar":
        switch (t.scalar) {
          case "integer":
            return "z.number().int()";
          case "number":
            return "z.number()";
          case "boolean":
            return "z.boolean()";
          case "null":
            return "z.null()";
          case "unknown":
            return "z.unknown()";
          default:
            return "z.string()";
        }
      case "literal":
        return `z.literal(${JSON.stringify(t.value)})`;
      case "enum": {
        if (t.values.some((v) => typeof v !== "string")) return "z.number()";
        // Closed enums are checked on input; stored state accepts any string
        // so a value added by a newer API version doesn't fail validation.
        return variant === "in" && !t.open && t.values.length
          ? `z.enum(${JSON.stringify(t.values)})`
          : "z.string()";
      }
      case "array":
        return `z.array(${this.type(t.items, variant)})`;
      case "record":
        // A null value removes the entry (userAssignedIdentities: { id: null }).
        return `z.record(z.string(), ${
          this.type(t.values, variant)
        }.nullable())`;
      case "union": {
        const nonNull = t.variants.filter((v) => {
          const vt = this.get(v);
          return !(vt.kind === "scalar" && vt.scalar === "null");
        });
        const nullable = nonNull.length !== t.variants.length;
        const inner = nonNull.length === 1
          ? this.type(nonNull[0], variant)
          : `z.union([${
            nonNull.map((v) => this.type(v, variant)).join(", ")
          }])`;
        return nullable ? `${inner}.nullable()` : inner;
      }
      case "model":
        if (t.name) return this.ref(id, variant);
        return isBody(variant) && t.discriminator
          ? this.union(t, variant, false)
          : this.object(t, variant);
    }
  }

  /**
   * True if any field reachable from this type is @secret, or is named like a
   * credential (accessSAS, connectionString, password, primaryKey, ...):
   * specs often leave those unmarked.
   */
  hasSecretField(id: IrTypeRef): boolean {
    return this.hasSecret(id) || this.hasSecretName(id);
  }

  private hasSecretName(id: IrTypeRef, seen = new Set<IrTypeRef>()): boolean {
    if (seen.has(id)) return false;
    seen.add(id);
    const t = this.get(id);
    switch (t.kind) {
      case "model":
        return t.props.some((p) =>
          CREDENTIAL_NAME.test(p.name) || RESULT_CREDENTIAL_NAME.test(p.name) ||
          this.hasSecretName(p.type, seen)
        );
      case "array":
        return this.hasSecretName(t.items, seen);
      case "record":
        return this.hasSecretName(t.values, seen);
      case "union":
        return t.variants.some((v) => this.hasSecretName(v, seen));
      default:
        return false;
    }
  }

  /** True if any field reachable from this type is @secret. */
  hasSecret(id: IrTypeRef, seen = new Set<IrTypeRef>()): boolean {
    if (seen.has(id)) return false;
    seen.add(id);
    const t = this.get(id);
    switch (t.kind) {
      case "model":
        return t.props.some((p) => p.secret || this.hasSecret(p.type, seen));
      case "array":
        return this.hasSecret(t.items, seen);
      case "record":
        return this.hasSecret(t.values, seen);
      case "union":
        return t.variants.some((v) => this.hasSecret(v, seen));
      default:
        return false;
    }
  }

  /** Emitted schema declarations, in dependency order. */
  render(): string {
    const annotate = this.lazyTargets.size > 0;
    return this.decls.map((d) =>
      annotate || d.typed
        ? `const ${d.name}: z.ZodType = ${d.body};`
        : `const ${d.name} = ${d.body};`
    ).join("\n\n");
  }
}

/**
 * Writable body field paths with the API version each was added in (and
 * removed in), as recorded by TypeSpec. Arrays are marked with [].
 */
export function writableFieldPaths(
  types: Record<IrTypeRef, IrType>,
  modelId: IrTypeRef,
  /** Mark open models (polymorphic, additional properties) as `<path>.*`. */
  openMarkers = false,
  /** Only fields an update may set (Update visibility), not create-only ones. */
  updateOnly = false,
): [path: string, added: string | null, removed: string | null][] {
  const out: [string, string | null, string | null][] = [];
  const walk = (id: IrTypeRef, prefix: string, seen: Set<IrTypeRef>) => {
    const m = types[id];
    if (!m || m.kind !== "model" || seen.has(id)) return;
    if (openMarkers && prefix && (m.polymorphic || m.additionalProperties)) {
      out.push([`${prefix}.*`, null, null]);
    }
    if (prefix.split(".").length > 8) return;
    const next = new Set(seen).add(id);
    for (const p of m.props) {
      if (updateOnly ? !p.visibility.includes("Update") : !isWritable(p)) {
        continue;
      }
      const path = prefix ? `${prefix}.${p.name}` : p.name;
      out.push([path, p.added ?? null, p.removed ?? null]);
      let target = p.type;
      let arr = "";
      const t = types[target];
      if (t?.kind === "array") {
        target = t.items;
        arr = "[]";
      }
      walk(target, path + arr, next);
    }
  };
  walk(modelId, "", new Set());
  return out;
}
