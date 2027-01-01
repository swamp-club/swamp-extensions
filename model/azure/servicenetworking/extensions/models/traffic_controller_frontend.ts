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

// Auto-generated extension model for @swamp/azure/servicenetworking/traffic-controller-frontend
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ServiceNetworking/trafficControllers/frontends.
 *
 * Frontend Sub Resource of Traffic Controller.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceNetworking/trafficControllers/{trafficControllerName}/frontends/{frontendName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-03-01-preview",
      "2025-01-01",
      "2024-05-01-preview",
      "2023-11-01",
      "2023-05-01-preview",
      "2022-10-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceNetworking/trafficControllers/{trafficControllerName}/frontends/{frontendName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-03-01-preview",
      "2025-01-01",
      "2024-05-01-preview",
      "2023-11-01",
      "2023-05-01-preview",
      "2022-10-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceNetworking/trafficControllers/{trafficControllerName}/frontends/{frontendName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-03-01-preview",
      "2025-01-01",
      "2024-05-01-preview",
      "2023-11-01",
      "2023-05-01-preview",
      "2022-10-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceNetworking/trafficControllers/{trafficControllerName}/frontends/{frontendName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01",
      "2025-03-01-preview",
      "2025-01-01",
      "2024-05-01-preview",
      "2023-11-01",
      "2023-05-01-preview",
      "2022-10-01-preview",
    ],
  },
  "list:listByTrafficController": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceNetworking/trafficControllers/{trafficControllerName}/frontends",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-03-01-preview",
      "2025-01-01",
      "2024-05-01-preview",
      "2023-11-01",
      "2023-05-01-preview",
      "2022-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ServiceNetworking",
    "resourceType": "trafficControllers/frontends",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceNetworking/trafficControllers/{trafficControllerName}/frontends/{frontendName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "trafficControllerName": "trafficControllerName",
      "frontendName": "name",
    },
    "knownApiVersions": [
      "2026-03-01",
      "2025-03-01-preview",
      "2025-01-01",
      "2024-05-01-preview",
      "2023-11-01",
      "2023-05-01-preview",
      "2022-10-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2023-11-01",
        null,
      ],
      [
        "tags",
        "2023-11-01",
        null,
      ],
      [
        "location",
        "2023-11-01",
        null,
      ],
      [
        "properties",
        "2023-11-01",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2026-03-01",
        null,
      ],
      [
        "properties.association",
        "2026-03-01",
        null,
      ],
      [
        "properties.association.id",
        "2023-11-01",
        null,
      ],
      [
        "properties.securityPolicyConfigurations",
        "2026-03-01",
        null,
      ],
      [
        "properties.securityPolicyConfigurations.wafSecurityPolicy",
        "2023-11-01",
        null,
      ],
      [
        "properties.securityPolicyConfigurations.wafSecurityPolicy.id",
        "2023-11-01",
        null,
      ],
      [
        "properties.securityPolicyConfigurations.ipAccessRulesSecurityPolicy",
        "2026-03-01",
        null,
      ],
      [
        "properties.securityPolicyConfigurations.ipAccessRulesSecurityPolicy.id",
        "2023-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const FrontendAssociationInput = z.object({
  "id": z.string().describe("Resource ID of the Association."),
});

const WafSecurityPolicyInput = z.object({
  "id": z.string().describe("Resource ID of the Waf Security Policy"),
});

const IpAccessRulesSecurityPolicyInput = z.object({
  "id": z.string().describe(
    "Resource ID of the Ip Access Rules Security Policy",
  ),
});

const SecurityPolicyConfigurationsInput = z.object({
  "wafSecurityPolicy": WafSecurityPolicyInput.describe(
    "Contains reference to a WAF-type security policy.",
  ).nullish(),
  "ipAccessRulesSecurityPolicy": IpAccessRulesSecurityPolicyInput.describe(
    "Contains reference to a IpAccessRules-type security policy.",
  ).nullish(),
});

const FrontendAssociationCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const WafSecurityPolicyCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const IpAccessRulesSecurityPolicyCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const SecurityPolicyConfigurationsCreate: z.ZodType = z.object({
  "wafSecurityPolicy": WafSecurityPolicyCreate.nullish(),
  "ipAccessRulesSecurityPolicy": IpAccessRulesSecurityPolicyCreate.nullish(),
});

