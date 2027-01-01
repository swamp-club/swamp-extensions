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

// Auto-generated extension model for @swamp/azure/securityinsights/threat-intelligence-indicator
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.SecurityInsights/threatIntelligence/indicators.
 *
 * Threat intelligence information object.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/threatIntelligence/main/indicators/{name}",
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
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/threatIntelligence/main/indicators/{name}",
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
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/threatIntelligence/main/indicators/{name}",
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
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/threatIntelligence/main/indicators",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
    ],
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
    ],
  },
  "appendTags": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/threatIntelligence/main/indicators/{name}/appendTags",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "threatIntelligenceTags",
        "wire": "threatIntelligenceTags",
      },
    ],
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
    ],
  },
  "replaceTags": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/threatIntelligence/main/indicators/{name}/replaceTags",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "nameArg",
        "wire": "name",
      },
      {
        "arg": "kindArg",
        "wire": "kind",
      },
      {
        "arg": "etagArg",
        "wire": "etag",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.SecurityInsights",
    "resourceType": "threatIntelligence/indicators",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/threatIntelligence/main/indicators/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "name": "name",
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
    ],
    "fieldVersions": [
      [
        "name",
        "2025-09-01",
        null,
      ],
      [
        "kind",
        "2021-10-01",
        null,
      ],
      [
        "etag",
        "2021-10-01",
        null,
      ],
      [
        "properties",
        "2021-10-01",
        null,
      ],
      [
        "properties.threatIntelligenceTags",
        "2021-10-01",
        null,
      ],
      [
        "properties.lastUpdatedTimeUtc",
        "2021-10-01",
        null,
      ],
      [
        "properties.source",
        "2021-10-01",
        null,
      ],
      [
        "properties.displayName",
        "2021-10-01",
        null,
      ],
      [
        "properties.description",
        "2021-10-01",
        null,
      ],
      [
        "properties.indicatorTypes",
        "2021-10-01",
        null,
      ],
      [
        "properties.pattern",
        "2021-10-01",
        null,
      ],
      [
        "properties.patternType",
        "2021-10-01",
        null,
      ],
      [
        "properties.patternVersion",
        "2021-10-01",
        null,
      ],
      [
        "properties.killChainPhases",
        "2021-10-01",
        null,
      ],
      [
        "properties.killChainPhases[].killChainName",
        "2021-10-01",
        null,
      ],
      [
        "properties.killChainPhases[].phaseName",
        "2021-10-01",
        null,
      ],
      [
        "properties.parsedPattern",
        "2021-10-01",
        null,
      ],
      [
        "properties.parsedPattern[].patternTypeKey",
        "2021-10-01",
        null,
      ],
      [
        "properties.parsedPattern[].patternTypeValues",
        "2021-10-01",
        null,
      ],
      [
        "properties.parsedPattern[].patternTypeValues[].valueType",
        "2021-10-01",
        null,
      ],
      [
        "properties.parsedPattern[].patternTypeValues[].value",
        "2021-10-01",
        null,
      ],
      [
        "properties.externalId",
        "2021-10-01",
        null,
      ],
      [
        "properties.createdByRef",
        "2021-10-01",
        null,
      ],
      [
        "properties.defanged",
        "2021-10-01",
        null,
      ],
      [
        "properties.externalLastUpdatedTimeUtc",
        "2021-10-01",
        null,
      ],
      [
        "properties.externalReferences",
        "2021-10-01",
        null,
      ],
      [
        "properties.externalReferences[].description",
        "2021-10-01",
        null,
      ],
      [
        "properties.externalReferences[].externalId",
        "2021-10-01",
        null,
      ],
      [
        "properties.externalReferences[].sourceName",
        "2021-10-01",
        null,
      ],
      [
        "properties.externalReferences[].url",
        "2021-10-01",
        null,
      ],
      [
        "properties.externalReferences[].hashes",
        "2021-10-01",
        null,
      ],
      [
        "properties.granularMarkings",
        "2021-10-01",
        null,
      ],
      [
        "properties.granularMarkings[].language",
        "2021-10-01",
        null,
      ],
      [
        "properties.granularMarkings[].markingRef",
        "2021-10-01",
        null,
      ],
      [
        "properties.granularMarkings[].selectors",
        "2021-10-01",
        null,
      ],
      [
        "properties.labels",
        "2021-10-01",
        null,
      ],
      [
        "properties.revoked",
        "2021-10-01",
        null,
      ],
      [
        "properties.confidence",
        "2021-10-01",
        null,
      ],
      [
        "properties.objectMarkingRefs",
        "2021-10-01",
        null,
      ],
      [
        "properties.language",
        "2021-10-01",
        null,
      ],
      [
        "properties.threatTypes",
        "2021-10-01",
        null,
      ],
      [
        "properties.validFrom",
        "2021-10-01",
        null,
      ],
      [
        "properties.validUntil",
        "2021-10-01",
        null,
      ],
      [
        "properties.created",
        "2021-10-01",
        null,
      ],
      [
        "properties.modified",
        "2021-10-01",
        null,
      ],
      [
        "properties.extensions",
        "2021-10-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ThreatIntelligenceKillChainPhaseInput = z.object({
  "killChainName": z.string().describe("Kill chainName name").nullish(),
  "phaseName": z.string().describe("Phase name").nullish(),
});

