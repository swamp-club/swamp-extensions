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

// Auto-generated extension model for @swamp/azure/databoxedge/data-box-edge-device-role
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataBoxEdge/dataBoxEdgeDevices/roles.
 *
 * Compute role.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/roles/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-07-01",
      "2023-01-01-preview",
      "2022-12-01-preview",
      "2022-04-01-preview",
      "2022-03-01",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-02-01-preview",
      "2021-02-01",
      "2020-12-01",
      "2020-09-01-preview",
      "2020-09-01",
      "2020-05-01-preview",
      "2019-08-01",
      "2019-07-01",
      "2019-03-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/roles/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-07-01",
      "2023-01-01-preview",
      "2022-12-01-preview",
      "2022-04-01-preview",
      "2022-03-01",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-02-01-preview",
      "2021-02-01",
      "2020-12-01",
      "2020-09-01-preview",
      "2020-09-01",
      "2020-05-01-preview",
      "2019-08-01",
      "2019-07-01",
      "2019-03-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/roles/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-12-01",
      "2023-07-01",
      "2023-01-01-preview",
      "2022-12-01-preview",
      "2022-04-01-preview",
      "2022-03-01",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-02-01-preview",
      "2021-02-01",
      "2020-12-01",
      "2020-09-01-preview",
      "2020-09-01",
      "2020-05-01-preview",
      "2019-08-01",
      "2019-07-01",
      "2019-03-01",
    ],
  },
  "list:listByDataBoxEdgeDevice": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/roles",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-07-01",
      "2023-01-01-preview",
      "2022-12-01-preview",
      "2022-04-01-preview",
      "2022-03-01",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-02-01-preview",
      "2021-02-01",
      "2020-12-01",
      "2020-09-01-preview",
      "2020-09-01",
      "2020-05-01-preview",
      "2019-08-01",
      "2019-07-01",
      "2019-03-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataBoxEdge",
    "resourceType": "dataBoxEdgeDevices/roles",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/roles/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "deviceName": "deviceName",
      "name": "name",
    },
    "knownApiVersions": [
      "2023-12-01",
      "2023-07-01",
      "2023-01-01-preview",
      "2022-12-01-preview",
      "2022-04-01-preview",
      "2022-03-01",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-02-01-preview",
      "2021-02-01",
      "2020-12-01",
      "2020-09-01-preview",
      "2020-09-01",
      "2020-05-01-preview",
      "2019-08-01",
      "2019-07-01",
      "2019-03-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2023-12-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AsymmetricEncryptedSecretInput = z.object({
  "value": z.string().describe("The value of the secret."),
  "encryptionCertThumbprint": z.string().meta({ sensitive: true }).describe(
    'Thumbprint certificate used to encrypt \\"Value\\". If the value is unencrypted, it will be null.',
  ).nullish(),
  "encryptionAlgorithm": z.string().describe(
    'The algorithm used to encrypt "Value". Known values: None, AES256, RSAES_PKCS1_v_1_5.',
  ),
});

const SymmetricKeyInput = z.object({
  "connectionString": AsymmetricEncryptedSecretInput.describe(
    "Connection string based on the symmetric key.",
  ).nullish(),
});

const AuthenticationInput = z.object({
  "symmetricKey": SymmetricKeyInput.describe(
    "Symmetric key for authentication.",
  ).nullish(),
});

const IoTDeviceInfoInput = z.object({
  "deviceId": z.string().describe("ID of the IoT device/edge device."),
  "ioTHostHub": z.string().describe(
    "Host name for the IoT hub associated to the device.",
  ),
  "ioTHostHubId": z.string().describe(
    "Id for the IoT hub associated to the device.",
  ).nullish(),
  "authentication": AuthenticationInput.describe(
    "Encrypted IoT device/IoT edge device connection string.",
  ).nullish(),
});

const MountPointMapInput = z.object({
  "shareId": z.string().describe("ID of the share mounted to the role VM."),
});

const ImageRepositoryCredentialInput = z.object({
  "imageRepositoryUrl": z.string().describe(
    "Image repository url (e.g.: mcr.microsoft.com).",
  ),
  "userName": z.string().describe("Repository user name."),
  "password": AsymmetricEncryptedSecretInput.describe(
    "Repository user password.",
  ).nullish(),
});

