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

// Auto-generated extension model for @swamp/azure/azuredatatransfer/pipeline-flow-profile
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureDataTransfer/pipelines/flowProfiles.
 *
 * Represents a FlowProfile Azure resource, which defines a data replication scenario with a specific data classification and a set of configurable policy rules.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/pipelines/{pipelineName}/flowProfiles/{flowProfileName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-29-preview",
      "2026-02-06-preview",
      "2025-10-10-preview",
      "2025-05-30-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/pipelines/{pipelineName}/flowProfiles/{flowProfileName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-29-preview",
      "2026-02-06-preview",
      "2025-10-10-preview",
      "2025-05-30-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/pipelines/{pipelineName}/flowProfiles/{flowProfileName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-29-preview",
      "2026-02-06-preview",
      "2025-10-10-preview",
      "2025-05-30-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/pipelines/{pipelineName}/flowProfiles/{flowProfileName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-29-preview",
      "2026-02-06-preview",
      "2025-10-10-preview",
      "2025-05-30-preview",
    ],
  },
  "list:listByPipeline": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/pipelines/{pipelineName}/flowProfiles",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-29-preview",
      "2026-02-06-preview",
      "2025-10-10-preview",
      "2025-05-30-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureDataTransfer",
    "resourceType": "pipelines/flowProfiles",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/pipelines/{pipelineName}/flowProfiles/{flowProfileName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "pipelineName": "pipelineName",
      "flowProfileName": "name",
    },
    "knownApiVersions": [
      "2026-06-29-preview",
      "2026-02-06-preview",
      "2025-10-10-preview",
      "2025-05-30-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const AntivirusRulesetInput = z.object({
  "avSolutions": z.array(z.string()).describe(
    "Optional. The list of antiviruses to be used as a scanning solution for replicating data.",
  ).nullish(),
});

const ArchiveRulesetInput = z.object({
  "minimumSizeForExpansion": z.number().int().describe(
    "Optional. Default is 0. The minimum archive file size (in bytes) required to trigger expansion during replication. Any archive file size below the configured threshold will skip the rest of the configured rulesets for archives.",
  ).nullish(),
  "maximumExpansionSizeLimit": z.number().int().describe(
    "Optional. The combined maximum size (in bytes) of all extracted files that an expanded archive is allowed to reach. Archives exceeding the max limit will be denied for replication.",
  ).nullish(),
  "maximumDepthLimit": z.number().int().describe(
    "Optional. The maximum depth of nested archives that can be expanded. Limits how many layers of embedded archives will be processed. Archives exceeding the max limit will be denied for replication.",
  ).nullish(),
  "maximumCompressionRatioLimit": z.number().describe(
    "Optional. Provides the multiplication value for an archive in total based on the initial object being validated. This value takes the root object size and multiplies it by this value to create a maximum. Once this maximum is exceeded, the archive is failed. Used to detect and block archives with suspiciously high compression (e.g., zip bombs).",
  ).nullish(),
});

const DataSizeRulesetInput = z.object({
  "maximum": z.number().int().describe(
    "Optional. Specifies the maximum allowed size (in bytes) for files to be replicated. Any file size greater than maximum will be denied replication.",
  ).nullish(),
  "minimum": z.number().int().describe(
    "Optional. Default is 0. Specifies the minimum required size (in bytes) for a file to be eligible for replication. Any file size less than minimum will be denied replication.",
  ).nullish(),
});

const MimeTypeFilterInput = z.object({
  "media": z.string().describe(
    "The Media Types (f.k.a MIME types), following IANA standards (e.g., application/json, image/png). For a more detailed list of allowed media types please refer to the Tika documentation: https://github.com/apache/tika/blob/main/tika-core/src/main/resources/org/apache/tika/mime/tika-mimetypes.xml",
  ).nullish(),
  "extensions": z.array(z.string()).describe(
    'A list of file extensions associated with the specified Media type (e.g., .json, .png). To specify files with no extension, use an empty string ""."',
  ).nullish(),
});

const MimeFilterRulesetInput = z.object({
  "type": z.string().describe(
    "Specifies whether the filter is an allow list or deny list. For more detail, please refer to the FilterType model. Known values: Allow, Deny.",
  ).nullish(),
  "filters": z.array(MimeTypeFilterInput).describe(
    "Defines the Media types (f.k.a MIME types) and associated file extensions to be filtered. For more detail, please refer to the MimeTypeFiler model.",
  ).nullish(),
});