const ThreatIntelligenceParsedPatternTypeValueInput = z.object({
  "valueType": z.string().describe("Type of the value").nullish(),
  "value": z.string().describe("Value of parsed pattern").nullish(),
});

const ThreatIntelligenceParsedPatternInput = z.object({
  "patternTypeKey": z.string().describe("Pattern type key").nullish(),
  "patternTypeValues": z.array(ThreatIntelligenceParsedPatternTypeValueInput)
    .describe("Pattern type keys").nullish(),
});

const ThreatIntelligenceExternalReferenceInput = z.object({
  "description": z.string().describe("External reference description")
    .nullish(),
  "externalId": z.string().describe("External reference ID").nullish(),
  "sourceName": z.string().describe("External reference source name").nullish(),
  "url": z.string().describe("External reference URL").nullish(),
  "hashes": z.record(z.string(), z.string().nullable()).describe(
    "External reference hashes",
  ).nullish(),
});

const ThreatIntelligenceGranularMarkingModelInput = z.object({
  "language": z.string().describe("Language granular marking model").nullish(),
  "markingRef": z.number().int().describe(
    "marking reference granular marking model",
  ).nullish(),
  "selectors": z.array(z.string()).describe("granular marking model selectors")
    .nullish(),
});

const ThreatIntelligenceIndicatorPropertiesInput = z.object({
  "threatIntelligenceTags": z.array(z.string()).describe("List of tags")
    .nullish(),
  "lastUpdatedTimeUtc": z.string().describe("Last updated time in UTC")
    .nullish(),
  "source": z.string().describe("Source of a threat intelligence entity")
    .nullish(),
  "displayName": z.string().describe(
    "Display name of a threat intelligence entity",
  ).nullish(),
  "description": z.string().describe(
    "Description of a threat intelligence entity",
  ).nullish(),
  "indicatorTypes": z.array(z.string()).describe(
    "Indicator types of threat intelligence entities",
  ).nullish(),
  "pattern": z.string().describe("Pattern of a threat intelligence entity")
    .nullish(),
  "patternType": z.string().describe(
    "Pattern type of a threat intelligence entity",
  ).nullish(),
  "patternVersion": z.string().describe(
    "Pattern version of a threat intelligence entity",
  ).nullish(),
  "killChainPhases": z.array(ThreatIntelligenceKillChainPhaseInput).describe(
    "Kill chain phases",
  ).nullish(),
  "parsedPattern": z.array(ThreatIntelligenceParsedPatternInput).describe(
    "Parsed patterns",
  ).nullish(),
  "externalId": z.string().describe("External ID of threat intelligence entity")
    .nullish(),
  "createdByRef": z.string().describe(
    "Created by reference of threat intelligence entity",
  ).nullish(),
  "defanged": z.boolean().describe("Is threat intelligence entity defanged")
    .nullish(),
  "externalLastUpdatedTimeUtc": z.string().describe(
    "External last updated time in UTC",
  ).nullish(),
  "externalReferences": z.array(ThreatIntelligenceExternalReferenceInput)
    .describe("External References").nullish(),
  "granularMarkings": z.array(ThreatIntelligenceGranularMarkingModelInput)
    .describe("Granular Markings").nullish(),
  "labels": z.array(z.string()).describe(
    "Labels  of threat intelligence entity",
  ).nullish(),
  "revoked": z.boolean().describe("Is threat intelligence entity revoked")
    .nullish(),
  "confidence": z.number().int().describe(
    "Confidence of threat intelligence entity",
  ).nullish(),
  "objectMarkingRefs": z.array(z.string()).describe(
    "Threat intelligence entity object marking references",
  ).nullish(),
  "language": z.string().describe("Language of threat intelligence entity")
    .nullish(),
  "threatTypes": z.array(z.string()).describe("Threat types").nullish(),
  "validFrom": z.string().describe("Valid from").nullish(),
  "validUntil": z.string().describe("Valid until").nullish(),
  "created": z.string().describe("Created by").nullish(),
  "modified": z.string().describe("Modified by").nullish(),
  "extensions": z.record(z.string(), z.unknown().nullable()).describe(
    "Extensions map",
  ).nullish(),
});

const ThreatIntelligenceKillChainPhaseCreate: z.ZodType = z.object({
  "killChainName": z.string().nullish(),
  "phaseName": z.string().nullish(),
});

const ThreatIntelligenceParsedPatternTypeValueCreate: z.ZodType = z.object({
  "valueType": z.string().nullish(),
  "value": z.string().nullish(),
});

