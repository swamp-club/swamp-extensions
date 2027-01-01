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

// Auto-generated extension model for @swamp/azure/securityinsights/alert-rule
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.SecurityInsights/alertRules.
 *
 * Alert rule.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/alertRules/{ruleId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-09-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2023-06-01-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2023-02-01",
      "2022-12-01-preview",
      "2022-11-01-preview",
      "2022-11-01",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
      "2022-08-01",
      "2022-07-01-preview",
      "2022-06-01-preview",
      "2022-05-01-preview",
      "2022-04-01-preview",
      "2022-01-01-preview",
      "2021-10-01-preview",
      "2021-10-01",
      "2021-09-01-preview",
      "2020-01-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/alertRules/{ruleId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-09-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2023-06-01-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2023-02-01",
      "2022-12-01-preview",
      "2022-11-01-preview",
      "2022-11-01",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
      "2022-08-01",
      "2022-07-01-preview",
      "2022-06-01-preview",
      "2022-05-01-preview",
      "2022-04-01-preview",
      "2022-01-01-preview",
      "2021-10-01-preview",
      "2021-10-01",
      "2021-09-01-preview",
      "2020-01-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/alertRules/{ruleId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-09-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2023-06-01-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2023-02-01",
      "2022-12-01-preview",
      "2022-11-01-preview",
      "2022-11-01",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
      "2022-08-01",
      "2022-07-01-preview",
      "2022-06-01-preview",
      "2022-05-01-preview",
      "2022-04-01-preview",
      "2022-01-01-preview",
      "2021-10-01-preview",
      "2021-10-01",
      "2021-09-01-preview",
      "2020-01-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/alertRules",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-09-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2023-06-01-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2023-02-01",
      "2022-12-01-preview",
      "2022-11-01-preview",
      "2022-11-01",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
      "2022-08-01",
      "2022-07-01-preview",
      "2022-06-01-preview",
      "2022-05-01-preview",
      "2022-04-01-preview",
      "2022-01-01-preview",
      "2021-10-01-preview",
      "2021-10-01",
      "2021-09-01-preview",
      "2020-01-01",
    ],
  },
  "triggerRuleRun": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/alertRules/{ruleId}/triggerRuleRun",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-04-01-preview",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2023-06-01-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.SecurityInsights",
    "resourceType": "alertRules",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/alertRules/{ruleId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "ruleId": "name",
    },
    "knownApiVersions": [
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-09-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2023-06-01-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2023-02-01",
      "2022-12-01-preview",
      "2022-11-01-preview",
      "2022-11-01",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
      "2022-08-01",
      "2022-07-01-preview",
      "2022-06-01-preview",
      "2022-05-01-preview",
      "2022-04-01-preview",
      "2022-01-01-preview",
      "2021-10-01-preview",
      "2021-10-01",
      "2021-09-01-preview",
      "2020-01-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-09-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const FusionSubTypeSeverityFiltersItemInput = z.object({
  "severity": z.string().describe(
    "The Severity for a given source subtype consumed in Fusion detection. Known values: High, Medium, Low, Informational.",
  ),
  "enabled": z.boolean().describe(
    "Determines whether this severity is enabled or disabled for this source subtype consumed in Fusion detection.",
  ),
});

const FusionSubTypeSeverityFilterInput = z.object({
  "filters": z.array(FusionSubTypeSeverityFiltersItemInput).describe(
    "Individual Severity configuration settings for a given source subtype consumed in Fusion detection.",
  ).nullish(),
});

const FusionSourceSubTypeSettingInput = z.object({
  "enabled": z.boolean().describe(
    "Determines whether this source subtype under source signal is enabled or disabled in Fusion detection.",
  ),
  "sourceSubTypeName": z.string().describe(
    "The Name of the source subtype under a given source signal in Fusion detection. Refer to Fusion alert rule template for supported values.",
  ),
  "severityFilters": FusionSubTypeSeverityFilterInput.describe(
    "Severity configuration for a source subtype consumed in fusion detection.",
  ),
});

const FusionSourceSettingsInput = z.object({
  "enabled": z.boolean().describe(
    "Determines whether this source signal is enabled or disabled in Fusion detection.",
  ),
  "sourceName": z.string().describe(
    "Name of the Fusion source signal. Refer to Fusion alert rule template for supported values.",
  ),
  "sourceSubTypes": z.array(FusionSourceSubTypeSettingInput).describe(
    "Configuration for all source subtypes under this source signal consumed in fusion detection.",
  ).nullish(),
});

