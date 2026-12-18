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

// Auto-generated extension model for @swamp/azure/labservices/lab-plan
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.LabServices/labPlans.
 *
 * Retrieves the properties of a Lab Plan.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labPlans/{labPlanName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-07",
      "2022-08-01",
      "2021-11-15-preview",
      "2021-10-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labPlans/{labPlanName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-07",
      "2022-08-01",
      "2021-11-15-preview",
      "2021-10-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labPlans/{labPlanName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-07",
      "2022-08-01",
      "2021-11-15-preview",
      "2021-10-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labPlans/{labPlanName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-06-07",
      "2022-08-01",
      "2021-11-15-preview",
      "2021-10-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labPlans",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-07",
      "2022-08-01",
      "2021-11-15-preview",
      "2021-10-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.LabServices/labPlans",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-07",
      "2022-08-01",
      "2021-11-15-preview",
      "2021-10-01-preview",
    ],
  },
  "saveImage": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labPlans/{labPlanName}/saveImage",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "nameArg",
        "wire": "name",
      },
      {
        "arg": "labVirtualMachineId",
        "wire": "labVirtualMachineId",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-06-07",
      "2022-08-01",
      "2021-11-15-preview",
      "2021-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.LabServices",
    "resourceType": "labPlans",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labPlans/{labPlanName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "labPlanName": "name",
    },
    "knownApiVersions": [
      "2023-06-07",
      "2022-08-01",
      "2021-11-15-preview",
      "2021-10-01-preview",
    ],
    "fieldVersions": [
      [
        "tags",
        "2022-08-01",
        null,
      ],
      [
        "location",
        "2022-08-01",
        null,
      ],
      [
        "properties",
        "2022-08-01",
        null,
      ],
      [
        "properties.defaultConnectionProfile",
        "2022-08-01",
        null,
      ],
      [
        "properties.defaultConnectionProfile.webSshAccess",
        "2022-08-01",
        null,
      ],
      [
        "properties.defaultConnectionProfile.webRdpAccess",
        "2022-08-01",
        null,
      ],
      [
        "properties.defaultConnectionProfile.clientSshAccess",
        "2022-08-01",
        null,
      ],
      [
        "properties.defaultConnectionProfile.clientRdpAccess",
        "2022-08-01",
        null,
      ],
      [
        "properties.defaultAutoShutdownProfile",
        "2022-08-01",
        null,
      ],
      [
        "properties.defaultAutoShutdownProfile.shutdownOnDisconnect",
        "2022-08-01",
        null,
      ],
      [
        "properties.defaultAutoShutdownProfile.shutdownWhenNotConnected",
        "2022-08-01",
        null,
      ],
      [
        "properties.defaultAutoShutdownProfile.shutdownOnIdle",
        "2022-08-01",
        null,
      ],
      [
        "properties.defaultAutoShutdownProfile.disconnectDelay",
        "2022-08-01",
        null,
      ],
      [
        "properties.defaultAutoShutdownProfile.noConnectDelay",
        "2022-08-01",
        null,
      ],
      [
        "properties.defaultAutoShutdownProfile.idleDelay",
        "2022-08-01",
        null,
      ],
      [
        "properties.defaultNetworkProfile",
        "2022-08-01",
        null,
      ],
      [
        "properties.defaultNetworkProfile.subnetId",
        "2022-08-01",
        null,
      ],
      [
        "properties.allowedRegions",
        "2022-08-01",
        null,
      ],
      [
        "properties.sharedGalleryId",
        "2022-08-01",
        null,
      ],
      [
        "properties.supportInfo",
        "2022-08-01",
        null,
      ],
      [
        "properties.supportInfo.url",
        "2022-08-01",
        null,
      ],
      [
        "properties.supportInfo.email",
        "2022-08-01",
        null,
      ],
      [
        "properties.supportInfo.phone",
        "2022-08-01",
        null,
      ],
      [
        "properties.supportInfo.instructions",
        "2022-08-01",
        null,
      ],
      [
        "properties.linkedLmsInstance",
        "2022-08-01",
        null,
      ],
      [
        "identity",
        "2022-08-01",
        null,
      ],
      [
        "identity.type",
        "2022-08-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ConnectionProfileInput = z.object({
  "webSshAccess": z.enum(["Public", "Private", "None"]).describe(
    "The enabled access level for Web Access over SSH.",
  ).nullish(),
  "webRdpAccess": z.enum(["Public", "Private", "None"]).describe(
    "The enabled access level for Web Access over RDP.",
  ).nullish(),
  "clientSshAccess": z.enum(["Public", "Private", "None"]).describe(
    "The enabled access level for Client Access over SSH.",
  ).nullish(),
  "clientRdpAccess": z.enum(["Public", "Private", "None"]).describe(
    "The enabled access level for Client Access over RDP.",
  ).nullish(),
});

const AutoShutdownProfileInput = z.object({
  "shutdownOnDisconnect": z.enum(["Enabled", "Disabled"]).describe(
    "Whether shutdown on disconnect is enabled",
  ).nullish(),
  "shutdownWhenNotConnected": z.enum(["Enabled", "Disabled"]).describe(
    "Whether a VM will get shutdown when it hasn't been connected to after a period of time.",
  ).nullish(),
  "shutdownOnIdle": z.enum(["None", "UserAbsence", "LowUsage"]).describe(
    "Whether a VM will get shutdown when it has idled for a period of time.",
  ).nullish(),
  "disconnectDelay": z.string().describe(
    "The amount of time a VM will stay running after a user disconnects if this behavior is enabled.",
  ).nullish(),
  "noConnectDelay": z.string().describe(
    "The amount of time a VM will stay running before it is shutdown if no connection is made and this behavior is enabled.",
  ).nullish(),
  "idleDelay": z.string().describe(
    "The amount of time a VM will idle before it is shutdown if this behavior is enabled.",
  ).nullish(),
});

const LabPlanNetworkProfileInput = z.object({
  "subnetId": z.string().describe("The external subnet resource id").nullish(),
});

const SupportInfoInput = z.object({
  "url": z.string().describe("Support web address.").nullish(),
  "email": z.string().describe("Support contact email address.").nullish(),
  "phone": z.string().describe("Support contact phone number.").nullish(),
  "instructions": z.string().describe("Support instructions.").nullish(),
});

const LabPlanPropertiesInput = z.object({
  "defaultConnectionProfile": ConnectionProfileInput.describe(
    "The default lab connection profile. This can be changed on a lab resource and only provides a default profile.",
  ).nullish(),
  "defaultAutoShutdownProfile": AutoShutdownProfileInput.describe(
    "The default lab shutdown profile. This can be changed on a lab resource and only provides a default profile.",
  ).nullish(),
  "defaultNetworkProfile": LabPlanNetworkProfileInput.describe(
    "The lab plan network profile. To enforce lab network policies they must be defined here and cannot be changed when there are existing labs associated with this lab plan.",
  ).nullish(),
  "allowedRegions": z.array(z.string()).describe(
    "The allowed regions for the lab creator to use when creating labs using this lab plan.",
  ).nullish(),
  "sharedGalleryId": z.string().describe(
    "Resource ID of the Shared Image Gallery attached to this lab plan. When saving a lab template virtual machine image it will be persisted in this gallery. Shared images from the gallery can be made available to use when creating new labs.",
  ).nullish(),
  "supportInfo": SupportInfoInput.describe(
    "Support contact information and instructions for users of the lab plan. This information is displayed to lab owners and virtual machine users for all labs in the lab plan.",
  ).nullish(),
  "linkedLmsInstance": z.string().describe(
    "Base Url of the lms instance this lab plan can link lab rosters against.",
  ).nullish(),
});

const IdentityInput = z.object({
  "type": z.enum(["SystemAssigned"]).describe("The identity type.").nullish(),
});

const ConnectionProfileCreate: z.ZodType = z.object({
  "webSshAccess": z.string().nullish(),
  "webRdpAccess": z.string().nullish(),
  "clientSshAccess": z.string().nullish(),
  "clientRdpAccess": z.string().nullish(),
});

const AutoShutdownProfileCreate: z.ZodType = z.object({
  "shutdownOnDisconnect": z.string().nullish(),
  "shutdownWhenNotConnected": z.string().nullish(),
  "shutdownOnIdle": z.string().nullish(),
  "disconnectDelay": z.string().nullish(),
  "noConnectDelay": z.string().nullish(),
  "idleDelay": z.string().nullish(),
});

const LabPlanNetworkProfileCreate: z.ZodType = z.object({
  "subnetId": z.string().nullish(),
});

const SupportInfoCreate: z.ZodType = z.object({
  "url": z.string().nullish(),
  "email": z.string().nullish(),
  "phone": z.string().nullish(),
  "instructions": z.string().nullish(),
});

const LabPlanPropertiesCreate: z.ZodType = z.object({
  "defaultConnectionProfile": ConnectionProfileCreate.nullish(),
  "defaultAutoShutdownProfile": AutoShutdownProfileCreate.nullish(),
  "defaultNetworkProfile": LabPlanNetworkProfileCreate.nullish(),
  "allowedRegions": z.array(z.string()).nullish(),
  "sharedGalleryId": z.string().nullish(),
  "supportInfo": SupportInfoCreate.nullish(),
  "linkedLmsInstance": z.string().nullish(),
});

const IdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const ConnectionProfileUpdate: z.ZodType = z.object({
  "webSshAccess": z.string().nullish(),
  "webRdpAccess": z.string().nullish(),
  "clientSshAccess": z.string().nullish(),
  "clientRdpAccess": z.string().nullish(),
});

const AutoShutdownProfileUpdate: z.ZodType = z.object({
  "shutdownOnDisconnect": z.string().nullish(),
  "shutdownWhenNotConnected": z.string().nullish(),
  "shutdownOnIdle": z.string().nullish(),
  "disconnectDelay": z.string().nullish(),
  "noConnectDelay": z.string().nullish(),
  "idleDelay": z.string().nullish(),
});

const LabPlanNetworkProfileUpdate: z.ZodType = z.object({
  "subnetId": z.string().nullish(),
});

const SupportInfoUpdate: z.ZodType = z.object({
  "url": z.string().nullish(),
  "email": z.string().nullish(),
  "phone": z.string().nullish(),
  "instructions": z.string().nullish(),
});

const LabPlanUpdatePropertiesUpdate: z.ZodType = z.object({
  "defaultConnectionProfile": ConnectionProfileUpdate.nullish(),
  "defaultAutoShutdownProfile": AutoShutdownProfileUpdate.nullish(),
  "defaultNetworkProfile": LabPlanNetworkProfileUpdate.nullish(),
  "allowedRegions": z.array(z.string()).nullish(),
  "sharedGalleryId": z.string().nullish(),
  "supportInfo": SupportInfoUpdate.nullish(),
  "linkedLmsInstance": z.string().nullish(),
});

const IdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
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

const ConnectionProfile = z.looseObject({
  "webSshAccess": z.string().describe(
    "The enabled access level for Web Access over SSH.",
  ).nullish(),
  "webRdpAccess": z.string().describe(
    "The enabled access level for Web Access over RDP.",
  ).nullish(),
  "clientSshAccess": z.string().describe(
    "The enabled access level for Client Access over SSH.",
  ).nullish(),
  "clientRdpAccess": z.string().describe(
    "The enabled access level for Client Access over RDP.",
  ).nullish(),
});

const AutoShutdownProfile = z.looseObject({
  "shutdownOnDisconnect": z.string().describe(
    "Whether shutdown on disconnect is enabled",
  ).nullish(),
  "shutdownWhenNotConnected": z.string().describe(
    "Whether a VM will get shutdown when it hasn't been connected to after a period of time.",
  ).nullish(),
  "shutdownOnIdle": z.string().describe(
    "Whether a VM will get shutdown when it has idled for a period of time.",
  ).nullish(),
  "disconnectDelay": z.string().describe(
    "The amount of time a VM will stay running after a user disconnects if this behavior is enabled.",
  ).nullish(),
  "noConnectDelay": z.string().describe(
    "The amount of time a VM will stay running before it is shutdown if no connection is made and this behavior is enabled.",
  ).nullish(),
  "idleDelay": z.string().describe(
    "The amount of time a VM will idle before it is shutdown if this behavior is enabled.",
  ).nullish(),
});

const LabPlanNetworkProfile = z.looseObject({
  "subnetId": z.string().describe("The external subnet resource id").nullish(),
});

const SupportInfo = z.looseObject({
  "url": z.string().describe("Support web address.").nullish(),
  "email": z.string().describe("Support contact email address.").nullish(),
  "phone": z.string().describe("Support contact phone number.").nullish(),
  "instructions": z.string().describe("Support instructions.").nullish(),
});

const ResourceOperationError = z.looseObject({
  "timestamp": z.string().describe("The datetime of when the error occured")
    .nullish(),
  "code": z.string().describe(
    "The code that corresponds to the type of operation failure",
  ).nullish(),
  "message": z.string().describe("The operation failure message").nullish(),
  "action": z.string().describe("The operation action that failed").nullish(),
});

const LabPlanProperties = z.looseObject({
  "defaultConnectionProfile": ConnectionProfile.describe(
    "The default lab connection profile. This can be changed on a lab resource and only provides a default profile.",
  ).nullish(),
  "defaultAutoShutdownProfile": AutoShutdownProfile.describe(
    "The default lab shutdown profile. This can be changed on a lab resource and only provides a default profile.",
  ).nullish(),
  "defaultNetworkProfile": LabPlanNetworkProfile.describe(
    "The lab plan network profile. To enforce lab network policies they must be defined here and cannot be changed when there are existing labs associated with this lab plan.",
  ).nullish(),
  "allowedRegions": z.array(z.string()).describe(
    "The allowed regions for the lab creator to use when creating labs using this lab plan.",
  ).nullish(),
  "sharedGalleryId": z.string().describe(
    "Resource ID of the Shared Image Gallery attached to this lab plan. When saving a lab template virtual machine image it will be persisted in this gallery. Shared images from the gallery can be made available to use when creating new labs.",
  ).nullish(),
  "supportInfo": SupportInfo.describe(
    "Support contact information and instructions for users of the lab plan. This information is displayed to lab owners and virtual machine users for all labs in the lab plan.",
  ).nullish(),
  "linkedLmsInstance": z.string().describe(
    "Base Url of the lms instance this lab plan can link lab rosters against.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Current provisioning state of the lab plan.",
  ).nullish(),
  "resourceOperationError": ResourceOperationError.describe(
    "Error details of last operation done on lab plan.",
  ).nullish(),
});

const Identity = z.looseObject({
  "principalId": z.string().describe("The principal ID of resource identity.")
    .nullish(),
  "tenantId": z.string().describe("The tenant ID of resource.").nullish(),
  "type": z.string().describe("The identity type.").nullish(),
});

const LabPlan = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "systemData": SystemData.describe(
    "Metadata pertaining to creation and last modification of the lab plan.",
  ).nullish(),
  "properties": LabPlanProperties.describe("Lab plan resource properties")
    .nullish(),
  "identity": Identity.describe("Managed Identity Information").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": LabPlanPropertiesCreate.nullish(),
  "identity": IdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.array(z.string()).nullish(),
  "properties": LabPlanUpdatePropertiesUpdate.nullish(),
  "identity": IdentityUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "properties"];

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
    "Name of the lab-plan (path parameter labPlanName).",
  ).optional(),
  "tags": z.union([
    z.record(z.string(), z.string().nullable()),
    z.array(z.string()),
  ]).describe("Resource tags.").nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "defaultConnectionProfile": ConnectionProfileInput.describe(
      "The default lab connection profile. This can be changed on a lab resource and only provides a default profile.",
    ).nullish(),
    "defaultAutoShutdownProfile": AutoShutdownProfileInput.describe(
      "The default lab shutdown profile. This can be changed on a lab resource and only provides a default profile.",
    ).nullish(),
    "defaultNetworkProfile": LabPlanNetworkProfileInput.describe(
      "The lab plan network profile. To enforce lab network policies they must be defined here and cannot be changed when there are existing labs associated with this lab plan.",
    ).nullish(),
    "allowedRegions": z.array(z.string()).describe(
      "The allowed regions for the lab creator to use when creating labs using this lab plan.",
    ).nullish(),
    "sharedGalleryId": z.string().describe(
      "Resource ID of the Shared Image Gallery attached to this lab plan. When saving a lab template virtual machine image it will be persisted in this gallery. Shared images from the gallery can be made available to use when creating new labs.",
    ).nullish(),
    "supportInfo": SupportInfoInput.describe(
      "Support contact information and instructions for users of the lab plan. This information is displayed to lab owners and virtual machine users for all labs in the lab plan.",
    ).nullish(),
    "linkedLmsInstance": z.string().describe(
      "Base Url of the lms instance this lab plan can link lab rosters against.",
    ).nullish(),
  }).describe("Lab plan resource properties").nullish(),
  "identity": IdentityInput.describe("Managed Identity Information").nullish(),
});

/** Swamp extension model for Microsoft.LabServices/labPlans. Registered at `@swamp/azure/labservices/lab-plan`. */
export const model = {
  type: "@swamp/azure/labservices/lab-plan",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.LabServices/labPlans as last read from Azure",
      schema: LabPlan,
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
      description: "A lab-plan found by list, named from its ARM ID",
      schema: LabPlan,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the lab-plan, or converge it to the definition (PUT is idempotent).",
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
      description: "Retrieves the properties of a Lab Plan.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the lab-plan is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Operation to update a Lab Plan resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Operation to delete a Lab Plan resource. Deleting a lab plan does not delete labs associated with a lab plan, nor does it delete shared images added to a gallery via the lab plan permission container.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List lab-plan resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
          .describe("Which list operation to call"),
        "$filter": z.string().describe("The filter to apply to the operation.")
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
    "saveImage": {
      description:
        "Saves an image from a lab VM to the attached shared image gallery.",
      arguments: z.object({
        "nameArg": z.string().describe("The name for the image we create.")
          .nullish(),
        "labVirtualMachineId": z.string().describe(
          "The ID of the lab virtual machine you want to save an image from.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["saveImage"], "saveImage", args, true),
    },
  },
};
