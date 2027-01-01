// Copyright (C) 2027 Elder Swamp Club, Inc.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program.  If not, see <https://www.gnu.org/licenses/>.

// Auto-generated extension model for @swamp/azure/containerservice/managed-cluster-identity-binding
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ContainerService/managedClusters/identityBindings.
 *
 * The IdentityBinding resource.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type BodySpec,
  createOrReplace,
  deleteResource,
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/identityBindings/{identityBindingName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-02-preview",
      "2026-10-01",
      "2026-09-02-preview",
      "2026-09-01",
      "2026-08-02-preview",
      "2026-08-01",
      "2026-07-02-preview",
      "2026-07-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-05-02-preview",
      "2026-05-01",
      "2026-04-02-preview",
      "2026-04-01",
      "2026-03-02-preview",
      "2026-02-02-preview",
      "2026-01-02-preview",
      "2025-10-02-preview",
      "2025-09-02-preview",
      "2025-08-02-preview",
      "2025-07-02-preview",
      "2025-06-02-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/identityBindings/{identityBindingName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-02-preview",
      "2026-10-01",
      "2026-09-02-preview",
      "2026-09-01",
      "2026-08-02-preview",
      "2026-08-01",
      "2026-07-02-preview",
      "2026-07-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-05-02-preview",
      "2026-05-01",
      "2026-04-02-preview",
      "2026-04-01",
      "2026-03-02-preview",
      "2026-02-02-preview",
      "2026-01-02-preview",
      "2025-10-02-preview",
      "2025-09-02-preview",
      "2025-08-02-preview",
      "2025-07-02-preview",
      "2025-06-02-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/identityBindings/{identityBindingName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-02-preview",
      "2026-10-01",
      "2026-09-02-preview",
      "2026-09-01",
      "2026-08-02-preview",
      "2026-08-01",
      "2026-07-02-preview",
      "2026-07-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-05-02-preview",
      "2026-05-01",
      "2026-04-02-preview",
      "2026-04-01",
      "2026-03-02-preview",
      "2026-02-02-preview",
      "2026-01-02-preview",
      "2025-10-02-preview",
      "2025-09-02-preview",
      "2025-08-02-preview",
      "2025-07-02-preview",
      "2025-06-02-preview",
    ],
  },
  "list:listByManagedCluster": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/identityBindings",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-02-preview",
      "2026-10-01",
      "2026-09-02-preview",
      "2026-09-01",
      "2026-08-02-preview",
      "2026-08-01",
      "2026-07-02-preview",
      "2026-07-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-05-02-preview",
      "2026-05-01",
      "2026-04-02-preview",
      "2026-04-01",
      "2026-03-02-preview",
      "2026-02-02-preview",
      "2026-01-02-preview",
      "2025-10-02-preview",
      "2025-09-02-preview",
      "2025-08-02-preview",
      "2025-07-02-preview",
      "2025-06-02-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ContainerService",
    "resourceType": "managedClusters/identityBindings",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/identityBindings/{identityBindingName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "resourceName",
      "identityBindingName": "name",
    },
    "knownApiVersions": [
      "2026-10-02-preview",
      "2026-10-01",
      "2026-09-02-preview",
      "2026-09-01",
      "2026-08-02-preview",
      "2026-08-01",
      "2026-07-02-preview",
      "2026-07-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-05-02-preview",
      "2026-05-01",
      "2026-04-02-preview",
      "2026-04-01",
      "2026-03-02-preview",
      "2026-02-02-preview",
      "2026-01-02-preview",
      "2025-10-02-preview",
      "2025-09-02-preview",
      "2025-08-02-preview",
      "2025-07-02-preview",
      "2025-06-02-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-10-01",
        null,
      ],
      [
        "properties",
        "2025-10-01",
        null,
      ],
      [
        "properties.managedIdentity",
        "2025-10-01",
        null,
      ],
      [
        "properties.managedIdentity.resourceId",
        "2025-10-01",
        null,
      ],
      [
        "properties.allowedSubjects",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.allowedSubjects[].namespaceSelector",
        "2025-10-01",
        null,
      ],
      [
        "properties.allowedSubjects[].namespaceSelector.matchLabels",
        "2025-10-01",
        null,
      ],
      [
        "properties.allowedSubjects[].namespaceSelector.matchExpressions",
        "2025-10-01",
        null,
      ],
      [
        "properties.allowedSubjects[].namespaceSelector.matchExpressions[].key",
        "2025-10-01",
        null,
      ],
      [
        "properties.allowedSubjects[].namespaceSelector.matchExpressions[].operator",
        "2025-10-01",
        null,
      ],
      [
        "properties.allowedSubjects[].namespaceSelector.matchExpressions[].values",
        "2025-10-01",
        null,
      ],
      [
        "properties.allowedSubjects[].serviceAccountSelector",
        "2025-10-01",
        null,
      ],
      [
        "properties.allowedSubjects[].serviceAccountSelector.matchLabels",
        "2025-10-01",
        null,
      ],
      [
        "properties.allowedSubjects[].serviceAccountSelector.matchExpressions",
        "2025-10-01",
        null,
      ],
      [
        "properties.allowedSubjects[].serviceAccountSelector.matchExpressions[].key",
        "2025-10-01",
        null,
      ],
      [
        "properties.allowedSubjects[].serviceAccountSelector.matchExpressions[].operator",
        "2025-10-01",
        null,
      ],
      [
        "properties.allowedSubjects[].serviceAccountSelector.matchExpressions[].values",
        "2025-10-01",
        null,
      ],
      [
        "managedBy",
        "2026-10-02-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const IdentityBindingManagedIdentityProfileInput = z.object({
  "resourceId": z.string().describe(
    "The resource ID of the managed identity. Set at create; cannot change.",
  ),
});

