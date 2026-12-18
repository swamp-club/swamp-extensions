// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/azure/networkcloud/bare-metal-machine
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.NetworkCloud/bareMetalMachines.
 *
 * BareMetalMachine represents the physical machine in the rack.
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
  patchResource,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/bareMetalMachines/{bareMetalMachineName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/bareMetalMachines/{bareMetalMachineName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/bareMetalMachines/{bareMetalMachineName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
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
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/bareMetalMachines/{bareMetalMachineName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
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
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/bareMetalMachines",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.NetworkCloud/bareMetalMachines",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
  },
  "cordon": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/bareMetalMachines/{bareMetalMachineName}/cordon",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "evacuate",
        "wire": "evacuate",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
  },
  "powerOff": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/bareMetalMachines/{bareMetalMachineName}/powerOff",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "skipShutdown",
        "wire": "skipShutdown",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
  },
  "reimage": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/bareMetalMachines/{bareMetalMachineName}/reimage",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "safeguardMode",
        "wire": "safeguardMode",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
  },
  "replace": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/bareMetalMachines/{bareMetalMachineName}/replace",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "bmcCredentials",
        "wire": "bmcCredentials",
      },
      {
        "arg": "bmcMacAddress",
        "wire": "bmcMacAddress",
      },
      {
        "arg": "bootMacAddress",
        "wire": "bootMacAddress",
      },
      {
        "arg": "machineName",
        "wire": "machineName",
      },
      {
        "arg": "safeguardMode",
        "wire": "safeguardMode",
      },
      {
        "arg": "serialNumber",
        "wire": "serialNumber",
      },
      {
        "arg": "storagePolicy",
        "wire": "storagePolicy",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
  },
  "restart": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/bareMetalMachines/{bareMetalMachineName}/restart",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
  },
  "runCommand": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/bareMetalMachines/{bareMetalMachineName}/runCommand",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "arguments",
        "wire": "arguments",
      },
      {
        "arg": "limitTimeSeconds",
        "wire": "limitTimeSeconds",
      },
      {
        "arg": "script",
        "wire": "script",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
  },
  "runDataExtracts": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/bareMetalMachines/{bareMetalMachineName}/runDataExtracts",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "commands",
        "wire": "commands",
      },
      {
        "arg": "limitTimeSeconds",
        "wire": "limitTimeSeconds",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
  },
  "runDataExtractsRestricted": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/bareMetalMachines/{bareMetalMachineName}/runDataExtractsRestricted",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "commands",
        "wire": "commands",
      },
      {
        "arg": "limitTimeSeconds",
        "wire": "limitTimeSeconds",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
    ],
  },
  "runReadCommands": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/bareMetalMachines/{bareMetalMachineName}/runReadCommands",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "commands",
        "wire": "commands",
      },
      {
        "arg": "limitTimeSeconds",
        "wire": "limitTimeSeconds",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/bareMetalMachines/{bareMetalMachineName}/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
  },
  "uncordon": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/bareMetalMachines/{bareMetalMachineName}/uncordon",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.NetworkCloud",
    "resourceType": "bareMetalMachines",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/bareMetalMachines/{bareMetalMachineName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "bareMetalMachineName": "name",
    },
    "knownApiVersions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-09-01",
        null,
      ],
      [
        "properties.machineClusterVersion",
        "2024-07-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AdministrativeCredentialsInput = z.object({
  "password": z.string().meta({ sensitive: true }).describe(
    "The password of the administrator of the device used during initialization.",
  ),
  "username": z.string().describe(
    "The username of the administrator of the device used during initialization.",
  ),
});