const IoTEdgeAgentInfoInput = z.object({
  "imageName": z.string().describe("Name of the IoT edge agent image."),
  "tag": z.string().describe("Image Tag."),
  "imageRepository": ImageRepositoryCredentialInput.describe(
    "Image repository details.",
  ).nullish(),
});

const ComputeResourceInput = z.object({
  "processorCount": z.number().int().describe("Processor count"),
  "memoryInGB": z.number().int().describe("Memory in GB"),
});

const KubernetesClusterInfoInput = z.object({
  "version": z.string().describe("Kubernetes cluster version"),
});

const KubernetesRoleStorageInput = z.object({
  "endpoints": z.array(MountPointMapInput).describe(
    "Mount points of shares in role(s).",
  ).nullish(),
});

const KubernetesRoleComputeInput = z.object({
  "vmProfile": z.string().describe("VM profile"),
});

const KubernetesRoleResourcesInput = z.object({
  "storage": KubernetesRoleStorageInput.describe(
    "Kubernetes role storage resource",
  ).nullish(),
  "compute": KubernetesRoleComputeInput.describe(
    "Kubernetes role compute resource",
  ),
});

const CloudEdgeManagementRolePropertiesCreate: z.ZodType = z.object({
  "roleStatus": z.string().nullish(),
});

const AsymmetricEncryptedSecretCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
  "encryptionCertThumbprint": z.string().nullish(),
  "encryptionAlgorithm": z.string().nullish(),
});

const SymmetricKeyCreate: z.ZodType = z.object({
  "connectionString": AsymmetricEncryptedSecretCreate.nullish(),
});

const AuthenticationCreate: z.ZodType = z.object({
  "symmetricKey": SymmetricKeyCreate.nullish(),
});

const IoTDeviceInfoCreate: z.ZodType = z.object({
  "deviceId": z.string().nullish(),
  "ioTHostHub": z.string().nullish(),
  "ioTHostHubId": z.string().nullish(),
  "authentication": AuthenticationCreate.nullish(),
});

const MountPointMapCreate: z.ZodType = z.object({
  "shareId": z.string().nullish(),
});

const ImageRepositoryCredentialCreate: z.ZodType = z.object({
  "imageRepositoryUrl": z.string().nullish(),
  "userName": z.string().nullish(),
  "password": AsymmetricEncryptedSecretCreate.nullish(),
});

const IoTEdgeAgentInfoCreate: z.ZodType = z.object({
  "imageName": z.string().nullish(),
  "tag": z.string().nullish(),
  "imageRepository": ImageRepositoryCredentialCreate.nullish(),
});

const ComputeResourceCreate: z.ZodType = z.object({
  "processorCount": z.number().int().nullish(),
  "memoryInGB": z.number().int().nullish(),
});

const IoTRolePropertiesCreate: z.ZodType = z.object({
  "hostPlatform": z.string().nullish(),
  "ioTDeviceDetails": IoTDeviceInfoCreate.nullish(),
  "ioTEdgeDeviceDetails": IoTDeviceInfoCreate.nullish(),
  "shareMappings": z.array(MountPointMapCreate).nullish(),
  "ioTEdgeAgentInfo": IoTEdgeAgentInfoCreate.nullish(),
  "computeResource": ComputeResourceCreate.nullish(),
  "roleStatus": z.string().nullish(),
});

const KubernetesClusterInfoCreate: z.ZodType = z.object({
  "version": z.string().nullish(),
});

const KubernetesRoleStorageCreate: z.ZodType = z.object({
  "endpoints": z.array(MountPointMapCreate).nullish(),
});

const KubernetesRoleComputeCreate: z.ZodType = z.object({
  "vmProfile": z.string().nullish(),
});

const KubernetesRoleResourcesCreate: z.ZodType = z.object({
  "storage": KubernetesRoleStorageCreate.nullish(),
  "compute": KubernetesRoleComputeCreate.nullish(),
});

