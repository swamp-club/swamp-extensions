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

// Auto-generated extension model for @swamp/azure/security/assessment-governance-assignment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Security/assessments/governanceAssignments.
 *
 * Governance assignment over a given scope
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
      "/{scope}/providers/Microsoft.Security/assessments/{assessmentName}/governanceAssignments/{assignmentKey}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-01-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.Security/assessments/{assessmentName}/governanceAssignments/{assignmentKey}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-01-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/{scope}/providers/Microsoft.Security/assessments/{assessmentName}/governanceAssignments/{assignmentKey}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2022-01-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.Security/assessments/{assessmentName}/governanceAssignments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-01-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Security",
    "resourceType": "assessments/governanceAssignments",
    "instancePath":
      "/{scope}/providers/Microsoft.Security/assessments/{assessmentName}/governanceAssignments/{assignmentKey}",
    "pathParams": {
      "scope": "scope",
      "assessmentName": "assessmentName",
      "assignmentKey": "name",
    },
    "knownApiVersions": [
      "2022-01-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-01-01",
        null,
      ],
      [
        "properties",
        "2026-01-01",
        null,
      ],
      [
        "properties.owner",
        "2026-01-01",
        null,
      ],
      [
        "properties.remediationDueDate",
        "2026-01-01",
        null,
      ],
      [
        "properties.remediationEta",
        "2026-01-01",
        null,
      ],
      [
        "properties.remediationEta.eta",
        "2026-01-01",
        null,
      ],
      [
        "properties.remediationEta.justification",
        "2026-01-01",
        null,
      ],
      [
        "properties.isGracePeriod",
        "2026-01-01",
        null,
      ],
      [
        "properties.governanceEmailNotification",
        "2026-01-01",
        null,
      ],
      [
        "properties.governanceEmailNotification.disableManagerEmailNotification",
        "2026-01-01",
        null,
      ],
      [
        "properties.governanceEmailNotification.disableOwnerEmailNotification",
        "2026-01-01",
        null,
      ],
      [
        "properties.additionalData",
        "2026-01-01",
        null,
      ],
      [
        "properties.additionalData.ticketNumber",
        "2026-01-01",
        null,
      ],
      [
        "properties.additionalData.ticketLink",
        "2026-01-01",
        null,
      ],
      [
        "properties.additionalData.ticketStatus",
        "2026-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const RemediationEtaInput = z.object({
  "eta": z.string().describe("ETA for remediation."),
  "justification": z.string().describe("Justification for change of Eta."),
});

const GovernanceEmailNotificationInput = z.object({
  "disableManagerEmailNotification": z.boolean().describe(
    "Exclude manager from weekly email notification.",
  ).nullish(),
  "disableOwnerEmailNotification": z.boolean().describe(
    "Exclude  owner from weekly email notification.",
  ).nullish(),
});

const GovernanceAssignmentAdditionalDataInput = z.object({
  "ticketNumber": z.number().int().describe(
    "Ticket number associated with this governance assignment",
  ).nullish(),
  "ticketLink": z.string().describe(
    "Ticket link associated with this governance assignment - for example: https://snow.com",
  ).nullish(),
  "ticketStatus": z.string().describe(
    "The ticket status associated with this governance assignment - for example: Active",
  ).nullish(),
});

const GovernanceAssignmentPropertiesInput = z.object({
  "owner": z.string().describe(
    "The Owner for the governance assignment - e.g. user@contoso.com - see example",
  ).nullish(),
  "remediationDueDate": z.string().describe(
    "The remediation due-date - after this date Secure Score will be affected (in case of  active grace-period)",
  ),
  "remediationEta": RemediationEtaInput.describe(
    "The ETA (estimated time of arrival) for remediation (optional), see example",
  ).nullish(),
  "isGracePeriod": z.boolean().describe(
    "Defines whether there is a grace period on the governance assignment",
  ).nullish(),
  "governanceEmailNotification": GovernanceEmailNotificationInput.describe(
    "The email notifications settings for the governance rule, states whether to disable notifications for mangers and owners",
  ).nullish(),
  "additionalData": GovernanceAssignmentAdditionalDataInput.describe(
    "The additional data for the governance assignment - e.g. links to ticket (optional), see example",
  ).nullish(),
});

const RemediationEtaCreate: z.ZodType = z.object({
  "eta": z.string().nullish(),
  "justification": z.string().nullish(),
});

