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

// Auto-generated extension model for @swamp/azure/securityinsights/data-connector
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.SecurityInsights/dataConnectors.
 *
 * Data connector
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/dataConnectors/{dataConnectorId}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/dataConnectors/{dataConnectorId}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/dataConnectors/{dataConnectorId}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/dataConnectors",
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
  "connect": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/dataConnectors/{dataConnectorId}/connect",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "kindArg",
        "wire": "kind",
      },
      {
        "arg": "apiKey",
        "wire": "apiKey",
      },
      {
        "arg": "dataCollectionEndpoint",
        "wire": "dataCollectionEndpoint",
      },
      {
        "arg": "dataCollectionRuleImmutableId",
        "wire": "dataCollectionRuleImmutableId",
      },
      {
        "arg": "outputStream",
        "wire": "outputStream",
      },
      {
        "arg": "clientSecret",
        "wire": "clientSecret",
      },
      {
        "arg": "clientId",
        "wire": "clientId",
      },
      {
        "arg": "authorizationCode",
        "wire": "authorizationCode",
      },
      {
        "arg": "userName",
        "wire": "userName",
      },
      {
        "arg": "password",
        "wire": "password",
      },
      {
        "arg": "requestConfigUserInputValues",
        "wire": "requestConfigUserInputValues",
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
      "2022-12-01-preview",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
      "2022-07-01-preview",
      "2022-06-01-preview",
      "2022-05-01-preview",
      "2022-04-01-preview",
      "2022-01-01-preview",
      "2021-10-01-preview",
      "2021-09-01-preview",
    ],
  },
  "disconnect": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/dataConnectors/{dataConnectorId}/disconnect",
    "lro": false,
    "query": [],
    "bodyFields": null,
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
      "2022-12-01-preview",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
      "2022-07-01-preview",
      "2022-06-01-preview",
      "2022-05-01-preview",
      "2022-04-01-preview",
      "2022-01-01-preview",
      "2021-10-01-preview",
      "2021-09-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.SecurityInsights",
    "resourceType": "dataConnectors",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/dataConnectors/{dataConnectorId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "dataConnectorId": "name",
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

const DataConnectorDataTypeCommonInput = z.object({
  "state": z.string().describe(
    "Describe whether this data type connection is enabled or not. Known values: Enabled, Disabled.",
  ),
});

const AlertsDataTypeOfDataConnectorInput = z.object({
  "alerts": DataConnectorDataTypeCommonInput.describe(
    "Alerts data type connection.",
  ),
});

const AADDataConnectorPropertiesInput = z.object({
  "tenantId": z.string().describe(
    "The tenant id to connect to, and get the data from.",
  ),
  "dataTypes": AlertsDataTypeOfDataConnectorInput.describe(
    "The available data types for the connector.",
  ).nullish(),
});

const MstiDataConnectorDataTypesMicrosoftEmergingThreatFeedInput = z.object({
  "state": z.string().describe(
    "Describe whether this data type connection is enabled or not. Known values: Enabled, Disabled.",
  ),
  "lookbackPeriod": z.string().describe(
    "The lookback period for the feed to be imported.",
  ),
});

const PremiumMdtiDataConnectorDataTypesConnectorInput = z.object({
  "state": z.string().describe(
    "Describe whether this data type connection is enabled or not. Known values: Enabled, Disabled.",
  ),
});

const MTPDataConnectorDataTypesIncidentsInput = z.object({
  "state": z.string().describe(
    "Describe whether this data type connection is enabled or not. Known values: Enabled, Disabled.",
  ),
});

const MtpFilteredProvidersInput = z.object({
  "alerts": z.array(z.string()).describe(
    "Alerts filtered providers. When filters are not applied, all alerts will stream through the MTP pipeline, still in private preview for all products EXCEPT MDA and MDI, which are in GA state.",
  ),
});

const AwsCloudTrailDataConnectorDataTypesLogsInput = z.object({
  "state": z.string().describe(
    "Describe whether this data type connection is enabled or not. Known values: Enabled, Disabled.",
  ),
});

const RestApiPollerRequestConfigInput = z.object({
  "apiEndpoint": z.string().describe("The API endpoint."),
  "rateLimitQPS": z.number().int().nullable().describe(
    "The Rate limit queries per second for the request..",
  ).nullish(),
  "queryWindowInMin": z.number().int().nullable().describe(
    "The query window in minutes for the request.",
  ).nullish(),
  "httpMethod": z.string().describe(
    "The HTTP method, default value GET. Known values: GET, POST, PUT, DELETE.",
  ).nullish(),
  "queryTimeFormat": z.string().describe(
    "The query time format. A remote server can have a query to pull data from range 'start' to 'end'. This property indicate what is the expected time format the remote server know to parse.",
  ).nullish(),
  "retryCount": z.number().int().nullable().describe("The retry count.")
    .nullish(),
  "timeoutInSeconds": z.number().int().nullable().describe(
    "The timeout in seconds.",
  ).nullish(),
  "isPostPayloadJson": z.boolean().nullable().describe(
    "Flag to indicate if HTTP POST payload is in JSON format (vs form-urlencoded).",
  ).nullish(),
  "headers": z.record(z.string(), z.string().nullable()).describe(
    "The header for the request for the remote server.",
  ).nullish(),
  "queryParameters": z.record(z.string(), z.unknown().nullable()).describe(
    "The HTTP query parameters to RESTful API.",
  ).nullish(),
  "queryParametersTemplate": z.string().describe(
    "the query parameters template. Defines the query parameters template to use when passing query parameters in advanced scenarios.",
  ).nullish(),
  "startTimeAttributeName": z.string().describe(
    "The query parameter name which the remote server expect to start query. This property goes hand to hand with `endTimeAttributeName`.",
  ).nullish(),
  "endTimeAttributeName": z.string().describe(
    "The query parameter name which the remote server expect to end query. This property goes hand to hand with `startTimeAttributeName`",
  ).nullish(),
  "queryTimeIntervalAttributeName": z.string().describe(
    "The query parameter name which we need to send the server for query logs in time interval. Should be defined with `queryTimeIntervalPrepend` and `queryTimeIntervalDelimiter`",
  ).nullish(),
  "queryTimeIntervalPrepend": z.string().describe(
    "The string prepend to the value of the query parameter in `queryTimeIntervalAttributeName`.",
  ).nullish(),
  "queryTimeIntervalDelimiter": z.string().describe(
    "The delimiter string between 2 QueryTimeFormat in the query parameter `queryTimeIntervalAttributeName`.",
  ).nullish(),
});

const DCRConfigurationInput = z.object({
  "dataCollectionEndpoint": z.string().describe(
    "Represents the data collection ingestion endpoint in log analytics.",
  ),
  "dataCollectionRuleImmutableId": z.string().describe(
    "The data collection rule immutable id, the rule defines the transformation and data destination.",
  ),
  "streamName": z.string().describe("The stream we are sending the data to."),
});

const CcpResponseConfigInput = z.object({
  "eventsJsonPaths": z.array(z.string()).describe(
    "The json paths, '$' char is the json root.",
  ),
  "successStatusJsonPath": z.string().describe(
    "The value where the status message/code should appear in the response.",
  ).nullish(),
  "successStatusValue": z.string().nullable().describe("The status value.")
    .nullish(),
  "isGzipCompressed": z.boolean().describe(
    "The value indicating whether the remote server support Gzip and we should expect Gzip response.",
  ).nullish(),
  "compressionAlgo": z.string().describe(
    "The compression algorithm. For Example: 'gzip', 'multi-gzip', 'deflate'.",
  ).nullish(),
  "format": z.string().describe(
    "The response format. possible values are json,csv,xml",
  ).nullish(),
  "csvDelimiter": z.string().describe(
    "The csv delimiter, in case the response format is CSV.",
  ).nullish(),
  "hasCsvBoundary": z.boolean().nullable().describe(
    "The value indicating whether the response has CSV boundary in case the response in CSV format.",
  ).nullish(),
  "hasCsvHeader": z.boolean().nullable().describe(
    "The value indicating whether the response has headers in case the response in CSV format.",
  ).nullish(),
  "convertChildPropertiesToArray": z.boolean().nullable().describe(
    "The value indicating whether the response isn't an array of events / logs.  By setting this flag to true it means the remote server will response with an object which each property has as a value an array of events / logs.",
  ).nullish(),
  "csvEscape": z.string().nullable().describe(
    "The character used to escape characters in CSV.",
  ).nullish(),
});

const RestApiPollerRequestPagingConfigInput = z.object({
  "pagingType": z.string().describe(
    "Type of paging Known values: LinkHeader, NextPageToken, NextPageUrl, PersistentToken, PersistentLinkHeader, Offset, CountBasedPaging.",
  ),
  "pageSize": z.number().int().describe("Page size").nullish(),
  "pageSizeParameterName": z.string().describe("Page size parameter name")
    .nullish(),
});

const Dynamics365DataConnectorDataTypesDynamics365CdsActivitiesInput = z.object(
  {
    "state": z.string().describe(
      "Describe whether this data type connection is enabled or not. Known values: Enabled, Disabled.",
    ),
  },
);

const OfficeDataConnectorDataTypesExchangeInput = z.object({
  "state": z.string().describe(
    "Describe whether this data type connection is enabled or not. Known values: Enabled, Disabled.",
  ),
});

const OfficeDataConnectorDataTypesSharePointInput = z.object({
  "state": z.string().describe(
    "Describe whether this data type connection is enabled or not. Known values: Enabled, Disabled.",
  ),
});

const OfficeDataConnectorDataTypesTeamsInput = z.object({
  "state": z.string().describe(
    "Describe whether this data type connection is enabled or not. Known values: Enabled, Disabled.",
  ),
});

const TIDataConnectorDataTypesIndicatorsInput = z.object({
  "state": z.string().describe(
    "Describe whether this data type connection is enabled or not. Known values: Enabled, Disabled.",
  ),
});

const TiTaxiiDataConnectorDataTypesTaxiiClientInput = z.object({
  "state": z.string().describe(
    "Describe whether this data type connection is enabled or not. Known values: Enabled, Disabled.",
  ),
});

const CodelessUiConnectorConfigPropertiesGraphQueriesItemInput = z.object({
  "metricName": z.string().describe("the metric that the query is checking")
    .nullish(),
  "legend": z.string().describe("The legend for the graph").nullish(),
  "baseQuery": z.string().describe("The base query for the graph").nullish(),
});

const CodelessUiConnectorConfigPropertiesSampleQueriesItemInput = z.object({
  "description": z.string().describe("The sample query description").nullish(),
  "query": z.string().describe("the sample query").nullish(),
});

const CodelessUiConnectorConfigPropertiesDataTypesItemInput = z.object({
  "name": z.string().describe(
    "Name of the data type to show in the graph. can be use with {{graphQueriesTableName}} placeholder",
  ).nullish(),
  "lastDataReceivedQuery": z.string().describe(
    "Query for indicate last data received",
  ).nullish(),
});

const CodelessUiConnectorConfigPropertiesConnectivityCriteriaItemInput = z
  .object({
    "type": z.string().describe(
      "type of connectivity Known values: IsConnectedQuery.",
    ).nullish(),
    "value": z.array(z.string()).describe("Queries for checking connectivity")
      .nullish(),
  });

const AvailabilityInput = z.object({
  "status": z.literal(1).describe("The connector Availability Status")
    .nullish(),
  "isPreview": z.boolean().describe("Set connector as preview").nullish(),
});

const RequiredPermissionsInput = z.object({
  "action": z.boolean().describe("action permission").nullish(),
  "write": z.boolean().describe("write permission").nullish(),
  "read": z.boolean().describe("read permission").nullish(),
  "delete": z.boolean().describe("delete permission").nullish(),
});

const PermissionsResourceProviderItemInput = z.object({
  "provider": z.string().describe(
    "Provider name Known values: Microsoft.OperationalInsights/solutions, Microsoft.OperationalInsights/workspaces, Microsoft.OperationalInsights/workspaces/datasources, microsoft.aadiam/diagnosticSettings, Microsoft.OperationalInsights/workspaces/sharedKeys, Microsoft.Authorization/policyAssignments.",
  ).nullish(),
  "permissionsDisplayText": z.string().describe("Permission description text")
    .nullish(),
  "providerDisplayName": z.string().describe("Permission provider display name")
    .nullish(),
  "scope": z.string().describe(
    "Permission provider scope Known values: ResourceGroup, Subscription, Workspace.",
  ).nullish(),
  "requiredPermissions": RequiredPermissionsInput.describe(
    "Required permissions for the connector",
  ).nullish(),
});

const PermissionsCustomsItemInput = z.object({
  "name": z.string().describe("Customs permissions name").nullish(),
  "description": z.string().describe("Customs permissions description")
    .nullish(),
});

const PermissionsInput = z.object({
  "resourceProvider": z.array(PermissionsResourceProviderItemInput).describe(
    "Resource provider permissions required for the connector",
  ).nullish(),
  "customs": z.array(PermissionsCustomsItemInput).describe(
    "Customs permissions required for the connector",
  ).nullish(),
});

const InstructionStepsInstructionsItemInput = z.object({
  "parameters": z.unknown().describe("The parameters for the setting")
    .nullish(),
  "type": z.string().describe(
    "The kind of the setting Known values: CopyableLabel, InstructionStepsGroup, InfoMessage.",
  ),
});

const CodelessUiConnectorConfigPropertiesInstructionStepsItemInput = z.object({
  "title": z.string().describe("Instruction step title").nullish(),
  "description": z.string().describe("Instruction step description").nullish(),
  "instructions": z.array(InstructionStepsInstructionsItemInput).describe(
    "Instruction step details",
  ).nullish(),
});

const CodelessUiConnectorConfigPropertiesInput = z.object({
  "title": z.string().describe("Connector blade title"),
  "publisher": z.string().describe("Connector publisher name"),
  "descriptionMarkdown": z.string().describe("Connector description"),
  "customImage": z.string().describe(
    "An optional custom image to be used when displaying the connector within Azure Sentinel's connector's gallery",
  ).nullish(),
  "graphQueriesTableName": z.string().describe(
    "Name of the table the connector will insert the data to",
  ),
  "graphQueries": z.array(
    CodelessUiConnectorConfigPropertiesGraphQueriesItemInput,
  ).describe("The graph query to show the current data status"),
  "sampleQueries": z.array(
    CodelessUiConnectorConfigPropertiesSampleQueriesItemInput,
  ).describe("The sample queries for the connector"),
  "dataTypes": z.array(CodelessUiConnectorConfigPropertiesDataTypesItemInput)
    .describe("Data types to check for last data received"),
  "connectivityCriteria": z.array(
    CodelessUiConnectorConfigPropertiesConnectivityCriteriaItemInput,
  ).describe("Define the way the connector check connectivity"),
  "availability": AvailabilityInput.describe("Connector Availability Status"),
  "permissions": PermissionsInput.describe(
    "Permissions required for the connector",
  ),
  "instructionSteps": z.array(
    CodelessUiConnectorConfigPropertiesInstructionStepsItemInput,
  ).describe("Instruction steps to enable the connector"),
});

const CodelessConnectorPollingAuthPropertiesInput = z.object({
  "authType": z.string().describe("The authentication type"),
  "apiKeyName": z.string().describe(
    "The header name which the token is sent with",
  ).nullish(),
  "apiKeyIdentifier": z.string().describe(
    "A prefix send in the header before the actual token",
  ).nullish(),
  "isApiKeyInPostPayload": z.string().describe(
    "Marks if the key should sent in header",
  ).nullish(),
  "flowName": z.string().describe(
    "Describes the flow name, for example 'AuthCode' for Oauth 2.0",
  ).nullish(),
  "tokenEndpoint": z.string().describe(
    "The endpoint used to issue a token, used in Oauth 2.0 flow",
  ).nullish(),
  "authorizationEndpoint": z.string().describe(
    "The endpoint used to authorize the user, used in Oauth 2.0 flow",
  ).nullish(),
  "authorizationEndpointQueryParameters": z.unknown().describe(
    "The query parameters used in authorization request, used in Oauth 2.0 flow",
  ).nullish(),
  "redirectionEndpoint": z.string().describe(
    "The redirect endpoint where we will get the authorization code, used in Oauth 2.0 flow",
  ).nullish(),
  "tokenEndpointHeaders": z.unknown().describe(
    "The query headers used in token request, used in Oauth 2.0 flow",
  ).nullish(),
  "tokenEndpointQueryParameters": z.unknown().describe(
    "The query parameters used in token request, used in Oauth 2.0 flow",
  ).nullish(),
  "isClientSecretInHeader": z.boolean().describe(
    "Marks if we should send the client secret in header or payload, used in Oauth 2.0 flow",
  ).nullish(),
  "scope": z.string().describe("The OAuth token scope").nullish(),
});

const CodelessConnectorPollingRequestPropertiesInput = z.object({
  "apiEndpoint": z.string().describe(
    "Describe the endpoint we should pull the data from",
  ),
  "rateLimitQps": z.number().int().describe("Defines the rate limit QPS")
    .nullish(),
  "queryWindowInMin": z.number().int().describe(
    "The window interval we will use the pull the data",
  ),
  "httpMethod": z.string().describe(
    "The http method type we will use in the poll request, GET or POST",
  ),
  "queryTimeFormat": z.string().describe(
    "The time format will be used the query events in a specific window",
  ),
  "retryCount": z.number().int().describe(
    "Describe the amount of time we should try and poll the data in case of failure",
  ).nullish(),
  "timeoutInSeconds": z.number().int().describe(
    "The number of seconds we will consider as a request timeout",
  ).nullish(),
  "headers": z.unknown().describe(
    "Describe the headers sent in the poll request",
  ).nullish(),
  "queryParameters": z.unknown().describe(
    "Describe the query parameters sent in the poll request",
  ).nullish(),
  "queryParametersTemplate": z.string().describe(
    "For advanced scenarios for example user name/password embedded in nested JSON payload",
  ).nullish(),
  "startTimeAttributeName": z.string().describe(
    "This will be used the query events from a start of the time window",
  ).nullish(),
  "endTimeAttributeName": z.string().describe(
    "This will be used the query events from the end of the time window",
  ).nullish(),
});

const CodelessConnectorPollingPagingPropertiesInput = z.object({
  "pagingType": z.string().describe(
    "Describes the type. could be 'None', 'PageToken', 'PageCount', 'TimeStamp'",
  ),
  "nextPageParaName": z.string().describe(
    "Defines the name of a next page attribute",
  ).nullish(),
  "nextPageTokenJsonPath": z.string().describe(
    "Defines the path to a next page token JSON",
  ).nullish(),
  "pageCountAttributePath": z.string().describe(
    "Defines the path to a page count attribute",
  ).nullish(),
  "pageTotalCountAttributePath": z.string().describe(
    "Defines the path to a page total count attribute",
  ).nullish(),
  "pageTimeStampAttributePath": z.string().describe(
    "Defines the path to a paging time stamp attribute",
  ).nullish(),
  "searchTheLatestTimeStampFromEventsList": z.string().describe(
    "Determines whether to search for the latest time stamp in the events list",
  ).nullish(),
  "pageSizeParaName": z.string().describe(
    "Defines the name of the page size parameter",
  ).nullish(),
  "pageSize": z.number().int().describe("Defines the paging size").nullish(),
});

const CodelessConnectorPollingResponsePropertiesInput = z.object({
  "eventsJsonPaths": z.array(z.string()).describe(
    "Describes the path we should extract the data in the response",
  ),
  "successStatusJsonPath": z.string().describe(
    "Describes the path we should extract the status code in the response",
  ).nullish(),
  "successStatusValue": z.string().describe(
    "Describes the path we should extract the status value in the response",
  ).nullish(),
  "isGzipCompressed": z.boolean().describe(
    "Describes if the data in the response is Gzip",
  ).nullish(),
});

const CodelessConnectorPollingConfigPropertiesInput = z.object({
  "isActive": z.boolean().describe("The poller active status").nullish(),
  "auth": CodelessConnectorPollingAuthPropertiesInput.describe(
    "Describe the authentication type of the poller",
  ),
  "request": CodelessConnectorPollingRequestPropertiesInput.describe(
    "Describe the poll request config parameters of the poller",
  ),
  "paging": CodelessConnectorPollingPagingPropertiesInput.describe(
    "Describe the poll request paging config of the poller",
  ).nullish(),
  "response": CodelessConnectorPollingResponsePropertiesInput.describe(
    "Describe the response config parameters of the poller",
  ).nullish(),
});

const DataConnectorDataTypeCommonCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
});

