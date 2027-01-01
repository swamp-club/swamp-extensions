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

// Auto-generated extension model for @swamp/azure/policyinsights/attestation
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.PolicyInsights/attestations.
 *
 * An attestation resource.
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
      "/{resourceId}/providers/Microsoft.PolicyInsights/attestations/{attestationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2022-09-01",
      "2021-01-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{resourceId}/providers/Microsoft.PolicyInsights/attestations/{attestationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2022-09-01",
      "2021-01-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/{resourceId}/providers/Microsoft.PolicyInsights/attestations/{attestationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-10-01",
      "2022-09-01",
      "2021-01-01",
    ],
  },
  "list:listForSubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.PolicyInsights/attestations",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2022-09-01",
      "2021-01-01",
    ],
    "pathArgs": {
      "subscriptionId": "subscriptionId",
    },
  },
  "list:listForResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.PolicyInsights/attestations",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2022-09-01",
      "2021-01-01",
    ],
    "pathArgs": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
    },
  },
  "list:listForResource": {
    "verb": "GET",
    "path": "/{resourceId}/providers/Microsoft.PolicyInsights/attestations",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2022-09-01",
      "2021-01-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "attestations",
    "instancePath":
      "/{resourceId}/providers/Microsoft.PolicyInsights/attestations/{attestationName}",
    "pathParams": {
      "resourceId": "resourceId",
      "attestationName": "name",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2022-09-01",
      "2021-01-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-10-01",
        null,
      ],
      [
        "properties.assessmentDate",
        "2022-09-01",
        null,
      ],
      [
        "properties.metadata",
        "2022-09-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AttestationEvidenceInput = z.object({
  "description": z.string().describe(
    "The description for this piece of evidence.",
  ).nullish(),
  "sourceUri": z.string().describe("The URI location of the evidence.")
    .nullish(),
});

const AttestationPropertiesInput = z.object({
  "policyAssignmentId": z.string().describe(
    "The resource ID of the policy assignment that the attestation is setting the state for.",
  ),
  "policyDefinitionReferenceId": z.string().describe(
    "The policy definition reference ID from a policy set definition that the attestation is setting the state for. If the policy assignment assigns a policy set definition the attestation can choose a definition within the set definition with this property or omit this and set the state for the entire set definition.",
  ).nullish(),
  "complianceState": z.string().describe(
    "The compliance state that should be set on the resource. Known values: Compliant, NonCompliant, Unknown.",
  ).nullish(),
  "expiresOn": z.string().describe(
    "The time the compliance state should expire.",
  ).nullish(),
  "owner": z.string().describe(
    "The person responsible for setting the state of the resource. This value is typically an Azure Active Directory object ID.",
  ).nullish(),
  "comments": z.string().describe(
    "Comments describing why this attestation was created.",
  ).nullish(),
  "evidence": z.array(AttestationEvidenceInput).describe(
    "The evidence supporting the compliance state set in this attestation.",
  ).nullish(),
  "assessmentDate": z.string().describe("The time the evidence was assessed")
    .nullish(),
  "metadata": z.unknown().describe("Additional metadata for this attestation")
    .nullish(),
});

const AttestationEvidenceCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "sourceUri": z.string().nullish(),
});

const AttestationPropertiesCreate: z.ZodType = z.object({
  "policyAssignmentId": z.string().nullish(),
  "policyDefinitionReferenceId": z.string().nullish(),
  "complianceState": z.string().nullish(),
  "expiresOn": z.string().nullish(),
  "owner": z.string().nullish(),
  "comments": z.string().nullish(),
  "evidence": z.array(AttestationEvidenceCreate).nullish(),
  "assessmentDate": z.string().nullish(),
  "metadata": z.unknown().nullish(),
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

const AttestationEvidence = z.looseObject({
  "description": z.string().describe(
    "The description for this piece of evidence.",
  ).nullish(),
  "sourceUri": z.string().describe("The URI location of the evidence.")
    .nullish(),
});

const AttestationProperties = z.looseObject({
  "policyAssignmentId": z.string().describe(
    "The resource ID of the policy assignment that the attestation is setting the state for.",
  ).nullish(),
  "policyDefinitionReferenceId": z.string().describe(
    "The policy definition reference ID from a policy set definition that the attestation is setting the state for. If the policy assignment assigns a policy set definition the attestation can choose a definition within the set definition with this property or omit this and set the state for the entire set definition.",
  ).nullish(),
  "complianceState": z.string().describe(
    "The compliance state that should be set on the resource.",
  ).nullish(),
  "expiresOn": z.string().describe(
    "The time the compliance state should expire.",
  ).nullish(),
  "owner": z.string().describe(
    "The person responsible for setting the state of the resource. This value is typically an Azure Active Directory object ID.",
  ).nullish(),
  "comments": z.string().describe(
    "Comments describing why this attestation was created.",
  ).nullish(),
  "evidence": z.array(AttestationEvidence).describe(
    "The evidence supporting the compliance state set in this attestation.",
  ).nullish(),
  "provisioningState": z.string().describe("The status of the attestation.")
    .nullish(),
  "lastComplianceStateChangeAt": z.string().describe(
    "The time the compliance state was last changed in this attestation.",
  ).nullish(),
  "assessmentDate": z.string().describe("The time the evidence was assessed")
    .nullish(),
  "metadata": z.unknown().describe("Additional metadata for this attestation")
    .nullish(),
});

const Attestation = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the attestation.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AttestationProperties.describe(
    "Properties for the attestation.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AttestationPropertiesCreate.nullish(),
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
  "resourceId": z.string().describe(
    "Resource ID this attestation applies to (path parameter resourceId).",
  ).optional(),
  "name": z.string().describe(
    "Name of the attestation (path parameter attestationName).",
  ).optional(),
  "properties": AttestationPropertiesInput.describe(
    "Properties for the attestation.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.PolicyInsights/attestations. Registered at `@swamp/azure/policyinsights/attestation`. */
export const model = {
  type: "@swamp/azure/policyinsights/attestation",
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
        "Microsoft.PolicyInsights/attestations as last read from Azure",
      schema: Attestation,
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
      description: "A attestation found by list, named from its ARM ID",
      schema: Attestation,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the attestation, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets an existing attestation at resource scope.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the attestation is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes an existing attestation at individual resource scope.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List attestation resources; each is stored as an item named from its ARM ID. Operations: listForSubscription, listForResourceGroup, listForResource.",
      arguments: z.object({
        listOperation: z.enum([
          "listForSubscription",
          "listForResourceGroup",
          "listForResource",
        ]).default("listForSubscription")
          .describe("Which list operation to call"),
        "subscriptionId": z.string().describe("Path parameter subscriptionId.")
          .optional(),
        "$top": z.number().int().describe(
          "Maximum number of records to return.",
        ).optional(),
        "$filter": z.string().describe("OData filter expression.").optional(),
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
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
