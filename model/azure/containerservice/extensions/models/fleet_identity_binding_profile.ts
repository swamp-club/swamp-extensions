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

// Auto-generated extension model for @swamp/azure/containerservice/fleet-identity-binding-profile
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ContainerService/fleets/identityBindingProfiles.
 *
 * A fleet identity binding profile.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/fleets/{fleetName}/identityBindingProfiles/{identityBindingProfileName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
      {
        "arg": "If-None-Match",
        "wire": "If-None-Match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/fleets/{fleetName}/identityBindingProfiles/{identityBindingProfileName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/fleets/{fleetName}/identityBindingProfiles/{identityBindingProfileName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-02-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "list:listByFleet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/fleets/{fleetName}/identityBindingProfiles",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
    ],
  },
  "apply": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/fleets/{fleetName}/identityBindingProfiles/{identityBindingProfileName}/apply",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ContainerService",
    "resourceType": "fleets/identityBindingProfiles",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/fleets/{fleetName}/identityBindingProfiles/{identityBindingProfileName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "fleetName": "fleetName",
      "identityBindingProfileName": "name",
    },
    "knownApiVersions": [
      "2026-11-02-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const MemberSelectorInput: z.ZodType = z.object({
  "byLabel": z.string().describe(
    "Kubernetes-style label selector for selecting Fleet members, e.g. `env=production`. Set at create; cannot change.",
  ),
});

const IdentityBindingManagedIdentityProfileInput: z.ZodType = z.object({
  "resourceId": z.string().describe(
    "The resource ID of the user-assigned managed identity. Set at create; cannot change.",
  ),
});

const IdentityBindingLabelSelectorRequirementInput: z.ZodType = z.object({
  "key": z.string().describe(
    "key is the label key that the selector applies to.",
  ).nullish(),
  "operator": z.string().describe(
    "operator represents a key's relationship to a set of values. Valid operators are In, NotIn, Exists and DoesNotExist. Known values: In, NotIn, Exists, DoesNotExist.",
  ).nullish(),
  "values": z.array(z.string()).describe(
    "values is an array of string values. For In or NotIn, the array must be non-empty. For Exists or DoesNotExist, the array must be empty or omitted.",
  ).nullish(),
});

const IdentityBindingLabelSelectorInput: z.ZodType = z.object({
  "matchLabels": z.array(z.string()).describe(
    "matchLabels is an array of {key=value} pairs. A single {key=value} in the matchLabels map is equivalent to an element of matchExpressions, whose key field is `key`, the operator is `In`, and the values array contains only `value`. The requirements are ANDed.",
  ).nullish(),
  "matchExpressions": z.array(IdentityBindingLabelSelectorRequirementInput)
    .describe(
      "matchExpressions is a list of label selector requirements. The requirements are ANDed.",
    ).nullish(),
});

const AllowedSubjectInput: z.ZodType = z.object({
  "namespaceSelector": IdentityBindingLabelSelectorInput.describe(
    "Label selector matching the namespaces in which this identity may be\nused. Must be non-empty: an empty selector would match every namespace\nand is rejected to prevent overly permissive bindings. Use the built-in\n`kubernetes.io/metadata.name` label to target specific namespaces by\nname.",
  ),
  "serviceAccountSelector": IdentityBindingLabelSelectorInput.describe(
    "Optional label selector matching the service accounts (within the\nnamespaces matched by `namespaceSelector`) that may use this identity.\nWhen omitted, all service accounts in matching namespaces are\nauthorized. When provided, it must be non-empty.",
  ).nullish(),
});

const IdentityBindingPropertiesInput: z.ZodType = z.object({
  "managedIdentity": IdentityBindingManagedIdentityProfileInput.describe(
    "Managed identity profile for the identity binding. Set at create; cannot change.",
  ),
  "allowedSubjects": z.array(AllowedSubjectInput).describe(
    "Optional list of subjects authorized to use this identity binding for\ntoken exchange. Each entry pairs a required namespace label selector\nwith an optional service account label selector; selectors within an\nentry are AND'd, and multiple entries are OR'd. When omitted or empty,\nauthorization falls back exclusively to ClusterRole/ClusterRoleBinding\nevaluation. Maximum 100 entries.",
  ).nullish(),
});