const XmlFilterRulesetInput = z.object({
  "defaultNamespace": z.string().describe(
    "The default XML namespace used for schema validation.",
  ).nullish(),
  "reference": z.string().describe(
    "Defines the method for referencing the xml schema. Known values: Inline.",
  ).nullish(),
  "schema": z.string().describe(
    "The inline XSD schema to be used for validation.",
  ).nullish(),
});

const TextMatchingRulesetInput = z.object({
  "deny": z.array(z.object({
    "text": z.string().describe(
      "The word or phrase to match against replicated content. A phrase with spaces will be considered a single substring.",
    ),
    "matchType": z.string().describe(
      "Specifies the text matching condition for text comparison. For more detail please refer to the MatchType model. Known values: Partial, Complete.",
    ),
    "caseSensitivity": z.string().describe(
      "Specifies the text matching conditions based on casing. For more detail please refer to the Casing model. Known values: Insensitive, Sensitive.",
    ),
  })).describe(
    "A list of text patterns to block, each with matching rules and case sensitivity options.",
  ).nullish(),
});

const FlowProfileRulesetsInput = z.object({
  "antivirus": AntivirusRulesetInput.describe(
    "Antivirus scanning rules for replicated data.",
  ).nullish(),
  "archives": ArchiveRulesetInput.describe(
    "Rules for handling archive files during replication.",
  ).nullish(),
  "dataSize": DataSizeRulesetInput.describe(
    "Rules that enforce minimum and maximum data size limits.",
  ).nullish(),
  "mimeFilters": MimeFilterRulesetInput.describe(
    "Rules for filtering files based on MIME types.",
  ).nullish(),
  "xmlFilters": XmlFilterRulesetInput.describe(
    "Rules for filtering XML content using XSD schemas.",
  ).nullish(),
  "textMatching": TextMatchingRulesetInput.describe(
    "Rules for detecting and blocking specific text patterns.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const AntivirusRulesetCreate: z.ZodType = z.object({
  "avSolutions": z.array(z.string()).nullish(),
});

const ArchiveRulesetCreate: z.ZodType = z.object({
  "minimumSizeForExpansion": z.number().int().nullish(),
  "maximumExpansionSizeLimit": z.number().int().nullish(),
  "maximumDepthLimit": z.number().int().nullish(),
  "maximumCompressionRatioLimit": z.number().nullish(),
});

const DataSizeRulesetCreate: z.ZodType = z.object({
  "maximum": z.number().int().nullish(),
  "minimum": z.number().int().nullish(),
});

const MimeTypeFilterCreate: z.ZodType = z.object({
  "media": z.string().nullish(),
  "extensions": z.array(z.string()).nullish(),
});

const MimeFilterRulesetCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "filters": z.array(MimeTypeFilterCreate).nullish(),
});

const XmlFilterRulesetCreate: z.ZodType = z.object({
  "defaultNamespace": z.string().nullish(),
  "reference": z.string().nullish(),
  "schema": z.string().nullish(),
});

const TextMatchingRulesetCreate: z.ZodType = z.object({
  "deny": z.array(z.object({
    "text": z.string().nullish(),
    "matchType": z.string().nullish(),
    "caseSensitivity": z.string().nullish(),
  })).nullish(),
});

const FlowProfileRulesetsCreate: z.ZodType = z.object({
  "antivirus": AntivirusRulesetCreate.nullish(),
  "archives": ArchiveRulesetCreate.nullish(),
  "dataSize": DataSizeRulesetCreate.nullish(),
  "mimeFilters": MimeFilterRulesetCreate.nullish(),
  "xmlFilters": XmlFilterRulesetCreate.nullish(),
  "textMatching": TextMatchingRulesetCreate.nullish(),
});

const FlowProfilePropertiesCreate: z.ZodType = z.object({
  "replicationScenario": z.string().nullish(),
  "status": z.string().nullish(),
  "description": z.string().nullish(),
  "rulesets": FlowProfileRulesetsCreate.nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const AntivirusRulesetUpdate: z.ZodType = z.object({
  "avSolutions": z.array(z.string()).nullish(),
});

const ArchiveRulesetUpdate: z.ZodType = z.object({
  "minimumSizeForExpansion": z.number().int().nullish(),
  "maximumExpansionSizeLimit": z.number().int().nullish(),
  "maximumDepthLimit": z.number().int().nullish(),
  "maximumCompressionRatioLimit": z.number().nullish(),
});

const DataSizeRulesetUpdate: z.ZodType = z.object({
  "maximum": z.number().int().nullish(),
  "minimum": z.number().int().nullish(),
});

const MimeTypeFilterUpdate: z.ZodType = z.object({
  "media": z.string().nullish(),
  "extensions": z.array(z.string()).nullish(),
});

const MimeFilterRulesetUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "filters": z.array(MimeTypeFilterUpdate).nullish(),
});

