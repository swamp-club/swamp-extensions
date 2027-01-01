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

// Auto-generated extension model for @swamp/azure/compute/virtual-machine-scale-set-virtual-machine-run-command
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Compute/virtualMachineScaleSets/virtualMachines/runCommands.
 *
 * Describes a Virtual Machine run command.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/virtualMachines/{instanceId}/runCommands/{runCommandName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/virtualMachines/{instanceId}/runCommands/{runCommandName}",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/virtualMachines/{instanceId}/runCommands/{runCommandName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/virtualMachines/{instanceId}/runCommands/{runCommandName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/virtualMachines/{instanceId}/runCommands",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Compute",
    "resourceType": "virtualMachineScaleSets/virtualMachines/runCommands",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/virtualMachines/{instanceId}/runCommands/{runCommandName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "vmScaleSetName": "vmScaleSetName",
      "instanceId": "instanceId",
      "runCommandName": "name",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-11-01",
        null,
      ],
      [
        "properties.source.scriptUriManagedIdentity",
        "2023-03-01",
        null,
      ],
      [
        "properties.source.scriptUriManagedIdentity.clientId",
        "2023-03-01",
        null,
      ],
      [
        "properties.source.scriptUriManagedIdentity.objectId",
        "2023-03-01",
        null,
      ],
      [
        "properties.source.scriptShell",
        "2025-04-01",
        null,
      ],
      [
        "properties.source.galleryScriptReferenceId",
        "2025-04-01",
        null,
      ],
      [
        "properties.outputBlobManagedIdentity",
        "2023-03-01",
        null,
      ],
      [
        "properties.outputBlobManagedIdentity.clientId",
        "2023-03-01",
        null,
      ],
      [
        "properties.outputBlobManagedIdentity.objectId",
        "2023-03-01",
        null,
      ],
      [
        "properties.errorBlobManagedIdentity",
        "2023-03-01",
        null,
      ],
      [
        "properties.errorBlobManagedIdentity.clientId",
        "2023-03-01",
        null,
      ],
      [
        "properties.errorBlobManagedIdentity.objectId",
        "2023-03-01",
        null,
      ],
      [
        "properties.treatFailureAsDeploymentFailure",
        "2023-03-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const RunCommandManagedIdentityInput = z.object({
  "clientId": z.string().describe(
    "Client Id (GUID value) of the user-assigned managed identity. ObjectId should not be used if this is provided.",
  ).nullish(),
  "objectId": z.string().describe(
    "Object Id (GUID value) of the user-assigned managed identity. ClientId should not be used if this is provided.",
  ).nullish(),
});

const VirtualMachineRunCommandScriptSourceInput = z.object({
  "script": z.string().describe(
    "Specifies the script content to be executed on the VM.",
  ).nullish(),
  "scriptUri": z.string().describe(
    "Specifies the script download location. It can be either SAS URI of an Azure storage blob with read access or public URI.",
  ).nullish(),
  "commandId": z.string().describe(
    "Specifies a commandId of predefined built-in script. Command IDs available for Linux are listed at https://aka.ms/RunCommandManagedLinux#available-commands, Windows at https://aka.ms/RunCommandManagedWindows#available-commands.",
  ).nullish(),
  "scriptUriManagedIdentity": RunCommandManagedIdentityInput.describe(
    "User-assigned managed identity that has access to scriptUri in case of Azure storage blob. Use an empty object in case of system-assigned identity. Make sure the Azure storage blob exists, and managed identity has been given access to blob's container with 'Storage Blob Data Reader' role assignment. In case of user-assigned identity, make sure you add it under VM's identity. For more info on managed identity and Run Command, refer https://aka.ms/ManagedIdentity and https://aka.ms/RunCommandManaged.",
  ).nullish(),
  "scriptShell": z.string().describe(
    "Optional. Specify which shell to use for running the script. These values must match those expected by the extension. Currently supported only for Windows VMs, script uses Powershell 7 when specified. Powershell 7 must be already installed on the machine to use Powershell7 parameter value. Known values: Default, Powershell7.",
  ).nullish(),
  "galleryScriptReferenceId": z.string().describe(
    "The resource ID of a Gallery Script version that needs to be executed. Example ID looks like /subscriptions/{subId}/resourceGroups/{rgName}/providers/Microsoft.Compute/galleries/{galleryName}/scripts/{scriptName}/versions/{version}.",
  ).nullish(),
});