const LabelSelectorRequirementInput = z.object({
  "key": z.string().describe(
    "key is the label key that the selector applies to.",
  ).nullish(),
  "operator": z.string().describe(
    "operator represents a key's relationship to a set of values. Valid operators are In and NotIn Known values: In, NotIn, Exists, DoesNotExist.",
  ).nullish(),
  "values": z.array(z.string()).describe(
    "values is an array of string values, the values array must be non-empty.",
  ).nullish(),
});

const LabelSelectorInput = z.object({
  "matchLabels": z.array(z.string()).describe(
    "matchLabels is an array of {key=value} pairs. A single {key=value} in the matchLabels map is equivalent to an element of matchExpressions, whose key field is `key`, the operator is `In`, and the values array contains only `value`. The requirements are ANDed.",
  ).nullish(),
  "matchExpressions": z.array(LabelSelectorRequirementInput).describe(
    "matchExpressions is a list of label selector requirements. The requirements are ANDed.",
  ).nullish(),
});

const AllowedSubjectInput = z.object({
  "namespaceSelector": LabelSelectorInput.describe(
    "Label selector matching the namespaces in which this identity may be\nused. Must be non-empty: an empty selector would match every namespace\nand is rejected to prevent overly permissive bindings. Use the built-in\n`kubernetes.io/metadata.name` label to target specific namespaces by\nname.",
  ),
  "serviceAccountSelector": LabelSelectorInput.describe(
    "Optional label selector matching the service accounts (within the\nnamespaces matched by `namespaceSelector`) that may use this identity.\nWhen omitted, all service accounts in matching namespaces are\nauthorized. When provided, it must be non-empty.",
  ).nullish(),
});

const IdentityBindingPropertiesInput = z.object({
  "managedIdentity": IdentityBindingManagedIdentityProfileInput.describe(
    "Managed identity profile for the identity binding. Set at create; cannot change.",
  ),
  "allowedSubjects": z.array(AllowedSubjectInput).describe(
    "Optional list of subjects authorized to use this identity binding for\ntoken exchange. Each entry pairs a required namespace label selector\nwith an optional service account label selector; selectors within an\nentry are AND'd, and multiple entries are OR'd. When omitted or empty,\nauthorization falls back exclusively to ClusterRole/ClusterRoleBinding\nevaluation. Maximum 100 entries.",
  ).nullish(),
});

const IdentityBindingManagedIdentityProfileCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const LabelSelectorRequirementCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "operator": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const LabelSelectorCreate: z.ZodType = z.object({
  "matchLabels": z.array(z.string()).nullish(),
  "matchExpressions": z.array(LabelSelectorRequirementCreate).nullish(),
});

const AllowedSubjectCreate: z.ZodType = z.object({
  "namespaceSelector": LabelSelectorCreate.nullish(),
  "serviceAccountSelector": LabelSelectorCreate.nullish(),
});

const IdentityBindingPropertiesCreate: z.ZodType = z.object({
  "managedIdentity": IdentityBindingManagedIdentityProfileCreate.nullish(),
  "allowedSubjects": z.array(AllowedSubjectCreate).nullish(),
});

const SystemData = z.looseObject({
  "createdBy": z.string().describe("The identity that created the resource.")
    .nullish(),
  "createdByType": z.string().describe(
    "The type of identity that created the resource.",
  ).nullish(),
  "createdAt": z.string().describe("The timestamp of resource creation (UTC).")
    .nullish(),
  "lastModifiedBy": z.string().describe(
    "The identity that last modified the resource.",
  ).nullish(),
  "lastModifiedByType": z.string().describe(
    "The type of identity that last modified the resource.",
  ).nullish(),
  "lastModifiedAt": z.string().describe(
    "The timestamp of resource last modification (UTC)",
  ).nullish(),
});

const IdentityBindingManagedIdentityProfile = z.looseObject({
  "resourceId": z.string().describe("The resource ID of the managed identity.")
    .nullish(),
  "objectId": z.string().describe("The object ID of the managed identity.")
    .nullish(),
  "clientId": z.string().describe("The client ID of the managed identity.")
    .nullish(),
  "tenantId": z.string().describe("The tenant ID of the managed identity.")
    .nullish(),
});

const IdentityBindingOidcIssuerProfile = z.looseObject({
  "oidcIssuerUrl": z.string().describe(
    "The OIDC issuer URL of the IdentityBinding.",
  ).nullish(),
});