const XmlFilterRulesetUpdate: z.ZodType = z.object({
  "defaultNamespace": z.string().nullish(),
  "reference": z.string().nullish(),
  "schema": z.string().nullish(),
});

const TextMatchingRulesetUpdate: z.ZodType = z.object({
  "deny": z.array(z.object({
    "text": z.string().nullish(),
    "matchType": z.string().nullish(),
    "caseSensitivity": z.string().nullish(),
  })).nullish(),
});

const FlowProfileRulesetsUpdate: z.ZodType = z.object({
  "antivirus": AntivirusRulesetUpdate.nullish(),
  "archives": ArchiveRulesetUpdate.nullish(),
  "dataSize": DataSizeRulesetUpdate.nullish(),
  "mimeFilters": MimeFilterRulesetUpdate.nullish(),
  "xmlFilters": XmlFilterRulesetUpdate.nullish(),
  "textMatching": TextMatchingRulesetUpdate.nullish(),
});

const FlowProfilePatchPropertiesUpdate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "rulesets": FlowProfileRulesetsUpdate.nullish(),
  "status": z.string().nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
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

const AntivirusRuleset = z.looseObject({
  "avSolutions": z.array(z.string()).describe(
    "Optional. The list of antiviruses to be used as a scanning solution for replicating data.",
  ).nullish(),
});

const ArchiveRuleset = z.looseObject({
  "minimumSizeForExpansion": z.number().int().describe(
    "Optional. Default is 0. The minimum archive file size (in bytes) required to trigger expansion during replication. Any archive file size below the configured threshold will skip the rest of the configured rulesets for archives.",
  ).nullish(),
  "maximumExpansionSizeLimit": z.number().int().describe(
    "Optional. The combined maximum size (in bytes) of all extracted files that an expanded archive is allowed to reach. Archives exceeding the max limit will be denied for replication.",
  ).nullish(),
  "maximumDepthLimit": z.number().int().describe(
    "Optional. The maximum depth of nested archives that can be expanded. Limits how many layers of embedded archives will be processed. Archives exceeding the max limit will be denied for replication.",
  ).nullish(),
  "maximumCompressionRatioLimit": z.number().describe(
    "Optional. Provides the multiplication value for an archive in total based on the initial object being validated. This value takes the root object size and multiplies it by this value to create a maximum. Once this maximum is exceeded, the archive is failed. Used to detect and block archives with suspiciously high compression (e.g., zip bombs).",
  ).nullish(),
});

const DataSizeRuleset = z.looseObject({
  "maximum": z.number().int().describe(
    "Optional. Specifies the maximum allowed size (in bytes) for files to be replicated. Any file size greater than maximum will be denied replication.",
  ).nullish(),
  "minimum": z.number().int().describe(
    "Optional. Default is 0. Specifies the minimum required size (in bytes) for a file to be eligible for replication. Any file size less than minimum will be denied replication.",
  ).nullish(),
});

const MimeTypeFilter = z.looseObject({
  "media": z.string().describe(
    "The Media Types (f.k.a MIME types), following IANA standards (e.g., application/json, image/png). For a more detailed list of allowed media types please refer to the Tika documentation: https://github.com/apache/tika/blob/main/tika-core/src/main/resources/org/apache/tika/mime/tika-mimetypes.xml",
  ).nullish(),
  "extensions": z.array(z.string()).describe(
    'A list of file extensions associated with the specified Media type (e.g., .json, .png). To specify files with no extension, use an empty string ""."',
  ).nullish(),
});

const MimeFilterRuleset = z.looseObject({
  "type": z.string().describe(
    "Specifies whether the filter is an allow list or deny list. For more detail, please refer to the FilterType model.",
  ).nullish(),
  "filters": z.array(MimeTypeFilter).describe(
    "Defines the Media types (f.k.a MIME types) and associated file extensions to be filtered. For more detail, please refer to the MimeTypeFiler model.",
  ).nullish(),
});

const XmlFilterRuleset = z.looseObject({
  "defaultNamespace": z.string().describe(
    "The default XML namespace used for schema validation.",
  ).nullish(),
  "reference": z.string().describe(
    "Defines the method for referencing the xml schema.",
  ).nullish(),
  "schema": z.string().describe(
    "The inline XSD schema to be used for validation.",
  ).nullish(),
});

