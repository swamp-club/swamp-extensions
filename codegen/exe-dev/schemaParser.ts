// Reads exe.dev's command and response schema out of the source of their
// official TypeScript SDK. exe.dev publishes no OpenAPI spec; the SDK's
// commands.gen.ts and types.ts are generated from the server's own command
// tree, so they are the closest thing to one. See codegen/designs/exe-dev.md.

import ts from "typescript";
import type {
  CommandSpec,
  ExeDevSchema,
  FlagKind,
  FlagSpec,
  TypeSpec,
} from "./types.ts";

const FLAG_KINDS = ["bool", "number", "string", "repeated", "nonempty"];

/**
 * Commands with their own transport method rather than a `call`, so they have
 * no flag table to read.
 */
const DIRECT_COMMANDS: Record<string, CommandSpec> = {
  ssh: {
    description: "Run a shell command on a VM",
    usage: "ssh <vm> <command>",
    flags: {},
    response: null,
  },
};

/** Parses the SDK's commands.gen.ts and types.ts into a schema. */
export function parseSdk(
  commandsSource: string,
  typesSource: string,
  source: string,
): ExeDevSchema {
  const commandsFile = parse("commands.gen.ts", commandsSource);
  const typesFile = parse("types.ts", typesSource);

  const declarations = new Map<string, ts.Node>();
  for (const node of typesFile.statements) {
    if (ts.isInterfaceDeclaration(node) || ts.isTypeAliasDeclaration(node)) {
      declarations.set(node.name.text, node);
    }
  }

  const results = declarations.get("CommandResults");
  if (!results || !ts.isInterfaceDeclaration(results)) {
    throw new Error("types.ts has no CommandResults interface");
  }
  const responses: Record<string, string> = {};
  for (const member of results.members) {
    if (!ts.isPropertySignature(member) || !member.type) continue;
    if (!ts.isTypeReferenceNode(member.type)) {
      throw new Error(`CommandResults.${propertyName(member)} is not a name`);
    }
    responses[propertyName(member)] = member.type.typeName.getText(typesFile);
  }

  const commands = parseCommands(commandsFile, responses);
  for (const [path, command] of Object.entries(DIRECT_COMMANDS)) {
    commands[path] ??= command;
  }
  for (const path of Object.keys(responses)) {
    if (!commands[path]) {
      throw new Error(`CommandResults names "${path}", which no method calls`);
    }
  }

  const types: Record<string, TypeSpec> = {};
  for (const name of new Set(Object.values(responses))) {
    types[name] = resolveNamed(name, declarations, typesFile, []);
  }
  return {
    source,
    commands: sortKeys(commands),
    types: sortKeys(types),
  };
}

function parse(name: string, text: string): ts.SourceFile {
  return ts.createSourceFile(name, text, ts.ScriptTarget.ESNext, true);
}

function sortKeys<T>(obj: Record<string, T>): Record<string, T> {
  return Object.fromEntries(
    Object.entries(obj).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0),
  );
}

function propertyName(node: { name: ts.PropertyName }): string {
  const { name } = node;
  if (ts.isIdentifier(name) || ts.isStringLiteral(name)) return name.text;
  throw new Error(`Unsupported property name: ${name.getText()}`);
}

/** The JSDoc description of a node, without tags or CLI examples. */
function docText(node: ts.Node): string | undefined {
  const docs = ts.getJSDocCommentsAndTags(node).filter(ts.isJSDoc);
  const last = docs.at(-1);
  if (!last) return undefined;
  const text = ts.getTextOfJSDocComment(last.comment)?.trim();
  return text || undefined;
}

/**
 * Finds every `transport.call("<path>", args, options, {flags}, json)` (or
 * `documents`) and joins it with the options interface of its method, which
 * holds each flag's help text and allowed values.
 */
