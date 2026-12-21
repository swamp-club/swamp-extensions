// The provider model of an Azure extension (codegen/designs/azure.md §16):
// one model per extension for the operations with no resource behind them
// (name checks, a location's capabilities and usages, tenant queries, metrics
// on any resource). Methods only: no state, nothing to converge.
//
// Each method runs through the runtime's action path (runAction, no re-read)
// with its own descriptor: the provider, the type its path names (for the
// provider registration's API versions) and the operation. Methods are built
// by the same code as resource actions (operationShape.ts).

import { generateCopyrightHeader } from "../shared/licenseGenerator.ts";
import { importOperationTypes } from "./carry.ts";
import type {
  AzureModel,
  AzureModelReport,
} from "./extensionModelGenerator.ts";
import { isStable, SECRET_ACTION } from "./extensionModelGenerator.ts";
import type { IrOperation, IrType, IrTypeRef } from "./ir.ts";
import { DEFAULT_LIST, operationNames } from "./modelNames.ts";
import { lowerFirst, upperFirst } from "./naming.ts";
import { describeOperation, type OpDescriptor, q } from "./operationShape.ts";
import { ZodEmitter } from "./zodEmitter.ts";

/** One operation for a provider model, with the types it refers to. */
export interface ProviderOperation {
  op: IrOperation;
  types: Record<IrTypeRef, IrType>;
  /** The namespace as the operation's path spells it. */
  namespace: string;
  /** The type its path names (providerOps.ts). */
  resourceType: string;
  source: "typespec" | "swagger";
}

export interface ProviderModelInput {
  /** The extension it belongs to (storage, network-dns). */
  extension: string;
  /** The ARM namespace (Microsoft.Storage). */
  namespace: string;
  operations: ProviderOperation[];
  /** Its published name, from the record; else provider, provider.ts. */
  name?: { slug: string; fileName: string };
  /** Its published method names by operation (modelNames.ts). */
  publishedMethods?: Record<string, string>;
}

/** The record identity of an extension's provider model. */
export function providerIdentity(namespace: string, extension: string): string {
  return `${namespace.toLowerCase()} provider ${extension}`;
}

/**
 * Method names swamp gives a lifecycle meaning to, or that resource models
 * use: a provider operation named so takes its operation group as a prefix.
 */
const RESERVED = new Set(["create", "get", "update", "delete", "list", "sync"]);

/** The instance path every method's descriptor carries: see buildProviderModel. */
const instancePathOf = (namespace: string) =>
  `/providers/${namespace}/provider`;