const GovernanceEmailNotificationCreate: z.ZodType = z.object({
  "disableManagerEmailNotification": z.boolean().nullish(),
  "disableOwnerEmailNotification": z.boolean().nullish(),
});

const GovernanceAssignmentAdditionalDataCreate: z.ZodType = z.object({
  "ticketNumber": z.number().int().nullish(),
  "ticketLink": z.string().nullish(),
  "ticketStatus": z.string().nullish(),
});

const GovernanceAssignmentPropertiesCreate: z.ZodType = z.object({
  "owner": z.string().nullish(),
  "remediationDueDate": z.string().nullish(),
  "remediationEta": RemediationEtaCreate.nullish(),
  "isGracePeriod": z.boolean().nullish(),
  "governanceEmailNotification": GovernanceEmailNotificationCreate.nullish(),
  "additionalData": GovernanceAssignmentAdditionalDataCreate.nullish(),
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

const RemediationEta = z.looseObject({
  "eta": z.string().describe("ETA for remediation.").nullish(),
  "justification": z.string().describe("Justification for change of Eta.")
    .nullish(),
});

const GovernanceEmailNotification = z.looseObject({
  "disableManagerEmailNotification": z.boolean().describe(
    "Exclude manager from weekly email notification.",
  ).nullish(),
  "disableOwnerEmailNotification": z.boolean().describe(
    "Exclude  owner from weekly email notification.",
  ).nullish(),
});

const GovernanceAssignmentAdditionalData = z.looseObject({
  "ticketNumber": z.number().int().describe(
    "Ticket number associated with this governance assignment",
  ).nullish(),
  "ticketLink": z.string().describe(
    "Ticket link associated with this governance assignment - for example: https://snow.com",
  ).nullish(),
  "ticketStatus": z.string().describe(
    "The ticket status associated with this governance assignment - for example: Active",
  ).nullish(),
});

const GovernanceAssignmentProperties = z.looseObject({
  "owner": z.string().describe(
    "The Owner for the governance assignment - e.g. user@contoso.com - see example",
  ).nullish(),
  "remediationDueDate": z.string().describe(
    "The remediation due-date - after this date Secure Score will be affected (in case of  active grace-period)",
  ).nullish(),
  "remediationEta": RemediationEta.describe(
    "The ETA (estimated time of arrival) for remediation (optional), see example",
  ).nullish(),
  "isGracePeriod": z.boolean().describe(
    "Defines whether there is a grace period on the governance assignment",
  ).nullish(),
  "governanceEmailNotification": GovernanceEmailNotification.describe(
    "The email notifications settings for the governance rule, states whether to disable notifications for mangers and owners",
  ).nullish(),
  "additionalData": GovernanceAssignmentAdditionalData.describe(
    "The additional data for the governance assignment - e.g. links to ticket (optional), see example",
  ).nullish(),
});

const GovernanceAssignment = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The governance assignment key - the assessment key of the required governance assignment",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": GovernanceAssignmentProperties.describe(
    "The properties of a governance assignment",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": GovernanceAssignmentPropertiesCreate.nullish(),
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
  "scope": z.string().describe(
    "Resource ID this assessment-governance-assignment applies to (path parameter scope).",
  ).optional(),
  "assessmentName": z.string().describe("Path parameter assessmentName.")
    .optional(),
  "name": z.string().describe(
    "Name of the assessment-governance-assignment (path parameter assignmentKey).",
  ).optional(),
  "properties": GovernanceAssignmentPropertiesInput.describe(
    "The properties of a governance assignment",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Security/assessments/governanceAssignments. Registered at `@swamp/azure/security/assessment-governance-assignment`. */
export const model = {
  type: "@swamp/azure/security/assessment-governance-assignment",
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
        "Microsoft.Security/assessments/governanceAssignments as last read from Azure",
      schema: GovernanceAssignment,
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
        "A assessment-governance-assignment found by list, named from its ARM ID",
      schema: GovernanceAssignment,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the assessment-governance-assignment, or converge it to the definition (PUT is idempotent).",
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
        "Get a specific governanceAssignment for the requested scope by AssignmentKey",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the assessment-governance-assignment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a GovernanceAssignment over a given scope",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List assessment-governance-assignment resources; each is stored as an item named from its ARM ID. Operations: list.",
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