function parseCommands(
  file: ts.SourceFile,
  responses: Record<string, string>,
): Record<string, CommandSpec> {
  const interfaces = new Map<string, ts.InterfaceDeclaration>();
  for (const node of file.statements) {
    if (ts.isInterfaceDeclaration(node)) interfaces.set(node.name.text, node);
  }

  const commands: Record<string, CommandSpec> = {};
  const visitMethod = (method: ts.MethodDeclaration) => {
    const visit = (node: ts.Node): void => {
      if (
        ts.isCallExpression(node) &&
        ts.isPropertyAccessExpression(node.expression) &&
        ["call", "documents"].includes(node.expression.name.text) &&
        node.expression.expression.getText(file).endsWith("#transport")
      ) {
        const [path, , , flags] = node.arguments;
        if (!path || !ts.isStringLiteral(path)) {
          throw new Error(
            `${
              method.name.getText(file)
            } calls a command that is not a literal`,
          );
        }
        if (!flags || !ts.isObjectLiteralExpression(flags)) {
          throw new Error(`"${path.text}" has no flag table`);
        }
        const doc = docText(method) ?? "";
        const spec: CommandSpec = {
          description: doc.split(/\n\s*\n/)[0]?.replace(/\s+/g, " ") ||
            undefined,
          usage: doc.match(/^Usage: `([^`]*)`/m)?.[1],
          flags: parseFlags(path.text, flags, method, interfaces),
          response: responses[path.text] ?? null,
        };
        // `ls` is called twice (list and refresh): keep the fuller entry.
        const known = commands[path.text];
        if (
          !known ||
          Object.keys(spec.flags).length > Object.keys(known.flags).length
        ) {
          commands[path.text] = spec;
        }
      }
      ts.forEachChild(node, visit);
    };
    if (method.body) visit(method.body);
  };
  for (const node of file.statements) {
    if (!ts.isClassDeclaration(node)) continue;
    for (const member of node.members) {
      if (ts.isMethodDeclaration(member)) visitMethod(member);
    }
  }
  if (Object.keys(commands).length === 0) {
    throw new Error("commands.gen.ts has no transport calls");
  }
  return commands;
}

function parseFlags(
  path: string,
  table: ts.ObjectLiteralExpression,
  method: ts.MethodDeclaration,
  interfaces: Map<string, ts.InterfaceDeclaration>,
): Record<string, FlagSpec> {
  const documented = new Map<string, ts.PropertySignature>();
  for (const param of method.parameters) {
    if (!param.type || !ts.isTypeReferenceNode(param.type)) continue;
    const options = interfaces.get(param.type.typeName.getText());
    for (const member of options?.members ?? []) {
      if (ts.isPropertySignature(member)) {
        documented.set(propertyName(member), member);
      }
    }
  }

  const flags: Record<string, FlagSpec> = {};
  for (const prop of table.properties) {
    if (
      !ts.isPropertyAssignment(prop) || !ts.isStringLiteral(prop.initializer) ||
      !FLAG_KINDS.includes(prop.initializer.text)
    ) {
      throw new Error(`"${path}" has a flag of an unknown kind`);
    }
    const name = propertyName(prop);
    const member = documented.get(name);
    const flag: FlagSpec = { kind: prop.initializer.text as FlagKind };
    if (member) {
      const description = docText(member);
      if (description) flag.description = description;
      const values = member.type && stringLiterals(member.type);
      if (values) flag.enum = values;
    }
    flags[name] = flag;
  }
  return flags;
}

/** The values of a union of string literals, or undefined for other types. */
function stringLiterals(node: ts.TypeNode): string[] | undefined {
  if (!ts.isUnionTypeNode(node)) return undefined;
  const values: string[] = [];
  for (const member of node.types) {
    if (!ts.isLiteralTypeNode(member) || !ts.isStringLiteral(member.literal)) {
      return undefined;
    }
    values.push(member.literal.text);
  }
  return values;
}

function resolveNamed(
  name: string,
  declarations: Map<string, ts.Node>,
  file: ts.SourceFile,
  path: string[],
): TypeSpec {
  if (path.includes(name)) {
    throw new Error(`Type ${name} refers to itself`);
  }
  const node = declarations.get(name);
  if (!node) throw new Error(`types.ts does not declare ${name}`);
  const next = [...path, name];
  if (ts.isTypeAliasDeclaration(node)) {
    return resolveType(node.type, declarations, file, next);
  }
  const declaration = node as ts.InterfaceDeclaration;
  const properties: Record<string, TypeSpec> = {};
  for (const clause of declaration.heritageClauses ?? []) {
    for (const base of clause.types) {
      Object.assign(
        properties,
        resolveNamed(base.expression.getText(file), declarations, file, next)
          .properties,
      );
    }
  }
  Object.assign(
    properties,
    resolveMembers(declaration.members, declarations, file, next),
  );
  return { type: "object", properties };
}

function resolveMembers(
  members: ts.NodeArray<ts.TypeElement>,
  declarations: Map<string, ts.Node>,
  file: ts.SourceFile,
  path: string[],
): Record<string, TypeSpec> {
  const properties: Record<string, TypeSpec> = {};
  for (const member of members) {
    if (!ts.isPropertySignature(member) || !member.type) {
      throw new Error(`Unsupported member in ${path.at(-1)}`);
    }
    const spec = resolveType(member.type, declarations, file, path);
    const description = docText(member);
    properties[propertyName(member)] = description
      ? { ...spec, description }
      : spec;
  }
  return properties;
}

/**
 * Reduces a type to a TypeSpec. Literals widen to their base type: a value
 * the server adds later must not make stored state fail to validate.
 */
function resolveType(
  node: ts.TypeNode,
  declarations: Map<string, ts.Node>,
  file: ts.SourceFile,
  path: string[],
): TypeSpec {
  const recur = (n: ts.TypeNode) => resolveType(n, declarations, file, path);
  switch (node.kind) {
    case ts.SyntaxKind.StringKeyword:
      return { type: "string" };
    case ts.SyntaxKind.NumberKeyword:
      return { type: "number" };
    case ts.SyntaxKind.BooleanKeyword:
      return { type: "boolean" };
    case ts.SyntaxKind.UnknownKeyword:
      return { type: "unknown" };
  }
  if (ts.isParenthesizedTypeNode(node)) return recur(node.type);
  if (ts.isArrayTypeNode(node)) {
    return { type: "array", items: recur(node.elementType) };
  }
  if (ts.isTypeLiteralNode(node)) {
    return {
      type: "object",
      properties: resolveMembers(node.members, declarations, file, path),
    };
  }
  if (ts.isLiteralTypeNode(node)) {
    const { literal } = node;
    if (ts.isStringLiteral(literal)) return { type: "string" };
    if (ts.isNumericLiteral(literal)) return { type: "number" };
    if (
      literal.kind === ts.SyntaxKind.TrueKeyword ||
      literal.kind === ts.SyntaxKind.FalseKeyword
    ) return { type: "boolean" };
  }
  if (ts.isTypeReferenceNode(node)) {
    const name = node.typeName.getText(file);
    if (name === "Record" && node.typeArguments?.length === 2) {
      return {
        type: "object",
        additionalProperties: recur(node.typeArguments[1]),
      };
    }
    return resolveNamed(name, declarations, file, path);
  }
  if (ts.isUnionTypeNode(node)) {
    const isNull = (n: ts.TypeNode) =>
      ts.isLiteralTypeNode(n) && n.literal.kind === ts.SyntaxKind.NullKeyword;
    const variants = node.types.filter((n) => !isNull(n)).map(recur);
    const spec = mergeVariants(variants);
    return variants.length < node.types.length
      ? { ...spec, nullable: true }
      : spec;
  }
  throw new Error(`Unsupported type in ${path.join(".")}: ${node.getText()}`);
}

/** One spec accepting every variant: objects merge, differing scalars widen. */
function mergeVariants(variants: TypeSpec[]): TypeSpec {
  if (variants.every((v) => v.type === "object" && v.properties)) {
    const properties: Record<string, TypeSpec> = {};
    for (const variant of variants) {
      for (const [name, spec] of Object.entries(variant.properties!)) {
        const known = properties[name];
        properties[name] = known
          ? { ...known, ...mergeVariants([known, spec]) }
          : spec;
      }
    }
    return { type: "object", properties };
  }
  const [first] = variants;
  return first && variants.every((v) => v.type === first.type)
    ? first
    : { type: "unknown" };
}
