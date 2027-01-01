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

// Auto-generated extension model for @swamp/azure/containerservice/container-service
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ContainerService/containerServices.
 *
 * Gets the properties of the specified container service in the specified subscription and resource group. The operation returns the properties including state, orchestrator, number of masters and agents, and FQDNs of masters and agents.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/containerServices/{containerServiceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-01-31",
      "2016-09-30",
      "2016-03-30",
      "2015-11-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/containerServices/{containerServiceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-01-31",
      "2016-09-30",
      "2016-03-30",
      "2015-11-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/containerServices/{containerServiceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2017-01-31",
      "2016-09-30",
      "2016-03-30",
      "2015-11-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/containerServices",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-01-31",
      "2016-09-30",
      "2016-03-30",
      "2015-11-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ContainerService/containerServices",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-01-31",
      "2016-09-30",
      "2016-03-30",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ContainerService",
    "resourceType": "containerServices",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/containerServices/{containerServiceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "containerServiceName": "name",
    },
    "knownApiVersions": [
      "2017-01-31",
      "2016-09-30",
      "2016-03-30",
      "2015-11-01-preview",
    ],
    "fieldVersions": [
      [
        "location",
        "2016-03-30",
        null,
      ],
      [
        "tags",
        "2016-03-30",
        null,
      ],
      [
        "properties",
        "2016-03-30",
        null,
      ],
      [
        "properties.orchestratorProfile",
        "2016-03-30",
        null,
      ],
      [
        "properties.orchestratorProfile.orchestratorType",
        "2016-03-30",
        null,
      ],
      [
        "properties.customProfile",
        "2016-09-30",
        null,
      ],
      [
        "properties.customProfile.orchestrator",
        "2016-09-30",
        null,
      ],
      [
        "properties.servicePrincipalProfile",
        "2016-09-30",
        null,
      ],
      [
        "properties.servicePrincipalProfile.clientId",
        "2016-09-30",
        null,
      ],
      [
        "properties.servicePrincipalProfile.secret",
        "2016-09-30",
        null,
      ],
      [
        "properties.masterProfile",
        "2016-03-30",
        null,
      ],
      [
        "properties.masterProfile.count",
        "2016-03-30",
        null,
      ],
      [
        "properties.masterProfile.dnsPrefix",
        "2016-03-30",
        null,
      ],
      [
        "properties.agentPoolProfiles",
        "2016-03-30",
        null,
      ],
      [
        "properties.agentPoolProfiles[].name",
        "2016-03-30",
        null,
      ],
      [
        "properties.agentPoolProfiles[].count",
        "2016-03-30",
        null,
      ],
      [
        "properties.agentPoolProfiles[].vmSize",
        "2016-03-30",
        null,
      ],
      [
        "properties.agentPoolProfiles[].dnsPrefix",
        "2016-03-30",
        null,
      ],
      [
        "properties.windowsProfile",
        "2016-03-30",
        null,
      ],
      [
        "properties.windowsProfile.adminUsername",
        "2016-03-30",
        null,
      ],
      [
        "properties.windowsProfile.adminPassword",
        "2016-03-30",
        null,
      ],
      [
        "properties.linuxProfile",
        "2016-03-30",
        null,
      ],
      [
        "properties.linuxProfile.adminUsername",
        "2016-03-30",
        null,
      ],
      [
        "properties.linuxProfile.ssh",
        "2016-03-30",
        null,
      ],
      [
        "properties.linuxProfile.ssh.publicKeys",
        "2016-03-30",
        null,
      ],
      [
        "properties.linuxProfile.ssh.publicKeys[].keyData",
        "2016-03-30",
        null,
      ],
      [
        "properties.diagnosticsProfile",
        "2016-03-30",
        null,
      ],
      [
        "properties.diagnosticsProfile.vmDiagnostics",
        "2016-03-30",
        null,
      ],
      [
        "properties.diagnosticsProfile.vmDiagnostics.enabled",
        "2016-03-30",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ContainerServiceOrchestratorProfileInput = z.object({
  "orchestratorType": z.enum(["Swarm", "DCOS", "Custom", "Kubernetes"])
    .describe(
      "The orchestrator to use to manage container service cluster resources. Valid values are Swarm, DCOS, and Custom.",
    ),
});

const ContainerServiceCustomProfileInput = z.object({
  "orchestrator": z.string().describe(
    "The name of the custom orchestrator to use.",
  ),
});

const ContainerServiceServicePrincipalProfileInput = z.object({
  "clientId": z.string().describe("The ID for the service principal."),
  "secret": z.string().meta({ sensitive: true }).describe(
    "The secret password associated with the service principal.",
  ),
});

const ContainerServiceMasterProfileInput = z.object({
  "count": z.number().int().describe(
    "Number of masters (VMs) in the container service cluster. Allowed values are 1, 3, and 5. The default value is 1.",
  ).nullish(),
  "dnsPrefix": z.string().describe(
    "DNS prefix to be used to create the FQDN for master.",
  ),
});

const ContainerServiceAgentPoolProfileInput = z.object({
  "name": z.string().describe(
    "Unique name of the agent pool profile in the context of the subscription and resource group.",
  ),
  "count": z.number().int().describe(
    "Number of agents (VMs) to host docker containers. Allowed values must be in the range of 1 to 100 (inclusive). The default value is 1. ",
  ),
  "vmSize": z.string().describe(
    "Size of agent VMs. Known values: Standard_A0, Standard_A1, Standard_A2, Standard_A3, Standard_A4, Standard_A5, Standard_A6, Standard_A7, Standard_A8, Standard_A9, Standard_A10, Standard_A11, Standard_D1, Standard_D2, Standard_D3, Standard_D4, Standard_D11, Standard_D12, Standard_D13, Standard_D14, Standard_D1_v2, Standard_D2_v2, Standard_D3_v2, Standard_D4_v2, Standard_D5_v2, Standard_D11_v2, Standard_D12_v2, Standard_D13_v2, Standard_D14_v2, Standard_G1, Standard_G2, Standard_G3, Standard_G4, Standard_G5, Standard_DS1, Standard_DS2, Standard_DS3, Standard_DS4, Standard_DS11, Standard_DS12, Standard_DS13, Standard_DS14, Standard_GS1, Standard_GS2, Standard_GS3, Standard_GS4, Standard_GS5.",
  ),
  "dnsPrefix": z.string().describe(
    "DNS prefix to be used to create the FQDN for the agent pool.",
  ),
});

const ContainerServiceWindowsProfileInput = z.object({
  "adminUsername": z.string().describe(
    "The administrator username to use for Windows VMs.",
  ),
  "adminPassword": z.string().meta({ sensitive: true }).describe(
    "The administrator password to use for Windows VMs.",
  ),
});

const ContainerServiceSshPublicKeyInput = z.object({
  "keyData": z.string().describe(
    "Certificate public key used to authenticate with VMs through SSH. The certificate must be in PEM format with or without headers.",
  ),
});

const ContainerServiceSshConfigurationInput = z.object({
  "publicKeys": z.array(ContainerServiceSshPublicKeyInput).describe(
    "the list of SSH public keys used to authenticate with Linux-based VMs.",
  ),
});

const ContainerServiceLinuxProfileInput = z.object({
  "adminUsername": z.string().describe(
    "The administrator username to use for Linux VMs.",
  ),
  "ssh": ContainerServiceSshConfigurationInput.describe(
    "The ssh key configuration for Linux VMs.",
  ),
});

const ContainerServiceVMDiagnosticsInput = z.object({
  "enabled": z.boolean().describe(
    "Whether the VM diagnostic agent is provisioned on the VM.",
  ),
});

const ContainerServiceDiagnosticsProfileInput = z.object({
  "vmDiagnostics": ContainerServiceVMDiagnosticsInput.describe(
    "Profile for the container service VM diagnostic agent.",
  ),
});

const ContainerServicePropertiesInput = z.object({
  "orchestratorProfile": ContainerServiceOrchestratorProfileInput.describe(
    "Properties of the orchestrator.",
  ).nullish(),
  "customProfile": ContainerServiceCustomProfileInput.describe(
    "Properties for custom clusters.",
  ).nullish(),
  "servicePrincipalProfile": ContainerServiceServicePrincipalProfileInput
    .describe("Properties for cluster service principals.").nullish(),
  "masterProfile": ContainerServiceMasterProfileInput.describe(
    "Properties of master agents.",
  ),
  "agentPoolProfiles": z.array(ContainerServiceAgentPoolProfileInput).describe(
    "Properties of the agent pool.",
  ),
  "windowsProfile": ContainerServiceWindowsProfileInput.describe(
    "Properties of Windows VMs.",
  ).nullish(),
  "linuxProfile": ContainerServiceLinuxProfileInput.describe(
    "Properties of Linux VMs.",
  ),
  "diagnosticsProfile": ContainerServiceDiagnosticsProfileInput.describe(
    "Properties of the diagnostic agent.",
  ).nullish(),
});

const ContainerServiceOrchestratorProfileCreate: z.ZodType = z.object({
  "orchestratorType": z.string().nullish(),
});

const ContainerServiceCustomProfileCreate: z.ZodType = z.object({
  "orchestrator": z.string().nullish(),
});

const ContainerServiceServicePrincipalProfileCreate: z.ZodType = z.object({
  "clientId": z.string().nullish(),
  "secret": z.string().nullish(),
});

const ContainerServiceMasterProfileCreate: z.ZodType = z.object({
  "count": z.number().int().nullish(),
  "dnsPrefix": z.string().nullish(),
});

const ContainerServiceAgentPoolProfileCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "count": z.number().int().nullish(),
  "vmSize": z.string().nullish(),
  "dnsPrefix": z.string().nullish(),
});

const ContainerServiceWindowsProfileCreate: z.ZodType = z.object({
  "adminUsername": z.string().nullish(),
  "adminPassword": z.string().nullish(),
});

const ContainerServiceSshPublicKeyCreate: z.ZodType = z.object({
  "keyData": z.string().nullish(),
});

const ContainerServiceSshConfigurationCreate: z.ZodType = z.object({
  "publicKeys": z.array(ContainerServiceSshPublicKeyCreate).nullish(),
});

const ContainerServiceLinuxProfileCreate: z.ZodType = z.object({
  "adminUsername": z.string().nullish(),
  "ssh": ContainerServiceSshConfigurationCreate.nullish(),
});

const ContainerServiceVMDiagnosticsCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const ContainerServiceDiagnosticsProfileCreate: z.ZodType = z.object({
  "vmDiagnostics": ContainerServiceVMDiagnosticsCreate.nullish(),
});

const ContainerServicePropertiesCreate: z.ZodType = z.object({
  "orchestratorProfile": ContainerServiceOrchestratorProfileCreate.nullish(),
  "customProfile": ContainerServiceCustomProfileCreate.nullish(),
  "servicePrincipalProfile": ContainerServiceServicePrincipalProfileCreate
    .nullish(),
  "masterProfile": ContainerServiceMasterProfileCreate.nullish(),
  "agentPoolProfiles": z.array(ContainerServiceAgentPoolProfileCreate)
    .nullish(),
  "windowsProfile": ContainerServiceWindowsProfileCreate.nullish(),
  "linuxProfile": ContainerServiceLinuxProfileCreate.nullish(),
  "diagnosticsProfile": ContainerServiceDiagnosticsProfileCreate.nullish(),
});

const ContainerServiceOrchestratorProfile = z.looseObject({
  "orchestratorType": z.string().describe(
    "The orchestrator to use to manage container service cluster resources. Valid values are Swarm, DCOS, and Custom.",
  ).nullish(),
});

const ContainerServiceCustomProfile = z.looseObject({
  "orchestrator": z.string().describe(
    "The name of the custom orchestrator to use.",
  ).nullish(),
});

const ContainerServiceServicePrincipalProfile = z.looseObject({
  "clientId": z.string().describe("The ID for the service principal.")
    .nullish(),
  "secret": z.string().meta({ sensitive: true }).describe(
    "The secret password associated with the service principal.",
  ).nullish(),
});

const ContainerServiceMasterProfile = z.looseObject({
  "count": z.number().int().describe(
    "Number of masters (VMs) in the container service cluster. Allowed values are 1, 3, and 5. The default value is 1.",
  ).nullish(),
  "dnsPrefix": z.string().describe(
    "DNS prefix to be used to create the FQDN for master.",
  ).nullish(),
  "fqdn": z.string().describe("FQDN for the master.").nullish(),
});

const ContainerServiceAgentPoolProfile = z.looseObject({
  "name": z.string().describe(
    "Unique name of the agent pool profile in the context of the subscription and resource group.",
  ).nullish(),
  "count": z.number().int().describe(
    "Number of agents (VMs) to host docker containers. Allowed values must be in the range of 1 to 100 (inclusive). The default value is 1. ",
  ).nullish(),
  "vmSize": z.string().describe("Size of agent VMs.").nullish(),
  "dnsPrefix": z.string().describe(
    "DNS prefix to be used to create the FQDN for the agent pool.",
  ).nullish(),
  "fqdn": z.string().describe("FQDN for the agent pool.").nullish(),
});

const ContainerServiceWindowsProfile = z.looseObject({
  "adminUsername": z.string().describe(
    "The administrator username to use for Windows VMs.",
  ).nullish(),
  "adminPassword": z.string().meta({ sensitive: true }).describe(
    "The administrator password to use for Windows VMs.",
  ).nullish(),
});

const ContainerServiceSshPublicKey = z.looseObject({
  "keyData": z.string().describe(
    "Certificate public key used to authenticate with VMs through SSH. The certificate must be in PEM format with or without headers.",
  ).nullish(),
});

const ContainerServiceSshConfiguration = z.looseObject({
  "publicKeys": z.array(ContainerServiceSshPublicKey).describe(
    "the list of SSH public keys used to authenticate with Linux-based VMs.",
  ).nullish(),
});

const ContainerServiceLinuxProfile = z.looseObject({
  "adminUsername": z.string().describe(
    "The administrator username to use for Linux VMs.",
  ).nullish(),
  "ssh": ContainerServiceSshConfiguration.describe(
    "The ssh key configuration for Linux VMs.",
  ).nullish(),
});

const ContainerServiceVMDiagnostics = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether the VM diagnostic agent is provisioned on the VM.",
  ).nullish(),
  "storageUri": z.string().describe(
    "The URI of the storage account where diagnostics are stored.",
  ).nullish(),
});

