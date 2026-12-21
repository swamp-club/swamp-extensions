// Intermediate representation written by codegen/azure/typespec/extract.ts and
// read by the Azure pipeline. One IrProject per compiled TypeSpec project.
//
// The extractor runs in its own Deno project (Node-style module resolution, see
// typespec/deno.json) because the TypeSpec compiler loads its libraries at run
// time; everything after extraction works on this plain JSON.

/** Key into IrProject.types. Deterministic for a given project. */
export type IrTypeRef = string;

export type IrScalar =
  | "string"
  | "integer"
  | "number"
  | "boolean"
  | "unknown"
  | "null";

export type IrType =
  | { kind: "scalar"; scalar: IrScalar }
  | { kind: "literal"; value: string | number | boolean }
  /** `open` is an extensible enum: any string is accepted, `values` are known values. */
  | { kind: "enum"; values: (string | number)[]; open: boolean }
  | { kind: "array"; items: IrTypeRef }
  | { kind: "record"; values: IrTypeRef }
  | { kind: "union"; variants: IrTypeRef[] }
  | IrModel;

export interface IrModel {
  kind: "model";
  /** Short TypeSpec name; empty for anonymous models. */
  name: string;
  /** Own and inherited properties, base first. */
  props: IrProp[];
  /** True when the model has a discriminator, or derives from one that has. */
  polymorphic: boolean;
  /**
   * On the model that declares the discriminator: its property and every
   * known subtype (at any depth) by discriminator value.
   */
  discriminator?: { property: string; subtypes: Record<string, IrTypeRef> };
  /** True when the model also accepts properties it doesn't name. */
  additionalProperties?: boolean;
}

/** TypeSpec lifecycle visibility: Read, Create, Update, Delete, Query. */
export type IrVisibility = "Read" | "Create" | "Update" | "Delete" | "Query";

export interface IrProp {
  name: string;
  type: IrTypeRef;
  optional: boolean;
  doc?: string;
  visibility: IrVisibility[];
  secret: boolean;
  /**
   * The resource's key (TypeSpec @key, its `name`): read-only as a field
   * because it comes from the URL, but sent when the resource is embedded in
   * its parent's body (a load balancer's frontendIPConfigurations[].name).
   */
  key?: boolean;
  /** API version the property was added in, inside the TypeSpec range. */
  added?: string;
  /** API version the property was removed in, inside the TypeSpec range. */
  removed?: string;
}

export interface IrParam {
  name: string;
  type: IrTypeRef;
  optional: boolean;
  doc?: string;
  secret: boolean;
}

export type IrOperationKind =
  | "read"
  | "createOrUpdate"
  | "update"
  | "delete"
  | "list"
  | "action";

export interface IrOperation {
  /** TypeSpec operation name (the camelCase operationId suffix). */
  name: string;
  /** Interface / operation group the operation is declared in. */
  group: string;
  kind: IrOperationKind;
  verb: "GET" | "PUT" | "PATCH" | "DELETE" | "POST" | "HEAD";
  /** Path template, e.g. /subscriptions/{subscriptionId}/.../{vmName}/start */
  path: string;
  lro: boolean;
  /** Request headers the caller supplies (If-Match, ...). */
  headers?: IrParam[];
  /** Query parameters other than api-version. */
  query: IrParam[];
  /** Request body; `model` is true for a named object model. */
  body?: { type: IrTypeRef; model: boolean };
  /** Body of the first 2xx response that has one. */
  response?: IrTypeRef;
  /** TypeSpec API versions the operation exists in. */
  versions: string[];
  doc?: string;
}

export interface IrResource {
  provider: string;
  /** Resource type path segments, e.g. ["virtualMachines", "extensions"]. */
  types: string[];
  kind: string;
  singleton: boolean;
  instancePath: string;
  model: IrTypeRef;
  /** TypeSpec API versions the resource type exists in. */
  versions: string[];
  operations: IrOperation[];
  doc?: string;
  /**
   * A type segment that is a path parameter with known values (DNS record
   * sets: {recordType} is A, AAAA, CNAME, ...), by parameter name. The
   * pipeline makes one resource per value (expand.ts).
   */
  segmentValues?: Record<string, string[]>;
  /** The model's slug, when the naming rules would give a poor one (expand.ts). */
  slug?: string;
}

export interface IrProject {
  schemaVersion: 1;
  /** Entry file, relative to the specs repo's specification/ folder. */
  project: string;
  namespaceVersions: string[];
  resources: IrResource[];
  /**
   * Operations with no resource behind them (codegen/designs/azure.md §16):
   * name checks, a location's capabilities, tenant queries. For the provider
   * model.
   */
  providerOperations?: IrOperation[];
  /**
   * Operations below a resource that no resource claims (§17): lists,
   * actions and nested singletons, for the nearest modelled resource.
   */
  nestedOperations?: IrOperation[];
  types: Record<IrTypeRef, IrType>;
  warnings: string[];
  /** Set instead of resources when the project fails to compile. */
  compileError?: string;
}