const RunCommandInputParameterInput = z.object({
  "name": z.string().describe("The run command parameter name."),
  "value": z.string().describe("The run command parameter value."),
});

const VirtualMachineRunCommandPropertiesInput = z.object({
  "source": VirtualMachineRunCommandScriptSourceInput.describe(
    "The source of the run command script.",
  ).nullish(),
  "parameters": z.array(RunCommandInputParameterInput).describe(
    "The parameters used by the script.",
  ).nullish(),
  "protectedParameters": z.array(RunCommandInputParameterInput).describe(
    "The parameters used by the script.",
  ).nullish(),
  "asyncExecution": z.boolean().describe(
    "Optional. If set to true, provisioning will complete as soon as the script starts and will not wait for script to complete.",
  ).nullish(),
  "runAsUser": z.string().describe(
    "Specifies the user account on the VM when executing the run command.",
  ).nullish(),
  "runAsPassword": z.string().meta({ sensitive: true }).describe(
    "Specifies the user account password on the VM when executing the run command.",
  ).nullish(),
  "timeoutInSeconds": z.number().int().describe(
    "The timeout in seconds to execute the run command.",
  ).nullish(),
  "outputBlobUri": z.string().describe(
    "Specifies the Azure storage blob where script output stream will be uploaded. Use a SAS URI with read, append, create, write access OR use managed identity to provide the VM access to the blob. Refer outputBlobManagedIdentity parameter.",
  ).nullish(),
  "errorBlobUri": z.string().describe(
    "Specifies the Azure storage blob where script error stream will be uploaded. Use a SAS URI with read, append, create, write access OR use managed identity to provide the VM access to the blob. Refer errorBlobManagedIdentity parameter.",
  ).nullish(),
  "outputBlobManagedIdentity": RunCommandManagedIdentityInput.describe(
    "User-assigned managed identity that has access to outputBlobUri storage blob. Use an empty object in case of system-assigned identity. Make sure managed identity has been given access to blob's container with 'Storage Blob Data Contributor' role assignment. In case of user-assigned identity, make sure you add it under VM's identity. For more info on managed identity and Run Command, refer https://aka.ms/ManagedIdentity and https://aka.ms/RunCommandManaged",
  ).nullish(),
  "errorBlobManagedIdentity": RunCommandManagedIdentityInput.describe(
    "User-assigned managed identity that has access to errorBlobUri storage blob. Use an empty object in case of system-assigned identity. Make sure managed identity has been given access to blob's container with 'Storage Blob Data Contributor' role assignment. In case of user-assigned identity, make sure you add it under VM's identity. For more info on managed identity and Run Command, refer https://aka.ms/ManagedIdentity and https://aka.ms/RunCommandManaged",
  ).nullish(),
  "treatFailureAsDeploymentFailure": z.boolean().describe(
    "Optional. If set to true, any failure in the script will fail the deployment and ProvisioningState will be marked as Failed. If set to false, ProvisioningState would only reflect whether the run command was run or not by the extensions platform, it would not indicate whether script failed in case of script failures. See instance view of run command in case of script failures to see executionMessage, output, error: https://aka.ms/runcommandmanaged#get-execution-status-and-results",
  ).nullish(),
});

const RunCommandManagedIdentityCreate: z.ZodType = z.object({
  "clientId": z.string().nullish(),
  "objectId": z.string().nullish(),
});