const FusionScenarioExclusionPatternInput = z.object({
  "exclusionPattern": z.string().describe("Scenario exclusion pattern."),
  "dateAddedInUTC": z.string().describe(
    "DateTime when scenario exclusion pattern is added in UTC.",
  ),
});

const EventGroupingSettingsInput = z.object({
  "aggregationKind": z.string().describe(
    "The event grouping aggregation kinds Known values: SingleAlert, AlertPerResult.",
  ).nullish(),
});

const FieldMappingInput = z.object({
  "identifier": z.string().describe("the V3 identifier of the entity")
    .nullish(),
  "columnName": z.string().describe(
    "the column name to be mapped to the identifier",
  ).nullish(),
});

const EntityMappingInput = z.object({
  "entityType": z.string().describe(
    "The V3 type of the mapped entity Known values: Account, Host, IP, Malware, File, Process, CloudApplication, DNS, AzureResource, FileHash, RegistryKey, RegistryValue, SecurityGroup, URL, Mailbox, MailCluster, MailMessage, SubmissionMail.",
  ).nullish(),
  "fieldMappings": z.array(FieldMappingInput).describe(
    "array of field mappings for the given entity mapping",
  ).nullish(),
});

const AlertPropertyMappingInput = z.object({
  "alertProperty": z.string().describe(
    "The V3 alert property Known values: AlertLink, ConfidenceLevel, ConfidenceScore, ExtendedLinks, ProductName, ProviderName, ProductComponentName, RemediationSteps, Techniques, SubTechniques.",
  ).nullish(),
  "value": z.string().describe(
    "the column name to use to override this property",
  ).nullish(),
});

const AlertDetailsOverrideInput = z.object({
  "alertDisplayNameFormat": z.string().describe(
    "the format containing columns name(s) to override the alert name",
  ).nullish(),
  "alertDescriptionFormat": z.string().describe(
    "the format containing columns name(s) to override the alert description",
  ).nullish(),
  "alertTacticsColumnName": z.string().describe(
    "the column name to take the alert tactics from",
  ).nullish(),
  "alertSeverityColumnName": z.string().describe(
    "the column name to take the alert severity from",
  ).nullish(),
  "alertDynamicProperties": z.array(AlertPropertyMappingInput).describe(
    "List of additional dynamic properties to override",
  ).nullish(),
});

const SentinelEntityMappingInput = z.object({
  "columnName": z.string().describe(
    "the column name to be mapped to the SentinelEntities",
  ).nullish(),
});

const GroupingConfigurationInput = z.object({
  "enabled": z.boolean().describe("Grouping enabled"),
  "reopenClosedIncident": z.boolean().describe(
    "Re-open closed matching incidents",
  ),
  "lookbackDuration": z.string().describe(
    "Limit the group to alerts created within the lookback duration (in ISO 8601 duration format)",
  ),
  "matchingMethod": z.string().describe(
    "Grouping matching method. When method is Selected at least one of groupByEntities, groupByAlertDetails, groupByCustomDetails must be provided and not empty. Known values: AllEntities, AnyAlert, Selected.",
  ),
  "groupByEntities": z.array(z.string()).describe(
    "A list of entity types to group by (when matchingMethod is Selected). Only entities defined in the current alert rule may be used.",
  ).nullish(),
  "groupByAlertDetails": z.array(z.string()).describe(
    "A list of alert details to group by (when matchingMethod is Selected)",
  ).nullish(),
  "groupByCustomDetails": z.array(z.string()).describe(
    "A list of custom details keys to group by (when matchingMethod is Selected). Only keys defined in the current alert rule may be used.",
  ).nullish(),
});

const IncidentConfigurationInput = z.object({
  "createIncident": z.boolean().describe(
    "Create incidents from alerts triggered by this analytics rule",
  ),
  "groupingConfiguration": GroupingConfigurationInput.describe(
    "Set how the alerts that are triggered by this analytics rule, are grouped into incidents",
  ).nullish(),
});

const MLBehaviorAnalyticsAlertRulePropertiesCreate: z.ZodType = z.object({
  "alertRuleTemplateName": z.string().nullish(),
  "enabled": z.boolean().nullish(),
});

const FusionSubTypeSeverityFiltersItemCreate: z.ZodType = z.object({
  "severity": z.string().nullish(),
  "enabled": z.boolean().nullish(),
});

const FusionSubTypeSeverityFilterCreate: z.ZodType = z.object({
  "filters": z.array(FusionSubTypeSeverityFiltersItemCreate).nullish(),
});

const FusionSourceSubTypeSettingCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "sourceSubTypeName": z.string().nullish(),
  "severityFilters": FusionSubTypeSeverityFilterCreate.nullish(),
});

const FusionSourceSettingsCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "sourceName": z.string().nullish(),
  "sourceSubTypes": z.array(FusionSourceSubTypeSettingCreate).nullish(),
});

const FusionScenarioExclusionPatternCreate: z.ZodType = z.object({
  "exclusionPattern": z.string().nullish(),
  "dateAddedInUTC": z.string().nullish(),
});

const FusionAlertRulePropertiesCreate: z.ZodType = z.object({
  "alertRuleTemplateName": z.string().nullish(),
  "enabled": z.boolean().nullish(),
  "sourceSettings": z.array(FusionSourceSettingsCreate).nullish(),
  "scenarioExclusionPatterns": z.array(FusionScenarioExclusionPatternCreate)
    .nullish(),
});

const ThreatIntelligenceAlertRulePropertiesCreate: z.ZodType = z.object({
  "alertRuleTemplateName": z.string().nullish(),
  "enabled": z.boolean().nullish(),
});

const MicrosoftSecurityIncidentCreationAlertRulePropertiesCreate: z.ZodType = z
  .object({
    "displayNamesFilter": z.array(z.string()).nullish(),
    "displayNamesExcludeFilter": z.array(z.string()).nullish(),
    "productFilter": z.string().nullish(),
    "severitiesFilter": z.array(z.string()).nullish(),
    "alertRuleTemplateName": z.string().nullish(),
    "description": z.string().nullish(),
    "displayName": z.string().nullish(),
    "enabled": z.boolean().nullish(),
  });

const EventGroupingSettingsCreate: z.ZodType = z.object({
  "aggregationKind": z.string().nullish(),
});

const FieldMappingCreate: z.ZodType = z.object({
  "identifier": z.string().nullish(),
  "columnName": z.string().nullish(),
});

const EntityMappingCreate: z.ZodType = z.object({
  "entityType": z.string().nullish(),
  "fieldMappings": z.array(FieldMappingCreate).nullish(),
});

const AlertPropertyMappingCreate: z.ZodType = z.object({
  "alertProperty": z.string().nullish(),
  "value": z.string().nullish(),
});

const AlertDetailsOverrideCreate: z.ZodType = z.object({
  "alertDisplayNameFormat": z.string().nullish(),
  "alertDescriptionFormat": z.string().nullish(),
  "alertTacticsColumnName": z.string().nullish(),
  "alertSeverityColumnName": z.string().nullish(),
  "alertDynamicProperties": z.array(AlertPropertyMappingCreate).nullish(),
});

const SentinelEntityMappingCreate: z.ZodType = z.object({
  "columnName": z.string().nullish(),
});

const GroupingConfigurationCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "reopenClosedIncident": z.boolean().nullish(),
  "lookbackDuration": z.string().nullish(),
  "matchingMethod": z.string().nullish(),
  "groupByEntities": z.array(z.string()).nullish(),
  "groupByAlertDetails": z.array(z.string()).nullish(),
  "groupByCustomDetails": z.array(z.string()).nullish(),
});

const IncidentConfigurationCreate: z.ZodType = z.object({
  "createIncident": z.boolean().nullish(),
  "groupingConfiguration": GroupingConfigurationCreate.nullish(),
});

const ScheduledAlertRulePropertiesCreate: z.ZodType = z.object({
  "query": z.string().nullish(),
  "queryFrequency": z.string().nullish(),
  "queryPeriod": z.string().nullish(),
  "severity": z.string().nullish(),
  "triggerOperator": z.string().nullish(),
  "triggerThreshold": z.number().int().nullish(),
  "eventGroupingSettings": EventGroupingSettingsCreate.nullish(),
  "customDetails": z.record(z.string(), z.string().nullable()).nullish(),
  "entityMappings": z.array(EntityMappingCreate).nullish(),
  "alertDetailsOverride": AlertDetailsOverrideCreate.nullish(),
  "sentinelEntitiesMappings": z.array(SentinelEntityMappingCreate).nullish(),
  "alertRuleTemplateName": z.string().nullish(),
  "templateVersion": z.string().nullish(),
  "description": z.string().nullish(),
  "displayName": z.string().nullish(),
  "enabled": z.boolean().nullish(),
  "suppressionDuration": z.string().nullish(),
  "suppressionEnabled": z.boolean().nullish(),
  "tactics": z.array(z.string()).nullish(),
  "techniques": z.array(z.string()).nullish(),
  "subTechniques": z.array(z.string()).nullish(),
  "incidentConfiguration": IncidentConfigurationCreate.nullish(),
});

