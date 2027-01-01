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

// Auto-generated extension model for @swamp/azure/apimanagement/service-portalconfig
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ApiManagement/service/portalconfigs.
 *
 * The developer portal configuration contract.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/portalconfigs/{portalConfigId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/portalconfigs/{portalConfigId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/portalconfigs/{portalConfigId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "list:listByService": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/portalconfigs",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ApiManagement",
    "resourceType": "service/portalconfigs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/portalconfigs/{portalConfigId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serviceName": "serviceName",
      "portalConfigId": "name",
    },
    "knownApiVersions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-09-01-preview",
        null,
      ],
      [
        "properties",
        "2022-08-01",
        null,
      ],
      [
        "properties.enableBasicAuth",
        "2022-08-01",
        null,
      ],
      [
        "properties.signin",
        "2022-08-01",
        null,
      ],
      [
        "properties.signin.require",
        "2022-08-01",
        null,
      ],
      [
        "properties.signup",
        "2022-08-01",
        null,
      ],
      [
        "properties.signup.termsOfService",
        "2022-08-01",
        null,
      ],
      [
        "properties.signup.termsOfService.text",
        "2022-08-01",
        null,
      ],
      [
        "properties.signup.termsOfService.requireConsent",
        "2022-08-01",
        null,
      ],
      [
        "properties.delegation",
        "2022-08-01",
        null,
      ],
      [
        "properties.delegation.delegateRegistration",
        "2022-08-01",
        null,
      ],
      [
        "properties.delegation.delegateSubscription",
        "2022-08-01",
        null,
      ],
      [
        "properties.delegation.delegationUrl",
        "2022-08-01",
        null,
      ],
      [
        "properties.delegation.validationKey",
        "2022-08-01",
        null,
      ],
      [
        "properties.cors",
        "2022-08-01",
        null,
      ],
      [
        "properties.cors.allowedOrigins",
        "2022-08-01",
        null,
      ],
      [
        "properties.csp",
        "2022-08-01",
        null,
      ],
      [
        "properties.csp.mode",
        "2022-08-01",
        null,
      ],
      [
        "properties.csp.reportUri",
        "2022-08-01",
        null,
      ],
      [
        "properties.csp.allowedSources",
        "2022-08-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const PortalConfigPropertiesSigninInput = z.object({
  "require": z.boolean().describe(
    "Redirect anonymous users to the sign-in page.",
  ).nullish(),
});

const PortalConfigTermsOfServicePropertiesInput = z.object({
  "text": z.string().describe("A terms of service text.").nullish(),
  "requireConsent": z.boolean().describe(
    "Ask user for consent to the terms of service.",
  ).nullish(),
});

const PortalConfigPropertiesSignupInput = z.object({
  "termsOfService": PortalConfigTermsOfServicePropertiesInput.describe(
    "Terms of service settings.",
  ).nullish(),
});

const PortalConfigDelegationPropertiesInput = z.object({
  "delegateRegistration": z.boolean().describe(
    "Enable or disable delegation for user registration.",
  ).nullish(),
  "delegateSubscription": z.boolean().describe(
    "Enable or disable delegation for product subscriptions.",
  ).nullish(),
  "delegationUrl": z.string().describe("A delegation endpoint URL.").nullish(),
  "validationKey": z.string().meta({ sensitive: true }).describe(
    "A base64-encoded validation key to ensure requests originate from Azure API Management service.",
  ).nullish(),
});

const PortalConfigCorsPropertiesInput = z.object({
  "allowedOrigins": z.array(z.string()).describe(
    "Allowed origins, e.g. `https://trusted.com`.",
  ).nullish(),
});

const PortalConfigCspPropertiesInput = z.object({
  "mode": z.string().describe(
    "The mode of the developer portal Content Security Policy (CSP). Known values: enabled, disabled, reportOnly.",
  ).nullish(),
  "reportUri": z.array(z.string()).describe(
    "The URLs used by the browser to report CSP violations.",
  ).nullish(),
  "allowedSources": z.array(z.string()).describe(
    "Allowed sources, e.g. `*.trusted.com`, `trusted.com`, `https://`.",
  ).nullish(),
});