const FrontendPropertiesCreate: z.ZodType = z.object({
  "publicNetworkAccess": z.string().nullish(),
  "association": FrontendAssociationCreate.nullish(),
  "securityPolicyConfigurations": SecurityPolicyConfigurationsCreate.nullish(),
});

const FrontendAssociationUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const WafSecurityPolicyUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const IpAccessRulesSecurityPolicyUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const SecurityPolicyConfigurationsUpdate: z.ZodType = z.object({
  "wafSecurityPolicy": WafSecurityPolicyUpdate.nullish(),
  "ipAccessRulesSecurityPolicy": IpAccessRulesSecurityPolicyUpdate.nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "publicNetworkAccess": z.string().nullish(),
  "association": FrontendAssociationUpdate.nullish(),
  "securityPolicyConfigurations": SecurityPolicyConfigurationsUpdate.nullish(),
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

const FrontendAssociation = z.looseObject({
  "id": z.string().describe("Resource ID of the Association.").nullish(),
});

const WafSecurityPolicy = z.looseObject({
  "id": z.string().describe("Resource ID of the Waf Security Policy").nullish(),
});

const IpAccessRulesSecurityPolicy = z.looseObject({
  "id": z.string().describe(
    "Resource ID of the Ip Access Rules Security Policy",
  ).nullish(),
});

const SecurityPolicyConfigurations = z.looseObject({
  "wafSecurityPolicy": WafSecurityPolicy.describe(
    "Contains reference to a WAF-type security policy.",
  ).nullish(),
  "ipAccessRulesSecurityPolicy": IpAccessRulesSecurityPolicy.describe(
    "Contains reference to a IpAccessRules-type security policy.",
  ).nullish(),
});

const FrontendProperties = z.looseObject({
  "fqdn": z.string().describe(
    "The Fully Qualified Domain Name of the DNS record associated to a Traffic Controller frontend.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Whether public network access is allowed for the frontend. Enabled indicates a public frontend; Disabled indicates a private frontend.",
  ).nullish(),
  "association": FrontendAssociation.describe(
    "Reference to an Association resource that contains the subnet where the private frontend should be deployed.",
  ).nullish(),
  "securityPolicyConfigurations": SecurityPolicyConfigurations.describe(
    "Frontend Security Policy Configuration",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning State of Traffic Controller Frontend Resource",
  ).nullish(),
});

const Frontend = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Frontends").nullish(),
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
  "properties": FrontendProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": FrontendPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ResourceUpdateModelPropertiesUpdate.nullish(),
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
  "trafficControllerName": z.string().describe(
    "Path parameter trafficControllerName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the traffic-controller-frontend (path parameter frontendName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "publicNetworkAccess": z.string().describe(
      "Whether public network access is allowed for the frontend. Enabled indicates a public frontend; Disabled indicates a private frontend. Known values: Enabled, Disabled.",
    ).nullish(),
    "association": FrontendAssociationInput.describe(
      "Reference to an Association resource that contains the subnet where the private frontend should be deployed.",
    ).nullish(),
    "securityPolicyConfigurations": SecurityPolicyConfigurationsInput.describe(
      "Frontend Security Policy Configuration",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.ServiceNetworking/trafficControllers/frontends. Registered at `@swamp/azure/servicenetworking/traffic-controller-frontend`. */
export const model = {
  type: "@swamp/azure/servicenetworking/traffic-controller-frontend",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, trafficControllerName, name, tags, location, properties",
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
        "Microsoft.ServiceNetworking/trafficControllers/frontends as last read from Azure",
      schema: Frontend,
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
        "A traffic-controller-frontend found by list, named from its ARM ID",
      schema: Frontend,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the traffic-controller-frontend, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Frontend",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the traffic-controller-frontend is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a Frontend",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a Frontend",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List traffic-controller-frontend resources; each is stored as an item named from its ARM ID. Operations: listByTrafficController.",
      arguments: z.object({
        listOperation: z.enum(["listByTrafficController"]).default(
          "listByTrafficController",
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