const IdentityBindingProfilePropertiesInput: z.ZodType = z.object({
  "memberSelector": MemberSelectorInput.describe(
    "Select the fleet members that this identity binding profile is applied to.\n  * Only key/value pairs with the `=` operator are accepted in the label selector.\n  * If empty or not specified, no fleet members will be selected. Set at create; cannot change.",
  ).nullish(),
  "identityBindingProperties": IdentityBindingPropertiesInput.describe(
    "The identity binding properties applied to each selected fleet member.",
  ),
});

const MemberSelectorCreate: z.ZodType = z.object({
  "byLabel": z.string().nullish(),
});

const IdentityBindingManagedIdentityProfileCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const IdentityBindingLabelSelectorRequirementCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "operator": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const IdentityBindingLabelSelectorCreate: z.ZodType = z.object({
  "matchLabels": z.array(z.string()).nullish(),
  "matchExpressions": z.array(IdentityBindingLabelSelectorRequirementCreate)
    .nullish(),
});

const AllowedSubjectCreate: z.ZodType = z.object({
  "namespaceSelector": IdentityBindingLabelSelectorCreate.nullish(),
  "serviceAccountSelector": IdentityBindingLabelSelectorCreate.nullish(),
});

const IdentityBindingPropertiesCreate: z.ZodType = z.object({
  "managedIdentity": IdentityBindingManagedIdentityProfileCreate.nullish(),
  "allowedSubjects": z.array(AllowedSubjectCreate).nullish(),
});

const IdentityBindingProfilePropertiesCreate: z.ZodType = z.object({
  "memberSelector": MemberSelectorCreate.nullish(),
  "identityBindingProperties": IdentityBindingPropertiesCreate.nullish(),
});

