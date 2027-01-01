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

// Auto-generated extension model for @swamp/azure/security/assessment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Security/assessments.
 *
 * Security assessment on a resource - response format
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
      "/{resourceId}/providers/Microsoft.Security/assessments/{assessmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-04",
      "2021-06-01",
      "2020-01-01",
      "2019-01-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{resourceId}/providers/Microsoft.Security/assessments/{assessmentName}",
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
      "2025-05-04",
      "2021-06-01",
      "2020-01-01",
      "2019-01-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/{resourceId}/providers/Microsoft.Security/assessments/{assessmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-05-04",
      "2021-06-01",
      "2020-01-01",
      "2019-01-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.Security/assessments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-04",
      "2021-06-01",
      "2020-01-01",
      "2019-01-01-preview",
    ],
    "pathArgs": {
      "scope": "resourceId",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Security",
    "resourceType": "assessments",
    "instancePath":
      "/{resourceId}/providers/Microsoft.Security/assessments/{assessmentName}",
    "pathParams": {
      "resourceId": "resourceId",
      "assessmentName": "name",
    },
    "knownApiVersions": [
      "2025-05-04",
      "2021-06-01",
      "2020-01-01",
      "2019-01-01-preview",
    ],
    "fieldVersions": [
      [
        "properties",
        "2020-01-01",
        null,
      ],
      [
        "properties.risk",
        "2025-05-04",
        null,
      ],
      [
        "properties.risk.riskFactors",
        "2025-05-04",
        null,
      ],
      [
        "properties.risk.level",
        "2025-05-04",
        null,
      ],
      [
        "properties.risk.attackPathsReferences",
        "2025-05-04",
        null,
      ],
      [
        "properties.risk.paths",
        "2025-05-04",
        null,
      ],
      [
        "properties.risk.paths[].id",
        "2025-05-04",
        null,
      ],
      [
        "properties.risk.paths[].nodes",
        "2025-05-04",
        null,
      ],
      [
        "properties.risk.paths[].nodes[].id",
        "2025-05-04",
        null,
      ],
      [
        "properties.risk.paths[].nodes[].nodePropertiesLabel",
        "2025-05-04",
        null,
      ],
      [
        "properties.risk.paths[].edges",
        "2025-05-04",
        null,
      ],
      [
        "properties.risk.paths[].edges[].id",
        "2025-05-04",
        null,
      ],
      [
        "properties.risk.paths[].edges[].targetId",
        "2025-05-04",
        null,
      ],
      [
        "properties.risk.paths[].edges[].sourceId",
        "2025-05-04",
        null,
      ],
      [
        "properties.risk.isContextualRisk",
        "2025-05-04",
        null,
      ],
      [
        "properties.resourceDetails",
        "2020-01-01",
        null,
      ],
      [
        "properties.resourceDetails.source",
        "2020-01-01",
        null,
      ],
      [
        "properties.additionalData",
        "2020-01-01",
        null,
      ],
      [
        "properties.metadata",
        "2020-01-01",
        null,
      ],
      [
        "properties.metadata.displayName",
        "2020-01-01",
        null,
      ],
      [
        "properties.metadata.description",
        "2020-01-01",
        null,
      ],
      [
        "properties.metadata.remediationDescription",
        "2020-01-01",
        null,
      ],
      [
        "properties.metadata.categories",
        "2020-01-01",
        null,
      ],
      [
        "properties.metadata.severity",
        "2020-01-01",
        null,
      ],
      [
        "properties.metadata.userImpact",
        "2020-01-01",
        null,
      ],
      [
        "properties.metadata.implementationEffort",
        "2020-01-01",
        null,
      ],
      [
        "properties.metadata.threats",
        "2020-01-01",
        null,
      ],
      [
        "properties.metadata.preview",
        "2020-01-01",
        null,
      ],
      [
        "properties.metadata.assessmentType",
        "2020-01-01",
        null,
      ],
      [
        "properties.metadata.partnerData",
        "2020-01-01",
        null,
      ],
      [
        "properties.metadata.partnerData.partnerName",
        "2020-01-01",
        null,
      ],
      [
        "properties.metadata.partnerData.productName",
        "2020-01-01",
        null,
      ],
      [
        "properties.metadata.partnerData.secret",
        "2020-01-01",
        null,
      ],
      [
        "properties.partnersData",
        "2020-01-01",
        null,
      ],
      [
        "properties.partnersData.partnerName",
        "2020-01-01",
        null,
      ],
      [
        "properties.partnersData.secret",
        "2020-01-01",
        null,
      ],
      [
        "properties.status",
        "2020-01-01",
        null,
      ],
      [
        "properties.status.code",
        "2020-01-01",
        null,
      ],
      [
        "properties.status.cause",
        "2020-01-01",
        null,
      ],
      [
        "properties.status.description",
        "2020-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SecurityAssessmentPropertiesBaseRiskPathsItemNodesItemInput = z.object({
  "id": z.string().describe("Node identifier").nullish(),
  "nodePropertiesLabel": z.array(z.string()).describe(
    "Properties associated with the node",
  ).nullish(),
});

const SecurityAssessmentPropertiesBaseRiskPathsItemEdgeItemInput = z.object({
  "id": z.string().describe("Edge identifier"),
  "targetId": z.string().describe("Target node identifier"),
  "sourceId": z.string().describe("Source node identifier"),
});

const SecurityAssessmentPropertiesBaseRiskPathsItemInput = z.object({
  "id": z.string().describe("Unique identifier for the path").nullish(),
  "nodes": z.array(SecurityAssessmentPropertiesBaseRiskPathsItemNodesItemInput)
    .nullish(),
  "edges": z.array(SecurityAssessmentPropertiesBaseRiskPathsItemEdgeItemInput)
    .describe("Connections between nodes").nullish(),
});

const SecurityAssessmentPropertiesBaseRiskInput = z.object({
  "riskFactors": z.array(z.string()).describe(
    "The factors of the risk adding base factor",
  ).nullish(),
  "level": z.string().describe(
    "The risk level Known values: None, Low, Medium, High, Critical.",
  ).nullish(),
  "attackPathsReferences": z.array(z.string()).describe(
    "The attack paths references of the risk",
  ).nullish(),
  "paths": z.array(SecurityAssessmentPropertiesBaseRiskPathsItemInput)
    .nullish(),
  "isContextualRisk": z.boolean().describe(
    "Indicates if the risk is contextual or static",
  ).nullish(),
});

const ResourceDetailsInput = z.looseObject({
  "source": z.string().describe(
    "The platform where the assessed resource resides Known values: Azure, OnPremise, OnPremiseSql, Aws, Gcp, OnPremiseResourceDetails.",
  ),
});

const SecurityAssessmentMetadataPartnerDataInput = z.object({
  "partnerName": z.string().describe("Name of the company of the partner"),
  "productName": z.string().describe(
    "Name of the product of the partner that created the assessment",
  ).nullish(),
  "secret": z.string().meta({ sensitive: true }).describe(
    "Secret to authenticate the partner and verify it created the assessment - write only",
  ),
});

const SecurityAssessmentMetadataPropertiesInput = z.object({
  "displayName": z.string().describe(
    "User friendly display name of the assessment",
  ),
  "description": z.string().describe(
    "Human readable description of the assessment",
  ).nullish(),
  "remediationDescription": z.string().describe(
    "Human readable description of what you should do to mitigate this security issue",
  ).nullish(),
  "categories": z.array(z.string()).nullish(),
  "severity": z.string().describe(
    "The severity level of the assessment Known values: Low, Medium, High, Critical.",
  ),
  "userImpact": z.string().describe(
    "The user impact of the assessment Known values: Low, Moderate, High.",
  ).nullish(),
  "implementationEffort": z.string().describe(
    "The implementation effort required to remediate this assessment Known values: Low, Moderate, High.",
  ).nullish(),
  "threats": z.array(z.string()).nullish(),
  "preview": z.boolean().describe(
    "True if this assessment is in preview release status",
  ).nullish(),
  "assessmentType": z.string().describe(
    "BuiltIn if the assessment based on built-in Azure Policy definition, Custom if the assessment based on custom Azure Policy definition Known values: Unknown, BuiltIn, Custom, CustomPolicy, CustomerManaged, BuiltInPolicy, VerifiedPartner, ManualBuiltInPolicy, ManualBuiltIn, ManualCustomPolicy, DynamicBuiltIn.",
  ),
  "partnerData": SecurityAssessmentMetadataPartnerDataInput.describe(
    "Describes the partner that created the assessment",
  ).nullish(),
});

const SecurityAssessmentPartnerDataInput = z.object({
  "partnerName": z.string().describe("Name of the company of the partner"),
  "secret": z.string().meta({ sensitive: true }).describe(
    "secret to authenticate the partner - write only",
  ),
});

const AssessmentStatusInput = z.object({
  "code": z.string().describe(
    "Programmatic code for the status of the assessment Known values: Healthy, Unhealthy, NotApplicable.",
  ),
  "cause": z.string().describe(
    "Programmatic code for the cause of the assessment status",
  ).nullish(),
  "description": z.string().describe(
    "Human readable description of the assessment status",
  ).nullish(),
});

const SecurityAssessmentPropertiesInput = z.object({
  "risk": SecurityAssessmentPropertiesBaseRiskInput.describe(
    "External model of risk result",
  ).nullish(),
  "resourceDetails": ResourceDetailsInput.describe(
    "Details of the resource that was assessed",
  ),
  "additionalData": z.record(z.string(), z.string().nullable()).describe(
    "Additional data regarding the assessment",
  ).nullish(),
  "metadata": SecurityAssessmentMetadataPropertiesInput.describe(
    "Describes properties of an assessment metadata.",
  ).nullish(),
  "partnersData": SecurityAssessmentPartnerDataInput.describe(
    "Data regarding 3rd party partner integration",
  ).nullish(),
  "status": AssessmentStatusInput.describe("The result of the assessment"),
});

const SecurityAssessmentPropertiesBaseRiskPathsItemNodesItemCreate: z.ZodType =
  z.object({
    "id": z.string().nullish(),
    "nodePropertiesLabel": z.array(z.string()).nullish(),
  });

const SecurityAssessmentPropertiesBaseRiskPathsItemEdgeItemCreate: z.ZodType = z
  .object({
    "id": z.string().nullish(),
    "targetId": z.string().nullish(),
    "sourceId": z.string().nullish(),
  });

const SecurityAssessmentPropertiesBaseRiskPathsItemCreate: z.ZodType = z.object(
  {
    "id": z.string().nullish(),
    "nodes": z.array(
      SecurityAssessmentPropertiesBaseRiskPathsItemNodesItemCreate,
    ).nullish(),
    "edges": z.array(
      SecurityAssessmentPropertiesBaseRiskPathsItemEdgeItemCreate,
    ).nullish(),
  },
);

const SecurityAssessmentPropertiesBaseRiskCreate: z.ZodType = z.object({
  "riskFactors": z.array(z.string()).nullish(),
  "level": z.string().nullish(),
  "attackPathsReferences": z.array(z.string()).nullish(),
  "paths": z.array(SecurityAssessmentPropertiesBaseRiskPathsItemCreate)
    .nullish(),
  "isContextualRisk": z.boolean().nullish(),
});

const AzureResourceDetailsCreate: z.ZodType = z.object({
  "source": z.literal("Azure"),
});

const OnPremiseResourceDetailsCreate: z.ZodType = z.object({
  "source": z.literal("OnPremiseResourceDetails"),
  "workspaceId": z.string().nullish(),
  "vmuuid": z.string().nullish(),
  "sourceComputerId": z.string().nullish(),
  "machineName": z.string().nullish(),
});

const OnPremiseSqlResourceDetailsCreate: z.ZodType = z.object({
  "source": z.literal("OnPremiseSql"),
  "workspaceId": z.string().nullish(),
  "vmuuid": z.string().nullish(),
  "sourceComputerId": z.string().nullish(),
  "machineName": z.string().nullish(),
  "serverName": z.string().nullish(),
  "databaseName": z.string().nullish(),
});

const ResourceDetailsCreate: z.ZodType = z.union([
  AzureResourceDetailsCreate,
  OnPremiseResourceDetailsCreate,
  OnPremiseSqlResourceDetailsCreate,
  z.object({
    "source": z.string().nullish(),
  }),
]);

const SecurityAssessmentMetadataPartnerDataCreate: z.ZodType = z.object({
  "partnerName": z.string().nullish(),
  "productName": z.string().nullish(),
  "secret": z.string().nullish(),
});

const SecurityAssessmentMetadataPropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "remediationDescription": z.string().nullish(),
  "categories": z.array(z.string()).nullish(),
  "severity": z.string().nullish(),
  "userImpact": z.string().nullish(),
  "implementationEffort": z.string().nullish(),
  "threats": z.array(z.string()).nullish(),
  "preview": z.boolean().nullish(),
  "assessmentType": z.string().nullish(),
  "partnerData": SecurityAssessmentMetadataPartnerDataCreate.nullish(),
});