const ThreatIntelligenceParsedPatternCreate: z.ZodType = z.object({
  "patternTypeKey": z.string().nullish(),
  "patternTypeValues": z.array(ThreatIntelligenceParsedPatternTypeValueCreate)
    .nullish(),
});

const ThreatIntelligenceExternalReferenceCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "externalId": z.string().nullish(),
  "sourceName": z.string().nullish(),
  "url": z.string().nullish(),
  "hashes": z.record(z.string(), z.string().nullable()).nullish(),
});

const ThreatIntelligenceGranularMarkingModelCreate: z.ZodType = z.object({
  "language": z.string().nullish(),
  "markingRef": z.number().int().nullish(),
  "selectors": z.array(z.string()).nullish(),
});

const ThreatIntelligenceIndicatorPropertiesCreate: z.ZodType = z.object({
  "threatIntelligenceTags": z.array(z.string()).nullish(),
  "lastUpdatedTimeUtc": z.string().nullish(),
  "source": z.string().nullish(),
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "indicatorTypes": z.array(z.string()).nullish(),
  "pattern": z.string().nullish(),
  "patternType": z.string().nullish(),
  "patternVersion": z.string().nullish(),
  "killChainPhases": z.array(ThreatIntelligenceKillChainPhaseCreate).nullish(),
  "parsedPattern": z.array(ThreatIntelligenceParsedPatternCreate).nullish(),
  "externalId": z.string().nullish(),
  "createdByRef": z.string().nullish(),
  "defanged": z.boolean().nullish(),
  "externalLastUpdatedTimeUtc": z.string().nullish(),
  "externalReferences": z.array(ThreatIntelligenceExternalReferenceCreate)
    .nullish(),
  "granularMarkings": z.array(ThreatIntelligenceGranularMarkingModelCreate)
    .nullish(),
  "labels": z.array(z.string()).nullish(),
  "revoked": z.boolean().nullish(),
  "confidence": z.number().int().nullish(),
  "objectMarkingRefs": z.array(z.string()).nullish(),
  "language": z.string().nullish(),
  "threatTypes": z.array(z.string()).nullish(),
  "validFrom": z.string().nullish(),
  "validUntil": z.string().nullish(),
  "created": z.string().nullish(),
  "modified": z.string().nullish(),
  "extensions": z.record(z.string(), z.unknown().nullable()).nullish(),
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

const ThreatIntelligenceInformation = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Threat intelligence indicator name field.")
    .nullish(),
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

const CreateBodySchema: z.ZodType = z.object({
  "kind": z.literal("indicator").nullish(),
  "etag": z.string().nullish(),
  "properties": ThreatIntelligenceIndicatorPropertiesCreate.nullish(),
});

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
  "name": z.string().describe(
    "Name of the threat-intelligence-indicator (path parameter name).",
  ).optional(),
  "kind": z.literal("indicator").nullish(),
  "etag": z.string().describe("Etag of the azure resource").nullish(),
  "properties": ThreatIntelligenceIndicatorPropertiesInput.describe(
    "Threat Intelligence Entity properties",
  ).nullish(),
});

/** Swamp extension model for Microsoft.SecurityInsights/threatIntelligence/indicators. Registered at `@swamp/azure/securityinsights/threat-intelligence-indicator`. */
export const model = {
  type: "@swamp/azure/securityinsights/threat-intelligence-indicator",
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
        "Microsoft.SecurityInsights/threatIntelligence/indicators as last read from Azure",
      schema: ThreatIntelligenceInformation,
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
        "A threat-intelligence-indicator found by list, named from its ARM ID",
      schema: ThreatIntelligenceInformation,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the threat-intelligence-indicator, or converge it to the definition (PUT is idempotent).",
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
      description: "View a threat intelligence indicator by name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the threat-intelligence-indicator is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a threat intelligence indicator.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List threat-intelligence-indicator resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "Filters the results, based on a Boolean condition. Optional.",
        ).optional(),
        "$top": z.number().int().describe(
          "Returns only the first n results. Optional.",
        ).optional(),
        "$skipToken": z.string().describe(
          "Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls. Optional.",
        ).optional(),
        "$orderby": z.string().describe("Sorts the results. Optional.")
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
    "appendTags": {
      description: "Append tags to a threat intelligence indicator.",
      arguments: z.object({
        "threatIntelligenceTags": z.array(z.string()).describe(
          "List of tags to be appended.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["appendTags"],
          "appendTags",
          args,
          true,
        ),
    },
    "replaceTags": {
      description: "Replace tags added to a threat intelligence indicator.",
      arguments: z.object({
        "nameArg": z.string().describe(
          "Threat intelligence indicator name field.",
        ).nullish(),
        "kindArg": z.literal("indicator").nullish(),
        "etagArg": z.string().describe("Etag of the azure resource").nullish(),
        "propertiesArg": ThreatIntelligenceIndicatorPropertiesInput.describe(
          "Threat Intelligence Entity properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["replaceTags"],
          "replaceTags",
          args,
          true,
        ),
    },
  },
};
