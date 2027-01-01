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

// Auto-generated extension model for @swamp/azure/providerhub/provider-registration-authorized-application
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ProviderHub/providerRegistrations/authorizedApplications.
 *
 * Concrete proxy resource types can be created by aliasing this type using a specific property type.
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.ProviderHub/providerRegistrations/{providerNamespace}/authorizedApplications/{applicationId}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-02-01-preview",
      "2025-10-01",
      "2024-09-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ProviderHub/providerRegistrations/{providerNamespace}/authorizedApplications/{applicationId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-02-01-preview",
      "2025-10-01",
      "2024-09-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ProviderHub/providerRegistrations/{providerNamespace}/authorizedApplications/{applicationId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-02-01-preview",
      "2025-10-01",
      "2024-09-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ProviderHub/providerRegistrations/{providerNamespace}/authorizedApplications",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-02-01-preview",
      "2025-10-01",
      "2024-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ProviderHub",
    "resourceType": "providerRegistrations/authorizedApplications",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ProviderHub/providerRegistrations/{providerNamespace}/authorizedApplications/{applicationId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "providerNamespace": "providerNamespace",
      "applicationId": "name",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-02-01-preview",
      "2025-10-01",
      "2024-09-01",
    ],
    "fieldVersions": [
      [
        "properties.dataAuthorizations[].excludeApplicationIdFromManifest",
        "2025-10-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ApplicationProviderAuthorizationInput = z.object({
  "roleDefinitionId": z.string().describe(
    "The role definition ID for the application.",
  ).nullish(),
  "managedByRoleDefinitionId": z.string().describe(
    "The managed by role definition ID for the application.",
  ).nullish(),
});

const ApplicationDataAuthorizationInput = z.object({
  "role": z.string().describe(
    "The ownership role the application has on the resource types. The service owner role gives the application owner permissions. The limited owner role gives elevated permissions but does not allow all the permissions of a service owner, such as read/write on internal metadata. Known values: ServiceOwner, LimitedOwner.",
  ),
  "resourceTypes": z.array(z.string()).describe(
    "The resource types from the defined resource types in the provider namespace that the application can access. If no resource types are specified and the role is service owner, the default is * which is all resource types",
  ).nullish(),
  "excludeApplicationIdFromManifest": z.boolean().describe(
    "Exclude application id from 'providerAuthorizations' section of manifest?",
  ).nullish(),
});

const AuthorizedApplicationPropertiesInput = z.object({
  "providerAuthorization": ApplicationProviderAuthorizationInput.nullish(),
  "dataAuthorizations": z.array(ApplicationDataAuthorizationInput).describe(
    "The authorizations that determine the level of data access permissions on the specified resource types.",
  ).nullish(),
});

const ApplicationProviderAuthorizationCreate: z.ZodType = z.object({
  "roleDefinitionId": z.string().nullish(),
  "managedByRoleDefinitionId": z.string().nullish(),
});

const ApplicationDataAuthorizationCreate: z.ZodType = z.object({
  "role": z.string().nullish(),
  "resourceTypes": z.array(z.string()).nullish(),
  "excludeApplicationIdFromManifest": z.boolean().nullish(),
});

const AuthorizedApplicationPropertiesCreate: z.ZodType = z.object({
  "providerAuthorization": ApplicationProviderAuthorizationCreate.nullish(),
  "dataAuthorizations": z.array(ApplicationDataAuthorizationCreate).nullish(),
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

const ApplicationProviderAuthorization = z.looseObject({
  "roleDefinitionId": z.string().describe(
    "The role definition ID for the application.",
  ).nullish(),
  "managedByRoleDefinitionId": z.string().describe(
    "The managed by role definition ID for the application.",
  ).nullish(),
});

const ApplicationDataAuthorization = z.looseObject({
  "role": z.string().describe(
    "The ownership role the application has on the resource types. The service owner role gives the application owner permissions. The limited owner role gives elevated permissions but does not allow all the permissions of a service owner, such as read/write on internal metadata.",
  ).nullish(),
  "resourceTypes": z.array(z.string()).describe(
    "The resource types from the defined resource types in the provider namespace that the application can access. If no resource types are specified and the role is service owner, the default is * which is all resource types",
  ).nullish(),
  "excludeApplicationIdFromManifest": z.boolean().describe(
    "Exclude application id from 'providerAuthorizations' section of manifest?",
  ).nullish(),
});

const AuthorizedApplicationProperties = z.looseObject({
  "providerAuthorization": ApplicationProviderAuthorization.nullish(),
  "dataAuthorizations": z.array(ApplicationDataAuthorization).describe(
    "The authorizations that determine the level of data access permissions on the specified resource types.",
  ).nullish(),
  "provisioningState": z.string().describe("The provisioning state.").nullish(),
});

const AuthorizedApplication = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The application ID.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AuthorizedApplicationProperties.nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AuthorizedApplicationPropertiesCreate.nullish(),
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
  "providerNamespace": z.string().describe("Path parameter providerNamespace.")
    .optional(),
  "name": z.string().describe(
    "Name of the provider-registration-authorized-application (path parameter applicationId).",
  ).optional(),
  "properties": AuthorizedApplicationPropertiesInput.nullish(),
});

/** Swamp extension model for Microsoft.ProviderHub/providerRegistrations/authorizedApplications. Registered at `@swamp/azure/providerhub/provider-registration-authorized-application`. */
export const model = {
  type: "@swamp/azure/providerhub/provider-registration-authorized-application",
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
        "Microsoft.ProviderHub/providerRegistrations/authorizedApplications as last read from Azure",
      schema: AuthorizedApplication,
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
        "A provider-registration-authorized-application found by list, named from its ARM ID",
      schema: AuthorizedApplication,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the provider-registration-authorized-application, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the authorized application details.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the provider-registration-authorized-application is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes an authorized application.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List provider-registration-authorized-application resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