const AlertsDataTypeOfDataConnectorCreate: z.ZodType = z.object({
  "alerts": DataConnectorDataTypeCommonCreate.nullish(),
});

const AADDataConnectorPropertiesCreate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "dataTypes": AlertsDataTypeOfDataConnectorCreate.nullish(),
});

const MstiDataConnectorDataTypesMicrosoftEmergingThreatFeedCreate: z.ZodType = z
  .object({
    "state": z.string().nullish(),
    "lookbackPeriod": z.string().nullish(),
  });

const MstiDataConnectorDataTypesCreate: z.ZodType = z.object({
  "microsoftEmergingThreatFeed":
    MstiDataConnectorDataTypesMicrosoftEmergingThreatFeedCreate.nullish(),
});

const MstiDataConnectorPropertiesCreate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "dataTypes": MstiDataConnectorDataTypesCreate.nullish(),
});

const PremiumMdtiDataConnectorDataTypesConnectorCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
});

const PremiumMdtiDataConnectorDataTypesCreate: z.ZodType = z.object({
  "connector": PremiumMdtiDataConnectorDataTypesConnectorCreate.nullish(),
});

const PremiumMdtiDataConnectorPropertiesCreate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "lookbackPeriod": z.string().nullish(),
  "requiredSKUsPresent": z.boolean().nullish(),
  "dataTypes": PremiumMdtiDataConnectorDataTypesCreate.nullish(),
});

const MTPDataConnectorDataTypesIncidentsCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
});

const MTPDataConnectorDataTypesAlertsCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
});

const MTPDataConnectorDataTypesCreate: z.ZodType = z.object({
  "incidents": MTPDataConnectorDataTypesIncidentsCreate.nullish(),
  "alerts": MTPDataConnectorDataTypesAlertsCreate.nullish(),
});

const MtpFilteredProvidersCreate: z.ZodType = z.object({
  "alerts": z.array(z.string()).nullish(),
});

const MTPDataConnectorPropertiesCreate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "dataTypes": MTPDataConnectorDataTypesCreate.nullish(),
  "filteredProviders": MtpFilteredProvidersCreate.nullish(),
});

const AATPDataConnectorPropertiesCreate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "dataTypes": AlertsDataTypeOfDataConnectorCreate.nullish(),
});

const ASCDataConnectorPropertiesCreate: z.ZodType = z.object({
  "dataTypes": AlertsDataTypeOfDataConnectorCreate.nullish(),
  "subscriptionId": z.string().nullish(),
});

const AwsCloudTrailDataConnectorDataTypesLogsCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
});

const AwsCloudTrailDataConnectorDataTypesCreate: z.ZodType = z.object({
  "logs": AwsCloudTrailDataConnectorDataTypesLogsCreate.nullish(),
});

const AwsCloudTrailDataConnectorPropertiesCreate: z.ZodType = z.object({
  "awsRoleArn": z.string().nullish(),
  "dataTypes": AwsCloudTrailDataConnectorDataTypesCreate.nullish(),
});

const AwsS3DataConnectorDataTypesLogsCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
});

const AwsS3DataConnectorDataTypesCreate: z.ZodType = z.object({
  "logs": AwsS3DataConnectorDataTypesLogsCreate.nullish(),
});

const AwsS3DataConnectorPropertiesCreate: z.ZodType = z.object({
  "destinationTable": z.string().nullish(),
  "sqsUrls": z.array(z.string()).nullish(),
  "roleArn": z.string().nullish(),
  "dataTypes": AwsS3DataConnectorDataTypesCreate.nullish(),
});

const ApiKeyAuthModelCreate: z.ZodType = z.object({
  "type": z.literal("APIKey"),
  "apiKey": z.string().nullish(),
  "apiKeyName": z.string().nullish(),
  "apiKeyIdentifier": z.string().nullish(),
  "isApiKeyInPostPayload": z.boolean().nullish(),
});

const AWSAuthModelCreate: z.ZodType = z.object({
  "type": z.literal("AWS"),
  "roleArn": z.string().nullish(),
  "externalId": z.string().nullish(),
});

const BasicAuthModelCreate: z.ZodType = z.object({
  "type": z.literal("Basic"),
  "userName": z.string().nullish(),
  "password": z.string().nullish(),
});