const SystemData: z.ZodType = z.looseObject({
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

const MemberSelector: z.ZodType = z.looseObject({
  "byLabel": z.string().describe(
    "Kubernetes-style label selector for selecting Fleet members, e.g. `env=production`.",
  ).nullish(),
});

const IdentityBindingManagedIdentityProfile: z.ZodType = z.looseObject({
  "resourceId": z.string().describe(
    "The resource ID of the user-assigned managed identity.",
  ).nullish(),
  "objectId": z.string().describe("The object ID of the managed identity.")
    .nullish(),
  "clientId": z.string().describe("The client ID of the managed identity.")
    .nullish(),
  "tenantId": z.string().describe("The tenant ID of the managed identity.")
    .nullish(),
});

const IdentityBindingLabelSelectorRequirement: z.ZodType = z.looseObject({
  "key": z.string().describe(
    "key is the label key that the selector applies to.",
  ).nullish(),
  "operator": z.string().describe(
    "operator represents a key's relationship to a set of values. Valid operators are In, NotIn, Exists and DoesNotExist.",
  ).nullish(),
  "values": z.array(z.string()).describe(
    "values is an array of string values. For In or NotIn, the array must be non-empty. For Exists or DoesNotExist, the array must be empty or omitted.",
  ).nullish(),
});

const IdentityBindingLabelSelector: z.ZodType = z.looseObject({
  "matchLabels": z.array(z.string()).describe(
    "matchLabels is an array of {key=value} pairs. A single {key=value} in the matchLabels map is equivalent to an element of matchExpressions, whose key field is `key`, the operator is `In`, and the values array contains only `value`. The requirements are ANDed.",
  ).nullish(),
  "matchExpressions": z.array(IdentityBindingLabelSelectorRequirement).describe(
    "matchExpressions is a list of label selector requirements. The requirements are ANDed.",
  ).nullish(),
});

const AllowedSubject: z.ZodType = z.looseObject({
  "namespaceSelector": IdentityBindingLabelSelector.describe(
    "Label selector matching the namespaces in which this identity may be\nused. Must be non-empty: an empty selector would match every namespace\nand is rejected to prevent overly permissive bindings. Use the built-in\n`kubernetes.io/metadata.name` label to target specific namespaces by\nname.",
  ).nullish(),
  "serviceAccountSelector": IdentityBindingLabelSelector.describe(
    "Optional label selector matching the service accounts (within the\nnamespaces matched by `namespaceSelector`) that may use this identity.\nWhen omitted, all service accounts in matching namespaces are\nauthorized. When provided, it must be non-empty.",
  ).nullish(),
});

const IdentityBindingOidcIssuerProfile: z.ZodType = z.looseObject({
  "oidcIssuerUrl": z.string().describe(
    "The OIDC issuer URL of the identity binding profile.",
  ).nullish(),
});

const IdentityBindingProperties: z.ZodType = z.looseObject({
  "managedIdentity": IdentityBindingManagedIdentityProfile.describe(
    "Managed identity profile for the identity binding.",
  ).nullish(),
  "allowedSubjects": z.array(AllowedSubject).describe(
    "Optional list of subjects authorized to use this identity binding for\ntoken exchange. Each entry pairs a required namespace label selector\nwith an optional service account label selector; selectors within an\nentry are AND'd, and multiple entries are OR'd. When omitted or empty,\nauthorization falls back exclusively to ClusterRole/ClusterRoleBinding\nevaluation. Maximum 100 entries.",
  ).nullish(),
  "oidcIssuer": IdentityBindingOidcIssuerProfile.describe(
    "The OIDC issuer profile of the identity binding profile.",
  ).nullish(),
});

const ErrorAdditionalInfo: z.ZodType = z.looseObject({
  "type": z.string().describe("The additional info type.").nullish(),
  "info": z.unknown().describe("The additional info.").nullish(),
});

const ErrorDetail: z.ZodType = z.looseObject({
  "code": z.string().describe("The error code.").nullish(),
  "message": z.string().describe("The error message.").nullish(),
  "target": z.string().describe("The error target.").nullish(),
  "details": z.array(z.lazy(() => ErrorDetail)).describe("The error details.")
    .nullish(),
  "additionalInfo": z.array(ErrorAdditionalInfo).describe(
    "The error additional info.",
  ).nullish(),
});

const IdentityBindingProfileStatus: z.ZodType = z.looseObject({
  "lastOperationId": z.string().describe(
    "The last operation ID for the identity binding profile.",
  ).nullish(),
  "lastOperationError": ErrorDetail.describe(
    "The last operation error of the identity binding profile.",
  ).nullish(),
});

const IdentityBindingProfileProperties: z.ZodType = z.looseObject({
  "provisioningState": z.union([z.string(), z.string(), z.literal("Applying")])
    .describe("The status of the last operation.").nullish(),
  "memberSelector": MemberSelector.describe(
    "Select the fleet members that this identity binding profile is applied to.\n  * Only key/value pairs with the `=` operator are accepted in the label selector.\n  * If empty or not specified, no fleet members will be selected.",
  ).nullish(),
  "identityBindingProperties": IdentityBindingProperties.describe(
    "The identity binding properties applied to each selected fleet member.",
  ).nullish(),
  "status": IdentityBindingProfileStatus.describe(
    "The identity binding profile status.",
  ).nullish(),
});

const IdentityBindingProfile: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the IdentityBindingProfile resource.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": IdentityBindingProfileProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "eTag": z.string().describe(
    "If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": IdentityBindingProfilePropertiesCreate.nullish(),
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
  "fleetName": z.string().describe("Path parameter fleetName.").optional(),
  "name": z.string().describe(
    "Name of the fleet-identity-binding-profile (path parameter identityBindingProfileName).",
  ).optional(),
  "properties": IdentityBindingProfilePropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ContainerService/fleets/identityBindingProfiles. Registered at `@swamp/azure/containerservice/fleet-identity-binding-profile`. */
export const model = {
  type: "@swamp/azure/containerservice/fleet-identity-binding-profile",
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
        "Microsoft.ContainerService/fleets/identityBindingProfiles as last read from Azure",
      schema: IdentityBindingProfile,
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
        "A fleet-identity-binding-profile found by list, named from its ARM ID",
      schema: IdentityBindingProfile,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the fleet-identity-binding-profile, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The request should only proceed if an entity matches this string.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "The request should only proceed if no entity matches this string.",
        ).optional(),
      }),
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
      description: "Get a IdentityBindingProfile",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the fleet-identity-binding-profile is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a IdentityBindingProfile",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The request should only proceed if an entity matches this string.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List fleet-identity-binding-profile resources; each is stored as an item named from its ARM ID. Operations: listByFleet.",
      arguments: z.object({
        listOperation: z.enum(["listByFleet"]).default("listByFleet")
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
    "apply": {
      description:
        "Applies the identity binding profile to the selected fleet members, creating, updating or deleting the corresponding managedClusters/identityBindings resources.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The request should only proceed if an entity matches this string.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["apply"], "apply", args, true),
    },
  },
};
