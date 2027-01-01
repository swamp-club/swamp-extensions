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

// Auto-generated extension model for @swamp/azure/datareplication/replication-fabric-fabric-agent
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataReplication/replicationFabrics/fabricAgents.
 *
 * Fabric agent model.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataReplication/replicationFabrics/{fabricName}/fabricAgents/{fabricAgentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
      "2024-09-01",
      "2021-02-16-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataReplication/replicationFabrics/{fabricName}/fabricAgents/{fabricAgentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
      "2024-09-01",
      "2021-02-16-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataReplication/replicationFabrics/{fabricName}/fabricAgents/{fabricAgentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-05-01",
      "2024-09-01",
      "2021-02-16-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataReplication/replicationFabrics/{fabricName}/fabricAgents",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
      "2024-09-01",
      "2021-02-16-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataReplication",
    "resourceType": "replicationFabrics/fabricAgents",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataReplication/replicationFabrics/{fabricName}/fabricAgents/{fabricAgentName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "fabricName": "fabricName",
      "fabricAgentName": "name",
    },
    "knownApiVersions": [
      "2026-05-01",
      "2024-09-01",
      "2021-02-16-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-09-01",
        null,
      ],
      [
        "properties",
        "2024-09-01",
        null,
      ],
      [
        "properties.machineId",
        "2024-09-01",
        null,
      ],
      [
        "properties.machineName",
        "2024-09-01",
        null,
      ],
      [
        "properties.authenticationIdentity",
        "2024-09-01",
        null,
      ],
      [
        "properties.authenticationIdentity.tenantId",
        "2024-09-01",
        null,
      ],
      [
        "properties.authenticationIdentity.applicationId",
        "2024-09-01",
        null,
      ],
      [
        "properties.authenticationIdentity.objectId",
        "2024-09-01",
        null,
      ],
      [
        "properties.authenticationIdentity.audience",
        "2024-09-01",
        null,
      ],
      [
        "properties.authenticationIdentity.aadAuthority",
        "2024-09-01",
        null,
      ],
      [
        "properties.resourceAccessIdentity",
        "2024-09-01",
        null,
      ],
      [
        "properties.resourceAccessIdentity.tenantId",
        "2024-09-01",
        null,
      ],
      [
        "properties.resourceAccessIdentity.applicationId",
        "2024-09-01",
        null,
      ],
      [
        "properties.resourceAccessIdentity.objectId",
        "2024-09-01",
        null,
      ],
      [
        "properties.resourceAccessIdentity.audience",
        "2024-09-01",
        null,
      ],
      [
        "properties.resourceAccessIdentity.aadAuthority",
        "2024-09-01",
        null,
      ],
      [
        "properties.customProperties",
        "2024-09-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const IdentityModelInput = z.object({
  "tenantId": z.string().describe(
    "Gets or sets the tenant Id of the SPN with which fabric agent communicates to service.",
  ),
  "applicationId": z.string().describe(
    "Gets or sets the client/application Id of the SPN with which fabric agent communicates to service.",
  ),
  "objectId": z.string().describe(
    "Gets or sets the object Id of the SPN with which fabric agent communicates to service.",
  ),
  "audience": z.string().describe(
    "Gets or sets the audience of the SPN with which fabric agent communicates to service.",
  ),
  "aadAuthority": z.string().describe(
    "Gets or sets the authority of the SPN with which fabric agent communicates to service.",
  ),
});

const FabricAgentModelCustomPropertiesInput = z.looseObject({});

const FabricAgentModelPropertiesInput = z.object({
  "machineId": z.string().describe(
    "Gets or sets the machine Id where fabric agent is running.",
  ),
  "machineName": z.string().describe(
    "Gets or sets the machine name where fabric agent is running.",
  ),
  "authenticationIdentity": IdentityModelInput.describe("Identity model."),
  "resourceAccessIdentity": IdentityModelInput.describe("Identity model."),
  "customProperties": FabricAgentModelCustomPropertiesInput.describe(
    "Fabric agent model custom properties.",
  ),
});

const IdentityModelCreate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "applicationId": z.string().nullish(),
  "objectId": z.string().nullish(),
  "audience": z.string().nullish(),
  "aadAuthority": z.string().nullish(),
});

const VMwareFabricAgentModelCustomPropertiesCreate: z.ZodType = z.object({
  "biosId": z.string().nullish(),
  "marsAuthenticationIdentity": IdentityModelCreate.nullish(),
  "instanceType": z.literal("VMware"),
});

const FabricAgentModelCustomPropertiesCreate: z.ZodType = z.union([
  VMwareFabricAgentModelCustomPropertiesCreate,
  z.object({}),
]);