const GCPAuthModelCreate: z.ZodType = z.object({
  "type": z.literal("GCP"),
  "serviceAccountEmail": z.string().nullish(),
  "projectNumber": z.string().nullish(),
  "workloadIdentityProviderId": z.string().nullish(),
});

const GenericBlobSbsAuthModelCreate: z.ZodType = z.object({
  "type": z.literal("ServiceBus"),
  "credentialsConfig": z.record(z.string(), z.string().nullable()).nullish(),
  "storageAccountCredentialsConfig": z.record(z.string(), z.string().nullable())
    .nullish(),
});

const GitHubAuthModelCreate: z.ZodType = z.object({
  "type": z.literal("GitHub"),
  "installationId": z.string().nullish(),
});

const NoneAuthModelCreate: z.ZodType = z.object({
  "type": z.literal("None"),
});

const JwtAuthModelCreate: z.ZodType = z.object({
  "type": z.literal("JwtToken"),
  "tokenEndpoint": z.string().nullish(),
  "userName": z.record(z.string(), z.string().nullable()).nullish(),
  "password": z.record(z.string(), z.string().nullable()).nullish(),
  "queryParameters": z.record(z.string(), z.string().nullable()).nullish(),
  "headers": z.record(z.string(), z.string().nullable()).nullish(),
  "isCredentialsInHeaders": z.boolean().nullable().nullish(),
  "isJsonRequest": z.boolean().nullable().nullish(),
  "requestTimeoutInSeconds": z.number().int().nullish(),
});

const OAuthModelCreate: z.ZodType = z.object({
  "type": z.literal("OAuth2"),
  "authorizationCode": z.string().nullish(),
  "clientSecret": z.string().nullish(),
  "clientId": z.string().nullish(),
  "isCredentialsInHeaders": z.boolean().nullable().nullish(),
  "scope": z.string().nullish(),
  "redirectUri": z.string().nullish(),
  "grantType": z.string().nullish(),
  "tokenEndpoint": z.string().nullish(),
  "tokenEndpointHeaders": z.record(z.string(), z.string().nullable()).nullish(),
  "tokenEndpointQueryParameters": z.record(z.string(), z.string().nullable())
    .nullish(),
  "authorizationEndpoint": z.string().nullish(),
  "authorizationEndpointHeaders": z.record(z.string(), z.string().nullable())
    .nullish(),
  "authorizationEndpointQueryParameters": z.record(
    z.string(),
    z.string().nullable(),
  ).nullish(),
  "isJwtBearerFlow": z.boolean().nullish(),
  "accessTokenPrepend": z.string().nullish(),
});

const OracleAuthModelCreate: z.ZodType = z.object({
  "type": z.literal("Oracle"),
  "tenantId": z.string().nullish(),
  "userId": z.string().nullish(),
  "publicFingerprint": z.string().nullish(),
  "pemFile": z.string().nullish(),
});

const SessionAuthModelCreate: z.ZodType = z.object({
  "type": z.literal("Session"),
  "userName": z.record(z.string(), z.string().nullable()).nullish(),
  "password": z.record(z.string(), z.string().nullable()).nullish(),
  "queryParameters": z.record(z.string(), z.unknown().nullable()).nullish(),
  "isPostPayloadJson": z.boolean().nullable().nullish(),
  "headers": z.record(z.string(), z.string().nullable()).nullish(),
  "sessionTimeoutInMinutes": z.number().int().nullable().nullish(),
  "sessionIdName": z.string().nullish(),
  "sessionLoginRequestUri": z.string().nullish(),
});

const CcpAuthConfigCreate: z.ZodType = z.union([
  ApiKeyAuthModelCreate,
  AWSAuthModelCreate,
  BasicAuthModelCreate,
  GCPAuthModelCreate,
  GenericBlobSbsAuthModelCreate,
  GitHubAuthModelCreate,
  NoneAuthModelCreate,
  JwtAuthModelCreate,
  OAuthModelCreate,
  OracleAuthModelCreate,
  SessionAuthModelCreate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const RestApiPollerRequestConfigCreate: z.ZodType = z.object({
  "apiEndpoint": z.string().nullish(),
  "rateLimitQPS": z.number().int().nullable().nullish(),
  "queryWindowInMin": z.number().int().nullable().nullish(),
  "httpMethod": z.string().nullish(),
  "queryTimeFormat": z.string().nullish(),
  "retryCount": z.number().int().nullable().nullish(),
  "timeoutInSeconds": z.number().int().nullable().nullish(),
  "isPostPayloadJson": z.boolean().nullable().nullish(),
  "headers": z.record(z.string(), z.string().nullable()).nullish(),
  "queryParameters": z.record(z.string(), z.unknown().nullable()).nullish(),
  "queryParametersTemplate": z.string().nullish(),
  "startTimeAttributeName": z.string().nullish(),
  "endTimeAttributeName": z.string().nullish(),
  "queryTimeIntervalAttributeName": z.string().nullish(),
  "queryTimeIntervalPrepend": z.string().nullish(),
  "queryTimeIntervalDelimiter": z.string().nullish(),
});

const DCRConfigurationCreate: z.ZodType = z.object({
  "dataCollectionEndpoint": z.string().nullish(),
  "dataCollectionRuleImmutableId": z.string().nullish(),
  "streamName": z.string().nullish(),
});

const CcpResponseConfigCreate: z.ZodType = z.object({
  "eventsJsonPaths": z.array(z.string()).nullish(),
  "successStatusJsonPath": z.string().nullish(),
  "successStatusValue": z.string().nullable().nullish(),
  "isGzipCompressed": z.boolean().nullish(),
  "compressionAlgo": z.string().nullish(),
  "format": z.string().nullish(),
  "csvDelimiter": z.string().nullish(),
  "hasCsvBoundary": z.boolean().nullable().nullish(),
  "hasCsvHeader": z.boolean().nullable().nullish(),
  "convertChildPropertiesToArray": z.boolean().nullable().nullish(),
  "csvEscape": z.string().nullable().nullish(),
});

const RestApiPollerRequestPagingConfigCreate: z.ZodType = z.object({
  "pagingType": z.string().nullish(),
  "pageSize": z.number().int().nullish(),
  "pageSizeParameterName": z.string().nullish(),
});

const RestApiPollerDataConnectorPropertiesCreate: z.ZodType = z.object({
  "connectorDefinitionName": z.string().nullish(),
  "auth": CcpAuthConfigCreate.nullish(),
  "request": RestApiPollerRequestConfigCreate.nullish(),
  "dcrConfig": DCRConfigurationCreate.nullish(),
  "isActive": z.boolean().nullish(),
  "dataType": z.string().nullish(),
  "response": CcpResponseConfigCreate.nullish(),
  "paging": RestApiPollerRequestPagingConfigCreate.nullish(),
  "addOnAttributes": z.record(z.string(), z.string().nullable()).nullish(),
});

const GCPAuthPropertiesCreate: z.ZodType = z.object({
  "serviceAccountEmail": z.string().nullish(),
  "projectNumber": z.string().nullish(),
  "workloadIdentityProviderId": z.string().nullish(),
});

const GCPRequestPropertiesCreate: z.ZodType = z.object({
  "projectId": z.string().nullish(),
  "subscriptionNames": z.array(z.string()).nullish(),
});

const GCPDataConnectorPropertiesCreate: z.ZodType = z.object({
  "connectorDefinitionName": z.string().nullish(),
  "auth": GCPAuthPropertiesCreate.nullish(),
  "request": GCPRequestPropertiesCreate.nullish(),
  "dcrConfig": DCRConfigurationCreate.nullish(),
});

const MCASDataConnectorDataTypesCreate: z.ZodType = z.object({
  "alerts": DataConnectorDataTypeCommonCreate.nullish(),
  "discoveryLogs": DataConnectorDataTypeCommonCreate.nullish(),
});

const MCASDataConnectorPropertiesCreate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "dataTypes": MCASDataConnectorDataTypesCreate.nullish(),
});

const Dynamics365DataConnectorDataTypesDynamics365CdsActivitiesCreate:
  z.ZodType = z.object({
    "state": z.string().nullish(),
  });

const Dynamics365DataConnectorDataTypesCreate: z.ZodType = z.object({
  "dynamics365CdsActivities":
    Dynamics365DataConnectorDataTypesDynamics365CdsActivitiesCreate.nullish(),
});