const ContainerServiceDiagnosticsProfile = z.looseObject({
  "vmDiagnostics": ContainerServiceVMDiagnostics.describe(
    "Profile for the container service VM diagnostic agent.",
  ).nullish(),
});

const ContainerServiceProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "the current deployment or provisioning state, which only appears in the response.",
  ).nullish(),
  "orchestratorProfile": ContainerServiceOrchestratorProfile.describe(
    "Properties of the orchestrator.",
  ).nullish(),
  "customProfile": ContainerServiceCustomProfile.describe(
    "Properties for custom clusters.",
  ).nullish(),
  "servicePrincipalProfile": ContainerServiceServicePrincipalProfile.describe(
    "Properties for cluster service principals.",
  ).nullish(),
  "masterProfile": ContainerServiceMasterProfile.describe(
    "Properties of master agents.",
  ).nullish(),
  "agentPoolProfiles": z.array(ContainerServiceAgentPoolProfile).describe(
    "Properties of the agent pool.",
  ).nullish(),
  "windowsProfile": ContainerServiceWindowsProfile.describe(
    "Properties of Windows VMs.",
  ).nullish(),
  "linuxProfile": ContainerServiceLinuxProfile.describe(
    "Properties of Linux VMs.",
  ).nullish(),
  "diagnosticsProfile": ContainerServiceDiagnosticsProfile.describe(
    "Properties of the diagnostic agent.",
  ).nullish(),
});

