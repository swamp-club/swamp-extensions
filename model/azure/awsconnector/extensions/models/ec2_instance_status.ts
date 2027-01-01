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

// Auto-generated extension model for @swamp/azure/awsconnector/ec2-instance-status
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AwsConnector/ec2InstanceStatuses.
 *
 * Get a Ec2InstanceStatus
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ec2InstanceStatuses/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ec2InstanceStatuses/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ec2InstanceStatuses/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ec2InstanceStatuses/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-12-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ec2InstanceStatuses",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AwsConnector/ec2InstanceStatuses",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AwsConnector",
    "resourceType": "ec2InstanceStatuses",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ec2InstanceStatuses/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "name",
    },
    "knownApiVersions": [
      "2024-12-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const EventCodeEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: instance-reboot, instance-retirement, instance-stop, system-maintenance, system-reboot.",
  ).nullish(),
});

const InstanceStatusEventInput = z.object({
  "code": EventCodeEnumValueInput.describe("<p>The event code.</p>").nullish(),
  "description": z.string().describe(
    "<p>A description of the event.</p> <p>After a scheduled event is completed, it can still be described for up to a week. If the event has been completed, this description starts with the following text: [Completed].</p>",
  ).nullish(),
  "instanceEventId": z.string().describe("<p>The ID of the event.</p>")
    .nullish(),
  "notAfter": z.string().describe(
    "<p>The latest scheduled end time for the event.</p>",
  ).nullish(),
  "notBefore": z.string().describe(
    "<p>The earliest scheduled start time for the event.</p>",
  ).nullish(),
  "notBeforeDeadline": z.string().describe(
    "<p>The deadline for starting the event.</p>",
  ).nullish(),
});

const InstanceStateNameEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: pending, running, shutting-down, stopped, stopping, terminated.",
  ).nullish(),
});

const InstanceStateInput = z.object({
  "code": z.number().int().describe(
    "<p>The state of the instance as a 16-bit unsigned integer. </p> <p>The high byte is all of the bits between 2^8 and (2^16)-1, which equals decimal values between 256 and 65,535. These numerical values are used for internal purposes and should be ignored.</p> <p>The low byte is all of the bits between 2^0 and (2^8)-1, which equals decimal values between 0 and 255. </p> <p>The valid values for instance-state-code will all be in the range of the low byte and they are:</p> <ul> <li> <p> <code>0</code> : <code>pending</code> </p> </li> <li> <p> <code>16</code> : <code>running</code> </p> </li> <li> <p> <code>32</code> : <code>shutting-down</code> </p> </li> <li> <p> <code>48</code> : <code>terminated</code> </p> </li> <li> <p> <code>64</code> : <code>stopping</code> </p> </li> <li> <p> <code>80</code> : <code>stopped</code> </p> </li> </ul> <p>You can ignore the high byte value by zeroing out all of the bits above 2^8 or 256 in decimal.</p>",
  ).nullish(),
  "name": InstanceStateNameEnumValueInput.describe(
    "<p>The current state of the instance.</p>",
  ).nullish(),
});

const StatusNameEnumValueInput = z.object({
  "value": z.string().describe("Property value Known values: reachability.")
    .nullish(),
});

const StatusTypeEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: failed, initializing, insufficient-data, passed.",
  ).nullish(),
});

const InstanceStatusDetailsInput = z.object({
  "impairedSince": z.string().describe(
    "<p>The time when a status check failed. For an instance that was launched and impaired, this is the time when the instance was launched.</p>",
  ).nullish(),
  "name": StatusNameEnumValueInput.describe(
    "<p>The type of instance status.</p>",
  ).nullish(),
  "status": StatusTypeEnumValueInput.describe("<p>The status.</p>").nullish(),
});

const SummaryStatusEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: impaired, initializing, insufficient-data, not-applicable, ok.",
  ).nullish(),
});

const InstanceStatusSummaryInput = z.object({
  "details": z.array(InstanceStatusDetailsInput).describe(
    "<p>The system instance health or application instance health.</p>",
  ).nullish(),
  "status": SummaryStatusEnumValueInput.describe("<p>The status.</p>")
    .nullish(),
});

