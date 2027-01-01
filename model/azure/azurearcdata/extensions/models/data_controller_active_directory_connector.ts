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

// Auto-generated extension model for @swamp/azure/azurearcdata/data-controller-active-directory-connector
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureArcData/dataControllers/activeDirectoryConnectors.
 *
 * Active directory connector resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/dataControllers/{dataControllerName}/activeDirectoryConnectors/{activeDirectoryConnectorName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-15-preview",
      "2022-06-15-preview",
      "2022-03-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/dataControllers/{dataControllerName}/activeDirectoryConnectors/{activeDirectoryConnectorName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-15-preview",
      "2022-06-15-preview",
      "2022-03-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/dataControllers/{dataControllerName}/activeDirectoryConnectors/{activeDirectoryConnectorName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-15-preview",
      "2022-06-15-preview",
      "2022-03-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/dataControllers/{dataControllerName}/activeDirectoryConnectors",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-15-preview",
      "2022-06-15-preview",
      "2022-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureArcData",
    "resourceType": "dataControllers/activeDirectoryConnectors",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/dataControllers/{dataControllerName}/activeDirectoryConnectors/{activeDirectoryConnectorName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "dataControllerName": "dataControllerName",
      "activeDirectoryConnectorName": "name",
    },
    "knownApiVersions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-15-preview",
      "2022-06-15-preview",
      "2022-03-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-03-01-preview",
        null,
      ],
      [
        "properties",
        "2024-01-01",
        null,
      ],
      [
        "properties.domainServiceAccountLoginInformation",
        "2024-01-01",
        null,
      ],
      [
        "properties.domainServiceAccountLoginInformation.username",
        "2024-01-01",
        null,
      ],
      [
        "properties.domainServiceAccountLoginInformation.password",
        "2024-01-01",
        null,
      ],
      [
        "properties.spec",
        "2024-01-01",
        null,
      ],
      [
        "properties.spec.activeDirectory",
        "2024-01-01",
        null,
      ],
      [
        "properties.spec.activeDirectory.realm",
        "2024-01-01",
        null,
      ],
      [
        "properties.spec.activeDirectory.netbiosDomainName",
        "2024-01-01",
        null,
      ],
      [
        "properties.spec.activeDirectory.serviceAccountProvisioning",
        "2024-01-01",
        null,
      ],
      [
        "properties.spec.activeDirectory.ouDistinguishedName",
        "2024-01-01",
        null,
      ],
      [
        "properties.spec.activeDirectory.domainControllers",
        "2024-01-01",
        null,
      ],
      [
        "properties.spec.activeDirectory.domainControllers.primaryDomainController",
        "2024-01-01",
        null,
      ],
      [
        "properties.spec.activeDirectory.domainControllers.primaryDomainController.hostname",
        "2024-01-01",
        null,
      ],
      [
        "properties.spec.activeDirectory.domainControllers.secondaryDomainControllers",
        "2024-01-01",
        null,
      ],
      [
        "properties.spec.activeDirectory.domainControllers.secondaryDomainControllers[].hostname",
        "2024-01-01",
        null,
      ],
      [
        "properties.spec.dns",
        "2024-01-01",
        null,
      ],
      [
        "properties.spec.dns.domainName",
        "2024-01-01",
        null,
      ],
      [
        "properties.spec.dns.nameserverIPAddresses",
        "2024-01-01",
        null,
      ],
      [
        "properties.spec.dns.replicas",
        "2024-01-01",
        null,
      ],
      [
        "properties.spec.dns.preferK8sDnsForPtrLookups",
        "2024-01-01",
        null,
      ],
      [
        "properties.status",
        "2024-01-01",
        null,
      ],
      [
        "properties.status.lastUpdateTime",
        "2024-01-01",
        null,
      ],
      [
        "properties.status.observedGeneration",
        "2024-01-01",
        null,
      ],
      [
        "properties.status.state",
        "2024-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const BasicLoginInformationInput = z.object({
  "username": z.string().describe("Login username.").nullish(),
  "password": z.string().meta({ sensitive: true }).describe("Login password.")
    .nullish(),
});

const ActiveDirectoryDomainControllerInput = z.object({
  "hostname": z.string().describe(
    "Fully-qualified domain name of a domain controller in the AD domain.",
  ),
});

const ActiveDirectoryDomainControllersInput = z.object({
  "primaryDomainController": ActiveDirectoryDomainControllerInput.describe(
    "Information about the Primary Domain Controller (PDC) in the AD domain.",
  ).nullish(),
  "secondaryDomainControllers": z.array(ActiveDirectoryDomainControllerInput)
    .describe("null").nullish(),
});