const KubernetesRolePropertiesCreate: z.ZodType = z.object({
  "hostPlatform": z.string().nullish(),
  "kubernetesClusterInfo": KubernetesClusterInfoCreate.nullish(),
  "kubernetesRoleResources": KubernetesRoleResourcesCreate.nullish(),
  "roleStatus": z.string().nullish(),
});

const MECRolePropertiesCreate: z.ZodType = z.object({
  "connectionString": AsymmetricEncryptedSecretCreate.nullish(),
  "controllerEndpoint": z.string().nullish(),
  "resourceUniqueId": z.string().nullish(),
  "roleStatus": z.string().nullish(),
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

const Role = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The role name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "kind": z.string().describe("Role type.").nullish(),
});

const CreateBodySchema: z.ZodType = z.union([
  z.object({
    "kind": z.literal("CloudEdgeManagement"),
    "properties": CloudEdgeManagementRolePropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("IOT"),
    "properties": IoTRolePropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("Kubernetes"),
    "properties": KubernetesRolePropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("MEC"),
    "properties": MECRolePropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.string().nullish(),
  }),
]);

const REQUIRED: string[] = ["kind"];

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
  "deviceName": z.string().describe("Path parameter deviceName.").optional(),
  "name": z.string().describe(
    "Name of the data-box-edge-device-role (path parameter name).",
  ).optional(),
  "kind": z.union([
    z.string(),
    z.literal("CloudEdgeManagement"),
    z.literal("IOT"),
    z.literal("Kubernetes"),
    z.literal("MEC"),
  ]).describe(
    "Role type. Known values: IOT, ASA, Functions, Cognitive, MEC, CloudEdgeManagement, Kubernetes. Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "roleStatus": z.string().describe(
      "Role status. Known values: Enabled, Disabled.",
    ).nullish(),
    "hostPlatform": z.string().describe(
      "Host OS supported by the IoT role. Known values: Windows, Linux.",
    ).nullish(),
    "ioTDeviceDetails": IoTDeviceInfoInput.describe(
      "IoT device metadata to which data box edge device needs to be connected.",
    ).nullish(),
    "ioTEdgeDeviceDetails": IoTDeviceInfoInput.describe(
      "IoT edge device to which the IoT role needs to be configured.",
    ).nullish(),
    "shareMappings": z.array(MountPointMapInput).describe(
      "Mount points of shares in role(s).",
    ).nullish(),
    "ioTEdgeAgentInfo": IoTEdgeAgentInfoInput.describe(
      "Iot edge agent details to download the agent and bootstrap iot runtime.",
    ).nullish(),
    "computeResource": ComputeResourceInput.describe("Resource allocation")
      .nullish(),
    "kubernetesClusterInfo": KubernetesClusterInfoInput.describe(
      "Kubernetes cluster configuration",
    ).nullish(),
    "kubernetesRoleResources": KubernetesRoleResourcesInput.describe(
      "Kubernetes role resources",
    ).nullish(),
    "connectionString": AsymmetricEncryptedSecretInput.describe(
      "Activation key of the MEC.",
    ).nullish(),
    "controllerEndpoint": z.string().describe("Controller Endpoint.").nullish(),
    "resourceUniqueId": z.string().describe("Unique Id of the Resource.")
      .nullish(),
  }).describe("Properties specific to CloudEdgeManagementRole role.").nullish(),
});

/** Swamp extension model for Microsoft.DataBoxEdge/dataBoxEdgeDevices/roles. Registered at `@swamp/azure/databoxedge/data-box-edge-device-role`. */
export const model = {
  type: "@swamp/azure/databoxedge/data-box-edge-device-role",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, deviceName, name, kind, properties",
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
        "Microsoft.DataBoxEdge/dataBoxEdgeDevices/roles as last read from Azure",
      schema: Role,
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
        "A data-box-edge-device-role found by list, named from its ARM ID",
      schema: Role,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the data-box-edge-device-role, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a specific role by name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the data-box-edge-device-role is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes the role on the device.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List data-box-edge-device-role resources; each is stored as an item named from its ARM ID. Operations: listByDataBoxEdgeDevice.",
      arguments: z.object({
        listOperation: z.enum(["listByDataBoxEdgeDevice"]).default(
          "listByDataBoxEdgeDevice",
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
