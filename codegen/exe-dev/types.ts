// Shapes shared by the exe.dev schema fetcher and the generators.

/** How a flag's value is written on the command line. */
export type FlagKind = "bool" | "number" | "string" | "repeated" | "nonempty";

/** One `--flag` of a command. */
export interface FlagSpec {
  kind: FlagKind;
  description?: string;
  /** Allowed values, when the server restricts them */
  enum?: string[];
}

/** One command, such as `new` or `share add`. */
export interface CommandSpec {
  description?: string;
  usage?: string;
  flags: Record<string, FlagSpec>;
  /** Name of the published response type, or null when there is none */
  response: string | null;
}

/** A response type, reduced to what the generated Zod schemas need. */
export interface TypeSpec {
  type: "string" | "number" | "boolean" | "array" | "object" | "unknown";
  description?: string;
  nullable?: boolean;
  items?: TypeSpec;
  properties?: Record<string, TypeSpec>;
  additionalProperties?: TypeSpec;
}

/** The schema file: codegen/schemas/exe-dev.json. */
export interface ExeDevSchema {
  source: string;
  /** Commit of the SDK the schema was read from */
  revision?: string;
  commands: Record<string, CommandSpec>;
  /** Response types by name, with references already resolved */
  types: Record<string, TypeSpec>;
}
