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

// Auto-generated extension model for @swamp/azure/insights/webtest
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Insights/webtests.
 *
 * Get a specific Application Insights web test definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/webtests/{webTestName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-06-15",
      "2020-10-05-preview",
      "2018-05-01-preview",
      "2015-05-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/webtests/{webTestName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-06-15",
      "2020-10-05-preview",
      "2018-05-01-preview",
      "2015-05-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/webtests/{webTestName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-06-15",
      "2020-10-05-preview",
      "2018-05-01-preview",
      "2015-05-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/webtests/{webTestName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2022-06-15",
      "2020-10-05-preview",
      "2018-05-01-preview",
      "2015-05-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/webtests",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-06-15",
      "2020-10-05-preview",
      "2018-05-01-preview",
      "2015-05-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Insights/webtests",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-06-15",
      "2020-10-05-preview",
      "2018-05-01-preview",
      "2015-05-01",
    ],
  },
  "getTestResultFile": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/microsoft.insights/webtests/{webTestName}/getTestResultFile",
    "lro": false,
    "query": [
      {
        "arg": "geoLocationId",
        "wire": "geoLocationId",
      },
      {
        "arg": "timeStamp",
        "wire": "timeStamp",
      },
      {
        "arg": "downloadAs",
        "wire": "downloadAs",
      },
      {
        "arg": "testSuccessfulCriteria",
        "wire": "testSuccessfulCriteria",
      },
      {
        "arg": "continuationToken",
        "wire": "continuationToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-02-10-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Insights",
    "resourceType": "webtests",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/webtests/{webTestName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "webTestName": "name",
    },
    "knownApiVersions": [
      "2022-06-15",
      "2020-10-05-preview",
      "2018-05-01-preview",
      "2015-05-01",
    ],
    "fieldVersions": [
      [
        "properties.Request",
        "2022-06-15",
        null,
      ],
      [
        "properties.Request.RequestUrl",
        "2022-06-15",
        null,
      ],
      [
        "properties.Request.Headers",
        "2022-06-15",
        null,
      ],
      [
        "properties.Request.Headers[].key",
        "2022-06-15",
        null,
      ],
      [
        "properties.Request.Headers[].value",
        "2022-06-15",
        null,
      ],
      [
        "properties.Request.HttpVerb",
        "2022-06-15",
        null,
      ],
      [
        "properties.Request.RequestBody",
        "2022-06-15",
        null,
      ],
      [
        "properties.Request.ParseDependentRequests",
        "2022-06-15",
        null,
      ],
      [
        "properties.Request.FollowRedirects",
        "2022-06-15",
        null,
      ],
      [
        "properties.ValidationRules",
        "2022-06-15",
        null,
      ],
      [
        "properties.ValidationRules.ContentValidation",
        "2022-06-15",
        null,
      ],
      [
        "properties.ValidationRules.ContentValidation.ContentMatch",
        "2022-06-15",
        null,
      ],
      [
        "properties.ValidationRules.ContentValidation.IgnoreCase",
        "2022-06-15",
        null,
      ],
      [
        "properties.ValidationRules.ContentValidation.PassIfTextFound",
        "2022-06-15",
        null,
      ],
      [
        "properties.ValidationRules.SSLCheck",
        "2022-06-15",
        null,
      ],
      [
        "properties.ValidationRules.SSLCertRemainingLifetimeCheck",
        "2022-06-15",
        null,
      ],
      [
        "properties.ValidationRules.ExpectedHttpStatusCode",
        "2022-06-15",
        null,
      ],
      [
        "properties.ValidationRules.IgnoreHttpStatusCode",
        "2022-06-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const WebTestGeolocationInput = z.object({
  "Id": z.string().describe("Location ID for the WebTest to run from.")
    .nullish(),
});

const WebTestPropertiesConfigurationInput = z.object({
  "WebTest": z.string().describe(
    "The XML specification of a WebTest to run against an application.",
  ).nullish(),
});

const HeaderFieldInput = z.object({
  "key": z.string().describe("The name of the header.").nullish(),
  "value": z.string().describe("The value of the header.").nullish(),
});

const WebTestPropertiesRequestInput = z.object({
  "RequestUrl": z.string().describe("Url location to test.").nullish(),
  "Headers": z.array(HeaderFieldInput).describe(
    "List of headers and their values to add to the WebTest call.",
  ).nullish(),
  "HttpVerb": z.string().describe("Http verb to use for this web test.")
    .nullish(),
  "RequestBody": z.string().describe(
    "Base64 encoded string body to send with this web test.",
  ).nullish(),
  "ParseDependentRequests": z.boolean().describe(
    "Parse Dependent request for this WebTest.",
  ).nullish(),
  "FollowRedirects": z.boolean().describe("Follow redirects for this web test.")
    .nullish(),
});

const WebTestPropertiesValidationRulesContentValidationInput = z.object({
  "ContentMatch": z.string().describe(
    "Content to look for in the return of the WebTest.  Must not be null or empty.",
  ).nullish(),
  "IgnoreCase": z.boolean().describe(
    "When set, this value makes the ContentMatch validation case insensitive.",
  ).nullish(),
  "PassIfTextFound": z.boolean().describe(
    "When true, validation will pass if there is a match for the ContentMatch string.  If false, validation will fail if there is a match",
  ).nullish(),
});

const WebTestPropertiesValidationRulesInput = z.object({
  "ContentValidation": WebTestPropertiesValidationRulesContentValidationInput
    .describe("The collection of content validation properties").nullish(),
  "SSLCheck": z.boolean().describe(
    "Checks to see if the SSL cert is still valid.",
  ).nullish(),
  "SSLCertRemainingLifetimeCheck": z.number().int().describe(
    "A number of days to check still remain before the the existing SSL cert expires.  Value must be positive and the SSLCheck must be set to true.",
  ).nullish(),
  "ExpectedHttpStatusCode": z.number().int().describe(
    "Validate that the WebTest returns the http status code provided.",
  ).nullish(),
  "IgnoreHttpStatusCode": z.boolean().describe(
    "When set, validation will ignore the status code.",
  ).nullish(),
});

const WebTestPropertiesInput = z.object({
  "SyntheticMonitorId": z.string().describe(
    "Unique ID of this WebTest. This is typically the same value as the Name field.",
  ),
  "Name": z.string().describe("User defined name if this WebTest."),
  "Description": z.string().describe(
    "User defined description for this WebTest.",
  ).nullish(),
  "Enabled": z.boolean().describe("Is the test actively being monitored.")
    .nullish(),
  "Frequency": z.number().int().describe(
    "Interval in seconds between test runs for this WebTest. Default value is 300.",
  ).nullish(),
  "Timeout": z.number().int().describe(
    "Seconds until this WebTest will timeout and fail. Default value is 30.",
  ).nullish(),
  "Kind": z.enum(["ping", "multistep", "standard"]).describe(
    "The kind of web test this is, valid choices are ping, multistep and standard.",
  ),
  "RetryEnabled": z.boolean().describe(
    "Allow for retries should this WebTest fail.",
  ).nullish(),
  "Locations": z.array(WebTestGeolocationInput).describe(
    "A list of where to physically run the tests from to give global coverage for accessibility of your application.",
  ),
  "Configuration": WebTestPropertiesConfigurationInput.describe(
    "An XML configuration specification for a WebTest.",
  ).nullish(),
  "Request": WebTestPropertiesRequestInput.describe(
    "The collection of request properties",
  ).nullish(),
  "ValidationRules": WebTestPropertiesValidationRulesInput.describe(
    "The collection of validation rule properties",
  ).nullish(),
});

const WebTestGeolocationCreate: z.ZodType = z.object({
  "Id": z.string().nullish(),
});

const WebTestPropertiesConfigurationCreate: z.ZodType = z.object({
  "WebTest": z.string().nullish(),
});

const HeaderFieldCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const WebTestPropertiesRequestCreate: z.ZodType = z.object({
  "RequestUrl": z.string().nullish(),
  "Headers": z.array(HeaderFieldCreate).nullish(),
  "HttpVerb": z.string().nullish(),
  "RequestBody": z.string().nullish(),
  "ParseDependentRequests": z.boolean().nullish(),
  "FollowRedirects": z.boolean().nullish(),
});

const WebTestPropertiesValidationRulesContentValidationCreate: z.ZodType = z
  .object({
    "ContentMatch": z.string().nullish(),
    "IgnoreCase": z.boolean().nullish(),
    "PassIfTextFound": z.boolean().nullish(),
  });

const WebTestPropertiesValidationRulesCreate: z.ZodType = z.object({
  "ContentValidation": WebTestPropertiesValidationRulesContentValidationCreate
    .nullish(),
  "SSLCheck": z.boolean().nullish(),
  "SSLCertRemainingLifetimeCheck": z.number().int().nullish(),
  "ExpectedHttpStatusCode": z.number().int().nullish(),
  "IgnoreHttpStatusCode": z.boolean().nullish(),
});

const WebTestPropertiesCreate: z.ZodType = z.object({
  "SyntheticMonitorId": z.string().nullish(),
  "Name": z.string().nullish(),
  "Description": z.string().nullish(),
  "Enabled": z.boolean().nullish(),
  "Frequency": z.number().int().nullish(),
  "Timeout": z.number().int().nullish(),
  "Kind": z.string().nullish(),
  "RetryEnabled": z.boolean().nullish(),
  "Locations": z.array(WebTestGeolocationCreate).nullish(),
  "Configuration": WebTestPropertiesConfigurationCreate.nullish(),
  "Request": WebTestPropertiesRequestCreate.nullish(),
  "ValidationRules": WebTestPropertiesValidationRulesCreate.nullish(),
});

const WebTestGeolocation = z.looseObject({
  "Id": z.string().describe("Location ID for the WebTest to run from.")
    .nullish(),
});

const WebTestPropertiesConfiguration = z.looseObject({
  "WebTest": z.string().describe(
    "The XML specification of a WebTest to run against an application.",
  ).nullish(),
});

const HeaderField = z.looseObject({
  "key": z.string().describe("The name of the header.").nullish(),
  "value": z.string().describe("The value of the header.").nullish(),
});

const WebTestPropertiesRequest = z.looseObject({
  "RequestUrl": z.string().describe("Url location to test.").nullish(),
  "Headers": z.array(HeaderField).describe(
    "List of headers and their values to add to the WebTest call.",
  ).nullish(),
  "HttpVerb": z.string().describe("Http verb to use for this web test.")
    .nullish(),
  "RequestBody": z.string().describe(
    "Base64 encoded string body to send with this web test.",
  ).nullish(),
  "ParseDependentRequests": z.boolean().describe(
    "Parse Dependent request for this WebTest.",
  ).nullish(),
  "FollowRedirects": z.boolean().describe("Follow redirects for this web test.")
    .nullish(),
});

const WebTestPropertiesValidationRulesContentValidation = z.looseObject({
  "ContentMatch": z.string().describe(
    "Content to look for in the return of the WebTest.  Must not be null or empty.",
  ).nullish(),
  "IgnoreCase": z.boolean().describe(
    "When set, this value makes the ContentMatch validation case insensitive.",
  ).nullish(),
  "PassIfTextFound": z.boolean().describe(
    "When true, validation will pass if there is a match for the ContentMatch string.  If false, validation will fail if there is a match",
  ).nullish(),
});

const WebTestPropertiesValidationRules = z.looseObject({
  "ContentValidation": WebTestPropertiesValidationRulesContentValidation
    .describe("The collection of content validation properties").nullish(),
  "SSLCheck": z.boolean().describe(
    "Checks to see if the SSL cert is still valid.",
  ).nullish(),
  "SSLCertRemainingLifetimeCheck": z.number().int().describe(
    "A number of days to check still remain before the the existing SSL cert expires.  Value must be positive and the SSLCheck must be set to true.",
  ).nullish(),
  "ExpectedHttpStatusCode": z.number().int().describe(
    "Validate that the WebTest returns the http status code provided.",
  ).nullish(),
  "IgnoreHttpStatusCode": z.boolean().describe(
    "When set, validation will ignore the status code.",
  ).nullish(),
});

const WebTestProperties = z.looseObject({
  "SyntheticMonitorId": z.string().describe(
    "Unique ID of this WebTest. This is typically the same value as the Name field.",
  ).nullish(),
  "Name": z.string().describe("User defined name if this WebTest.").nullish(),
  "Description": z.string().describe(
    "User defined description for this WebTest.",
  ).nullish(),
  "Enabled": z.boolean().describe("Is the test actively being monitored.")
    .nullish(),
  "Frequency": z.number().int().describe(
    "Interval in seconds between test runs for this WebTest. Default value is 300.",
  ).nullish(),
  "Timeout": z.number().int().describe(
    "Seconds until this WebTest will timeout and fail. Default value is 30.",
  ).nullish(),
  "Kind": z.string().describe(
    "The kind of web test this is, valid choices are ping, multistep and standard.",
  ).nullish(),
  "RetryEnabled": z.boolean().describe(
    "Allow for retries should this WebTest fail.",
  ).nullish(),
  "Locations": z.array(WebTestGeolocation).describe(
    "A list of where to physically run the tests from to give global coverage for accessibility of your application.",
  ).nullish(),
  "Configuration": WebTestPropertiesConfiguration.describe(
    "An XML configuration specification for a WebTest.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Current state of this component, whether or not is has been provisioned within the resource group it is defined. Users cannot change this value but are able to read from it. Values will include Succeeded, Deploying, Canceled, and Failed.",
  ).nullish(),
  "Request": WebTestPropertiesRequest.describe(
    "The collection of request properties",
  ).nullish(),
  "ValidationRules": WebTestPropertiesValidationRules.describe(
    "The collection of validation rule properties",
  ).nullish(),
});

const WebTest = z.looseObject({
  "id": z.string().describe("Azure resource Id").nullish(),
  "name": z.string().describe("Azure resource name").nullish(),
  "type": z.string().describe("Azure resource type").nullish(),
  "location": z.string().describe("Resource location").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "kind": z.string().describe(
    "The kind of WebTest that this web test watches. Choices are ping, multistep and standard.",
  ).nullish(),
  "properties": WebTestProperties.describe(
    "Metadata describing a web test for an Azure resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "kind": z.string().nullish(),
  "properties": WebTestPropertiesCreate.nullish(),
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
    "Name of the webtest (path parameter webTestName).",
  ).optional(),
  "location": z.string().describe(
    "Resource location Set at create; cannot change.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "kind": z.enum(["ping", "multistep", "standard"]).describe(
    "The kind of WebTest that this web test watches. Choices are ping, multistep and standard.",
  ).nullish(),
  "properties": WebTestPropertiesInput.describe(
    "Metadata describing a web test for an Azure resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Insights/webtests. Registered at `@swamp/azure/insights/webtest`. */
export const model = {
  type: "@swamp/azure/insights/webtest",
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
      description: "Microsoft.Insights/webtests as last read from Azure",
      schema: WebTest,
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
      description: "A webtest found by list, named from its ARM ID",
      schema: WebTest,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the webtest, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a specific Application Insights web test definition.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the webtest is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates the tags associated with an Application Insights web test.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes an Application Insights web test.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List webtest resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
        )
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
    "getTestResultFile": {
      description: "Returns a file test result for the matching test",
      arguments: z.object({
        "geoLocationId": z.string().describe(
          "The location ID where the webtest was physically run.",
        ),
        "timeStamp": z.number().int().describe(
          "The posix (epoch) time stamp for the webtest result.",
        ),
        "downloadAs": z.string().describe(
          "The format to use when returning the webtest result. Known values: WebTestResult, Json.",
        ),
        "testSuccessfulCriteria": z.boolean().describe(
          "The success state criteria for the webtest result.",
        ).optional(),
        "continuationToken": z.string().describe("The continuation token.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getTestResultFile"],
          "getTestResultFile",
          args,
          false,
        ),
    },
  },
};