export function buildProviderModel(input: ProviderModelInput): AzureModel {
  const slug = input.name?.slug ?? "provider";
  const fileName = input.name?.fileName ?? "provider.ts";
  const modelType = `@swamp/azure/${input.extension}/${slug}`;
  const key = `${input.namespace}/provider`;

  // One type map for the model: each source project's types under its own
  // prefix, so two projects' refs can't collide.
  const types: Record<IrTypeRef, IrType> = {};
  const prefixes = new Map<Record<IrTypeRef, IrType>, string>();
  const ordered = [...input.operations].sort((a, b) =>
    a.op.path.localeCompare(b.op.path) || a.op.verb.localeCompare(b.op.verb)
  );
  const ops = ordered.map((o) => {
    let prefix = prefixes.get(o.types);
    if (prefix === undefined) {
      prefix = `p${prefixes.size}:`;
      prefixes.set(o.types, prefix);
    }
    const [op] = importOperationTypes([o.op], o.types, types, prefix);
    return { ...o, op };
  });
  const em = new ZodEmitter(types);

  const needsSubscription = ops.some((o) =>
    /\{subscriptionId\}/.test(o.op.path)
  );
  const globalNames = new Set([
    "accessToken",
    "endpoint",
    ...(needsSubscription ? ["subscriptionId"] : []),
  ]);
  const pathParams: Record<string, string> = needsSubscription
    ? { subscriptionId: "subscriptionId" }
    : {};

  // Names: published names first, then the rules (as resource actions).
  const published = input.publishedMethods ?? {};
  const { keys, names: fixed } = operationNames(
    ops.map((o) => ({ ...o.op, kind: "action" as const })),
    published,
  );
  const reserved = new Set(
    Object.entries(published).filter(([k]) => k !== DEFAULT_LIST).map((
      [, v],
    ) => v),
  );
  const taken = new Set<string>();
  const clashes = (n: string) =>
    RESERVED.has(n) || taken.has(n) || reserved.has(n);
  const methodNames: Record<string, string> = {};
  const opsByName: Record<string, OpDescriptor> = {};
  const resByName: Record<string, unknown> = {};
  const methods: string[] = [];
  const secretResultActions: string[] = [];
  const versions = new Set<string>();
  ops.forEach((o, i) => {
    const op = o.op;
    let name = fixed[i];
    if (name === undefined) {
      name = op.name;
      // TypeSpec's group names (UsageOperationGroup, SkusOperations) say
      // nothing in a method name: usageList, not usageOperationGroupList.
      const group = op.group.replace(/(OperationGroup|Operations)$/, "") ||
        op.group;
      if (clashes(name)) name = `${lowerFirst(group)}${upperFirst(name)}`;
      for (let n = 2; clashes(name); n++) {
        name = `${name.replace(/\d+$/, "")}${n}`;
      }
    }
    taken.add(name);
    methodNames[keys[i]] = name;
    op.versions.forEach((v) => versions.add(v));
    const { desc, fields } = describeOperation(
      {
        em,
        globalNames,
        pathParams,
        instanceByType: new Map(),
        opVersions: (x) => x.versions,
      },
      op,
      true,
    );
    opsByName[name] = desc;
    // The descriptor's instance path names the stored result
    // (provider-<method>); a provider method never reads a resource back, so
    // nothing addresses it.
    resByName[name] = {
      provider: o.namespace,
      resourceType: o.resourceType,
      instancePath: instancePathOf(o.namespace),
      pathParams,
      knownApiVersions: op.versions,
      fieldVersions: [],
    };
    const secret = op.response !== undefined &&
      (em.hasSecretField(op.response) || SECRET_ACTION.test(op.name));
    if (secret) secretResultActions.push(name);
    const doc = (op.doc ?? `${op.verb} ${op.path}`).split("\n")[0].trim();
    methods.push(`    ${q(name)}: {
      description: ${q(doc)},
      arguments: ${
      fields.length
        ? `z.object({\n${fields.map((f) => f.field).join("\n")}\n  })`
        : "z.object({})"
    },
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RES[${q(name)}], OPS[${q(name)}], ${
      q(name)
    }, args, false${secret ? `, "secretResult"` : ""}),
    },`);
  });

  const known = [...versions].sort().reverse();
  const globalArgNames = [...globalNames];
  const report: AzureModelReport = {
    key,
    modelType,
    knownVersions: known.length,
    swaggerOnlyVersions: 0,
    actions: ops.length,
    secretResultActions,
    secretFields: em.secretFields,
    polymorphicModels: em.polymorphicModels,
    scope: "other",
    source: ops.some((o) => o.source === "typespec") ? "typespec" : "swagger",
  };

  const render = (version: string, upgradesBlock?: string): string => {
    const imports = ["runAction", ...(em.usesDropKeys ? ["dropKeys"] : [])]
      .sort();
    return `${generateCopyrightHeader()}

// Auto-generated extension model for ${modelType}
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for ${input.namespace} operations with no resource
 * behind them: name checks, a location's capabilities and usages, queries.
 *
 * Methods only: each calls one operation and stores its response as
 * provider-<method>, one version per run. The API version is chosen at run
 * time from the provider registration.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
${imports.map((i) => `  ${i},`).join("\n")}
  type ModelContext,
  type OpDescriptor,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = ${JSON.stringify(opsByName, null, 2)};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = ${
      JSON.stringify(resByName, null, 2)
    };

${em.render()}

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),${
      needsSubscription
        ? `
  "subscriptionId": z.string().describe(
    "Subscription ID; defaults to AZURE_SUBSCRIPTION_ID.",
  ).optional(),`
        : ""
    }
});

/** Swamp extension model for ${input.namespace} operations. Registered at \`${modelType}\`. */
export const model = {
  type: ${q(modelType)},
  version: ${q(version)},
${upgradesBlock ? upgradesBlock + "\n" : ""}  globalArguments: GlobalArgsSchema,
  resources: {
    result: {
      description: "Response body of a method, stored as provider-<method>; each run is a new version",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },${
      secretResultActions.length
        ? `
    secretResult: {
      description: "Response body of a method that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },`
        : ""
    }
  },
  methods: {
${methods.join("\n")}
  },
};
`;
  };

  return {
    key,
    identity: providerIdentity(input.namespace, input.extension),
    methodNames,
    namespace: input.extension,
    slug,
    modelType,
    fileName,
    globalArgNames,
    knownVersions: known.length,
    hasStable: known.some(isStable),
    newestVersion: known[0] ?? "",
    report,
    render,
  };
}