const ActiveDirectoryConnectorDomainDetailsInput = z.object({
  "realm": z.string().describe(
    "Name (uppercase) of the Active Directory domain that this AD connector will be associated with.",
  ),
  "netbiosDomainName": z.string().describe(
    "NETBIOS name of the Active Directory domain.",
  ).nullish(),
  "serviceAccountProvisioning": z.string().describe(
    "The service account provisioning mode for this Active Directory connector. Known values: automatic, manual.",
  ).nullish(),
  "ouDistinguishedName": z.string().describe(
    "The distinguished name of the Active Directory Organizational Unit.",
  ).nullish(),
  "domainControllers": ActiveDirectoryDomainControllersInput.describe("null")
    .nullish(),
});

const ActiveDirectoryConnectorDNSDetailsInput = z.object({
  "domainName": z.string().describe(
    "DNS domain name for which DNS lookups should be forwarded to the Active Directory DNS servers.",
  ).nullish(),
  "nameserverIPAddresses": z.array(z.string()).describe(
    "List of Active Directory DNS server IP addresses.",
  ),
  "replicas": z.number().int().describe(
    "Replica count for DNS proxy service. Default value is 1.",
  ).nullish(),
  "preferK8sDnsForPtrLookups": z.boolean().describe(
    "Flag indicating whether to prefer Kubernetes DNS server response over AD DNS server response for IP address lookups.",
  ).nullish(),
});

const ActiveDirectoryConnectorSpecInput = z.object({
  "activeDirectory": ActiveDirectoryConnectorDomainDetailsInput.describe(
    "null",
  ),
  "dns": ActiveDirectoryConnectorDNSDetailsInput.describe("null"),
});

const ActiveDirectoryConnectorStatusInput = z.looseObject({
  "lastUpdateTime": z.string().describe(
    "The time that the custom resource was last updated.",
  ).nullish(),
  "observedGeneration": z.number().int().describe(
    "The version of the replicaSet associated with the AD connector custom resource.",
  ).nullish(),
  "state": z.string().describe("The state of the AD connector custom resource.")
    .nullish(),
});

const ActiveDirectoryConnectorPropertiesInput = z.object({
  "domainServiceAccountLoginInformation": BasicLoginInformationInput.describe(
    "Username and password for domain service account authentication.",
  ).nullish(),
  "spec": ActiveDirectoryConnectorSpecInput.describe("null"),
  "status": ActiveDirectoryConnectorStatusInput.describe("null").nullish(),
});

const BasicLoginInformationCreate: z.ZodType = z.object({
  "username": z.string().nullish(),
  "password": z.string().nullish(),
});

const ActiveDirectoryDomainControllerCreate: z.ZodType = z.object({
  "hostname": z.string().nullish(),
});

const ActiveDirectoryDomainControllersCreate: z.ZodType = z.object({
  "primaryDomainController": ActiveDirectoryDomainControllerCreate.nullish(),
  "secondaryDomainControllers": z.array(ActiveDirectoryDomainControllerCreate)
    .nullish(),
});

const ActiveDirectoryConnectorDomainDetailsCreate: z.ZodType = z.object({
  "realm": z.string().nullish(),
  "netbiosDomainName": z.string().nullish(),
  "serviceAccountProvisioning": z.string().nullish(),
  "ouDistinguishedName": z.string().nullish(),
  "domainControllers": ActiveDirectoryDomainControllersCreate.nullish(),
});

const ActiveDirectoryConnectorDNSDetailsCreate: z.ZodType = z.object({
  "domainName": z.string().nullish(),
  "nameserverIPAddresses": z.array(z.string()).nullish(),
  "replicas": z.number().int().nullish(),
  "preferK8sDnsForPtrLookups": z.boolean().nullish(),
});

const ActiveDirectoryConnectorSpecCreate: z.ZodType = z.object({
  "activeDirectory": ActiveDirectoryConnectorDomainDetailsCreate.nullish(),
  "dns": ActiveDirectoryConnectorDNSDetailsCreate.nullish(),
});

const ActiveDirectoryConnectorStatusCreate: z.ZodType = z.looseObject({
  "lastUpdateTime": z.string().nullish(),
  "observedGeneration": z.number().int().nullish(),
  "state": z.string().nullish(),
});