const Dynamics365DataConnectorPropertiesCreate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "dataTypes": Dynamics365DataConnectorDataTypesCreate.nullish(),
});

const OfficeATPDataConnectorPropertiesCreate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "dataTypes": AlertsDataTypeOfDataConnectorCreate.nullish(),
});

const MicrosoftPurviewInformationProtectionConnectorDataTypesLogsCreate:
  z.ZodType = z.object({
    "state": z.string().nullish(),
  });

const MicrosoftPurviewInformationProtectionConnectorDataTypesCreate: z.ZodType =
  z.object({
    "logs": MicrosoftPurviewInformationProtectionConnectorDataTypesLogsCreate
      .nullish(),
  });

const MicrosoftPurviewInformationProtectionDataConnectorPropertiesCreate:
  z.ZodType = z.object({
    "tenantId": z.string().nullish(),
    "dataTypes": MicrosoftPurviewInformationProtectionConnectorDataTypesCreate
      .nullish(),
  });

const Office365ProjectConnectorDataTypesLogsCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
});

const Office365ProjectConnectorDataTypesCreate: z.ZodType = z.object({
  "logs": Office365ProjectConnectorDataTypesLogsCreate.nullish(),
});

const Office365ProjectDataConnectorPropertiesCreate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "dataTypes": Office365ProjectConnectorDataTypesCreate.nullish(),
});

const OfficePowerBIConnectorDataTypesLogsCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
});

const OfficePowerBIConnectorDataTypesCreate: z.ZodType = z.object({
  "logs": OfficePowerBIConnectorDataTypesLogsCreate.nullish(),
});

const OfficePowerBIDataConnectorPropertiesCreate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "dataTypes": OfficePowerBIConnectorDataTypesCreate.nullish(),
});

const PurviewAuditConnectorDataTypesLogsCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
});

const PurviewAuditConnectorDataTypesCreate: z.ZodType = z.object({
  "logs": PurviewAuditConnectorDataTypesLogsCreate.nullish(),
});

const PurviewAuditDataConnectorPropertiesCreate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "connectorDefinitionName": z.string().nullish(),
  "sourceType": z.string().nullish(),
  "dcrConfig": DCRConfigurationCreate.nullish(),
  "dataTypes": PurviewAuditConnectorDataTypesCreate.nullish(),
});

const OfficeIRMDataConnectorPropertiesCreate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "dataTypes": AlertsDataTypeOfDataConnectorCreate.nullish(),
});

const MDATPDataConnectorPropertiesCreate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "dataTypes": AlertsDataTypeOfDataConnectorCreate.nullish(),
});

const OfficeDataConnectorDataTypesExchangeCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
});

const OfficeDataConnectorDataTypesSharePointCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
});

const OfficeDataConnectorDataTypesTeamsCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
});

const OfficeDataConnectorDataTypesCreate: z.ZodType = z.object({
  "exchange": OfficeDataConnectorDataTypesExchangeCreate.nullish(),
  "sharePoint": OfficeDataConnectorDataTypesSharePointCreate.nullish(),
  "teams": OfficeDataConnectorDataTypesTeamsCreate.nullish(),
});

const OfficeDataConnectorPropertiesCreate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "dataTypes": OfficeDataConnectorDataTypesCreate.nullish(),
});

const TIDataConnectorDataTypesIndicatorsCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
});

const TIDataConnectorDataTypesCreate: z.ZodType = z.object({
  "indicators": TIDataConnectorDataTypesIndicatorsCreate.nullish(),
});

const TIDataConnectorPropertiesCreate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "tipLookbackPeriod": z.string().nullable().nullish(),
  "dataTypes": TIDataConnectorDataTypesCreate.nullish(),
});

const TiTaxiiDataConnectorDataTypesTaxiiClientCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
});

const TiTaxiiDataConnectorDataTypesCreate: z.ZodType = z.object({
  "taxiiClient": TiTaxiiDataConnectorDataTypesTaxiiClientCreate.nullish(),
});

const TiTaxiiDataConnectorPropertiesCreate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "workspaceId": z.string().nullish(),
  "friendlyName": z.string().nullish(),
  "taxiiServer": z.string().nullish(),
  "collectionId": z.string().nullish(),
  "userName": z.string().nullish(),
  "password": z.string().nullish(),
  "taxiiLookbackPeriod": z.string().nullable().nullish(),
  "pollingFrequency": z.string().nullable().nullish(),
  "dataTypes": TiTaxiiDataConnectorDataTypesCreate.nullish(),
});

const IoTDataConnectorPropertiesCreate: z.ZodType = z.object({
  "dataTypes": AlertsDataTypeOfDataConnectorCreate.nullish(),
  "subscriptionId": z.string().nullish(),
});

const CodelessUiConnectorConfigPropertiesGraphQueriesItemCreate: z.ZodType = z
  .object({
    "metricName": z.string().nullish(),
    "legend": z.string().nullish(),
    "baseQuery": z.string().nullish(),
  });

const CodelessUiConnectorConfigPropertiesSampleQueriesItemCreate: z.ZodType = z
  .object({
    "description": z.string().nullish(),
    "query": z.string().nullish(),
  });

const CodelessUiConnectorConfigPropertiesDataTypesItemCreate: z.ZodType = z
  .object({
    "name": z.string().nullish(),
    "lastDataReceivedQuery": z.string().nullish(),
  });

const CodelessUiConnectorConfigPropertiesConnectivityCriteriaItemCreate:
  z.ZodType = z.object({
    "type": z.string().nullish(),
    "value": z.array(z.string()).nullish(),
  });

const AvailabilityCreate: z.ZodType = z.object({
  "status": z.literal(1).nullish(),
  "isPreview": z.boolean().nullish(),
});

const RequiredPermissionsCreate: z.ZodType = z.object({
  "action": z.boolean().nullish(),
  "write": z.boolean().nullish(),
  "read": z.boolean().nullish(),
  "delete": z.boolean().nullish(),
});

const PermissionsResourceProviderItemCreate: z.ZodType = z.object({
  "provider": z.string().nullish(),
  "permissionsDisplayText": z.string().nullish(),
  "providerDisplayName": z.string().nullish(),
  "scope": z.string().nullish(),
  "requiredPermissions": RequiredPermissionsCreate.nullish(),
});

const PermissionsCustomsItemCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "description": z.string().nullish(),
});

const PermissionsCreate: z.ZodType = z.object({
  "resourceProvider": z.array(PermissionsResourceProviderItemCreate).nullish(),
  "customs": z.array(PermissionsCustomsItemCreate).nullish(),
});

const InstructionStepsInstructionsItemCreate: z.ZodType = z.object({
  "parameters": z.unknown().nullish(),
  "type": z.string().nullish(),
});

const CodelessUiConnectorConfigPropertiesInstructionStepsItemCreate: z.ZodType =
  z.object({
    "title": z.string().nullish(),
    "description": z.string().nullish(),
    "instructions": z.array(InstructionStepsInstructionsItemCreate).nullish(),
  });

const CodelessUiConnectorConfigPropertiesCreate: z.ZodType = z.object({
  "title": z.string().nullish(),
  "publisher": z.string().nullish(),
  "descriptionMarkdown": z.string().nullish(),
  "customImage": z.string().nullish(),
  "graphQueriesTableName": z.string().nullish(),
  "graphQueries": z.array(
    CodelessUiConnectorConfigPropertiesGraphQueriesItemCreate,
  ).nullish(),
  "sampleQueries": z.array(
    CodelessUiConnectorConfigPropertiesSampleQueriesItemCreate,
  ).nullish(),
  "dataTypes": z.array(CodelessUiConnectorConfigPropertiesDataTypesItemCreate)
    .nullish(),
  "connectivityCriteria": z.array(
    CodelessUiConnectorConfigPropertiesConnectivityCriteriaItemCreate,
  ).nullish(),
  "availability": AvailabilityCreate.nullish(),
  "permissions": PermissionsCreate.nullish(),
  "instructionSteps": z.array(
    CodelessUiConnectorConfigPropertiesInstructionStepsItemCreate,
  ).nullish(),
});

const CodelessParametersCreate: z.ZodType = z.object({
  "connectorUiConfig": CodelessUiConnectorConfigPropertiesCreate.nullish(),
});