const NrtAlertRulePropertiesCreate: z.ZodType = z.object({
  "alertRuleTemplateName": z.string().nullish(),
  "templateVersion": z.string().nullish(),
  "description": z.string().nullish(),
  "query": z.string().nullish(),
  "tactics": z.array(z.string()).nullish(),
  "techniques": z.array(z.string()).nullish(),
  "subTechniques": z.array(z.string()).nullish(),
  "displayName": z.string().nullish(),
  "enabled": z.boolean().nullish(),
  "suppressionDuration": z.string().nullish(),
  "suppressionEnabled": z.boolean().nullish(),
  "severity": z.string().nullish(),
  "incidentConfiguration": IncidentConfigurationCreate.nullish(),
  "customDetails": z.record(z.string(), z.string().nullable()).nullish(),
  "entityMappings": z.array(EntityMappingCreate).nullish(),
  "alertDetailsOverride": AlertDetailsOverrideCreate.nullish(),
  "eventGroupingSettings": EventGroupingSettingsCreate.nullish(),
  "sentinelEntitiesMappings": z.array(SentinelEntityMappingCreate).nullish(),
});

const AnalyticsRuleRunTriggerPropertiesInput = z.object({
  "executionTimeUtc": z.string(),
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

const AlertRule = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Alert rule ID").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "kind": z.string().describe(
    "Metadata used by portal/tooling/etc to render different UX experiences for resources of the same type; e.g. ApiApps are a kind of Microsoft.Web/sites type.  If supported, the resource provider must validate and persist this value.",
  ).nullish(),
  "etag": z.string().describe("Etag of the azure resource").nullish(),
});

const CreateBodySchema: z.ZodType = z.union([
  z.object({
    "kind": z.literal("MLBehaviorAnalytics"),
    "etag": z.string().nullish(),
    "properties": MLBehaviorAnalyticsAlertRulePropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("Fusion"),
    "etag": z.string().nullish(),
    "properties": FusionAlertRulePropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("ThreatIntelligence"),
    "etag": z.string().nullish(),
    "properties": ThreatIntelligenceAlertRulePropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("MicrosoftSecurityIncidentCreation"),
    "etag": z.string().nullish(),
    "properties": MicrosoftSecurityIncidentCreationAlertRulePropertiesCreate
      .nullish(),
  }),
  z.object({
    "kind": z.literal("Scheduled"),
    "etag": z.string().nullish(),
    "properties": ScheduledAlertRulePropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("NRT"),
    "etag": z.string().nullish(),
    "properties": NrtAlertRulePropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.string().nullish(),
    "etag": z.string().nullish(),
  }),
]);

