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

// Auto-generated extension model for @swamp/azure/migrate/assessment-project-machine
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Migrate/assessmentProjects/machines.
 *
 * Get a Machine
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/machines/{machineName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-01-15",
      "2024-01-01-preview",
      "2023-09-09-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-15",
      "2019-10-01",
    ],
  },
  "list:listByAssessmentProject": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/machines",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "pageSize",
        "wire": "pageSize",
      },
      {
        "arg": "continuationToken",
        "wire": "continuationToken",
      },
      {
        "arg": "totalRecordCount",
        "wire": "totalRecordCount",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-01-15",
      "2024-01-01-preview",
      "2023-09-09-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-15",
      "2019-10-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Migrate",
    "resourceType": "assessmentProjects/machines",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/machines/{machineName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "projectName": "projectName",
      "machineName": "name",
    },
    "knownApiVersions": [
      "2024-01-15",
      "2024-01-01-preview",
      "2023-09-09-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-15",
      "2019-10-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const WorkloadSummary = z.looseObject({
  "oracleInstances": z.number().int().describe("Gets or sets oracle databases.")
    .nullish(),
  "springApps": z.number().int().describe("Gets or sets oracle databases.")
    .nullish(),
});

const ErrorSchema = z.looseObject({
  "id": z.number().int().describe("Gets the error ID.").nullish(),
  "code": z.string().describe("Gets the error code.").nullish(),
  "runAsAccountId": z.string().describe("Gets the Run as account ID.")
    .nullish(),
  "applianceName": z.string().describe("Gets the Appliance name.").nullish(),
  "message": z.string().describe("Gets the error message.").nullish(),
  "summaryMessage": z.string().describe("Gets the error summary message.")
    .nullish(),
  "agentScenario": z.string().describe(
    "Gets the agent scenario where this error occurred.",
  ).nullish(),
  "possibleCauses": z.string().describe("Gets the error possible causes.")
    .nullish(),
  "recommendedAction": z.string().describe(
    "Gets the recommended action for the error.",
  ).nullish(),
  "severity": z.string().describe("Gets the error severity.").nullish(),
  "messageParameters": z.record(z.string(), z.string().nullable()).describe(
    "Gets the error message parameters.",
  ).nullish(),
  "updatedTimeStamp": z.string().describe(
    "Gets the time stamp when the error was updated.",
  ).nullish(),
  "impactedAssessmentType": z.string().describe(
    "Gets the type of assessment impacted by this error.",
  ).nullish(),
});

const ProcessorInfo = z.looseObject({
  "name": z.string().describe("Gets or sets the name \\ model of a processor.")
    .nullish(),
  "numberOfSockets": z.number().int().describe(
    "Gets or sets the number of sockets.",
  ).nullish(),
  "numberOfCoresPerSocket": z.number().int().describe(
    "Gets or sets the number of cores in a socket.",
  ).nullish(),
});

const ProductSupportStatus = z.looseObject({
  "currentVersion": z.string().describe(
    "Gets or sets current version of ServicePack.",
  ).nullish(),
  "servicePackStatus": z.string().describe(
    "Gets or sets ServicePack of the product.",
  ).nullish(),
  "esuStatus": z.string().describe(
    "Gets or sets the Extended Security Update ESU status.",
  ).nullish(),
  "supportStatus": z.string().describe(
    "Gets or sets the support status of the product.",
  ).nullish(),
  "eta": z.number().int().describe("Gets or sets the ETA.").nullish(),
  "currentEsuYear": z.string().describe(
    "Gets or sets the current ESU support year.",
  ).nullish(),
  "mainstreamEndDate": z.string().describe(
    "Gets or sets the main stream end date of the product.",
  ).nullish(),
  "extendedSupportEndDate": z.string().describe(
    "Gets or sets the extended support end date of the product.",
  ).nullish(),
  "extendedSecurityUpdateYear1EndDate": z.string().describe(
    "Gets or sets the extended security update year 1 end date of the product.",
  ).nullish(),
  "extendedSecurityUpdateYear2EndDate": z.string().describe(
    "Gets or sets the extended security update year 2 end date of the product.",
  ).nullish(),
  "extendedSecurityUpdateYear3EndDate": z.string().describe(
    "Gets or sets the extended security update year 3 end date of the product.",
  ).nullish(),
});