const ActiveDirectoryConnectorPropertiesCreate: z.ZodType = z.object({
  "domainServiceAccountLoginInformation": BasicLoginInformationCreate.nullish(),
  "spec": ActiveDirectoryConnectorSpecCreate.nullish(),
  "status": ActiveDirectoryConnectorStatusCreate.nullish(),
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

const BasicLoginInformation = z.looseObject({
  "username": z.string().describe("Login username.").nullish(),
  "password": z.string().meta({ sensitive: true }).describe("Login password.")
    .nullish(),
});

const ActiveDirectoryDomainController = z.looseObject({
  "hostname": z.string().describe(
    "Fully-qualified domain name of a domain controller in the AD domain.",
  ).nullish(),
});

const ActiveDirectoryDomainControllers = z.looseObject({
  "primaryDomainController": ActiveDirectoryDomainController.describe(
    "Information about the Primary Domain Controller (PDC) in the AD domain.",
  ).nullish(),
  "secondaryDomainControllers": z.array(ActiveDirectoryDomainController)
    .describe("null").nullish(),
});

const ActiveDirectoryConnectorDomainDetails = z.looseObject({
  "realm": z.string().describe(
    "Name (uppercase) of the Active Directory domain that this AD connector will be associated with.",
  ).nullish(),
  "netbiosDomainName": z.string().describe(
    "NETBIOS name of the Active Directory domain.",
  ).nullish(),
  "serviceAccountProvisioning": z.string().describe(
    "The service account provisioning mode for this Active Directory connector.",
  ).nullish(),
  "ouDistinguishedName": z.string().describe(
    "The distinguished name of the Active Directory Organizational Unit.",
  ).nullish(),
  "domainControllers": ActiveDirectoryDomainControllers.describe("null")
    .nullish(),
});

const ActiveDirectoryConnectorDNSDetails = z.looseObject({
  "domainName": z.string().describe(
    "DNS domain name for which DNS lookups should be forwarded to the Active Directory DNS servers.",
  ).nullish(),
  "nameserverIPAddresses": z.array(z.string()).describe(
    "List of Active Directory DNS server IP addresses.",
  ).nullish(),
  "replicas": z.number().int().describe(
    "Replica count for DNS proxy service. Default value is 1.",
  ).nullish(),
  "preferK8sDnsForPtrLookups": z.boolean().describe(
    "Flag indicating whether to prefer Kubernetes DNS server response over AD DNS server response for IP address lookups.",
  ).nullish(),
});

const ActiveDirectoryConnectorSpec = z.looseObject({
  "activeDirectory": ActiveDirectoryConnectorDomainDetails.describe("null")
    .nullish(),
  "dns": ActiveDirectoryConnectorDNSDetails.describe("null").nullish(),
});

const ActiveDirectoryConnectorStatus = z.looseObject({
  "lastUpdateTime": z.string().describe(
    "The time that the custom resource was last updated.",
  ).nullish(),
  "observedGeneration": z.number().int().describe(
    "The version of the replicaSet associated with the AD connector custom resource.",
  ).nullish(),
  "state": z.string().describe("The state of the AD connector custom resource.")
    .nullish(),
});

const ActiveDirectoryConnectorProperties = z.looseObject({
  "domainServiceAccountLoginInformation": BasicLoginInformation.describe(
    "Username and password for domain service account authentication.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the Active Directory connector resource.",
  ).nullish(),
  "spec": ActiveDirectoryConnectorSpec.describe("null").nullish(),
  "status": ActiveDirectoryConnectorStatus.describe("null").nullish(),
});

const ActiveDirectoryConnectorResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the Active Directory connector instance",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ActiveDirectoryConnectorProperties.describe("null").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ActiveDirectoryConnectorPropertiesCreate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "dataControllerName": z.string().describe(
    "Path parameter dataControllerName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the data-controller-active-directory-connector (path parameter activeDirectoryConnectorName).",
  ).optional(),
  "properties": ActiveDirectoryConnectorPropertiesInput.describe("null")
    .nullish(),
});

/** Swamp extension model for Microsoft.AzureArcData/dataControllers/activeDirectoryConnectors. Registered at `@swamp/azure/azurearcdata/data-controller-active-directory-connector`. */
export const model = {
  type: "@swamp/azure/azurearcdata/data-controller-active-directory-connector",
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
        "Microsoft.AzureArcData/dataControllers/activeDirectoryConnectors as last read from Azure",
      schema: ActiveDirectoryConnectorResource,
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
        "A data-controller-active-directory-connector found by list, named from its ARM ID",
      schema: ActiveDirectoryConnectorResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the data-controller-active-directory-connector, or converge it to the definition (PUT is idempotent).",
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
      description: "Retrieves an Active Directory connector resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the data-controller-active-directory-connector is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes an Active Directory connector resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List data-controller-active-directory-connector resources; each is stored as an item named from its ARM ID. Operations: list.",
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
