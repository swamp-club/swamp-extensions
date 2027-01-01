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

// Auto-generated extension model for @swamp/azure/solutions/jit-request
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Solutions/jitRequests.
 *
 * Gets the JIT request.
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
  type ModelContext,
  type OpDescriptor,
  patchResource,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/jitRequests/{jitRequestName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01-preview",
      "2021-07-01",
      "2021-02-01-preview",
      "2020-08-21-preview",
      "2019-07-01",
      "2018-09-01-preview",
      "2018-06-01",
      "2018-03-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/jitRequests/{jitRequestName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01-preview",
      "2021-07-01",
      "2021-02-01-preview",
      "2020-08-21-preview",
      "2019-07-01",
      "2018-09-01-preview",
      "2018-06-01",
      "2018-03-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/jitRequests/{jitRequestName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01-preview",
      "2021-07-01",
      "2021-02-01-preview",
      "2020-08-21-preview",
      "2019-07-01",
      "2018-09-01-preview",
      "2018-06-01",
      "2018-03-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/jitRequests/{jitRequestName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-12-01-preview",
      "2021-07-01",
      "2021-02-01-preview",
      "2020-08-21-preview",
      "2019-07-01",
      "2018-09-01-preview",
      "2018-06-01",
      "2018-03-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Solutions",
    "resourceType": "jitRequests",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/jitRequests/{jitRequestName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "jitRequestName": "name",
    },
    "knownApiVersions": [
      "2023-12-01-preview",
      "2021-07-01",
      "2021-02-01-preview",
      "2020-08-21-preview",
      "2019-07-01",
      "2018-09-01-preview",
      "2018-06-01",
      "2018-03-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const JitAuthorizationPoliciesInput = z.object({
  "principalId": z.string().describe(
    "The the principal id that will be granted JIT access.",
  ),
  "roleDefinitionId": z.string().describe(
    "The role definition id that will be granted to the Principal.",
  ),
});

const JitSchedulingPolicyInput = z.object({
  "type": z.string().describe(
    "The type of JIT schedule. Known values: NotSpecified, Once, Recurring.",
  ),
  "duration": z.string().describe("The required duration of the JIT request."),
  "startTime": z.string().describe("The start time of the request."),
});

const JitRequestPropertiesInput = z.object({
  "applicationResourceId": z.string().describe("The parent application id."),
  "jitAuthorizationPolicies": z.array(JitAuthorizationPoliciesInput).describe(
    "The JIT authorization policies.",
  ),
  "jitSchedulingPolicy": JitSchedulingPolicyInput.describe(
    "The JIT request properties.",
  ),
});

const JitAuthorizationPoliciesCreate: z.ZodType = z.object({
  "principalId": z.string().nullish(),
  "roleDefinitionId": z.string().nullish(),
});

const JitSchedulingPolicyCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "duration": z.string().nullish(),
  "startTime": z.string().nullish(),
});

const JitRequestPropertiesCreate: z.ZodType = z.object({
  "applicationResourceId": z.string().nullish(),
  "jitAuthorizationPolicies": z.array(JitAuthorizationPoliciesCreate).nullish(),
  "jitSchedulingPolicy": JitSchedulingPolicyCreate.nullish(),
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

const JitAuthorizationPolicies = z.looseObject({
  "principalId": z.string().describe(
    "The the principal id that will be granted JIT access.",
  ).nullish(),
  "roleDefinitionId": z.string().describe(
    "The role definition id that will be granted to the Principal.",
  ).nullish(),
});

const JitSchedulingPolicy = z.looseObject({
  "type": z.string().describe("The type of JIT schedule.").nullish(),
  "duration": z.string().describe("The required duration of the JIT request.")
    .nullish(),
  "startTime": z.string().describe("The start time of the request.").nullish(),
});

const ApplicationClientDetails = z.looseObject({
  "oid": z.string().describe("The client Oid.").nullish(),
  "puid": z.string().describe("The client Puid").nullish(),
  "applicationId": z.string().describe("The client application Id.").nullish(),
});

const JitRequestProperties = z.looseObject({
  "applicationResourceId": z.string().describe("The parent application id.")
    .nullish(),
  "publisherTenantId": z.string().describe("The publisher tenant id.")
    .nullish(),
  "jitAuthorizationPolicies": z.array(JitAuthorizationPolicies).describe(
    "The JIT authorization policies.",
  ).nullish(),
  "jitSchedulingPolicy": JitSchedulingPolicy.describe(
    "The JIT request properties.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The JIT request provisioning state.",
  ).nullish(),
  "jitRequestState": z.string().describe("The JIT request state.").nullish(),
  "createdBy": ApplicationClientDetails.describe(
    "The client entity that created the JIT request.",
  ).nullish(),
  "updatedBy": ApplicationClientDetails.describe(
    "The client entity that last updated the JIT request.",
  ).nullish(),
});

const JitRequestDefinition = z.looseObject({
  "id": z.string().describe("Resource ID").nullish(),
  "name": z.string().describe("Resource name").nullish(),
  "type": z.string().describe("Resource type").nullish(),
  "location": z.string().describe("Resource location").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "systemData": SystemData.describe(
    "Metadata pertaining to creation and last modification of the resource.",
  ).nullish(),
  "properties": JitRequestProperties.describe("The JIT request properties.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": JitRequestPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = [];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

/** The PATCH body: the Update-visible fields of the global arguments. */
const UPDATE_BODY: BodySpec = { schema: UpdateBodySchema };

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
  "name": z.string().describe(
    "Name of the jit-request (path parameter jitRequestName).",
  ).optional(),
  "location": z.string().describe("Resource location").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "properties": JitRequestPropertiesInput.describe(
    "The JIT request properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Solutions/jitRequests. Registered at `@swamp/azure/solutions/jit-request`. */
export const model = {
  type: "@swamp/azure/solutions/jit-request",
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
      description: "Microsoft.Solutions/jitRequests as last read from Azure",
      schema: JitRequestDefinition,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the jit-request, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the JIT request.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the jit-request is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates the JIT request.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the JIT request.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
  },
};