const CodelessConnectorPollingAuthPropertiesCreate: z.ZodType = z.object({
  "authType": z.string().nullish(),
  "apiKeyName": z.string().nullish(),
  "apiKeyIdentifier": z.string().nullish(),
  "isApiKeyInPostPayload": z.string().nullish(),
  "flowName": z.string().nullish(),
  "tokenEndpoint": z.string().nullish(),
  "authorizationEndpoint": z.string().nullish(),
  "authorizationEndpointQueryParameters": z.unknown().nullish(),
  "redirectionEndpoint": z.string().nullish(),
  "tokenEndpointHeaders": z.unknown().nullish(),
  "tokenEndpointQueryParameters": z.unknown().nullish(),
  "isClientSecretInHeader": z.boolean().nullish(),
  "scope": z.string().nullish(),
});

const CodelessConnectorPollingRequestPropertiesCreate: z.ZodType = z.object({
  "apiEndpoint": z.string().nullish(),
  "rateLimitQps": z.number().int().nullish(),
  "queryWindowInMin": z.number().int().nullish(),
  "httpMethod": z.string().nullish(),
  "queryTimeFormat": z.string().nullish(),
  "retryCount": z.number().int().nullish(),
  "timeoutInSeconds": z.number().int().nullish(),
  "headers": z.unknown().nullish(),
  "queryParameters": z.unknown().nullish(),
  "queryParametersTemplate": z.string().nullish(),
  "startTimeAttributeName": z.string().nullish(),
  "endTimeAttributeName": z.string().nullish(),
});

const CodelessConnectorPollingPagingPropertiesCreate: z.ZodType = z.object({
  "pagingType": z.string().nullish(),
  "nextPageParaName": z.string().nullish(),
  "nextPageTokenJsonPath": z.string().nullish(),
  "pageCountAttributePath": z.string().nullish(),
  "pageTotalCountAttributePath": z.string().nullish(),
  "pageTimeStampAttributePath": z.string().nullish(),
  "searchTheLatestTimeStampFromEventsList": z.string().nullish(),
  "pageSizeParaName": z.string().nullish(),
  "pageSize": z.number().int().nullish(),
});

const CodelessConnectorPollingResponsePropertiesCreate: z.ZodType = z.object({
  "eventsJsonPaths": z.array(z.string()).nullish(),
  "successStatusJsonPath": z.string().nullish(),
  "successStatusValue": z.string().nullish(),
  "isGzipCompressed": z.boolean().nullish(),
});

const CodelessConnectorPollingConfigPropertiesCreate: z.ZodType = z.object({
  "isActive": z.boolean().nullish(),
  "auth": CodelessConnectorPollingAuthPropertiesCreate.nullish(),
  "request": CodelessConnectorPollingRequestPropertiesCreate.nullish(),
  "paging": CodelessConnectorPollingPagingPropertiesCreate.nullish(),
  "response": CodelessConnectorPollingResponsePropertiesCreate.nullish(),
});