const BareMetalMachinePropertiesInput = z.object({
  "bmcConnectionString": z.string().meta({ sensitive: true }).describe(
    "The connection string for the baseboard management controller including IP address and protocol.",
  ),
  "bmcCredentials": AdministrativeCredentialsInput.describe(
    "The credentials of the baseboard management controller on this bare metal machine.",
  ),
  "bmcMacAddress": z.string().describe("The MAC address of the BMC device."),
  "bootMacAddress": z.string().describe(
    "The MAC address of a NIC connected to the PXE network.",
  ),
  "machineDetails": z.string().describe(
    "The custom details provided by the customer.",
  ),
  "machineName": z.string().describe(
    "The OS-level hostname assigned to this machine.",
  ),
  "machineSkuId": z.string().describe(
    "The unique internal identifier of the bare metal machine SKU.",
  ),
  "rackId": z.string().describe(
    "The resource ID of the rack where this bare metal machine resides.",
  ),
  "rackSlot": z.number().int().describe(
    "The rack slot in which this bare metal machine is located, ordered from the bottom up i.e. the lowest slot is 1.",
  ),
  "serialNumber": z.string().describe(
    "The serial number of the bare metal machine.",
  ),
  "machineClusterVersion": z.string().describe(
    "The cluster version that has been applied to this machine during deployment or a version update.",
  ).nullish(),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location."),
  "type": z.string().describe(
    "The type of the extended location. Known values: EdgeZone, CustomLocation.",
  ),
});

const AdministrativeCredentialsCreate: z.ZodType = z.object({
  "password": z.string().nullish(),
  "username": z.string().nullish(),
});

