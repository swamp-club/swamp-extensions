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

// Auto-generated extension model for @swamp/azure/mission/approval
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Mission/approvals.
 *
 * Approval Model Resource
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
      "/{resourceUri}/providers/Microsoft.Mission/approvals/{approvalName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-11-01-preview",
      "2025-05-01-preview",
      "2024-12-01-preview",
      "2024-06-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{resourceUri}/providers/Microsoft.Mission/approvals/{approvalName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-11-01-preview",
      "2025-05-01-preview",
      "2024-12-01-preview",
      "2024-06-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/{resourceUri}/providers/Microsoft.Mission/approvals/{approvalName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-11-01-preview",
      "2025-05-01-preview",
      "2024-12-01-preview",
      "2024-06-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/{resourceUri}/providers/Microsoft.Mission/approvals/{approvalName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01-preview",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-11-01-preview",
      "2025-05-01-preview",
      "2024-12-01-preview",
      "2024-06-01-preview",
    ],
  },
  "list:listByParent": {
    "verb": "GET",
    "path": "/{resourceUri}/providers/Microsoft.Mission/approvals",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-11-01-preview",
      "2025-05-01-preview",
      "2024-12-01-preview",
      "2024-06-01-preview",
    ],
  },
  "notifyInitiator": {
    "verb": "POST",
    "path":
      "/{resourceUri}/providers/Microsoft.Mission/approvals/{approvalName}/notifyInitiator",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "approvalStatus",
        "wire": "approvalStatus",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-11-01-preview",
      "2025-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Mission",
    "resourceType": "approvals",
    "instancePath":
      "/{resourceUri}/providers/Microsoft.Mission/approvals/{approvalName}",
    "pathParams": {
      "resourceUri": "resourceUri",
      "approvalName": "name",
    },
    "knownApiVersions": [
      "2026-10-01-preview",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-11-01-preview",
      "2025-05-01-preview",
      "2024-12-01-preview",
      "2024-06-01-preview",
    ],
    "fieldVersions": [
      [
        "properties.approvers",
        "2026-04-01",
        null,
      ],
      [
        "properties.ticketId",
        "2026-04-01",
        null,
      ],
      [
        "properties.createdAt",
        "2026-04-01",
        null,
      ],
      [
        "properties.stateChangedAt",
        "2026-04-01",
        null,
      ],
      [
        "properties.requestMetadata.approvalCallbackRoute",
        "2026-04-01",
        null,
      ],
      [
        "properties.requestMetadata.approvalCallbackPayload",
        "2026-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ApproverInput = z.object({
  "approverEntraId": z.string().describe("Entra ObjectID of the approver"),
  "actionPerformed": z.string().describe(
    "Action Performed by approver Known values: Approved, Rejected.",
  ).nullish(),
  "lastUpdatedAt": z.string().describe("approval request last updated at"),
});

const RequestMetadataInput = z.object({
  "resourceAction": z.string().describe(
    "Resource Action of the item being approved or declined.",
  ),
  "approvalCallbackRoute": z.string().describe(
    "Route name for the approval callback",
  ).nullish(),
  "approvalCallbackPayload": z.string().describe(
    "Payload to be sent upon any action on approval request",
  ).nullish(),
  "approvalStatus": z.string().describe(
    "Status of the approval. Uses ApprovalStatus enum. Known values: Approved, Rejected, Pending, Deleted, Expired.",
  ).nullish(),
});

const ApprovalPropertiesInput = z.object({
  "parentResourceId": z.string().describe(
    "Parameter for optimizing query results",
  ).nullish(),
  "grandparentResourceId": z.string().describe(
    "Parameter for optimizing query results",
  ).nullish(),
  "approvers": z.array(ApproverInput).describe(
    "List of approvers for the approval request",
  ).nullish(),
  "ticketId": z.string().describe("Ticket ID for the approval request")
    .nullish(),
  "createdAt": z.string().describe("Approval request creation time").nullish(),
  "stateChangedAt": z.string().describe(
    "Approval request state change time, time at which approval request state changed from pending to approved or rejected.",
  ).nullish(),
  "requestMetadata": RequestMetadataInput.describe(
    "Request metadata for the approval request.",
  ),
});

const ApproverCreate: z.ZodType = z.object({
  "approverEntraId": z.string().nullish(),
  "actionPerformed": z.string().nullish(),
  "lastUpdatedAt": z.string().nullish(),
});

const RequestMetadataCreate: z.ZodType = z.object({
  "resourceAction": z.string().nullish(),
  "approvalCallbackRoute": z.string().nullish(),
  "approvalCallbackPayload": z.string().nullish(),
  "approvalStatus": z.string().nullish(),
});

const ApprovalPropertiesCreate: z.ZodType = z.object({
  "parentResourceId": z.string().nullish(),
  "grandparentResourceId": z.string().nullish(),
  "approvers": z.array(ApproverCreate).nullish(),
  "ticketId": z.string().nullish(),
  "createdAt": z.string().nullish(),
  "stateChangedAt": z.string().nullish(),
  "requestMetadata": RequestMetadataCreate.nullish(),
});

const ApproverUpdate: z.ZodType = z.object({
  "approverEntraId": z.string().nullish(),
  "actionPerformed": z.string().nullish(),
  "lastUpdatedAt": z.string().nullish(),
});

const RequestMetadataUpdatablePropertiesUpdate: z.ZodType = z.object({
  "resourceAction": z.string().nullish(),
  "approvalCallbackRoute": z.string().nullish(),
  "approvalCallbackPayload": z.string().nullish(),
  "approvalStatus": z.string().nullish(),
});

const ApprovalPatchPropertiesUpdate: z.ZodType = z.object({
  "parentResourceId": z.string().nullish(),
  "grandparentResourceId": z.string().nullish(),
  "approvers": z.array(ApproverUpdate).nullish(),
  "ticketId": z.string().nullish(),
  "createdAt": z.string().nullish(),
  "stateChangedAt": z.string().nullish(),
  "requestMetadata": RequestMetadataUpdatablePropertiesUpdate.nullish(),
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

const Approver = z.looseObject({
  "approverEntraId": z.string().describe("Entra ObjectID of the approver")
    .nullish(),
  "actionPerformed": z.string().describe("Action Performed by approver")
    .nullish(),
  "lastUpdatedAt": z.string().describe("approval request last updated at")
    .nullish(),
  "mandatoryApprovalGroupMembershipIds": z.array(z.string()).describe(
    "Indicates if this approver is part of a mandatory approver group with list of Entra IDs",
  ).nullish(),
});

const MandatoryApprover = z.looseObject({
  "approverEntraId": z.string().describe("EntraId of the approver").nullish(),
});

const RequestMetadata = z.looseObject({
  "resourceAction": z.string().describe(
    "Resource Action of the item being approved or declined.",
  ).nullish(),
  "approvalCallbackRoute": z.string().describe(
    "Route name for the approval callback",
  ).nullish(),
  "approvalCallbackPayload": z.string().describe(
    "Payload to be sent upon any action on approval request",
  ).nullish(),
  "approvalStatus": z.string().describe(
    "Status of the approval. Uses ApprovalStatus enum.",
  ).nullish(),
});

const ApprovalProperties = z.looseObject({
  "provisioningState": z.union([
    z.string(),
    z.literal("Accepted"),
    z.literal("Creating"),
    z.literal("Deleting"),
    z.literal("NotSpecified"),
    z.literal("Running"),
    z.literal("Updating"),
  ]).describe("Provisioning State.").nullish(),
  "parentResourceId": z.string().describe(
    "Parameter for optimizing query results",
  ).nullish(),
  "grandparentResourceId": z.string().describe(
    "Parameter for optimizing query results",
  ).nullish(),
  "approvers": z.array(Approver).describe(
    "List of approvers for the approval request",
  ).nullish(),
  "ticketId": z.string().describe("Ticket ID for the approval request")
    .nullish(),
  "createdAt": z.string().describe("Approval request creation time").nullish(),
  "stateChangedAt": z.string().describe(
    "Approval request state change time, time at which approval request state changed from pending to approved or rejected.",
  ).nullish(),
  "mandatoryApprovers": z.array(MandatoryApprover).describe(
    "List of mandatory approvers for the approval request",
  ).nullish(),
  "minimumApproversRequired": z.number().int().describe(
    "Minimum number of approvers required for the approval request",
  ).nullish(),
  "approversApprovedCount": z.number().int().describe(
    "Current count of minimum approvers required",
  ).nullish(),
  "mandatoryApproversApprovedCount": z.number().int().describe(
    "Current count of mandatory approvers that have approved",
  ).nullish(),
  "approvedByEntraIds": z.array(z.string()).describe(
    "Array of Entra IDs of approvers who have approved the approval request",
  ).nullish(),
  "requestMetadata": RequestMetadata.describe(
    "Request metadata for the approval request.",
  ).nullish(),
});

const ApprovalResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the approvals resource.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ApprovalProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ApprovalPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ApprovalPatchPropertiesUpdate.nullish(),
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
  "resourceUri": z.string().describe(
    "Resource ID this approval applies to (path parameter resourceUri).",
  ).optional(),
  "name": z.string().describe(
    "Name of the approval (path parameter approvalName).",
  ).optional(),
  "properties": z.object({
    "parentResourceId": z.string().describe(
      "Parameter for optimizing query results",
    ).nullish(),
    "grandparentResourceId": z.string().describe(
      "Parameter for optimizing query results",
    ).nullish(),
    "approvers": z.array(ApproverInput).describe(
      "List of approvers for the approval request",
    ).nullish(),
    "ticketId": z.string().describe("Ticket ID for the approval request")
      .nullish(),
    "createdAt": z.string().describe("Approval request creation time")
      .nullish(),
    "stateChangedAt": z.string().describe(
      "Approval request state change time, time at which approval request state changed from pending to approved or rejected.",
    ).nullish(),
    "requestMetadata": z.object({
      "resourceAction": z.string().describe(
        "Resource Action of the item being approved or declined.",
      ).nullish(),
      "approvalCallbackRoute": z.string().describe(
        "Route name for the approval callback",
      ).nullish(),
      "approvalCallbackPayload": z.string().describe(
        "Payload to be sent upon any action on approval request",
      ).nullish(),
      "approvalStatus": z.string().describe(
        "Status of the approval. Uses ApprovalStatus enum. Known values: Approved, Rejected, Pending, Deleted, Expired.",
      ).nullish(),
    }).describe("Request metadata for the approval request.").nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.Mission/approvals. Registered at `@swamp/azure/mission/approval`. */
export const model = {
  type: "@swamp/azure/mission/approval",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.Mission/approvals as last read from Azure",
      schema: ApprovalResource,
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
      description: "A approval found by list, named from its ARM ID",
      schema: ApprovalResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the approval, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a ApprovalResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the approval is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a ApprovalResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a ApprovalResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List approval resources; each is stored as an item named from its ARM ID. Operations: listByParent.",
      arguments: z.object({
        listOperation: z.enum(["listByParent"]).default("listByParent")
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
    "notifyInitiator": {
      description:
        "Upon receiving approval or rejection from approver, this facilitates actions on approval resource",
      arguments: z.object({
        "approvalStatus": z.string().describe(
          "Approval status indicating 'Approved' or 'Rejected' Known values: Approved, Rejected.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["notifyInitiator"],
          "notifyInitiator",
          args,
          true,
        ),
    },
  },
};