const LabelSelectorRequirement = z.looseObject({
  "key": z.string().describe(
    "key is the label key that the selector applies to.",
  ).nullish(),
  "operator": z.string().describe(
    "operator represents a key's relationship to a set of values. Valid operators are In and NotIn",
  ).nullish(),
  "values": z.array(z.string()).describe(
    "values is an array of string values, the values array must be non-empty.",
  ).nullish(),
});

const LabelSelector = z.looseObject({
  "matchLabels": z.array(z.string()).describe(
    "matchLabels is an array of {key=value} pairs. A single {key=value} in the matchLabels map is equivalent to an element of matchExpressions, whose key field is `key`, the operator is `In`, and the values array contains only `value`. The requirements are ANDed.",
  ).nullish(),
  "matchExpressions": z.array(LabelSelectorRequirement).describe(
    "matchExpressions is a list of label selector requirements. The requirements are ANDed.",
  ).nullish(),
});

const AllowedSubject = z.looseObject({
  "namespaceSelector": LabelSelector.describe(
    "Label selector matching the namespaces in which this identity may be\nused. Must be non-empty: an empty selector would match every namespace\nand is rejected to prevent overly permissive bindings. Use the built-in\n`kubernetes.io/metadata.name` label to target specific namespaces by\nname.",
  ).nullish(),
  "serviceAccountSelector": LabelSelector.describe(
    "Optional label selector matching the service accounts (within the\nnamespaces matched by `namespaceSelector`) that may use this identity.\nWhen omitted, all service accounts in matching namespaces are\nauthorized. When provided, it must be non-empty.",
  ).nullish(),
});

const IdentityBindingProperties = z.looseObject({
  "managedIdentity": IdentityBindingManagedIdentityProfile.describe(
    "Managed identity profile for the identity binding.",
  ).nullish(),
  "oidcIssuer": IdentityBindingOidcIssuerProfile.describe(
    "The OIDC issuer URL of the IdentityBinding.",
  ).nullish(),
  "provisioningState": z.string().describe("The status of the last operation.")
    .nullish(),
  "allowedSubjects": z.array(AllowedSubject).describe(
    "Optional list of subjects authorized to use this identity binding for\ntoken exchange. Each entry pairs a required namespace label selector\nwith an optional service account label selector; selectors within an\nentry are AND'd, and multiple entries are OR'd. When omitted or empty,\nauthorization falls back exclusively to ClusterRole/ClusterRoleBinding\nevaluation. Maximum 100 entries.",
  ).nullish(),
});

const IdentityBinding = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the identity binding.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": IdentityBindingProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "managedBy": z.string().describe(
    "The fully qualified resource ID of the resource that manages this resource. Indicates if this resource is managed by another Azure resource. If this is present, complete mode deployment will not delete the resource if it is removed from the template since it is managed by another resource.",
  ).nullish(),
  "eTag": z.string().describe(
    "If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": IdentityBindingPropertiesCreate.nullish(),
  "managedBy": z.string().nullish(),
});

const REQUIRED: string[] = [];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "subscriptionId": z.string().describe(
    "Subscription ID; defaults to AZURE_SUBSCRIPTION_ID.",
  ).optional(),
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "resourceName": z.string().describe("Path parameter resourceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the managed-cluster-identity-binding (path parameter identityBindingName).",
  ).optional(),
  "properties": IdentityBindingPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "managedBy": z.string().describe(
    "The fully qualified resource ID of the resource that manages this resource. Indicates if this resource is managed by another Azure resource. If this is present, complete mode deployment will not delete the resource if it is removed from the template since it is managed by another resource. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ContainerService/managedClusters/identityBindings. Registered at `@swamp/azure/containerservice/managed-cluster-identity-binding`. */
export const model = {
  type: "@swamp/azure/containerservice/managed-cluster-identity-binding",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.2",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.22.1",
      description: "API versions added: 2026-10-02-preview, 2026-10-01",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.28.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2027.01.01.1",
      description:
        "Descriptions or types updated from the specs; stored attributes need no change",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
  ],
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.ContainerService/managedClusters/identityBindings as last read from Azure",
      schema: IdentityBinding,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    item: {
      description:
        "A managed-cluster-identity-binding found by list, named from its ARM ID",
      schema: IdentityBinding,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the managed-cluster-identity-binding, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        createOrReplace(
          context,
          RESOURCE,
          OPS.create,
          CREATE_BODY,
          REQUIRED,
          args,
        ),
    },
    get: {
      description: "Gets the specified Identity Binding.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the managed-cluster-identity-binding is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes an identity binding in the specified managed cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List managed-cluster-identity-binding resources; each is stored as an item named from its ARM ID. Operations: listByManagedCluster.",
      arguments: z.object({
        listOperation: z.enum(["listByManagedCluster"]).default(
          "listByManagedCluster",
        )
          .describe("Which list operation to call"),
      }),
      execute: (
        args: Record<string, unknown> & { listOperation: string },
        context: ModelContext,
      ) =>
        listResources(
          context,
          RESOURCE,
          OPS["list:" + args.listOperation],
          args,
        ),
    },
  },
};