const SecurityAssessmentPartnerDataCreate: z.ZodType = z.object({
  "partnerName": z.string().nullish(),
  "secret": z.string().nullish(),
});

const AssessmentStatusCreate: z.ZodType = z.object({
  "code": z.string().nullish(),
  "cause": z.string().nullish(),
  "description": z.string().nullish(),
});

const SecurityAssessmentPropertiesCreate: z.ZodType = z.object({
  "risk": SecurityAssessmentPropertiesBaseRiskCreate.nullish(),
  "resourceDetails": ResourceDetailsCreate.nullish(),
  "additionalData": z.record(z.string(), z.string().nullable()).nullish(),
  "metadata": SecurityAssessmentMetadataPropertiesCreate.nullish(),
  "partnersData": SecurityAssessmentPartnerDataCreate.nullish(),
  "status": AssessmentStatusCreate.nullish(),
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

const SecurityAssessmentPropertiesBaseRiskPathsItemNodesItem = z.looseObject({
  "id": z.string().describe("Node identifier").nullish(),
  "nodePropertiesLabel": z.array(z.string()).describe(
    "Properties associated with the node",
  ).nullish(),
});

const SecurityAssessmentPropertiesBaseRiskPathsItemEdgeItem = z.looseObject({
  "id": z.string().describe("Edge identifier").nullish(),
  "targetId": z.string().describe("Target node identifier").nullish(),
  "sourceId": z.string().describe("Source node identifier").nullish(),
});

const SecurityAssessmentPropertiesBaseRiskPathsItem = z.looseObject({
  "id": z.string().describe("Unique identifier for the path").nullish(),
  "nodes": z.array(SecurityAssessmentPropertiesBaseRiskPathsItemNodesItem)
    .nullish(),
  "edges": z.array(SecurityAssessmentPropertiesBaseRiskPathsItemEdgeItem)
    .describe("Connections between nodes").nullish(),
});

const SecurityAssessmentPropertiesBaseRisk = z.looseObject({
  "riskFactors": z.array(z.string()).describe(
    "The factors of the risk adding base factor",
  ).nullish(),
  "level": z.string().describe("The risk level").nullish(),
  "attackPathsReferences": z.array(z.string()).describe(
    "The attack paths references of the risk",
  ).nullish(),
  "paths": z.array(SecurityAssessmentPropertiesBaseRiskPathsItem).nullish(),
  "isContextualRisk": z.boolean().describe(
    "Indicates if the risk is contextual or static",
  ).nullish(),
});

const ResourceDetails = z.looseObject({
  "source": z.string().describe(
    "The platform where the assessed resource resides",
  ).nullish(),
});

const AssessmentLinks = z.looseObject({
  "azurePortalUri": z.string().describe("Link to assessment in Azure Portal")
    .nullish(),
});

const SecurityAssessmentMetadataPartnerData = z.looseObject({
  "partnerName": z.string().describe("Name of the company of the partner")
    .nullish(),
  "productName": z.string().describe(
    "Name of the product of the partner that created the assessment",
  ).nullish(),
  "secret": z.string().meta({ sensitive: true }).describe(
    "Secret to authenticate the partner and verify it created the assessment - write only",
  ).nullish(),
});

const SecurityAssessmentMetadataProperties = z.looseObject({
  "displayName": z.string().describe(
    "User friendly display name of the assessment",
  ).nullish(),
  "policyDefinitionId": z.string().describe(
    "Azure resource ID of the policy definition that turns this assessment calculation on",
  ).nullish(),
  "description": z.string().describe(
    "Human readable description of the assessment",
  ).nullish(),
  "remediationDescription": z.string().describe(
    "Human readable description of what you should do to mitigate this security issue",
  ).nullish(),
  "categories": z.array(z.string()).nullish(),
  "severity": z.string().describe("The severity level of the assessment")
    .nullish(),
  "userImpact": z.string().describe("The user impact of the assessment")
    .nullish(),
  "implementationEffort": z.string().describe(
    "The implementation effort required to remediate this assessment",
  ).nullish(),
  "threats": z.array(z.string()).nullish(),
  "preview": z.boolean().describe(
    "True if this assessment is in preview release status",
  ).nullish(),
  "assessmentType": z.string().describe(
    "BuiltIn if the assessment based on built-in Azure Policy definition, Custom if the assessment based on custom Azure Policy definition",
  ).nullish(),
  "partnerData": SecurityAssessmentMetadataPartnerData.describe(
    "Describes the partner that created the assessment",
  ).nullish(),
});

const SecurityAssessmentPartnerData = z.looseObject({
  "partnerName": z.string().describe("Name of the company of the partner")
    .nullish(),
  "secret": z.string().meta({ sensitive: true }).describe(
    "secret to authenticate the partner - write only",
  ).nullish(),
});

const AssessmentStatusResponse = z.looseObject({
  "code": z.string().describe(
    "Programmatic code for the status of the assessment",
  ).nullish(),
  "cause": z.string().describe(
    "Programmatic code for the cause of the assessment status",
  ).nullish(),
  "description": z.string().describe(
    "Human readable description of the assessment status",
  ).nullish(),
  "firstEvaluationDate": z.string().describe(
    "The time that the assessment was created and first evaluated. Returned as UTC time in ISO 8601 format",
  ).nullish(),
  "statusChangeDate": z.string().describe(
    "The time that the status of the assessment last changed. Returned as UTC time in ISO 8601 format",
  ).nullish(),
});

const SecurityAssessmentPropertiesResponse = z.looseObject({
  "risk": SecurityAssessmentPropertiesBaseRisk.describe(
    "External model of risk result",
  ).nullish(),
  "resourceDetails": ResourceDetails.describe(
    "Details of the resource that was assessed",
  ).nullish(),
  "displayName": z.string().describe(
    "User friendly display name of the assessment",
  ).nullish(),
  "additionalData": z.record(z.string(), z.string().nullable()).describe(
    "Additional data regarding the assessment",
  ).nullish(),
  "links": AssessmentLinks.describe("Links relevant to the assessment")
    .nullish(),
  "metadata": SecurityAssessmentMetadataProperties.describe(
    "Describes properties of an assessment metadata.",
  ).nullish(),
  "partnersData": SecurityAssessmentPartnerData.describe(
    "Data regarding 3rd party partner integration",
  ).nullish(),
  "status": AssessmentStatusResponse.describe("The result of the assessment")
    .nullish(),
});

const SecurityAssessmentResponse = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The Assessment Key - Unique key for the assessment type",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SecurityAssessmentPropertiesResponse.describe(
    "Describes properties of an assessment.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SecurityAssessmentPropertiesCreate.nullish(),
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
    "Resource ID this assessment applies to (path parameter resourceId).",
  ).optional(),
  "name": z.string().describe(
    "Name of the assessment (path parameter assessmentName).",
  ).optional(),
  "properties": SecurityAssessmentPropertiesInput.describe(
    "Describes properties of an assessment.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Security/assessments. Registered at `@swamp/azure/security/assessment`. */
export const model = {
  type: "@swamp/azure/security/assessment",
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
      description: "Microsoft.Security/assessments as last read from Azure",
      schema: SecurityAssessmentResponse,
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
      description: "A assessment found by list, named from its ARM ID",
      schema: SecurityAssessmentResponse,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the assessment, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a security assessment on your scanned resource",
      arguments: z.object({
        "$expand": z.string().describe(
          "OData expand. Optional. Known values: links, metadata.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the assessment is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "OData expand. Optional. Known values: links, metadata.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Delete a security assessment on your resource. An assessment metadata that describes this assessment must be predefined with the same name before inserting the assessment result",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List assessment resources; each is stored as an item named from its ARM ID. Operations: list.",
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