const AwsEc2InstanceStatusPropertiesInput = z.object({
  "availabilityZone": z.string().describe(
    "<p>The Availability Zone of the instance.</p>",
  ).nullish(),
  "events": z.array(InstanceStatusEventInput).describe(
    "<p>Any scheduled events associated with the instance.</p>",
  ).nullish(),
  "instanceId": z.string().describe("<p>The ID of the instance.</p>").nullish(),
  "instanceState": InstanceStateInput.describe(
    "<p>The intended state of the instance. <a>DescribeInstanceStatus</a> requires that an instance be in the <code>running</code> state.</p>",
  ).nullish(),
  "instanceStatus": InstanceStatusSummaryInput.describe(
    "<p>Reports impaired functionality that stems from issues internal to the instance, such as impaired reachability.</p>",
  ).nullish(),
  "outpostArn": z.string().describe(
    "<p>The Amazon Resource Name (ARN) of the Outpost.</p>",
  ).nullish(),
  "systemStatus": InstanceStatusSummaryInput.describe(
    "<p>Reports impaired functionality that stems from issues related to the systems that support an instance, such as hardware failures and network connectivity problems.</p>",
  ).nullish(),
});

const Ec2InstanceStatusPropertiesInput = z.object({
  "awsProperties": AwsEc2InstanceStatusPropertiesInput.describe(
    "AWS Properties",
  ).nullish(),
  "publicCloudConnectorsResourceId": z.string().describe(
    "Public Cloud Connectors Resource ID",
  ).nullish(),
  "awsAccountId": z.string().describe("AWS Account ID").nullish(),
  "arn": z.string().describe("Amazon Resource Name (ARN)").nullish(),
  "publicCloudResourceName": z.string().describe("Public Cloud Resource Name")
    .nullish(),
  "awsSourceSchema": z.string().describe("AWS Source Schema").nullish(),
  "awsRegion": z.string().describe("AWS Region").nullish(),
  "awsTags": z.record(z.string(), z.string().nullable()).describe("AWS Tags")
    .nullish(),
});

const EventCodeEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const InstanceStatusEventCreate: z.ZodType = z.object({
  "code": EventCodeEnumValueCreate.nullish(),
  "description": z.string().nullish(),
  "instanceEventId": z.string().nullish(),
  "notAfter": z.string().nullish(),
  "notBefore": z.string().nullish(),
  "notBeforeDeadline": z.string().nullish(),
});

const InstanceStateNameEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const InstanceStateCreate: z.ZodType = z.object({
  "code": z.number().int().nullish(),
  "name": InstanceStateNameEnumValueCreate.nullish(),
});

const StatusNameEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const StatusTypeEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const InstanceStatusDetailsCreate: z.ZodType = z.object({
  "impairedSince": z.string().nullish(),
  "name": StatusNameEnumValueCreate.nullish(),
  "status": StatusTypeEnumValueCreate.nullish(),
});

const SummaryStatusEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const InstanceStatusSummaryCreate: z.ZodType = z.object({
  "details": z.array(InstanceStatusDetailsCreate).nullish(),
  "status": SummaryStatusEnumValueCreate.nullish(),
});

const AwsEc2InstanceStatusPropertiesCreate: z.ZodType = z.object({
  "availabilityZone": z.string().nullish(),
  "events": z.array(InstanceStatusEventCreate).nullish(),
  "instanceId": z.string().nullish(),
  "instanceState": InstanceStateCreate.nullish(),
  "instanceStatus": InstanceStatusSummaryCreate.nullish(),
  "outpostArn": z.string().nullish(),
  "systemStatus": InstanceStatusSummaryCreate.nullish(),
});