const PortalConfigPropertiesInput = z.object({
  "enableBasicAuth": z.boolean().describe(
    "Enable or disable Basic authentication method.",
  ).nullish(),
  "signin": PortalConfigPropertiesSigninInput.nullish(),
  "signup": PortalConfigPropertiesSignupInput.nullish(),
  "delegation": PortalConfigDelegationPropertiesInput.describe(
    "The developer portal delegation settings.",
  ).nullish(),
  "cors": PortalConfigCorsPropertiesInput.describe(
    "The developer portal Cross-Origin Resource Sharing (CORS) settings.",
  ).nullish(),
  "csp": PortalConfigCspPropertiesInput.describe(
    "The developer portal Content Security Policy (CSP) settings.",
  ).nullish(),
});

const PortalConfigPropertiesSigninCreate: z.ZodType = z.object({
  "require": z.boolean().nullish(),
});

const PortalConfigTermsOfServicePropertiesCreate: z.ZodType = z.object({
  "text": z.string().nullish(),
  "requireConsent": z.boolean().nullish(),
});

const PortalConfigPropertiesSignupCreate: z.ZodType = z.object({
  "termsOfService": PortalConfigTermsOfServicePropertiesCreate.nullish(),
});

const PortalConfigDelegationPropertiesCreate: z.ZodType = z.object({
  "delegateRegistration": z.boolean().nullish(),
  "delegateSubscription": z.boolean().nullish(),
  "delegationUrl": z.string().nullish(),
  "validationKey": z.string().nullish(),
});

const PortalConfigCorsPropertiesCreate: z.ZodType = z.object({
  "allowedOrigins": z.array(z.string()).nullish(),
});

const PortalConfigCspPropertiesCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "reportUri": z.array(z.string()).nullish(),
  "allowedSources": z.array(z.string()).nullish(),
});

const PortalConfigPropertiesCreate: z.ZodType = z.object({
  "enableBasicAuth": z.boolean().nullish(),
  "signin": PortalConfigPropertiesSigninCreate.nullish(),
  "signup": PortalConfigPropertiesSignupCreate.nullish(),
  "delegation": PortalConfigDelegationPropertiesCreate.nullish(),
  "cors": PortalConfigCorsPropertiesCreate.nullish(),
  "csp": PortalConfigCspPropertiesCreate.nullish(),
});

const PortalConfigPropertiesSigninUpdate: z.ZodType = z.object({
  "require": z.boolean().nullish(),
});

const PortalConfigTermsOfServicePropertiesUpdate: z.ZodType = z.object({
  "text": z.string().nullish(),
  "requireConsent": z.boolean().nullish(),
});

const PortalConfigPropertiesSignupUpdate: z.ZodType = z.object({
  "termsOfService": PortalConfigTermsOfServicePropertiesUpdate.nullish(),
});

const PortalConfigDelegationPropertiesUpdate: z.ZodType = z.object({
  "delegateRegistration": z.boolean().nullish(),
  "delegateSubscription": z.boolean().nullish(),
  "delegationUrl": z.string().nullish(),
  "validationKey": z.string().nullish(),
});

const PortalConfigCorsPropertiesUpdate: z.ZodType = z.object({
  "allowedOrigins": z.array(z.string()).nullish(),
});

const PortalConfigCspPropertiesUpdate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "reportUri": z.array(z.string()).nullish(),
  "allowedSources": z.array(z.string()).nullish(),
});

