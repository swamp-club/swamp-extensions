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

// Auto-generated extension model for @swamp/azure/security/standard-assignment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Security/standardAssignments.
 *
 * Security Assignment on a resource group over a given scope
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
      "/{resourceId}/providers/Microsoft.Security/standardAssignments/{standardAssignmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-08-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{resourceId}/providers/Microsoft.Security/standardAssignments/{standardAssignmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-08-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/{resourceId}/providers/Microsoft.Security/standardAssignments/{standardAssignmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-08-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.Security/standardAssignments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-08-01",
    ],
    "pathArgs": {
      "scope": "resourceId",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Security",
    "resourceType": "standardAssignments",
    "instancePath":
      "/{resourceId}/providers/Microsoft.Security/standardAssignments/{standardAssignmentName}",
    "pathParams": {
      "resourceId": "resourceId",
      "standardAssignmentName": "name",
    },
    "knownApiVersions": [
      "2024-08-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AssignedStandardItemInput = z.object({
  "id": z.string().describe(
    "Full resourceId of the Microsoft.Security/standard object",
  ).nullish(),
});

const AssignedAssessmentItemInput = z.object({
  "assessmentKey": z.string().describe(
    "Unique key to a security assessment object",
  ).nullish(),
});

const StandardAssignmentPropertiesExemptionDataInput = z.object({
  "exemptionCategory": z.string().describe(
    "Exemption category of this assignment Known values: waiver, mitigated.",
  ).nullish(),
  "assignedAssessment": AssignedAssessmentItemInput.describe(
    "Component item with key as applied to this standard assignment over the given scope",
  ).nullish(),
});

const AttestationEvidenceInput = z.object({
  "description": z.string().describe("The description of the evidence")
    .nullish(),
  "sourceUrl": z.string().describe("The source url of the evidence").nullish(),
});

const StandardAssignmentPropertiesAttestationDataInput = z.object({
  "complianceState": z.string().describe(
    "Attest category of this assignment Known values: unknown, compliant, nonCompliant.",
  ).nullish(),
  "assignedAssessment": AssignedAssessmentItemInput.describe(
    "Component item with key as applied to this standard assignment over the given scope",
  ).nullish(),
  "evidence": z.array(AttestationEvidenceInput).describe(
    "Array of links to attestation evidence",
  ).nullish(),
});

const StandardAssignmentMetadataInput = z.object({});

const StandardAssignmentPropertiesInput = z.object({
  "displayName": z.string().describe("Display name of the standardAssignment")
    .nullish(),
  "description": z.string().describe("Description of the standardAssignment")
    .nullish(),
  "assignedStandard": AssignedStandardItemInput.describe(
    "Standard item with key as applied to this standard assignment over the given scope",
  ).nullish(),
  "effect": z.string().describe(
    "Expected effect of this assignment (Audit/Exempt/Attest) Known values: Audit, Exempt, Attest.",
  ).nullish(),
  "excludedScopes": z.array(z.string()).describe(
    "Excluded scopes, filter out the descendants of the scope (on management scopes)",
  ).nullish(),
  "expiresOn": z.string().describe(
    "Expiration date of this assignment as a full ISO date",
  ).nullish(),
  "exemptionData": StandardAssignmentPropertiesExemptionDataInput.describe(
    "Additional data about assignment that has Exempt effect",
  ).nullish(),
  "attestationData": StandardAssignmentPropertiesAttestationDataInput.describe(
    "Additional data about assignment that has Attest effect",
  ).nullish(),
  "metadata": StandardAssignmentMetadataInput.describe(
    "The standard assignment metadata.",
  ).nullish(),
});

const AssignedStandardItemCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const AssignedAssessmentItemCreate: z.ZodType = z.object({
  "assessmentKey": z.string().nullish(),
});

const StandardAssignmentPropertiesExemptionDataCreate: z.ZodType = z.object({
  "exemptionCategory": z.string().nullish(),
  "assignedAssessment": AssignedAssessmentItemCreate.nullish(),
});

const AttestationEvidenceCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "sourceUrl": z.string().nullish(),
});

const StandardAssignmentPropertiesAttestationDataCreate: z.ZodType = z.object({
  "complianceState": z.string().nullish(),
  "assignedAssessment": AssignedAssessmentItemCreate.nullish(),
  "evidence": z.array(AttestationEvidenceCreate).nullish(),
});

const StandardAssignmentMetadataCreate: z.ZodType = z.object({});

const StandardAssignmentPropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "assignedStandard": AssignedStandardItemCreate.nullish(),
  "effect": z.string().nullish(),
  "excludedScopes": z.array(z.string()).nullish(),
  "expiresOn": z.string().nullish(),
  "exemptionData": StandardAssignmentPropertiesExemptionDataCreate.nullish(),
  "attestationData": StandardAssignmentPropertiesAttestationDataCreate
    .nullish(),
  "metadata": StandardAssignmentMetadataCreate.nullish(),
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

const AssignedStandardItem = z.looseObject({
  "id": z.string().describe(
    "Full resourceId of the Microsoft.Security/standard object",
  ).nullish(),
});

const AssignedAssessmentItem = z.looseObject({
  "assessmentKey": z.string().describe(
    "Unique key to a security assessment object",
  ).nullish(),
});

const StandardAssignmentPropertiesExemptionData = z.looseObject({
  "exemptionCategory": z.string().describe(
    "Exemption category of this assignment",
  ).nullish(),
  "assignedAssessment": AssignedAssessmentItem.describe(
    "Component item with key as applied to this standard assignment over the given scope",
  ).nullish(),
});

const AttestationEvidence = z.looseObject({
  "description": z.string().describe("The description of the evidence")
    .nullish(),
  "sourceUrl": z.string().describe("The source url of the evidence").nullish(),
});

const StandardAssignmentPropertiesAttestationData = z.looseObject({
  "complianceState": z.string().describe("Attest category of this assignment")
    .nullish(),
  "assignedAssessment": AssignedAssessmentItem.describe(
    "Component item with key as applied to this standard assignment over the given scope",
  ).nullish(),
  "complianceDate": z.string().describe("Attestation compliance date")
    .nullish(),
  "evidence": z.array(AttestationEvidence).describe(
    "Array of links to attestation evidence",
  ).nullish(),
});

const StandardAssignmentMetadata = z.looseObject({
  "createdBy": z.string().describe(
    "Standard assignment Created by object id (GUID)",
  ).nullish(),
  "createdOn": z.string().describe("Standard assignment creation date")
    .nullish(),
  "lastUpdatedBy": z.string().describe(
    "Standard assignment last updated by object id (GUID)",
  ).nullish(),
  "lastUpdatedOn": z.string().describe("Standard assignment last update date")
    .nullish(),
});

const StandardAssignmentProperties = z.looseObject({
  "displayName": z.string().describe("Display name of the standardAssignment")
    .nullish(),
  "description": z.string().describe("Description of the standardAssignment")
    .nullish(),
  "assignedStandard": AssignedStandardItem.describe(
    "Standard item with key as applied to this standard assignment over the given scope",
  ).nullish(),
  "effect": z.string().describe(
    "Expected effect of this assignment (Audit/Exempt/Attest)",
  ).nullish(),
  "excludedScopes": z.array(z.string()).describe(
    "Excluded scopes, filter out the descendants of the scope (on management scopes)",
  ).nullish(),
  "expiresOn": z.string().describe(
    "Expiration date of this assignment as a full ISO date",
  ).nullish(),
  "exemptionData": StandardAssignmentPropertiesExemptionData.describe(
    "Additional data about assignment that has Exempt effect",
  ).nullish(),
  "attestationData": StandardAssignmentPropertiesAttestationData.describe(
    "Additional data about assignment that has Attest effect",
  ).nullish(),
  "metadata": StandardAssignmentMetadata.describe(
    "The standard assignment metadata.",
  ).nullish(),
});

const StandardAssignment = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The standard assignments assignment key - unique key for the standard assignment",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": StandardAssignmentProperties.describe(
    "Properties of a standard assignments assignment",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": StandardAssignmentPropertiesCreate.nullish(),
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
  "resourceId": z.string().describe(
    "Resource ID this standard-assignment applies to (path parameter resourceId).",
  ).optional(),
  "name": z.string().describe(
    "Name of the standard-assignment (path parameter standardAssignmentName).",
  ).optional(),
  "properties": StandardAssignmentPropertiesInput.describe(
    "Properties of a standard assignments assignment",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Security/standardAssignments. Registered at `@swamp/azure/security/standard-assignment`. */
export const model = {
  type: "@swamp/azure/security/standard-assignment",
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
        "Microsoft.Security/standardAssignments as last read from Azure",
      schema: StandardAssignment,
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
      description: "A standard-assignment found by list, named from its ARM ID",
      schema: StandardAssignment,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the standard-assignment, or converge it to the definition (PUT is idempotent).",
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
        "This operation retrieves a single standard assignment, given its name and the scope it was created at.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the standard-assignment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "This operation deletes a standard assignment, given its name and the scope it was created in. The scope of a standard assignment is the part of its ID preceding '/providers/Microsoft.Security/standardAssignments/{standardAssignmentName}'.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List standard-assignment resources; each is stored as an item named from its ARM ID. Operations: list.",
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