const TextMatchingRuleset = z.looseObject({
  "deny": z.array(z.looseObject({
    "text": z.string().describe(
      "The word or phrase to match against replicated content. A phrase with spaces will be considered a single substring.",
    ).nullish(),
    "matchType": z.string().describe(
      "Specifies the text matching condition for text comparison. For more detail please refer to the MatchType model.",
    ).nullish(),
    "caseSensitivity": z.string().describe(
      "Specifies the text matching conditions based on casing. For more detail please refer to the Casing model.",
    ).nullish(),
  })).describe(
    "A list of text patterns to block, each with matching rules and case sensitivity options.",
  ).nullish(),
});

const FlowProfileRulesets = z.looseObject({
  "antivirus": AntivirusRuleset.describe(
    "Antivirus scanning rules for replicated data.",
  ).nullish(),
  "archives": ArchiveRuleset.describe(
    "Rules for handling archive files during replication.",
  ).nullish(),
  "dataSize": DataSizeRuleset.describe(
    "Rules that enforce minimum and maximum data size limits.",
  ).nullish(),
  "mimeFilters": MimeFilterRuleset.describe(
    "Rules for filtering files based on MIME types.",
  ).nullish(),
  "xmlFilters": XmlFilterRuleset.describe(
    "Rules for filtering XML content using XSD schemas.",
  ).nullish(),
  "textMatching": TextMatchingRuleset.describe(
    "Rules for detecting and blocking specific text patterns.",
  ).nullish(),
});

const FlowProfileProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The current provisioning state of the FlowProfile.",
  ).nullish(),
  "flowProfileId": z.string().describe(
    "A guid represented as a string for the FlowProfile resource, assigned by the system.",
  ).nullish(),
  "replicationScenario": z.string().describe(
    "The data replication scenario handled by this FlowProfile. Please not, that this value cannot be updated after creation.",
  ).nullish(),
  "status": z.string().describe("The operational status of the FlowProfile.")
    .nullish(),
  "description": z.string().describe(
    "A user-defined description of the FlowProfile.",
  ).nullish(),
  "rulesets": FlowProfileRulesets.describe(
    "A set of configurable rulesets applied to this FlowProfile.",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ManagedServiceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of managed identity assigned to this resource.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const FlowProfile = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the FlowProfile resource to operate on. Must be 3 to 64 characters long and contain only alphanumeric characters or hyphens.",
  ).nullish(),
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
  "properties": FlowProfileProperties.describe(
    "The set of configuration properties that define the behavior and rules of the FlowProfile.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": FlowProfilePropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": FlowProfilePatchPropertiesUpdate.nullish(),
  "identity": ManagedServiceIdentityUpdate.nullish(),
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
  "pipelineName": z.string().describe("Path parameter pipelineName.")
    .optional(),
  "name": z.string().describe(
    "Name of the pipeline-flow-profile (path parameter flowProfileName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "replicationScenario": z.string().describe(
      "The data replication scenario handled by this FlowProfile. Please not, that this value cannot be updated after creation. Known values: Messaging, API, Stream, Files, SoftwareArtifacts, Complex.",
    ).nullish(),
    "status": z.string().describe(
      "The operational status of the FlowProfile. Known values: Obsolete, Enabled, Disabled.",
    ).nullish(),
    "description": z.string().describe(
      "A user-defined description of the FlowProfile.",
    ).nullish(),
    "rulesets": FlowProfileRulesetsInput.describe(
      "A set of configurable rulesets applied to this FlowProfile.",
    ).nullish(),
  }).describe(
    "The set of configuration properties that define the behavior and rules of the FlowProfile.",
  ).nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AzureDataTransfer/pipelines/flowProfiles. Registered at `@swamp/azure/azuredatatransfer/pipeline-flow-profile`. */
export const model = {
  type: "@swamp/azure/azuredatatransfer/pipeline-flow-profile",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, pipelineName, name, tags, location, properties, identity",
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
        "Microsoft.AzureDataTransfer/pipelines/flowProfiles as last read from Azure",
      schema: FlowProfile,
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
        "A pipeline-flow-profile found by list, named from its ARM ID",
      schema: FlowProfile,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the pipeline-flow-profile, or converge it to the definition (PUT is idempotent).",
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
      description: "Retrieves the specified FlowProfile resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the pipeline-flow-profile is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Applies partial updates to an existing FlowProfile resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the specified FlowProfile resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List pipeline-flow-profile resources; each is stored as an item named from its ARM ID. Operations: listByPipeline.",
      arguments: z.object({
        listOperation: z.enum(["listByPipeline"]).default("listByPipeline")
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