const BareMetalMachinePropertiesCreate: z.ZodType = z.object({
  "bmcConnectionString": z.string().nullish(),
  "bmcCredentials": AdministrativeCredentialsCreate.nullish(),
  "bmcMacAddress": z.string().nullish(),
  "bootMacAddress": z.string().nullish(),
  "machineDetails": z.string().nullish(),
  "machineName": z.string().nullish(),
  "machineSkuId": z.string().nullish(),
  "rackId": z.string().nullish(),
  "rackSlot": z.number().int().nullish(),
  "serialNumber": z.string().nullish(),
  "machineClusterVersion": z.string().nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const BareMetalMachinePatchPropertiesUpdate: z.ZodType = z.object({
  "machineDetails": z.string().nullish(),
});

const BareMetalMachineCommandSpecificationInput = z.object({
  "arguments": z.array(z.string()).describe(
    "The list of string arguments that will be passed to the script in order as separate arguments.",
  ).nullish(),
  "command": z.string().describe(
    "The command to execute against the bare metal machine.",
  ),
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

const AdministrativeCredentials = z.looseObject({
  "password": z.string().meta({ sensitive: true }).describe(
    "The password of the administrator of the device used during initialization.",
  ).nullish(),
  "username": z.string().describe(
    "The username of the administrator of the device used during initialization.",
  ).nullish(),
});

const StepState = z.looseObject({
  "endTime": z.string().describe(
    "The timestamp for when processing of the step reached its terminal state, in ISO 8601 format.",
  ).nullish(),
  "message": z.string().describe(
    "The message providing additional context for the status value. May be empty, or contain diagnostic information in the case of a failure.",
  ).nullish(),
  "startTime": z.string().describe(
    "The timestamp for when processing of the step began, in ISO 8601 format.",
  ).nullish(),
  "status": z.string().describe(
    "The status of the step. A value of Completed or Failed indicates a terminal state for the step.",
  ).nullish(),
  "stepName": z.string().describe("The name for the step.").nullish(),
});

const ActionState = z.looseObject({
  "actionType": z.string().describe(
    "The representation of the action for which this is a status. Matches ARM resource action format when the action is an ARM-based action.",
  ).nullish(),
  "correlationId": z.string().describe(
    "The correlation ID for the original action request. Omitted if there is no related correlation ID.",
  ).nullish(),
  "endTime": z.string().describe(
    "The timestamp of when the action reached its final, terminal state. Uses ISO 8601 format.",
  ).nullish(),
  "message": z.string().describe(
    "The description providing additional context for the status value. May be empty or contain guidance in the case of a failure.",
  ).nullish(),
  "startTime": z.string().describe(
    "The timestamp of when the action began, in ISO 8601 format.",
  ).nullish(),
  "status": z.string().describe("The status of the action.").nullish(),
  "stepStates": z.array(StepState).describe(
    "The ordered list of the individual steps which make up the action.",
  ).nullish(),
});

const CertificateInfo = z.looseObject({
  "hash": z.string().describe("The hash value of the X.509 Certificate.")
    .nullish(),
  "value": z.string().describe("The textual value of the X.509 Certificate.")
    .nullish(),
});

const HardwareInventoryNetworkInterface = z.looseObject({
  "linkStatus": z.string().describe("The current status of the link.")
    .nullish(),
  "macAddress": z.string().describe(
    "The MAC address associated with this interface.",
  ).nullish(),
  "name": z.string().describe("The name of the interface.").nullish(),
  "networkInterfaceId": z.string().describe(
    "The resource ID of the network interface for the port on the switch that this machine's interface is connected to.",
  ).nullish(),
});

const LldpNeighbor = z.looseObject({
  "portDescription": z.string().describe(
    "The descriptive information about the port on the connected device.",
  ).nullish(),
  "portName": z.string().describe(
    "The system-assigned name of the port on the connected device.",
  ).nullish(),
  "systemDescription": z.string().describe(
    "The descriptive information about the connected device.",
  ).nullish(),
  "systemName": z.string().describe(
    "The system-assigned name of the connected device.",
  ).nullish(),
});

const Nic = z.looseObject({
  "lldpNeighbor": LldpNeighbor.describe(
    "The information about the device connected to this NIC.",
  ).nullish(),
  "macAddress": z.string().describe("The MAC address associated with this NIC.")
    .nullish(),
  "name": z.string().describe("The name of the NIC/interface.").nullish(),
});

const HardwareInventory = z.looseObject({
  "additionalHostInformation": z.string().describe(
    "Freeform data extracted from the environment about this machine. This information varies depending on the specific hardware and configuration.",
  ).nullish(),
  "interfaces": z.array(HardwareInventoryNetworkInterface).describe(
    "The list of network interfaces and associated details for the bare metal machine.",
  ).nullish(),
  "nics": z.array(Nic).describe(
    "Field Deprecated. Will be removed in an upcoming version. The list of network interface cards and associated details for the bare metal machine.",
  ).nullish(),
});

const HardwareValidationStatus = z.looseObject({
  "lastValidationTime": z.string().describe(
    "The timestamp of the hardware validation execution.",
  ).nullish(),
  "result": z.string().describe("The outcome of the hardware validation.")
    .nullish(),
});

const BareMetalMachineMonitoringConfigurationStatus = z.looseObject({
  "logLevel": z.string().describe(
    "The log level for the monitoring configuration status of the bare metal machine.",
  ).nullish(),
  "metricsLevel": z.string().describe(
    "The metrics level for the monitoring configuration status of the bare metal machine.",
  ).nullish(),
});

const RuntimeProtectionStatus = z.looseObject({
  "agentHealthStatus": z.string().describe(
    "The runtime protection agent health status.",
  ).nullish(),
  "agentHealthStatusIssues": z.array(z.string()).describe(
    "The runtime protection agent health status issues, if present.",
  ).nullish(),
  "agentLicenseStatus": z.string().describe(
    "The runtime protection agent license status.",
  ).nullish(),
  "definitionUpdateMode": z.string().describe(
    "The definition update mode for runtime protection.",
  ).nullish(),
  "definitionsLastUpdated": z.string().describe(
    "The timestamp when the malware definitions were last updated.",
  ).nullish(),
  "definitionsVersion": z.string().describe(
    "The version of the malware definitions.",
  ).nullish(),
  "enforcementLevel": z.string().describe(
    "The enforcement level set for the runtime protection on the bare metal machine.",
  ).nullish(),
  "scanCompletedTime": z.string().describe(
    "The timestamp of the most recently completed scan, or empty if there has never been a scan.",
  ).nullish(),
  "scanScheduledTime": z.string().describe(
    "The timestamp of the most recently scheduled scan, or empty if no scan has been scheduled.",
  ).nullish(),
  "scanStartedTime": z.string().describe(
    "The timestamp of the most recently started scan, or empty if there has never been a scan.",
  ).nullish(),
});

const SecretArchiveReference = z.looseObject({
  "keyVaultId": z.string().describe(
    "The resource ID of the key vault containing the secret.",
  ).nullish(),
  "keyVaultUri": z.string().describe(
    "The URI of the key containing the secret.",
  ).nullish(),
  "secretName": z.string().describe("The name of the secret in the key vault.")
    .nullish(),
  "secretVersion": z.string().describe(
    "The version of the secret in the key vault.",
  ).nullish(),
  "encryptionPublicKey": z.string().describe(
    "The public key used by the platform to encrypt the archived credential before it was written to the secret archive.",
  ).nullish(),
});

const SecretRotationStatus = z.looseObject({
  "expirePeriodDays": z.number().int().describe(
    "The maximum number of days the secret may be used before it must be changed.",
  ).nullish(),
  "lastRotationTime": z.string().describe(
    "The date and time when the secret was last changed.",
  ).nullish(),
  "rotationPeriodDays": z.number().int().describe(
    "The number of days a secret exists before rotations will be attempted.",
  ).nullish(),
  "secretArchiveReference": SecretArchiveReference.describe(
    "The reference to the secret in a key vault.",
  ).nullish(),
  "secretType": z.string().describe(
    "The type name used to identify the purpose of the secret.",
  ).nullish(),
});

const BareMetalMachineProperties = z.looseObject({
  "bmcConnectionString": z.string().meta({ sensitive: true }).describe(
    "The connection string for the baseboard management controller including IP address and protocol.",
  ).nullish(),
  "bmcCredentials": AdministrativeCredentials.describe(
    "The credentials of the baseboard management controller on this bare metal machine.",
  ).nullish(),
  "bmcMacAddress": z.string().describe("The MAC address of the BMC device.")
    .nullish(),
  "bootMacAddress": z.string().describe(
    "The MAC address of a NIC connected to the PXE network.",
  ).nullish(),
  "machineDetails": z.string().describe(
    "The custom details provided by the customer.",
  ).nullish(),
  "machineName": z.string().describe(
    "The OS-level hostname assigned to this machine.",
  ).nullish(),
  "machineSkuId": z.string().describe(
    "The unique internal identifier of the bare metal machine SKU.",
  ).nullish(),
  "rackId": z.string().describe(
    "The resource ID of the rack where this bare metal machine resides.",
  ).nullish(),
  "rackSlot": z.number().int().describe(
    "The rack slot in which this bare metal machine is located, ordered from the bottom up i.e. the lowest slot is 1.",
  ).nullish(),
  "serialNumber": z.string().describe(
    "The serial number of the bare metal machine.",
  ).nullish(),
  "actionStates": z.array(ActionState).describe(
    "The current state of any in progress or completed actions. The most recent known instance of each action type is shown.",
  ).nullish(),
  "associatedResourceIds": z.array(z.string()).describe(
    "The list of resource IDs for the other Microsoft.NetworkCloud resources that have attached this network.",
  ).nullish(),
  "bmcIpv4Address": z.string().describe(
    "The IPv4 address of the BMC interface for the bare metal machine.",
  ).nullish(),
  "bmcIpv6Address": z.string().describe(
    "The IPv6 address of the BMC interface for the bare metal machine.",
  ).nullish(),
  "caCertificate": CertificateInfo.describe(
    "The CA certificate information issued by the platform for connecting to TLS interfaces for the bare metal machine. Callers add this certificate to the trusted CA store on the Kubernetes control plane nodes to allow secure communication with the bare metal machine.",
  ).nullish(),
  "clusterId": z.string().describe(
    "The resource ID of the cluster this bare metal machine is associated with.",
  ).nullish(),
  "cordonStatus": z.string().describe(
    "The cordon status of the bare metal machine.",
  ).nullish(),
  "detailedStatus": z.string().describe(
    "The more detailed status of the bare metal machine.",
  ).nullish(),
  "detailedStatusMessage": z.string().describe(
    "The descriptive message about the current detailed status.",
  ).nullish(),
  "hardwareInventory": HardwareInventory.describe(
    "The hardware inventory, including information acquired from the model/sku information and from the ironic inspector.",
  ).nullish(),
  "hardwareValidationStatus": HardwareValidationStatus.describe(
    "The details of the latest hardware validation performed for this bare metal machine.",
  ).nullish(),
  "hybridAksClustersAssociatedIds": z.array(z.string()).describe(
    "Field Deprecated. These fields will be empty/omitted. The list of the resource IDs for the HybridAksClusters that have nodes hosted on this bare metal machine.",
  ).nullish(),
  "kubernetesNodeName": z.string().describe(
    "The name of this machine represented by the host object in the Cluster's Kubernetes control plane.",
  ).nullish(),
  "kubernetesVersion": z.string().describe(
    "The version of Kubernetes running on this machine.",
  ).nullish(),
  "machineClusterVersion": z.string().describe(
    "The cluster version that has been applied to this machine during deployment or a version update.",
  ).nullish(),
  "machineRoles": z.array(z.string()).describe(
    "The list of roles that are assigned to the cluster node running on this machine.",
  ).nullish(),
  "monitoringConfigurationStatus": BareMetalMachineMonitoringConfigurationStatus
    .describe("The monitoring configuration status of the bare metal machine.")
    .nullish(),
  "oamIpv4Address": z.string().describe(
    "The IPv4 address that is assigned to the bare metal machine during the cluster deployment.",
  ).nullish(),
  "oamIpv6Address": z.string().describe(
    "The IPv6 address that is assigned to the bare metal machine during the cluster deployment.",
  ).nullish(),
  "osImage": z.string().describe(
    "The image that is currently provisioned to the OS disk.",
  ).nullish(),
  "powerState": z.string().describe(
    "The power state derived from the baseboard management controller.",
  ).nullish(),
  "readyState": z.string().describe(
    "The indicator of whether the bare metal machine is ready to receive workloads.",
  ).nullish(),
  "runtimeProtectionStatus": RuntimeProtectionStatus.describe(
    "The runtime protection status of the bare metal machine.",
  ).nullish(),
  "secretRotationStatus": z.array(SecretRotationStatus).describe(
    "The list of statuses that represent secret rotation activity.",
  ).nullish(),
  "serviceTag": z.string().describe(
    "The discovered value of the machine's service tag.",
  ).nullish(),
  "virtualMachinesAssociatedIds": z.array(z.string()).describe(
    "Field Deprecated. These fields will be empty/omitted. The list of the resource IDs for the VirtualMachines that are hosted on this bare metal machine.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the bare metal machine.",
  ).nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("The type of the extended location.").nullish(),
});

const BareMetalMachine = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the bare metal machine.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": BareMetalMachineProperties.describe(
    "The list of the resource properties.",
  ).nullish(),
  "etag": z.string().describe(
    '"If etag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.")',
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The extended location of the resource. This property is required when creating the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": BareMetalMachinePropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": BareMetalMachinePatchPropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location", "properties", "extendedLocation"];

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
    "Name of the bare-metal-machine (path parameter bareMetalMachineName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "bmcConnectionString": z.string().meta({ sensitive: true }).describe(
      "The connection string for the baseboard management controller including IP address and protocol.",
    ).nullish(),
    "bmcCredentials": AdministrativeCredentialsInput.describe(
      "The credentials of the baseboard management controller on this bare metal machine.",
    ).nullish(),
    "bmcMacAddress": z.string().describe("The MAC address of the BMC device.")
      .nullish(),
    "bootMacAddress": z.string().describe(
      "The MAC address of a NIC connected to the PXE network.",
    ).nullish(),
    "machineDetails": z.string().describe(
      "The custom details provided by the customer.",
    ).nullish(),
    "machineName": z.string().describe(
      "The OS-level hostname assigned to this machine.",
    ).nullish(),
    "machineSkuId": z.string().describe(
      "The unique internal identifier of the bare metal machine SKU.",
    ).nullish(),
    "rackId": z.string().describe(
      "The resource ID of the rack where this bare metal machine resides.",
    ).nullish(),
    "rackSlot": z.number().int().describe(
      "The rack slot in which this bare metal machine is located, ordered from the bottom up i.e. the lowest slot is 1.",
    ).nullish(),
    "serialNumber": z.string().describe(
      "The serial number of the bare metal machine.",
    ).nullish(),
    "machineClusterVersion": z.string().describe(
      "The cluster version that has been applied to this machine during deployment or a version update.",
    ).nullish(),
  }).describe("The list of the resource properties.").nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extended location of the resource. This property is required when creating the resource. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.NetworkCloud/bareMetalMachines. Registered at `@swamp/azure/networkcloud/bare-metal-machine`. */
export const model = {
  type: "@swamp/azure/networkcloud/bare-metal-machine",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.NetworkCloud/bareMetalMachines as last read from Azure",
      schema: BareMetalMachine,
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
      description: "A bare-metal-machine found by list, named from its ARM ID",
      schema: BareMetalMachine,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the bare-metal-machine, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The ETag of the transformation. Omit this value to always overwrite the current resource. Specify the last-seen ETag value to prevent accidentally overwriting concurrent changes.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "Set to '*' to allow a new record set to be created, but to prevent updating an existing resource. Other values will result in error from server as they are not supported.",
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
      description: "Get properties of the provided bare metal machine.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the bare-metal-machine is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Patch properties of the provided bare metal machine, or update tags associated with the bare metal machine. Properties and tag updates can be done independently.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The ETag of the transformation. Omit this value to always overwrite the current resource. Specify the last-seen ETag value to prevent accidentally overwriting concurrent changes.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "Set to '*' to allow a new record set to be created, but to prevent updating an existing resource. Other values will result in error from server as they are not supported.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Delete the provided bare metal machine. All customer initiated requests will be rejected as the life cycle of this resource is managed by the system.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The ETag of the transformation. Omit this value to always overwrite the current resource. Specify the last-seen ETag value to prevent accidentally overwriting concurrent changes.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "Set to '*' to allow a new record set to be created, but to prevent updating an existing resource. Other values will result in error from server as they are not supported.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List bare-metal-machine resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "The maximum number of resources to return from the operation. Example: '$top=10'.",
        ).optional(),
        "$skipToken": z.string().describe(
          "The opaque token that the server returns to indicate where to continue listing resources from. This is used for paging through large result sets.",
        ).optional(),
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
    "cordon": {
      description: "Cordon the provided bare metal machine's Kubernetes node.",
      arguments: z.object({
        "evacuate": z.string().describe(
          "The indicator of whether to evacuate the node workload when the bare metal machine is cordoned. Known values: True, False.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["cordon"], "cordon", args, true),
    },
    "powerOff": {
      description: "Power off the provided bare metal machine.",
      arguments: z.object({
        "skipShutdown": z.string().describe(
          "The indicator of whether to skip the graceful OS shutdown and power off the bare metal machine immediately. Known values: True, False.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["powerOff"], "powerOff", args, true),
    },
    "reimage": {
      description: "Reimage the provided bare metal machine.",
      arguments: z.object({
        "safeguardMode": z.string().describe(
          "The safeguard mode to use for the reimage action, where None indicates to bypass safeguards and All indicates to utilize all safeguards. If not specified, the default is All. Known values: All, None.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["reimage"], "reimage", args, true),
    },
    "replace": {
      description: "Replace the provided bare metal machine.",
      arguments: z.object({
        "bmcCredentials": AdministrativeCredentialsInput.describe(
          "The credentials of the baseboard management controller on this bare metal machine. The password field is expected to be an Azure Key Vault key URL. Until the cluster is converted to utilize managed identity by setting the secret archive settings, the actual password value should be provided instead.",
        ).nullish(),
        "bmcMacAddress": z.string().describe(
          "The MAC address of the BMC device.",
        ).nullish(),
        "bootMacAddress": z.string().describe(
          "The MAC address of a NIC connected to the PXE network.",
        ).nullish(),
        "machineName": z.string().describe(
          "The OS-level hostname assigned to this machine.",
        ).nullish(),
        "safeguardMode": z.string().describe(
          "The safeguard mode to use for the replace action, where None indicates to bypass safeguards and All indicates to utilize all safeguards. Known values: All, None.",
        ).nullish(),
        "serialNumber": z.string().describe(
          "The serial number of the bare metal machine.",
        ).nullish(),
        "storagePolicy": z.string().describe(
          "The indicator of whether to bypass clearing storage while replacing a bare metal machine. Known values: Preserve, DiscardAll.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["replace"], "replace", args, true),
    },
    "restart": {
      description: "Restart the provided bare metal machine.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["restart"], "restart", args, true),
    },
    "runCommand": {
      description:
        "Run the command or the script on the provided bare metal machine. The URL to storage account with the command execution results and the command exit code can be retrieved from the operation status API once available.",
      arguments: z.object({
        "arguments": z.array(z.string()).describe(
          "The list of string arguments that will be passed to the script in order as separate arguments.",
        ).nullish(),
        "limitTimeSeconds": z.number().int().describe(
          "The maximum time the script is allowed to run. If the execution time exceeds the maximum, the script will be stopped, any output produced until then will be captured, and the exit code matching a timeout will be returned (252).",
        ).nullish(),
        "script": z.string().describe(
          "The base64 encoded script to execute on the bare metal machine.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["runCommand"],
          "runCommand",
          args,
          true,
        ),
    },
    "runDataExtracts": {
      description:
        "Run one or more data extractions on the provided bare metal machine. The URL to storage account with the command execution results and the command exit code can be retrieved from the operation status API once available.",
      arguments: z.object({
        "commands": z.array(BareMetalMachineCommandSpecificationInput).describe(
          "The list of curated data extraction commands to be executed directly against the target machine.",
        ).nullish(),
        "limitTimeSeconds": z.number().int().describe(
          "The maximum time the commands are allowed to run. If the execution time exceeds the maximum, the script will be stopped, any output produced until then will be captured, and the exit code matching a timeout will be returned (252).",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["runDataExtracts"],
          "runDataExtracts",
          args,
          true,
        ),
    },
    "runDataExtractsRestricted": {
      description:
        "Run one or more restricted data extractions on the provided bare metal machine. The URL to storage account with the command execution results and the command exit code can be retrieved from the operation status API once available.",
      arguments: z.object({
        "commands": z.array(BareMetalMachineCommandSpecificationInput).describe(
          "The list of curated data extraction commands to be executed directly against the target machine.",
        ).nullish(),
        "limitTimeSeconds": z.number().int().describe(
          "The maximum time the commands are allowed to run. If the execution time exceeds the maximum, the script will be stopped, any output produced until then will be captured, and the exit code matching a timeout will be returned (252).",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["runDataExtractsRestricted"],
          "runDataExtractsRestricted",
          args,
          true,
        ),
    },
    "runReadCommands": {
      description:
        "Run one or more read-only commands on the provided bare metal machine. The URL to storage account with the command execution results and the command exit code can be retrieved from the operation status API once available.",
      arguments: z.object({
        "commands": z.array(BareMetalMachineCommandSpecificationInput).describe(
          "The list of read-only commands to be executed directly against the target machine.",
        ).nullish(),
        "limitTimeSeconds": z.number().int().describe(
          "The maximum time the commands are allowed to run. If the execution time exceeds the maximum, the script will be stopped, any output produced until then will be captured, and the exit code matching a timeout will be returned (252).",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["runReadCommands"],
          "runReadCommands",
          args,
          true,
        ),
    },
    "start": {
      description: "Start the provided bare metal machine.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "uncordon": {
      description:
        "Uncordon the provided bare metal machine's Kubernetes node.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["uncordon"], "uncordon", args, true),
    },
  },
};