const Disk = z.looseObject({
  "gigabytesAllocated": z.number().describe(
    "Gigabytes of storage provisioned for this disk.",
  ).nullish(),
  "displayName": z.string().describe("User friendly name of the disk.")
    .nullish(),
});

const NetworkAdapter = z.looseObject({
  "macAddress": z.string().describe("MAC Address of the network adapter.")
    .nullish(),
  "ipAddresses": z.array(z.string()).describe(
    "List of IP Addresses on the network adapter.",
  ).nullish(),
  "displayName": z.string().describe(
    "User friendly name of the network adapter.",
  ).nullish(),
});

const MachineProperties = z.looseObject({
  "workloadSummary": WorkloadSummary.describe("Gets or sets workload summary.")
    .nullish(),
  "errors": z.array(ErrorSchema).describe("List of errors for this machine.")
    .nullish(),
  "hostProcessor": ProcessorInfo.describe("Gets Processor details of the host.")
    .nullish(),
  "productSupportStatus": ProductSupportStatus.describe(
    "Gets the product support status related details.",
  ).nullish(),
  "discoveryMachineArmId": z.string().describe(
    "Site id of machine discovered in private data center.",
  ).nullish(),
  "datacenterManagementServerArmId": z.string().describe(
    "The data center management server ARM Id for the machine.",
  ).nullish(),
  "datacenterManagementServerName": z.string().describe(
    "The data center management server name for the machine.",
  ).nullish(),
  "bootType": z.string().describe(
    "Boot type of machine discovered in private data center.",
  ).nullish(),
  "displayName": z.string().describe("Display Name of the Machine.").nullish(),
  "megabytesOfMemory": z.number().describe(
    "Megabytes of memory found allocated for the machine in private data center.",
  ).nullish(),
  "numberOfCores": z.number().int().describe(
    "Number of CPU cores found on the machine.",
  ).nullish(),
  "operatingSystemType": z.string().describe(
    "Operating system as reported by datacenter management solution.",
  ).nullish(),
  "operatingSystemName": z.string().describe(
    "Operating system as reported by datacenter management solution.",
  ).nullish(),
  "operatingSystemVersion": z.string().describe(
    "Operating system version as reported by datacenter management solution.",
  ).nullish(),
  "description": z.string().describe("Description for the machine.").nullish(),
  "createdTimestamp": z.string().describe("When was machine first created.")
    .nullish(),
  "disks": z.record(z.string(), Disk.nullable()).describe(
    "Disks attached to the machine discovered in private data center.",
  ).nullish(),
  "groups": z.array(z.string()).describe(
    "Gets the References to the groups that this machine is member of.",
  ).nullish(),
  "networkAdapters": z.record(z.string(), NetworkAdapter.nullable()).describe(
    "Network adapters attached to the machine discovered in private data center.",
  ).nullish(),
  "sqlInstances": z.array(z.string()).describe(
    "SQL instances discovered on the machine.",
  ).nullish(),
  "webApplications": z.array(z.string()).describe(
    "Web applications discovered on the machine.",
  ).nullish(),
  "updatedTimestamp": z.string().describe("When was machine last updated.")
    .nullish(),
});

const Machine = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": MachineProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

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
  "projectName": z.string().describe("Path parameter projectName.").optional(),
  "name": z.string().describe(
    "Name of the assessment-project-machine (path parameter machineName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Migrate/assessmentProjects/machines. Registered at `@swamp/azure/migrate/assessment-project-machine`. */
export const model = {
  type: "@swamp/azure/migrate/assessment-project-machine",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, projectName, name",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.18.2",
      description:
        "Added: subscriptionId, resourceGroupName, projectName, name",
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
        "Microsoft.Migrate/assessmentProjects/machines as last read from Azure",
      schema: Machine,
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
        "A assessment-project-machine found by list, named from its ARM ID",
      schema: Machine,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a Machine",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the assessment-project-machine is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List assessment-project-machine resources; each is stored as an item named from its ARM ID. Operations: listByAssessmentProject.",
      arguments: z.object({
        listOperation: z.enum(["listByAssessmentProject"]).default(
          "listByAssessmentProject",
        )
          .describe("Which list operation to call"),
        "$filter": z.string().describe("Filter query.").optional(),
        "pageSize": z.number().int().describe(
          "Optional parameter for page size.",
        ).optional(),
        "continuationToken": z.string().describe(
          "Optional parameter for continuation token.",
        ).optional(),
        "totalRecordCount": z.number().int().describe("Total record count.")
          .optional(),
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