const FabricAgentModelPropertiesCreate: z.ZodType = z.object({
  "machineId": z.string().nullish(),
  "machineName": z.string().nullish(),
  "authenticationIdentity": IdentityModelCreate.nullish(),
  "resourceAccessIdentity": IdentityModelCreate.nullish(),
  "customProperties": FabricAgentModelCustomPropertiesCreate.nullish(),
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

const IdentityModel = z.looseObject({
  "tenantId": z.string().describe(
    "Gets or sets the tenant Id of the SPN with which fabric agent communicates to service.",
  ).nullish(),
  "applicationId": z.string().describe(
    "Gets or sets the client/application Id of the SPN with which fabric agent communicates to service.",
  ).nullish(),
  "objectId": z.string().describe(
    "Gets or sets the object Id of the SPN with which fabric agent communicates to service.",
  ).nullish(),
  "audience": z.string().describe(
    "Gets or sets the audience of the SPN with which fabric agent communicates to service.",
  ).nullish(),
  "aadAuthority": z.string().describe(
    "Gets or sets the authority of the SPN with which fabric agent communicates to service.",
  ).nullish(),
});

const InnerHealthErrorModel = z.looseObject({
  "code": z.string().describe("Gets or sets the error code.").nullish(),
  "healthCategory": z.string().describe("Gets or sets the health category.")
    .nullish(),
  "category": z.string().describe("Gets or sets the error category.").nullish(),
  "severity": z.string().describe("Gets or sets the error severity.").nullish(),
  "source": z.string().describe("Gets or sets the error source.").nullish(),
  "creationTime": z.string().describe("Gets or sets the error creation time.")
    .nullish(),
  "isCustomerResolvable": z.boolean().describe(
    "Gets or sets a value indicating whether the error is customer resolvable.",
  ).nullish(),
  "summary": z.string().describe("Gets or sets the error summary.").nullish(),
  "message": z.string().describe("Gets or sets the error message.").nullish(),
  "causes": z.string().describe("Gets or sets possible causes of the error.")
    .nullish(),
  "recommendation": z.string().describe(
    "Gets or sets recommended action to resolve the error.",
  ).nullish(),
});

const HealthErrorModel = z.looseObject({
  "affectedResourceType": z.string().describe(
    "Gets or sets the type of affected resource type.",
  ).nullish(),
  "affectedResourceCorrelationIds": z.array(z.string()).describe(
    "Gets or sets the list of affected resource correlation Ids. This can be used to uniquely identify the count of items affected by a specific category and severity as well as count of item affected by an specific issue.",
  ).nullish(),
  "childErrors": z.array(InnerHealthErrorModel).describe(
    "Gets or sets a list of child health errors associated with this error.",
  ).nullish(),
  "code": z.string().describe("Gets or sets the error code.").nullish(),
  "healthCategory": z.string().describe("Gets or sets the health category.")
    .nullish(),
  "category": z.string().describe("Gets or sets the error category.").nullish(),
  "severity": z.string().describe("Gets or sets the error severity.").nullish(),
  "source": z.string().describe("Gets or sets the error source.").nullish(),
  "creationTime": z.string().describe("Gets or sets the error creation time.")
    .nullish(),
  "isCustomerResolvable": z.boolean().describe(
    "Gets or sets a value indicating whether the error is customer resolvable.",
  ).nullish(),
  "summary": z.string().describe("Gets or sets the error summary.").nullish(),
  "message": z.string().describe("Gets or sets the error message.").nullish(),
  "causes": z.string().describe("Gets or sets possible causes of the error.")
    .nullish(),
  "recommendation": z.string().describe(
    "Gets or sets recommended action to resolve the error.",
  ).nullish(),
});

const FabricAgentModelCustomProperties = z.looseObject({});

const FabricAgentModelProperties = z.looseObject({
  "correlationId": z.string().describe(
    "Gets or sets the fabric agent correlation Id.",
  ).nullish(),
  "machineId": z.string().describe(
    "Gets or sets the machine Id where fabric agent is running.",
  ).nullish(),
  "machineName": z.string().describe(
    "Gets or sets the machine name where fabric agent is running.",
  ).nullish(),
  "authenticationIdentity": IdentityModel.describe("Identity model.").nullish(),
  "resourceAccessIdentity": IdentityModel.describe("Identity model.").nullish(),
  "isResponsive": z.boolean().describe(
    "Gets or sets a value indicating whether the fabric agent is responsive.",
  ).nullish(),
  "lastHeartbeat": z.string().describe(
    "Gets or sets the time when last heartbeat was sent by the fabric agent.",
  ).nullish(),
  "versionNumber": z.string().describe("Gets or sets the fabric agent version.")
    .nullish(),
  "provisioningState": z.string().describe(
    "Gets or sets the provisioning state of the fabric agent.",
  ).nullish(),
  "healthErrors": z.array(HealthErrorModel).describe(
    "Gets or sets the list of health errors.",
  ).nullish(),
  "customProperties": FabricAgentModelCustomProperties.describe(
    "Fabric agent model custom properties.",
  ).nullish(),
});

const FabricAgentModel = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The fabric agent name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": FabricAgentModelProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": FabricAgentModelPropertiesCreate.nullish(),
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
  "fabricName": z.string().describe("Path parameter fabricName.").optional(),
  "name": z.string().describe(
    "Name of the replication-fabric-fabric-agent (path parameter fabricAgentName).",
  ).optional(),
  "properties": FabricAgentModelPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DataReplication/replicationFabrics/fabricAgents. Registered at `@swamp/azure/datareplication/replication-fabric-fabric-agent`. */
export const model = {
  type: "@swamp/azure/datareplication/replication-fabric-fabric-agent",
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
        "Microsoft.DataReplication/replicationFabrics/fabricAgents as last read from Azure",
      schema: FabricAgentModel,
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
        "A replication-fabric-fabric-agent found by list, named from its ARM ID",
      schema: FabricAgentModel,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the replication-fabric-fabric-agent, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the details of the fabric agent.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the replication-fabric-fabric-agent is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes fabric agent.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List replication-fabric-fabric-agent resources; each is stored as an item named from its ARM ID. Operations: list.",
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
