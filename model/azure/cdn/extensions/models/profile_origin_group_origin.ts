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

// Auto-generated extension model for @swamp/azure/cdn/profile-origin-group-origin
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Cdn/profiles/originGroups/origins.
 *
 * Azure Front Door origin is the source of the content being delivered via Azure Front Door. When the edge nodes represented by an endpoint do not have the requested content cached, they attempt to fetch it from one or more of the configured origins.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/originGroups/{originGroupName}/origins/{originName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/originGroups/{originGroupName}/origins/{originName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/originGroups/{originGroupName}/origins/{originName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/originGroups/{originGroupName}/origins/{originName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
  },
  "list:listByOriginGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/originGroups/{originGroupName}/origins",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Cdn",
    "resourceType": "profiles/originGroups/origins",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/originGroups/{originGroupName}/origins/{originName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "profileName": "profileName",
      "originGroupName": "originGroupName",
      "originName": "name",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-06-01",
        null,
      ],
      [
        "properties.originCapacityResource",
        "2025-12-01",
        "2025-12-01",
      ],
      [
        "properties.originCapacityResource.enabled",
        "2025-06-01",
        null,
      ],
      [
        "properties.originCapacityResource.region",
        "2025-06-01",
        null,
      ],
      [
        "properties.originCapacityResource.originRequestRateThreshold",
        "2025-06-01",
        null,
      ],
      [
        "properties.originCapacityResource.originIngressRateThreshold",
        "2025-06-01",
        null,
      ],
      [
        "properties.enforceCertificateNameCheck",
        "2021-06-01",
        null,
      ],
      [
        "properties.certificateNameCheckValidationMode",
        "2026-07-01",
        null,
      ],
      [
        "properties.customCertificateSubjects",
        "2026-07-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ResourceReferenceInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
});

const SharedPrivateLinkResourcePropertiesInput = z.object({
  "privateLink": ResourceReferenceInput.describe(
    "The resource id of the resource the shared private link resource is for.",
  ).nullish(),
  "privateLinkLocation": z.string().describe(
    "The location of the shared private link resource",
  ).nullish(),
  "groupId": z.string().describe(
    "The group id from the provider of resource the shared private link resource is for.",
  ).nullish(),
  "requestMessage": z.string().describe(
    "The request message for requesting approval of the shared private link resource.",
  ).nullish(),
  "status": z.enum([
    "Pending",
    "Approved",
    "Rejected",
    "Disconnected",
    "Timeout",
  ]).describe(
    "Status of the shared private link resource. Can be Pending, Approved, Rejected, Disconnected, or Timeout.",
  ).nullish(),
});

const OriginCapacityResourcePropertiesInput = z.object({
  "enabled": z.string().describe(
    "Whether to enable origin capacity for a specific origin Known values: Enabled, Disabled.",
  ).nullish(),
  "region": z.string().describe(
    "The nearest origin capacity pop region for an origin",
  ).nullish(),
  "originRequestRateThreshold": z.number().int().describe(
    "The request rate limit threshold for an origin per minute",
  ).nullish(),
  "originIngressRateThreshold": z.number().int().describe(
    "The ingress rate limit threshold for an origin per minute in bytes",
  ).nullish(),
});

const AFDOriginPropertiesInput = z.object({
  "azureOrigin": ResourceReferenceInput.describe(
    "Resource reference to the Azure origin resource.",
  ).nullish(),
  "hostName": z.string().describe(
    "The address of the origin. Domain names, IPv4 addresses, and IPv6 addresses are supported.This should be unique across all origins in an endpoint.",
  ).nullish(),
  "httpPort": z.number().int().describe(
    "The value of the HTTP port. Must be between 1 and 65535.",
  ).nullish(),
  "httpsPort": z.number().int().describe(
    "The value of the HTTPS port. Must be between 1 and 65535.",
  ).nullish(),
  "originHostHeader": z.string().describe(
    "The host header value sent to the origin with each request. If you leave this blank, the request hostname determines this value. Azure Front Door origins, such as Web Apps, Blob Storage, and Cloud Services require this host header value to match the origin hostname by default. This overrides the host header defined at Endpoint",
  ).nullish(),
  "priority": z.number().int().describe(
    "Priority of origin in given origin group for load balancing. Higher priorities will not be used for load balancing if any lower priority origin is healthy.Must be between 1 and 5",
  ).nullish(),
  "weight": z.number().int().describe(
    "Weight of the origin in given origin group for load balancing. Must be between 1 and 1000",
  ).nullish(),
  "sharedPrivateLinkResource": SharedPrivateLinkResourcePropertiesInput
    .describe("The properties of the private link resource for private origin.")
    .nullish(),
  "originCapacityResource": OriginCapacityResourcePropertiesInput.describe(
    "Origin capacity settings for an origin",
  ).nullish(),
  "enabledState": z.string().describe(
    "Whether to enable health probes to be made against backends defined under backendPools. Health probes can only be disabled if there is a single enabled backend in single enabled backend pool. Known values: Enabled, Disabled.",
  ).nullish(),
  "enforceCertificateNameCheck": z.boolean().describe(
    "Whether to enable certificate name check at origin level",
  ).nullish(),
  "certificateNameCheckValidationMode": z.string().describe(
    "The validation mode for certificate name check. Only applicable when enforceCertificateNameCheck is true. Known values: OriginHostname, CustomCertificateSubject, IncomingHostHeader.",
  ).nullish(),
  "customCertificateSubjects": z.array(z.string()).describe(
    "The list of custom certificate subjects to validate against. Only applicable when certificateNameCheckValidationMode is 'CustomCertificateSubject'. Must contain 1 or 2 entries.",
  ).nullish(),
});

const ResourceReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const SharedPrivateLinkResourcePropertiesCreate: z.ZodType = z.object({
  "privateLink": ResourceReferenceCreate.nullish(),
  "privateLinkLocation": z.string().nullish(),
  "groupId": z.string().nullish(),
  "requestMessage": z.string().nullish(),
  "status": z.string().nullish(),
});

const OriginCapacityResourcePropertiesCreate: z.ZodType = z.object({
  "enabled": z.string().nullish(),
  "region": z.string().nullish(),
  "originRequestRateThreshold": z.number().int().nullish(),
  "originIngressRateThreshold": z.number().int().nullish(),
});

const AFDOriginPropertiesCreate: z.ZodType = z.object({
  "azureOrigin": ResourceReferenceCreate.nullish(),
  "hostName": z.string().nullish(),
  "httpPort": z.number().int().nullish(),
  "httpsPort": z.number().int().nullish(),
  "originHostHeader": z.string().nullish(),
  "priority": z.number().int().nullish(),
  "weight": z.number().int().nullish(),
  "sharedPrivateLinkResource": SharedPrivateLinkResourcePropertiesCreate
    .nullish(),
  "originCapacityResource": OriginCapacityResourcePropertiesCreate.nullish(),
  "enabledState": z.string().nullish(),
  "enforceCertificateNameCheck": z.boolean().nullish(),
  "certificateNameCheckValidationMode": z.string().nullish(),
  "customCertificateSubjects": z.array(z.string()).nullish(),
});

const ResourceReferenceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const SharedPrivateLinkResourcePropertiesUpdate: z.ZodType = z.object({
  "privateLink": ResourceReferenceUpdate.nullish(),
  "privateLinkLocation": z.string().nullish(),
  "groupId": z.string().nullish(),
  "requestMessage": z.string().nullish(),
  "status": z.string().nullish(),
});

const OriginCapacityResourcePropertiesUpdate: z.ZodType = z.object({
  "enabled": z.string().nullish(),
  "region": z.string().nullish(),
  "originRequestRateThreshold": z.number().int().nullish(),
  "originIngressRateThreshold": z.number().int().nullish(),
});

const AFDOriginUpdatePropertiesParametersUpdate: z.ZodType = z.object({
  "azureOrigin": ResourceReferenceUpdate.nullish(),
  "hostName": z.string().nullish(),
  "httpPort": z.number().int().nullish(),
  "httpsPort": z.number().int().nullish(),
  "originHostHeader": z.string().nullish(),
  "priority": z.number().int().nullish(),
  "weight": z.number().int().nullish(),
  "sharedPrivateLinkResource": SharedPrivateLinkResourcePropertiesUpdate
    .nullish(),
  "originCapacityResource": OriginCapacityResourcePropertiesUpdate.nullish(),
  "enabledState": z.string().nullish(),
  "enforceCertificateNameCheck": z.boolean().nullish(),
  "certificateNameCheckValidationMode": z.string().nullish(),
  "customCertificateSubjects": z.array(z.string()).nullish(),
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

const ResourceReference = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
});

const SharedPrivateLinkResourceProperties = z.looseObject({
  "privateLink": ResourceReference.describe(
    "The resource id of the resource the shared private link resource is for.",
  ).nullish(),
  "privateLinkLocation": z.string().describe(
    "The location of the shared private link resource",
  ).nullish(),
  "groupId": z.string().describe(
    "The group id from the provider of resource the shared private link resource is for.",
  ).nullish(),
  "requestMessage": z.string().describe(
    "The request message for requesting approval of the shared private link resource.",
  ).nullish(),
  "status": z.string().describe(
    "Status of the shared private link resource. Can be Pending, Approved, Rejected, Disconnected, or Timeout.",
  ).nullish(),
});

const OriginCapacityResourceProperties = z.looseObject({
  "enabled": z.string().describe(
    "Whether to enable origin capacity for a specific origin",
  ).nullish(),
  "region": z.string().describe(
    "The nearest origin capacity pop region for an origin",
  ).nullish(),
  "originRequestRateThreshold": z.number().int().describe(
    "The request rate limit threshold for an origin per minute",
  ).nullish(),
  "originIngressRateThreshold": z.number().int().describe(
    "The ingress rate limit threshold for an origin per minute in bytes",
  ).nullish(),
});

const AFDOriginProperties = z.looseObject({
  "originGroupName": z.string().describe(
    "The name of the origin group which contains this origin.",
  ).nullish(),
  "azureOrigin": ResourceReference.describe(
    "Resource reference to the Azure origin resource.",
  ).nullish(),
  "hostName": z.string().describe(
    "The address of the origin. Domain names, IPv4 addresses, and IPv6 addresses are supported.This should be unique across all origins in an endpoint.",
  ).nullish(),
  "httpPort": z.number().int().describe(
    "The value of the HTTP port. Must be between 1 and 65535.",
  ).nullish(),
  "httpsPort": z.number().int().describe(
    "The value of the HTTPS port. Must be between 1 and 65535.",
  ).nullish(),
  "originHostHeader": z.string().describe(
    "The host header value sent to the origin with each request. If you leave this blank, the request hostname determines this value. Azure Front Door origins, such as Web Apps, Blob Storage, and Cloud Services require this host header value to match the origin hostname by default. This overrides the host header defined at Endpoint",
  ).nullish(),
  "priority": z.number().int().describe(
    "Priority of origin in given origin group for load balancing. Higher priorities will not be used for load balancing if any lower priority origin is healthy.Must be between 1 and 5",
  ).nullish(),
  "weight": z.number().int().describe(
    "Weight of the origin in given origin group for load balancing. Must be between 1 and 1000",
  ).nullish(),
  "sharedPrivateLinkResource": SharedPrivateLinkResourceProperties.describe(
    "The properties of the private link resource for private origin.",
  ).nullish(),
  "originCapacityResource": OriginCapacityResourceProperties.describe(
    "Origin capacity settings for an origin",
  ).nullish(),
  "enabledState": z.string().describe(
    "Whether to enable health probes to be made against backends defined under backendPools. Health probes can only be disabled if there is a single enabled backend in single enabled backend pool.",
  ).nullish(),
  "enforceCertificateNameCheck": z.boolean().describe(
    "Whether to enable certificate name check at origin level",
  ).nullish(),
  "certificateNameCheckValidationMode": z.string().describe(
    "The validation mode for certificate name check. Only applicable when enforceCertificateNameCheck is true.",
  ).nullish(),
  "customCertificateSubjects": z.array(z.string()).describe(
    "The list of custom certificate subjects to validate against. Only applicable when certificateNameCheckValidationMode is 'CustomCertificateSubject'. Must contain 1 or 2 entries.",
  ).nullish(),
  "provisioningState": z.string().describe("Provisioning status").nullish(),
  "deploymentStatus": z.string().nullish(),
});

const AFDOrigin = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Name of the origin which is unique within the profile.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AFDOriginProperties.describe(
    "The JSON object that contains the properties of the origin.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AFDOriginPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": AFDOriginUpdatePropertiesParametersUpdate.nullish(),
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
  "profileName": z.string().describe("Path parameter profileName.").optional(),
  "originGroupName": z.string().describe("Path parameter originGroupName.")
    .optional(),
  "name": z.string().describe(
    "Name of the profile-origin-group-origin (path parameter originName).",
  ).optional(),
  "properties": z.object({
    "azureOrigin": ResourceReferenceInput.describe(
      "Resource reference to the Azure origin resource.",
    ).nullish(),
    "hostName": z.string().describe(
      "The address of the origin. Domain names, IPv4 addresses, and IPv6 addresses are supported.This should be unique across all origins in an endpoint.",
    ).nullish(),
    "httpPort": z.number().int().describe(
      "The value of the HTTP port. Must be between 1 and 65535.",
    ).nullish(),
    "httpsPort": z.number().int().describe(
      "The value of the HTTPS port. Must be between 1 and 65535.",
    ).nullish(),
    "originHostHeader": z.string().describe(
      "The host header value sent to the origin with each request. If you leave this blank, the request hostname determines this value. Azure Front Door origins, such as Web Apps, Blob Storage, and Cloud Services require this host header value to match the origin hostname by default. This overrides the host header defined at Endpoint",
    ).nullish(),
    "priority": z.number().int().describe(
      "Priority of origin in given origin group for load balancing. Higher priorities will not be used for load balancing if any lower priority origin is healthy.Must be between 1 and 5",
    ).nullish(),
    "weight": z.number().int().describe(
      "Weight of the origin in given origin group for load balancing. Must be between 1 and 1000",
    ).nullish(),
    "sharedPrivateLinkResource": SharedPrivateLinkResourcePropertiesInput
      .describe(
        "The properties of the private link resource for private origin.",
      ).nullish(),
    "originCapacityResource": OriginCapacityResourcePropertiesInput.describe(
      "Origin capacity settings for an origin",
    ).nullish(),
    "enabledState": z.string().describe(
      "Whether to enable health probes to be made against backends defined under backendPools. Health probes can only be disabled if there is a single enabled backend in single enabled backend pool. Known values: Enabled, Disabled.",
    ).nullish(),
    "enforceCertificateNameCheck": z.boolean().describe(
      "Whether to enable certificate name check at origin level",
    ).nullish(),
    "certificateNameCheckValidationMode": z.string().describe(
      "The validation mode for certificate name check. Only applicable when enforceCertificateNameCheck is true. Known values: OriginHostname, CustomCertificateSubject, IncomingHostHeader.",
    ).nullish(),
    "customCertificateSubjects": z.array(z.string()).describe(
      "The list of custom certificate subjects to validate against. Only applicable when certificateNameCheckValidationMode is 'CustomCertificateSubject'. Must contain 1 or 2 entries.",
    ).nullish(),
  }).describe("The JSON object that contains the properties of the origin.")
    .nullish(),
});

/** Swamp extension model for Microsoft.Cdn/profiles/originGroups/origins. Registered at `@swamp/azure/cdn/profile-origin-group-origin`. */
export const model = {
  type: "@swamp/azure/cdn/profile-origin-group-origin",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.Cdn/profiles/originGroups/origins as last read from Azure",
      schema: AFDOrigin,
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
        "A profile-origin-group-origin found by list, named from its ARM ID",
      schema: AFDOrigin,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the profile-origin-group-origin, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets an existing origin within an origin group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the profile-origin-group-origin is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates an existing origin within an origin group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes an existing origin within an origin group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List profile-origin-group-origin resources; each is stored as an item named from its ARM ID. Operations: listByOriginGroup.",
      arguments: z.object({
        listOperation: z.enum(["listByOriginGroup"]).default(
          "listByOriginGroup",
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
  },
};