const ApiPollingParametersCreate: z.ZodType = z.object({
  "connectorUiConfig": CodelessUiConnectorConfigPropertiesCreate.nullish(),
  "pollingConfig": CodelessConnectorPollingConfigPropertiesCreate.nullish(),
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

const DataConnector = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Connector ID").nullish(),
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
    "kind": z.literal("AzureActiveDirectory"),
    "etag": z.string().nullish(),
    "properties": AADDataConnectorPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("MicrosoftThreatIntelligence"),
    "etag": z.string().nullish(),
    "properties": MstiDataConnectorPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("PremiumMicrosoftDefenderForThreatIntelligence"),
    "etag": z.string().nullish(),
    "properties": PremiumMdtiDataConnectorPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("MicrosoftThreatProtection"),
    "etag": z.string().nullish(),
    "properties": MTPDataConnectorPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("AzureAdvancedThreatProtection"),
    "etag": z.string().nullish(),
    "properties": AATPDataConnectorPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("AzureSecurityCenter"),
    "etag": z.string().nullish(),
    "properties": ASCDataConnectorPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("AmazonWebServicesCloudTrail"),
    "etag": z.string().nullish(),
    "properties": AwsCloudTrailDataConnectorPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("AmazonWebServicesS3"),
    "etag": z.string().nullish(),
    "properties": AwsS3DataConnectorPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("RestApiPoller"),
    "etag": z.string().nullish(),
    "properties": RestApiPollerDataConnectorPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("GCP"),
    "etag": z.string().nullish(),
    "properties": GCPDataConnectorPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("MicrosoftCloudAppSecurity"),
    "etag": z.string().nullish(),
    "properties": MCASDataConnectorPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("Dynamics365"),
    "etag": z.string().nullish(),
    "properties": Dynamics365DataConnectorPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("OfficeATP"),
    "etag": z.string().nullish(),
    "properties": OfficeATPDataConnectorPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("MicrosoftPurviewInformationProtection"),
    "etag": z.string().nullish(),
    "properties":
      MicrosoftPurviewInformationProtectionDataConnectorPropertiesCreate
        .nullish(),
  }),
  z.object({
    "kind": z.literal("Office365Project"),
    "etag": z.string().nullish(),
    "properties": Office365ProjectDataConnectorPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("OfficePowerBI"),
    "etag": z.string().nullish(),
    "properties": OfficePowerBIDataConnectorPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("PurviewAudit"),
    "etag": z.string().nullish(),
    "properties": PurviewAuditDataConnectorPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("OfficeIRM"),
    "etag": z.string().nullish(),
    "properties": OfficeIRMDataConnectorPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("MicrosoftDefenderAdvancedThreatProtection"),
    "etag": z.string().nullish(),
    "properties": MDATPDataConnectorPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("Office365"),
    "etag": z.string().nullish(),
    "properties": OfficeDataConnectorPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("ThreatIntelligence"),
    "etag": z.string().nullish(),
    "properties": TIDataConnectorPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("ThreatIntelligenceTaxii"),
    "etag": z.string().nullish(),
    "properties": TiTaxiiDataConnectorPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("IOT"),
    "etag": z.string().nullish(),
    "properties": IoTDataConnectorPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("GenericUI"),
    "etag": z.string().nullish(),
    "properties": CodelessParametersCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("APIPolling"),
    "etag": z.string().nullish(),
    "properties": ApiPollingParametersCreate.nullish(),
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
  "name": z.string().describe(
    "Name of the data-connector (path parameter dataConnectorId).",
  ).optional(),
  "kind": z.union([
    z.string(),
    z.literal("AzureActiveDirectory"),
    z.literal("MicrosoftThreatIntelligence"),
    z.literal("PremiumMicrosoftDefenderForThreatIntelligence"),
    z.literal("MicrosoftThreatProtection"),
    z.literal("AzureAdvancedThreatProtection"),
    z.literal("AzureSecurityCenter"),
    z.literal("AmazonWebServicesCloudTrail"),
    z.literal("AmazonWebServicesS3"),
    z.literal("RestApiPoller"),
    z.literal("GCP"),
    z.literal("MicrosoftCloudAppSecurity"),
    z.literal("Dynamics365"),
    z.literal("OfficeATP"),
    z.literal("MicrosoftPurviewInformationProtection"),
    z.literal("Office365Project"),
    z.literal("OfficePowerBI"),
    z.literal("PurviewAudit"),
    z.literal("OfficeIRM"),
    z.literal("MicrosoftDefenderAdvancedThreatProtection"),
    z.literal("Office365"),
    z.literal("ThreatIntelligence"),
    z.literal("ThreatIntelligenceTaxii"),
    z.literal("IOT"),
    z.literal("GenericUI"),
    z.literal("APIPolling"),
  ]).describe(
    "Metadata used by portal/tooling/etc to render different UX experiences for resources of the same type; e.g. ApiApps are a kind of Microsoft.Web/sites type.  If supported, the resource provider must validate and persist this value. Known values: AzureActiveDirectory, AzureSecurityCenter, MicrosoftCloudAppSecurity, ThreatIntelligence, ThreatIntelligenceTaxii, Office365, OfficeATP, OfficeIRM, Office365Project, MicrosoftPurviewInformationProtection, OfficePowerBI, AmazonWebServicesCloudTrail, AmazonWebServicesS3, AzureAdvancedThreatProtection, MicrosoftDefenderAdvancedThreatProtection, Dynamics365, MicrosoftThreatProtection, MicrosoftThreatIntelligence, PremiumMicrosoftDefenderForThreatIntelligence, GenericUI, APIPolling, IOT, GCP, RestApiPoller, PurviewAudit.",
  ).nullish(),
  "etag": z.string().describe("Etag of the azure resource").nullish(),
  "properties": z.object({
    "tenantId": z.string().describe(
      "The tenant id to connect to, and get the data from.",
    ).nullish(),
    "dataTypes": z.object({
      "alerts": z.object({
        "state": z.string().describe(
          "Describe whether this data type connection is enabled or not. Known values: Enabled, Disabled.",
        ).nullish(),
      }).describe("Alerts data type connection.").nullish(),
      "microsoftEmergingThreatFeed":
        MstiDataConnectorDataTypesMicrosoftEmergingThreatFeedInput.describe(
          "Data type for Microsoft Threat Intelligence Platforms data connector.",
        ).nullish(),
      "connector": PremiumMdtiDataConnectorDataTypesConnectorInput.describe(
        "Data type for Microsoft Defender for Threat Intelligence Premium data connector.",
      ).nullish(),
      "incidents": MTPDataConnectorDataTypesIncidentsInput.describe(
        "Incidents data type for Microsoft Threat Protection Platforms data connector.",
      ).nullish(),
      "logs": z.object({
        "state": z.string().describe(
          "Describe whether this data type connection is enabled or not. Known values: Enabled, Disabled.",
        ).nullish(),
      }).describe("Logs data type.").nullish(),
      "discoveryLogs": DataConnectorDataTypeCommonInput.describe(
        "Discovery log data type connection.",
      ).nullish(),
      "dynamics365CdsActivities":
        Dynamics365DataConnectorDataTypesDynamics365CdsActivitiesInput.describe(
          "Common Data Service data type connection.",
        ).nullish(),
      "exchange": OfficeDataConnectorDataTypesExchangeInput.describe(
        "Exchange data type connection.",
      ).nullish(),
      "sharePoint": OfficeDataConnectorDataTypesSharePointInput.describe(
        "SharePoint data type connection.",
      ).nullish(),
      "teams": OfficeDataConnectorDataTypesTeamsInput.describe(
        "Teams data type connection.",
      ).nullish(),
      "indicators": TIDataConnectorDataTypesIndicatorsInput.describe(
        "Data type for indicators connection.",
      ).nullish(),
      "taxiiClient": TiTaxiiDataConnectorDataTypesTaxiiClientInput.describe(
        "Data type for TAXII connector.",
      ).nullish(),
    }).describe("The available data types for the connector.").nullish(),
    "lookbackPeriod": z.string().describe(
      "The lookback period for the feed to be imported. The date-time to begin importing the feed from, for example: 2024-01-01T00:00:00.000Z.",
    ).nullish(),
    "requiredSKUsPresent": z.boolean().describe(
      "The flag to indicate whether the tenant has the premium SKU required to access this connector.",
    ).nullish(),
    "filteredProviders": MtpFilteredProvidersInput.describe(
      "The available filtered providers for the connector.",
    ).nullish(),
    "subscriptionId": z.string().describe(
      "The subscription id to connect to, and get the data from.",
    ).nullish(),
    "awsRoleArn": z.string().describe(
      "The Aws Role Arn (with CloudTrailReadOnly policy) that is used to access the Aws account.",
    ).nullish(),
    "destinationTable": z.string().describe(
      "The logs destination table name in LogAnalytics.",
    ).nullish(),
    "sqsUrls": z.array(z.string()).describe(
      "The AWS sqs urls for the connector.",
    ).nullish(),
    "roleArn": z.string().describe(
      "The Aws Role Arn that is used to access the Aws account.",
    ).nullish(),
    "connectorDefinitionName": z.string().describe(
      "The connector definition name (the dataConnectorDefinition resource id).",
    ).nullish(),
    "auth": z.looseObject({
      "type": z.union([
        z.string(),
        z.literal("APIKey"),
        z.literal("AWS"),
        z.literal("Basic"),
        z.literal("GCP"),
        z.literal("ServiceBus"),
        z.literal("GitHub"),
        z.literal("None"),
        z.literal("JwtToken"),
        z.literal("OAuth2"),
        z.literal("Oracle"),
        z.literal("Session"),
      ]).describe(
        "The auth type Known values: Basic, APIKey, OAuth2, AWS, GCP, Session, JwtToken, GitHub, ServiceBus, Oracle, None.",
      ).nullish(),
      "apiKey": z.string().describe(
        "API Key for the user secret key credential",
      ).nullish(),
      "apiKeyName": z.string().describe("API Key name").nullish(),
      "apiKeyIdentifier": z.string().describe("API Key Identifier").nullish(),
      "isApiKeyInPostPayload": z.boolean().describe(
        "Flag to indicate if API key is set in HTTP POST payload",
      ).nullish(),
      "roleArn": z.string().describe("AWS STS assume role ARN").nullish(),
      "externalId": z.string().describe(
        "AWS STS assume role external ID. This is used to prevent the confused deputy problem: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/confused-deputy.html'",
      ).nullish(),
      "userName": z.union([
        z.string(),
        z.record(z.string(), z.string().nullable()),
      ]).describe("The user name.").nullish(),
      "password": z.union([
        z.string(),
        z.record(z.string(), z.string().nullable()),
      ]).meta({ sensitive: true }).describe("The password").nullish(),
      "serviceAccountEmail": z.string().describe("GCP Service Account Email")
        .nullish(),
      "projectNumber": z.string().describe("GCP Project Number").nullish(),
      "workloadIdentityProviderId": z.string().describe(
        "GCP Workload Identity Provider ID",
      ).nullish(),
      "credentialsConfig": z.record(z.string(), z.string().nullable()).describe(
        "Credentials for service bus namespace, keyvault uri for access key",
      ).nullish(),
      "storageAccountCredentialsConfig": z.record(
        z.string(),
        z.string().nullable(),
      ).describe("Credentials for storage account, keyvault uri for access key")
        .nullish(),
      "installationId": z.string().describe(
        "The GitHubApp auth installation id.",
      ).nullish(),
      "tokenEndpoint": z.string().describe("Token endpoint to request JWT")
        .nullish(),
      "queryParameters": z.union([
        z.record(z.string(), z.string().nullable()),
        z.record(z.string(), z.unknown().nullable()),
      ]).describe(
        "The custom query parameter we want to add once we send request to token endpoint.",
      ).nullish(),
      "headers": z.record(z.string(), z.string().nullable()).describe(
        "The custom headers we want to add once we send request to token endpoint.",
      ).nullish(),
      "isCredentialsInHeaders": z.boolean().nullable().describe(
        "Flag indicating whether we want to send the user name and password to token endpoint in the headers.",
      ).nullish(),
      "isJsonRequest": z.boolean().nullable().describe(
        "Flag indicating whether the body request is JSON (header Content-Type = application/json), meaning its a Form URL encoded request (header Content-Type = application/x-www-form-urlencoded).",
      ).nullish(),
      "requestTimeoutInSeconds": z.number().int().describe(
        "Request timeout in seconds.",
      ).nullish(),
      "authorizationCode": z.string().meta({ sensitive: true }).describe(
        "The user's authorization code.",
      ).nullish(),
      "clientSecret": z.string().meta({ sensitive: true }).describe(
        "The Application (client) secret that the OAuth provider assigned to your app.",
      ).nullish(),
      "clientId": z.string().describe(
        "The Application (client) ID that the OAuth provider assigned to your app.",
      ).nullish(),
      "scope": z.string().describe(
        "The Application (client) Scope that the OAuth provider assigned to your app.",
      ).nullish(),
      "redirectUri": z.string().describe(
        "The Application redirect url that the user config in the OAuth provider.",
      ).nullish(),
      "grantType": z.string().describe(
        "The grant type, usually will be 'authorization code'.",
      ).nullish(),
      "tokenEndpointHeaders": z.record(z.string(), z.string().nullable())
        .describe("The token endpoint headers.").nullish(),
      "tokenEndpointQueryParameters": z.record(
        z.string(),
        z.string().nullable(),
      ).describe("The token endpoint query parameters.").nullish(),
      "authorizationEndpoint": z.string().describe(
        "The authorization endpoint.",
      ).nullish(),
      "authorizationEndpointHeaders": z.record(
        z.string(),
        z.string().nullable(),
      ).describe("The authorization endpoint headers.").nullish(),
      "authorizationEndpointQueryParameters": z.record(
        z.string(),
        z.string().nullable(),
      ).describe("The authorization endpoint query parameters.").nullish(),
      "isJwtBearerFlow": z.boolean().describe(
        "A value indicating whether it's a JWT flow.",
      ).nullish(),
      "accessTokenPrepend": z.string().describe(
        "Access token prepend. Default is 'Bearer'.",
      ).nullish(),
      "tenantId": z.string().describe("Oracle tenant ID").nullish(),
      "userId": z.string().describe("Oracle user ID").nullish(),
      "publicFingerprint": z.string().describe("Public Fingerprint").nullish(),
      "pemFile": z.string().describe("Content of the PRM file").nullish(),
      "isPostPayloadJson": z.boolean().nullable().describe(
        "Indicating whether API key is set in HTTP POST payload.",
      ).nullish(),
      "sessionTimeoutInMinutes": z.number().int().nullable().describe(
        "Session timeout in minutes.",
      ).nullish(),
      "sessionIdName": z.string().describe(
        "Session id attribute name from HTTP response header.",
      ).nullish(),
      "sessionLoginRequestUri": z.string().describe(
        "HTTP request URL to session service endpoint.",
      ).nullish(),
    }).describe("The a authentication model.").nullish(),
    "request": z.object({
      "apiEndpoint": z.string().describe("The API endpoint.").nullish(),
      "rateLimitQPS": z.number().int().nullable().describe(
        "The Rate limit queries per second for the request..",
      ).nullish(),
      "queryWindowInMin": z.number().int().nullable().describe(
        "The query window in minutes for the request.",
      ).nullish(),
      "httpMethod": z.string().describe(
        "The HTTP method, default value GET. Known values: GET, POST, PUT, DELETE.",
      ).nullish(),
      "queryTimeFormat": z.string().describe(
        "The query time format. A remote server can have a query to pull data from range 'start' to 'end'. This property indicate what is the expected time format the remote server know to parse.",
      ).nullish(),
      "retryCount": z.number().int().nullable().describe("The retry count.")
        .nullish(),
      "timeoutInSeconds": z.number().int().nullable().describe(
        "The timeout in seconds.",
      ).nullish(),
      "isPostPayloadJson": z.boolean().nullable().describe(
        "Flag to indicate if HTTP POST payload is in JSON format (vs form-urlencoded).",
      ).nullish(),
      "headers": z.record(z.string(), z.string().nullable()).describe(
        "The header for the request for the remote server.",
      ).nullish(),
      "queryParameters": z.record(z.string(), z.unknown().nullable()).describe(
        "The HTTP query parameters to RESTful API.",
      ).nullish(),
      "queryParametersTemplate": z.string().describe(
        "the query parameters template. Defines the query parameters template to use when passing query parameters in advanced scenarios.",
      ).nullish(),
      "startTimeAttributeName": z.string().describe(
        "The query parameter name which the remote server expect to start query. This property goes hand to hand with `endTimeAttributeName`.",
      ).nullish(),
      "endTimeAttributeName": z.string().describe(
        "The query parameter name which the remote server expect to end query. This property goes hand to hand with `startTimeAttributeName`",
      ).nullish(),
      "queryTimeIntervalAttributeName": z.string().describe(
        "The query parameter name which we need to send the server for query logs in time interval. Should be defined with `queryTimeIntervalPrepend` and `queryTimeIntervalDelimiter`",
      ).nullish(),
      "queryTimeIntervalPrepend": z.string().describe(
        "The string prepend to the value of the query parameter in `queryTimeIntervalAttributeName`.",
      ).nullish(),
      "queryTimeIntervalDelimiter": z.string().describe(
        "The delimiter string between 2 QueryTimeFormat in the query parameter `queryTimeIntervalAttributeName`.",
      ).nullish(),
      "projectId": z.string().describe("The GCP project id.").nullish(),
      "subscriptionNames": z.array(z.string()).describe(
        "The GCP pub/sub subscription names.",
      ).nullish(),
    }).describe("The request configuration.").nullish(),
    "dcrConfig": DCRConfigurationInput.describe("The DCR related properties.")
      .nullish(),
    "isActive": z.boolean().describe(
      "Indicates whether the connector is active or not.",
    ).nullish(),
    "dataType": z.string().describe("The Log Analytics table destination.")
      .nullish(),
    "response": CcpResponseConfigInput.describe("The response configuration.")
      .nullish(),
    "paging": RestApiPollerRequestPagingConfigInput.describe(
      "The paging configuration.",
    ).nullish(),
    "addOnAttributes": z.record(z.string(), z.string().nullable()).describe(
      "The add on attributes. The key name will become attribute name (a column) and the value will become the attribute value in the payload.",
    ).nullish(),
    "sourceType": z.string().describe(
      "The source type indicates which kind of data is relevant for this connector.",
    ).nullish(),
    "tipLookbackPeriod": z.string().nullable().describe(
      "The lookback period for the feed to be imported.",
    ).nullish(),
    "workspaceId": z.string().describe("The workspace id.").nullish(),
    "friendlyName": z.string().describe(
      "The friendly name for the TAXII server.",
    ).nullish(),
    "taxiiServer": z.string().describe("The API root for the TAXII server.")
      .nullish(),
    "collectionId": z.string().describe(
      "The collection id of the TAXII server.",
    ).nullish(),
    "userName": z.string().describe("The userName for the TAXII server.")
      .nullish(),
    "password": z.string().meta({ sensitive: true }).describe(
      "The password for the TAXII server.",
    ).nullish(),
    "taxiiLookbackPeriod": z.string().nullable().describe(
      "The lookback period for the TAXII server.",
    ).nullish(),
    "pollingFrequency": z.string().nullable().describe(
      "The polling frequency for the TAXII server.",
    ).nullish(),
    "connectorUiConfig": CodelessUiConnectorConfigPropertiesInput.describe(
      "Config to describe the instructions blade",
    ).nullish(),
    "pollingConfig": CodelessConnectorPollingConfigPropertiesInput.describe(
      "Config to describe the polling instructions",
    ).nullish(),
  }).describe(
    "AADIP (Azure Active Directory Identity Protection) data connector properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.SecurityInsights/dataConnectors. Registered at `@swamp/azure/securityinsights/data-connector`. */
export const model = {
  type: "@swamp/azure/securityinsights/data-connector",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.SecurityInsights/dataConnectors as last read from Azure",
      schema: DataConnector,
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
      description: "A data-connector found by list, named from its ARM ID",
      schema: DataConnector,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the data-connector, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a data connector.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the data-connector is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete the data connector.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List data-connector resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "connect": {
      description: "Connects a data connector.",
      arguments: z.object({
        "kindArg": z.string().describe(
          "The authentication kind used to poll the data Known values: Basic, OAuth2, APIKey.",
        ).nullish(),
        "apiKey": z.string().meta({ sensitive: true }).describe(
          "The API key of the audit server.",
        ).nullish(),
        "dataCollectionEndpoint": z.string().describe(
          "Used in v2 logs connector. Represents the data collection ingestion endpoint in log analytics.",
        ).nullish(),
        "dataCollectionRuleImmutableId": z.string().describe(
          "Used in v2 logs connector. The data collection rule immutable id, the rule defines the transformation and data destination.",
        ).nullish(),
        "outputStream": z.string().describe(
          "Used in v2 logs connector. The stream we are sending the data to, this is the name of the streamDeclarations defined in the DCR.",
        ).nullish(),
        "clientSecret": z.string().meta({ sensitive: true }).describe(
          "The client secret of the OAuth 2.0 application.",
        ).nullish(),
        "clientId": z.string().describe(
          "The client id of the OAuth 2.0 application.",
        ).nullish(),
        "authorizationCode": z.string().describe(
          "The authorization code used in OAuth 2.0 code flow to issue a token.",
        ).nullish(),
        "userName": z.string().describe(
          "The user name in the audit log server.",
        ).nullish(),
        "password": z.string().meta({ sensitive: true }).describe(
          "The user password in the audit log server.",
        ).nullish(),
        "requestConfigUserInputValues": z.array(z.unknown()).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["connect"], "connect", args, true),
    },
    "disconnect": {
      description: "Disconnect a data connector.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["disconnect"],
          "disconnect",
          args,
          true,
        ),
    },
  },
};