const VirtualMachineRunCommandScriptSourceCreate: z.ZodType = z.object({
  "script": z.string().nullish(),
  "scriptUri": z.string().nullish(),
  "commandId": z.string().nullish(),
  "scriptUriManagedIdentity": RunCommandManagedIdentityCreate.nullish(),
  "scriptShell": z.string().nullish(),
  "galleryScriptReferenceId": z.string().nullish(),
});

const RunCommandInputParameterCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const VirtualMachineRunCommandPropertiesCreate: z.ZodType = z.object({
  "source": VirtualMachineRunCommandScriptSourceCreate.nullish(),
  "parameters": z.array(RunCommandInputParameterCreate).nullish(),
  "protectedParameters": z.array(RunCommandInputParameterCreate).nullish(),
  "asyncExecution": z.boolean().nullish(),
  "runAsUser": z.string().nullish(),
  "runAsPassword": z.string().nullish(),
  "timeoutInSeconds": z.number().int().nullish(),
  "outputBlobUri": z.string().nullish(),
  "errorBlobUri": z.string().nullish(),
  "outputBlobManagedIdentity": RunCommandManagedIdentityCreate.nullish(),
  "errorBlobManagedIdentity": RunCommandManagedIdentityCreate.nullish(),
  "treatFailureAsDeploymentFailure": z.boolean().nullish(),
});

const RunCommandManagedIdentityUpdate: z.ZodType = z.object({
  "clientId": z.string().nullish(),
  "objectId": z.string().nullish(),
});

const VirtualMachineRunCommandScriptSourceUpdate: z.ZodType = z.object({
  "script": z.string().nullish(),
  "scriptUri": z.string().nullish(),
  "commandId": z.string().nullish(),
  "scriptUriManagedIdentity": RunCommandManagedIdentityUpdate.nullish(),
  "scriptShell": z.string().nullish(),
  "galleryScriptReferenceId": z.string().nullish(),
});

const RunCommandInputParameterUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const VirtualMachineRunCommandPropertiesUpdate: z.ZodType = z.object({
  "source": VirtualMachineRunCommandScriptSourceUpdate.nullish(),
  "parameters": z.array(RunCommandInputParameterUpdate).nullish(),
  "protectedParameters": z.array(RunCommandInputParameterUpdate).nullish(),
  "asyncExecution": z.boolean().nullish(),
  "runAsUser": z.string().nullish(),
  "runAsPassword": z.string().nullish(),
  "timeoutInSeconds": z.number().int().nullish(),
  "outputBlobUri": z.string().nullish(),
  "errorBlobUri": z.string().nullish(),
  "outputBlobManagedIdentity": RunCommandManagedIdentityUpdate.nullish(),
  "errorBlobManagedIdentity": RunCommandManagedIdentityUpdate.nullish(),
  "treatFailureAsDeploymentFailure": z.boolean().nullish(),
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

const RunCommandManagedIdentity = z.looseObject({
  "clientId": z.string().describe(
    "Client Id (GUID value) of the user-assigned managed identity. ObjectId should not be used if this is provided.",
  ).nullish(),
  "objectId": z.string().describe(
    "Object Id (GUID value) of the user-assigned managed identity. ClientId should not be used if this is provided.",
  ).nullish(),
});

const VirtualMachineRunCommandScriptSource = z.looseObject({
  "script": z.string().describe(
    "Specifies the script content to be executed on the VM.",
  ).nullish(),
  "scriptUri": z.string().describe(
    "Specifies the script download location. It can be either SAS URI of an Azure storage blob with read access or public URI.",
  ).nullish(),
  "commandId": z.string().describe(
    "Specifies a commandId of predefined built-in script. Command IDs available for Linux are listed at https://aka.ms/RunCommandManagedLinux#available-commands, Windows at https://aka.ms/RunCommandManagedWindows#available-commands.",
  ).nullish(),
  "scriptUriManagedIdentity": RunCommandManagedIdentity.describe(
    "User-assigned managed identity that has access to scriptUri in case of Azure storage blob. Use an empty object in case of system-assigned identity. Make sure the Azure storage blob exists, and managed identity has been given access to blob's container with 'Storage Blob Data Reader' role assignment. In case of user-assigned identity, make sure you add it under VM's identity. For more info on managed identity and Run Command, refer https://aka.ms/ManagedIdentity and https://aka.ms/RunCommandManaged.",
  ).nullish(),
  "scriptShell": z.string().describe(
    "Optional. Specify which shell to use for running the script. These values must match those expected by the extension. Currently supported only for Windows VMs, script uses Powershell 7 when specified. Powershell 7 must be already installed on the machine to use Powershell7 parameter value.",
  ).nullish(),
  "galleryScriptReferenceId": z.string().describe(
    "The resource ID of a Gallery Script version that needs to be executed. Example ID looks like /subscriptions/{subId}/resourceGroups/{rgName}/providers/Microsoft.Compute/galleries/{galleryName}/scripts/{scriptName}/versions/{version}.",
  ).nullish(),
});

const RunCommandInputParameter = z.looseObject({
  "name": z.string().describe("The run command parameter name.").nullish(),
  "value": z.string().describe("The run command parameter value.").nullish(),
});

const InstanceViewStatus = z.looseObject({
  "code": z.string().describe("The status code.").nullish(),
  "level": z.string().describe("The level code.").nullish(),
  "displayStatus": z.string().describe(
    "The short localizable label for the status.",
  ).nullish(),
  "message": z.string().describe(
    "The detailed status message, including for alerts and error messages.",
  ).nullish(),
  "time": z.string().describe("The time of the status.").nullish(),
});

const VirtualMachineRunCommandInstanceView = z.looseObject({
  "executionState": z.string().describe("Script execution status.").nullish(),
  "executionMessage": z.string().describe(
    "Communicate script configuration errors or execution messages.",
  ).nullish(),
  "exitCode": z.number().int().describe(
    "Exit code returned from script execution.",
  ).nullish(),
  "output": z.string().describe("Script output stream.").nullish(),
  "error": z.string().describe("Script error stream.").nullish(),
  "startTime": z.string().describe("Script start time.").nullish(),
  "endTime": z.string().describe("Script end time.").nullish(),
  "statuses": z.array(InstanceViewStatus).describe(
    "The resource status information.",
  ).nullish(),
});

const VirtualMachineRunCommandProperties = z.looseObject({
  "source": VirtualMachineRunCommandScriptSource.describe(
    "The source of the run command script.",
  ).nullish(),
  "parameters": z.array(RunCommandInputParameter).describe(
    "The parameters used by the script.",
  ).nullish(),
  "protectedParameters": z.array(RunCommandInputParameter).describe(
    "The parameters used by the script.",
  ).nullish(),
  "asyncExecution": z.boolean().describe(
    "Optional. If set to true, provisioning will complete as soon as the script starts and will not wait for script to complete.",
  ).nullish(),
  "runAsUser": z.string().describe(
    "Specifies the user account on the VM when executing the run command.",
  ).nullish(),
  "runAsPassword": z.string().meta({ sensitive: true }).describe(
    "Specifies the user account password on the VM when executing the run command.",
  ).nullish(),
  "timeoutInSeconds": z.number().int().describe(
    "The timeout in seconds to execute the run command.",
  ).nullish(),
  "outputBlobUri": z.string().describe(
    "Specifies the Azure storage blob where script output stream will be uploaded. Use a SAS URI with read, append, create, write access OR use managed identity to provide the VM access to the blob. Refer outputBlobManagedIdentity parameter.",
  ).nullish(),
  "errorBlobUri": z.string().describe(
    "Specifies the Azure storage blob where script error stream will be uploaded. Use a SAS URI with read, append, create, write access OR use managed identity to provide the VM access to the blob. Refer errorBlobManagedIdentity parameter.",
  ).nullish(),
  "outputBlobManagedIdentity": RunCommandManagedIdentity.describe(
    "User-assigned managed identity that has access to outputBlobUri storage blob. Use an empty object in case of system-assigned identity. Make sure managed identity has been given access to blob's container with 'Storage Blob Data Contributor' role assignment. In case of user-assigned identity, make sure you add it under VM's identity. For more info on managed identity and Run Command, refer https://aka.ms/ManagedIdentity and https://aka.ms/RunCommandManaged",
  ).nullish(),
  "errorBlobManagedIdentity": RunCommandManagedIdentity.describe(
    "User-assigned managed identity that has access to errorBlobUri storage blob. Use an empty object in case of system-assigned identity. Make sure managed identity has been given access to blob's container with 'Storage Blob Data Contributor' role assignment. In case of user-assigned identity, make sure you add it under VM's identity. For more info on managed identity and Run Command, refer https://aka.ms/ManagedIdentity and https://aka.ms/RunCommandManaged",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state, which only appears in the response. If treatFailureAsDeploymentFailure set to true, any failure in the script will fail the deployment and ProvisioningState will be marked as Failed. If treatFailureAsDeploymentFailure set to false, ProvisioningState would only reflect whether the run command was run or not by the extensions platform, it would not indicate whether script failed in case of script failures. See instance view of run command in case of script failures to see executionMessage, output, error: https://aka.ms/runcommandmanaged#get-execution-status-and-results",
  ).nullish(),
  "instanceView": VirtualMachineRunCommandInstanceView.describe(
    "The virtual machine run command instance view.",
  ).nullish(),
  "treatFailureAsDeploymentFailure": z.boolean().describe(
    "Optional. If set to true, any failure in the script will fail the deployment and ProvisioningState will be marked as Failed. If set to false, ProvisioningState would only reflect whether the run command was run or not by the extensions platform, it would not indicate whether script failed in case of script failures. See instance view of run command in case of script failures to see executionMessage, output, error: https://aka.ms/runcommandmanaged#get-execution-status-and-results",
  ).nullish(),
});

const VirtualMachineRunCommand = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the virtual machine run command.")
    .nullish(),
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
  "properties": VirtualMachineRunCommandProperties.describe(
    "Describes the properties of a Virtual Machine run command.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": VirtualMachineRunCommandPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": VirtualMachineRunCommandPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location"];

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
  "vmScaleSetName": z.string().describe("Path parameter vmScaleSetName.")
    .optional(),
  "instanceId": z.string().describe("Path parameter instanceId.").optional(),
  "name": z.string().describe(
    "Name of the virtual-machine-scale-set-virtual-machine-run-command (path parameter runCommandName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": VirtualMachineRunCommandPropertiesInput.describe(
    "Describes the properties of a Virtual Machine run command.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Compute/virtualMachineScaleSets/virtualMachines/runCommands. Registered at `@swamp/azure/compute/virtual-machine-scale-set-virtual-machine-run-command`. */
export const model = {
  type:
    "@swamp/azure/compute/virtual-machine-scale-set-virtual-machine-run-command",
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
        "Microsoft.Compute/virtualMachineScaleSets/virtualMachines/runCommands as last read from Azure",
      schema: VirtualMachineRunCommand,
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
        "A virtual-machine-scale-set-virtual-machine-run-command found by list, named from its ARM ID",
      schema: VirtualMachineRunCommand,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the virtual-machine-scale-set-virtual-machine-run-command, or converge it to the definition (PUT is idempotent).",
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
      description: "The operation to get the VMSS VM run command.",
      arguments: z.object({
        "$expand": z.string().describe(
          "The expand expression to apply on the operation.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the virtual-machine-scale-set-virtual-machine-run-command is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "The expand expression to apply on the operation.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "The operation to update the VMSS VM run command.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "The operation to delete the VMSS VM run command.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List virtual-machine-scale-set-virtual-machine-run-command resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$expand": z.string().describe(
          "The expand expression to apply on the operation.",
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
  },
};