const REQUIRED: string[] = ["kind"];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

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
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "name": z.string().describe("Name of the alert-rule (path parameter ruleId).")
    .optional(),
  "kind": z.union([
    z.string(),
    z.literal("MLBehaviorAnalytics"),
    z.literal("Fusion"),
    z.literal("ThreatIntelligence"),
    z.literal("MicrosoftSecurityIncidentCreation"),
    z.literal("Scheduled"),
    z.literal("NRT"),
  ]).describe(
    "Metadata used by portal/tooling/etc to render different UX experiences for resources of the same type; e.g. ApiApps are a kind of Microsoft.Web/sites type.  If supported, the resource provider must validate and persist this value. Known values: Scheduled, MicrosoftSecurityIncidentCreation, Fusion, MLBehaviorAnalytics, ThreatIntelligence, NRT.",
  ).nullish(),
  "etag": z.string().describe("Etag of the azure resource").nullish(),
  "properties": z.object({
    "alertRuleTemplateName": z.string().describe(
      "The Name of the alert rule template used to create this rule.",
    ).nullish(),
    "enabled": z.boolean().describe(
      "Determines whether this alert rule is enabled or disabled.",
    ).nullish(),
    "sourceSettings": z.array(FusionSourceSettingsInput).describe(
      "Configuration for all supported source signals in fusion detection.",
    ).nullish(),
    "scenarioExclusionPatterns": z.array(FusionScenarioExclusionPatternInput)
      .describe("Configuration to exclude scenarios in fusion detection.")
      .nullish(),
    "displayNamesFilter": z.array(z.string()).describe(
      "the alerts' displayNames on which the cases will be generated",
    ).nullish(),
    "displayNamesExcludeFilter": z.array(z.string()).describe(
      "the alerts' displayNames on which the cases will not be generated",
    ).nullish(),
    "productFilter": z.string().describe(
      "The alerts' productName on which the cases will be generated Known values: Microsoft Cloud App Security, Azure Security Center, Azure Advanced Threat Protection, Azure Active Directory Identity Protection, Azure Security Center for IoT, Office 365 Advanced Threat Protection, Microsoft Defender Advanced Threat Protection.",
    ).nullish(),
    "severitiesFilter": z.array(z.string()).describe(
      "the alerts' severities on which the cases will be generated",
    ).nullish(),
    "description": z.string().describe("The description of the alert rule.")
      .nullish(),
    "displayName": z.string().describe(
      "The display name for alerts created by this alert rule.",
    ).nullish(),
    "query": z.string().describe("The query that creates alerts for this rule.")
      .nullish(),
    "queryFrequency": z.string().describe(
      "The frequency (in ISO 8601 duration format) for this alert rule to run.",
    ).nullish(),
    "queryPeriod": z.string().describe(
      "The period (in ISO 8601 duration format) that this alert rule looks at.",
    ).nullish(),
    "severity": z.string().describe(
      "The severity for alerts created by this alert rule. Known values: High, Medium, Low, Informational.",
    ).nullish(),
    "triggerOperator": z.enum(["GreaterThan", "LessThan", "Equal", "NotEqual"])
      .describe("The operation against the threshold that triggers alert rule.")
      .nullish(),
    "triggerThreshold": z.number().int().describe(
      "The threshold triggers this alert rule.",
    ).nullish(),
    "eventGroupingSettings": EventGroupingSettingsInput.describe(
      "The event grouping settings.",
    ).nullish(),
    "customDetails": z.record(z.string(), z.string().nullable()).describe(
      "Dictionary of string key-value pairs of columns to be attached to the alert",
    ).nullish(),
    "entityMappings": z.array(EntityMappingInput).describe(
      "Array of the entity mappings of the alert rule",
    ).nullish(),
    "alertDetailsOverride": AlertDetailsOverrideInput.describe(
      "The alert details override settings",
    ).nullish(),
    "sentinelEntitiesMappings": z.array(SentinelEntityMappingInput).describe(
      "Array of the sentinel entity mappings of the alert rule",
    ).nullish(),
    "templateVersion": z.string().describe(
      "The version of the alert rule template used to create this rule - in format <a.b.c>, where all are numbers, for example 0 <1.0.2>",
    ).nullish(),
    "suppressionDuration": z.string().describe(
      "The suppression (in ISO 8601 duration format) to wait since last time this alert rule been triggered.",
    ).nullish(),
    "suppressionEnabled": z.boolean().describe(
      "Determines whether the suppression for this alert rule is enabled or disabled.",
    ).nullish(),
    "tactics": z.array(z.string()).describe("The tactics of the alert rule")
      .nullish(),
    "techniques": z.array(z.string()).describe(
      "The techniques of the alert rule",
    ).nullish(),
    "subTechniques": z.array(z.string()).describe(
      "The sub-techniques of the alert rule",
    ).nullish(),
    "incidentConfiguration": IncidentConfigurationInput.describe(
      "The settings of the incidents that created from alerts triggered by this analytics rule",
    ).nullish(),
  }).describe("MLBehaviorAnalytics alert rule properties").nullish(),
});

/** Swamp extension model for Microsoft.SecurityInsights/alertRules. Registered at `@swamp/azure/securityinsights/alert-rule`. */
export const model = {
  type: "@swamp/azure/securityinsights/alert-rule",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, workspaceName, name, kind, etag, properties",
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
        "Microsoft.SecurityInsights/alertRules as last read from Azure",
      schema: AlertRule,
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
      description: "A alert-rule found by list, named from its ARM ID",
      schema: AlertRule,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the alert-rule, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the alert rule.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the alert-rule is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete the alert rule.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List alert-rule resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "triggerRuleRun": {
      description: "triggers analytics rule run",
      arguments: z.object({
        "propertiesArg": AnalyticsRuleRunTriggerPropertiesInput.describe(
          "The analytics Rule Run Trigger request",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["triggerRuleRun"],
          "triggerRuleRun",
          args,
          true,
        ),
    },
  },
};