const ContainerService = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
  "name": z.string().describe("Resource name").nullish(),
  "type": z.string().describe("Resource type").nullish(),
  "location": z.string().describe("Resource location").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "properties": ContainerServiceProperties.describe(
    "Properties of the container service.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ContainerServicePropertiesCreate.nullish(),
});

const REQUIRED: string[] = ["location"];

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
  "name": z.string().describe(
    "Name of the container-service (path parameter containerServiceName).",
  ).optional(),
  "location": z.string().describe("Resource location").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "properties": ContainerServicePropertiesInput.describe(
    "Properties of the container service.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ContainerService/containerServices. Registered at `@swamp/azure/containerservice/container-service`. */
export const model = {
  type: "@swamp/azure/containerservice/container-service",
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
        "Microsoft.ContainerService/containerServices as last read from Azure",
      schema: ContainerService,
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
      description: "A container-service found by list, named from its ARM ID",
      schema: ContainerService,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the container-service, or converge it to the definition (PUT is idempotent).",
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
      description:
        "Gets the properties of the specified container service in the specified subscription and resource group. The operation returns the properties including state, orchestrator, number of masters and agents, and FQDNs of masters and agents.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the container-service is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes the specified container service in the specified subscription and resource group. The operation does not delete other resources created as part of creating a container service, including storage accounts, VMs, and availability sets. All the other resources created with the container service are part of the same resource group and can be deleted individually.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List container-service resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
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