const PortalConfigPropertiesUpdate: z.ZodType = z.object({
  "enableBasicAuth": z.boolean().nullish(),
  "signin": PortalConfigPropertiesSigninUpdate.nullish(),
  "signup": PortalConfigPropertiesSignupUpdate.nullish(),
  "delegation": PortalConfigDelegationPropertiesUpdate.nullish(),
  "cors": PortalConfigCorsPropertiesUpdate.nullish(),
  "csp": PortalConfigCspPropertiesUpdate.nullish(),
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

const PortalConfigPropertiesSignin = z.looseObject({
  "require": z.boolean().describe(
    "Redirect anonymous users to the sign-in page.",
  ).nullish(),
});

const PortalConfigTermsOfServiceProperties = z.looseObject({
  "text": z.string().describe("A terms of service text.").nullish(),
  "requireConsent": z.boolean().describe(
    "Ask user for consent to the terms of service.",
  ).nullish(),
});

const PortalConfigPropertiesSignup = z.looseObject({
  "termsOfService": PortalConfigTermsOfServiceProperties.describe(
    "Terms of service settings.",
  ).nullish(),
});

const PortalConfigDelegationProperties = z.looseObject({
  "delegateRegistration": z.boolean().describe(
    "Enable or disable delegation for user registration.",
  ).nullish(),
  "delegateSubscription": z.boolean().describe(
    "Enable or disable delegation for product subscriptions.",
  ).nullish(),
  "delegationUrl": z.string().describe("A delegation endpoint URL.").nullish(),
  "validationKey": z.string().meta({ sensitive: true }).describe(
    "A base64-encoded validation key to ensure requests originate from Azure API Management service.",
  ).nullish(),
});

const PortalConfigCorsProperties = z.looseObject({
  "allowedOrigins": z.array(z.string()).describe(
    "Allowed origins, e.g. `https://trusted.com`.",
  ).nullish(),
});

const PortalConfigCspProperties = z.looseObject({
  "mode": z.string().describe(
    "The mode of the developer portal Content Security Policy (CSP).",
  ).nullish(),
  "reportUri": z.array(z.string()).describe(
    "The URLs used by the browser to report CSP violations.",
  ).nullish(),
  "allowedSources": z.array(z.string()).describe(
    "Allowed sources, e.g. `*.trusted.com`, `trusted.com`, `https://`.",
  ).nullish(),
});

const PortalConfigProperties = z.looseObject({
  "enableBasicAuth": z.boolean().describe(
    "Enable or disable Basic authentication method.",
  ).nullish(),
  "signin": PortalConfigPropertiesSignin.nullish(),
  "signup": PortalConfigPropertiesSignup.nullish(),
  "delegation": PortalConfigDelegationProperties.describe(
    "The developer portal delegation settings.",
  ).nullish(),
  "cors": PortalConfigCorsProperties.describe(
    "The developer portal Cross-Origin Resource Sharing (CORS) settings.",
  ).nullish(),
  "csp": PortalConfigCspProperties.describe(
    "The developer portal Content Security Policy (CSP) settings.",
  ).nullish(),
});

const PortalConfigContract = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Portal configuration identifier.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PortalConfigProperties.describe(
    "The developer portal configuration contract properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": PortalConfigPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": PortalConfigPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = [];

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
  "serviceName": z.string().describe("Path parameter serviceName.").optional(),
  "name": z.string().describe(
    "Name of the service-portalconfig (path parameter portalConfigId).",
  ).optional(),
  "properties": PortalConfigPropertiesInput.describe(
    "The developer portal configuration contract properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ApiManagement/service/portalconfigs. Registered at `@swamp/azure/apimanagement/service-portalconfig`. */
export const model = {
  type: "@swamp/azure/apimanagement/service-portalconfig",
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
        "Microsoft.ApiManagement/service/portalconfigs as last read from Azure",
      schema: PortalConfigContract,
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
        "A service-portalconfig found by list, named from its ARM ID",
      schema: PortalConfigContract,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the service-portalconfig, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "ETag of the Entity. ETag should match the current entity state from the header response of the GET request or it should be * for unconditional update.",
        ),
      }),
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
      description: "Get the developer portal configuration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the service-portalconfig is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update the developer portal configuration.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "ETag of the Entity. ETag should match the current entity state from the header response of the GET request or it should be * for unconditional update.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    list: {
      description:
        "List service-portalconfig resources; each is stored as an item named from its ARM ID. Operations: listByService.",
      arguments: z.object({
        listOperation: z.enum(["listByService"]).default("listByService")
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