const Ec2InstanceStatusPropertiesCreate: z.ZodType = z.object({
  "awsProperties": AwsEc2InstanceStatusPropertiesCreate.nullish(),
  "publicCloudConnectorsResourceId": z.string().nullish(),
  "awsAccountId": z.string().nullish(),
  "arn": z.string().nullish(),
  "publicCloudResourceName": z.string().nullish(),
  "awsSourceSchema": z.string().nullish(),
  "awsRegion": z.string().nullish(),
  "awsTags": z.record(z.string(), z.string().nullable()).nullish(),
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

const EventCodeEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const InstanceStatusEvent = z.looseObject({
  "code": EventCodeEnumValue.describe("<p>The event code.</p>").nullish(),
  "description": z.string().describe(
    "<p>A description of the event.</p> <p>After a scheduled event is completed, it can still be described for up to a week. If the event has been completed, this description starts with the following text: [Completed].</p>",
  ).nullish(),
  "instanceEventId": z.string().describe("<p>The ID of the event.</p>")
    .nullish(),
  "notAfter": z.string().describe(
    "<p>The latest scheduled end time for the event.</p>",
  ).nullish(),
  "notBefore": z.string().describe(
    "<p>The earliest scheduled start time for the event.</p>",
  ).nullish(),
  "notBeforeDeadline": z.string().describe(
    "<p>The deadline for starting the event.</p>",
  ).nullish(),
});

const InstanceStateNameEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const InstanceState = z.looseObject({
  "code": z.number().int().describe(
    "<p>The state of the instance as a 16-bit unsigned integer. </p> <p>The high byte is all of the bits between 2^8 and (2^16)-1, which equals decimal values between 256 and 65,535. These numerical values are used for internal purposes and should be ignored.</p> <p>The low byte is all of the bits between 2^0 and (2^8)-1, which equals decimal values between 0 and 255. </p> <p>The valid values for instance-state-code will all be in the range of the low byte and they are:</p> <ul> <li> <p> <code>0</code> : <code>pending</code> </p> </li> <li> <p> <code>16</code> : <code>running</code> </p> </li> <li> <p> <code>32</code> : <code>shutting-down</code> </p> </li> <li> <p> <code>48</code> : <code>terminated</code> </p> </li> <li> <p> <code>64</code> : <code>stopping</code> </p> </li> <li> <p> <code>80</code> : <code>stopped</code> </p> </li> </ul> <p>You can ignore the high byte value by zeroing out all of the bits above 2^8 or 256 in decimal.</p>",
  ).nullish(),
  "name": InstanceStateNameEnumValue.describe(
    "<p>The current state of the instance.</p>",
  ).nullish(),
});

const StatusNameEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const StatusTypeEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const InstanceStatusDetails = z.looseObject({
  "impairedSince": z.string().describe(
    "<p>The time when a status check failed. For an instance that was launched and impaired, this is the time when the instance was launched.</p>",
  ).nullish(),
  "name": StatusNameEnumValue.describe("<p>The type of instance status.</p>")
    .nullish(),
  "status": StatusTypeEnumValue.describe("<p>The status.</p>").nullish(),
});

const SummaryStatusEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const InstanceStatusSummary = z.looseObject({
  "details": z.array(InstanceStatusDetails).describe(
    "<p>The system instance health or application instance health.</p>",
  ).nullish(),
  "status": SummaryStatusEnumValue.describe("<p>The status.</p>").nullish(),
});

const AwsEc2InstanceStatusProperties = z.looseObject({
  "availabilityZone": z.string().describe(
    "<p>The Availability Zone of the instance.</p>",
  ).nullish(),
  "events": z.array(InstanceStatusEvent).describe(
    "<p>Any scheduled events associated with the instance.</p>",
  ).nullish(),
  "instanceId": z.string().describe("<p>The ID of the instance.</p>").nullish(),
  "instanceState": InstanceState.describe(
    "<p>The intended state of the instance. <a>DescribeInstanceStatus</a> requires that an instance be in the <code>running</code> state.</p>",
  ).nullish(),
  "instanceStatus": InstanceStatusSummary.describe(
    "<p>Reports impaired functionality that stems from issues internal to the instance, such as impaired reachability.</p>",
  ).nullish(),
  "outpostArn": z.string().describe(
    "<p>The Amazon Resource Name (ARN) of the Outpost.</p>",
  ).nullish(),
  "systemStatus": InstanceStatusSummary.describe(
    "<p>Reports impaired functionality that stems from issues related to the systems that support an instance, such as hardware failures and network connectivity problems.</p>",
  ).nullish(),
});

const Ec2InstanceStatusProperties = z.looseObject({
  "awsProperties": AwsEc2InstanceStatusProperties.describe("AWS Properties")
    .nullish(),
  "publicCloudConnectorsResourceId": z.string().describe(
    "Public Cloud Connectors Resource ID",
  ).nullish(),
  "awsAccountId": z.string().describe("AWS Account ID").nullish(),
  "arn": z.string().describe("Amazon Resource Name (ARN)").nullish(),
  "publicCloudResourceName": z.string().describe("Public Cloud Resource Name")
    .nullish(),
  "awsSourceSchema": z.string().describe("AWS Source Schema").nullish(),
  "awsRegion": z.string().describe("AWS Region").nullish(),
  "awsTags": z.record(z.string(), z.string().nullable()).describe("AWS Tags")
    .nullish(),
  "provisioningState": z.string().describe("The status of the last operation.")
    .nullish(),
});

const Ec2InstanceStatus = z.looseObject({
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
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": Ec2InstanceStatusProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": Ec2InstanceStatusPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
  "name": z.string().describe(
    "Name of the ec2-instance-status (path parameter name).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": Ec2InstanceStatusPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AwsConnector/ec2InstanceStatuses. Registered at `@swamp/azure/awsconnector/ec2-instance-status`. */
export const model = {
  type: "@swamp/azure/awsconnector/ec2-instance-status",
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
        "Microsoft.AwsConnector/ec2InstanceStatuses as last read from Azure",
      schema: Ec2InstanceStatus,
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
      description: "A ec2-instance-status found by list, named from its ARM ID",
      schema: Ec2InstanceStatus,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the ec2-instance-status, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Ec2InstanceStatus",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the ec2-instance-status is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a Ec2InstanceStatus",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a Ec2InstanceStatus",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List ec2-instance-status resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
