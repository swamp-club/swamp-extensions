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

// Auto-generated extension model for @swamp/azure/web-site/site-slot-config-egress
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Web/sites/slots/config.
 *
 * Egress configuration for a web app. Declares which app settings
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
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/egress",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/egress",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Web",
    "resourceType": "sites/slots/config",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/egress",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "siteName",
      "slot": "slot",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const VirtualConnectionSettingInput = z.object({
  "role": z.string().describe(
    'The role this setting plays in the connection. The platform uses this to\ndetermine runtime behavior:\n- "Credential" settings are masked (app never sees the real value).\n- "Host"/"Value" settings identify the intercept target.\n- "Username" settings feed protocol auth construction. Known values: Host, Credential, Username, Value.',
  ),
});

const VirtualConnectionCredentialInjectionInput = z.object({
  "header": z.string().describe(
    'HTTP header name to inject the credential into (e.g., "Authorization", "X-API-Key").',
  ),
  "format": z.string().describe(
    'Format string for the header value. Use {value} as placeholder for the\ncredential. Default: raw credential value (no formatting).\nExamples: "Bearer {value}", "Basic {value}", "ApiKey {value}".',
  ).nullish(),
});

const VirtualConnectionInput = z.object({
  "settings": z.record(z.string(), VirtualConnectionSettingInput.nullable())
    .describe(
      "Settings that compose this connection. Key is the app setting\n(or connection string) name; value describes its role in the connection.\nSetting keys must be nonempty, must not end in whitespace, and must be\nunique within the connection regardless of casing.\n\nAll referenced setting names must already exist in the selected source\nwhen the egress configuration is written. Missing app settings, missing\nconnection strings, or ambiguous connection-string references cause\ncreate/update validation to fail.",
    ),
  "source": z.string().describe(
    'Where to look up the settings. Default: "AppSettings". Each connection pulls\nfrom exactly one source — create separate connections if you need settings\nfrom both sources. Known values: AppSettings, ConnectionStrings.',
  ).nullish(),
  "protocol": z.string().describe(
    "Protocol for the backend service. Known values: Http, Tds, Redis, Postgres.",
  ),
  "auth": z.string().describe(
    'Authentication strategy for the backend connection.\n"Credential" — proxy injects the original secret (from setting value).\n"ManagedIdentity" — proxy acquires a managed identity token for upstream auth. Known values: Credential, ManagedIdentity.',
  ),
  "identityScope": z.string().describe(
    "Scope used for managed identity token acquisition. Required when auth=ManagedIdentity;\nmust contain at least one non-whitespace character and not exceed 2,048 characters.\nThe caller must supply the scope; the platform does not infer it from the protocol\nor host. Create/update rejects a missing, blank, or overlength scope.\nOmit this property when auth=Credential; supplying it causes create/update to fail.",
  ).nullish(),
  "identityResourceId": z.string().describe(
    "Per-connection override for the user-assigned managed identity resource ID.\nUsed when multiple connections target different backends that require\ndifferent identities.\n\nOnly relevant when auth=ManagedIdentity. If omitted, create/update uses\nthe app's system-assigned identity and rejects the request if that identity\ndoes not exist. If supplied, the referenced identity must already be\nassigned to the app; otherwise create/update validation fails.",
  ).nullish(),
  "credentialInjection": VirtualConnectionCredentialInjectionInput.describe(
    'How to inject a standalone credential into upstream HTTP requests.\nRequired when protocol=Http + auth=Credential and the credential is a\nseparate setting. Not needed for role="Value" or auth=ManagedIdentity.',
  ).nullish(),
});

const EgressConfigPropertiesInput = z.object({
  "enabled": z.enum(["Enabled", "Disabled"]).describe(
    "Whether virtual connections are enabled for this site.",
  ).nullish(),
  "connections": z.record(z.string(), VirtualConnectionInput.nullable())
    .describe(
      'All virtualized connections. Key is a customer-chosen connection name\n(e.g., "sql", "cache", "storage") of at most 256 characters, which must not\nend in whitespace and must be unique within the site regardless of casing.\n\nThis collection is authoritative: a write replaces the stored connections in\nfull, and omitting it (or supplying an empty object) deletes the egress\nconfiguration for the site.',
    ).nullish(),
});

const VirtualConnectionSettingCreate: z.ZodType = z.object({
  "role": z.string().nullish(),
});

const VirtualConnectionCredentialInjectionCreate: z.ZodType = z.object({
  "header": z.string().nullish(),
  "format": z.string().nullish(),
});

const VirtualConnectionCreate: z.ZodType = z.object({
  "settings": z.record(z.string(), VirtualConnectionSettingCreate.nullable())
    .nullish(),
  "source": z.string().nullish(),
  "protocol": z.string().nullish(),
  "auth": z.string().nullish(),
  "identityScope": z.string().nullish(),
  "identityResourceId": z.string().nullish(),
  "credentialInjection": VirtualConnectionCredentialInjectionCreate.nullish(),
});

const EgressConfigPropertiesCreate: z.ZodType = z.object({
  "enabled": z.string().nullish(),
  "connections": z.record(z.string(), VirtualConnectionCreate.nullable())
    .nullish(),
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

const VirtualConnectionSetting = z.looseObject({
  "role": z.string().describe(
    'The role this setting plays in the connection. The platform uses this to\ndetermine runtime behavior:\n- "Credential" settings are masked (app never sees the real value).\n- "Host"/"Value" settings identify the intercept target.\n- "Username" settings feed protocol auth construction.',
  ).nullish(),
});

const VirtualConnectionCredentialInjection = z.looseObject({
  "header": z.string().describe(
    'HTTP header name to inject the credential into (e.g., "Authorization", "X-API-Key").',
  ).nullish(),
  "format": z.string().describe(
    'Format string for the header value. Use {value} as placeholder for the\ncredential. Default: raw credential value (no formatting).\nExamples: "Bearer {value}", "Basic {value}", "ApiKey {value}".',
  ).nullish(),
});

const VirtualConnection = z.looseObject({
  "settings": z.record(z.string(), VirtualConnectionSetting.nullable())
    .describe(
      "Settings that compose this connection. Key is the app setting\n(or connection string) name; value describes its role in the connection.\nSetting keys must be nonempty, must not end in whitespace, and must be\nunique within the connection regardless of casing.\n\nAll referenced setting names must already exist in the selected source\nwhen the egress configuration is written. Missing app settings, missing\nconnection strings, or ambiguous connection-string references cause\ncreate/update validation to fail.",
    ).nullish(),
  "source": z.string().describe(
    'Where to look up the settings. Default: "AppSettings". Each connection pulls\nfrom exactly one source — create separate connections if you need settings\nfrom both sources.',
  ).nullish(),
  "protocol": z.string().describe("Protocol for the backend service.")
    .nullish(),
  "auth": z.string().describe(
    'Authentication strategy for the backend connection.\n"Credential" — proxy injects the original secret (from setting value).\n"ManagedIdentity" — proxy acquires a managed identity token for upstream auth.',
  ).nullish(),
  "identityScope": z.string().describe(
    "Scope used for managed identity token acquisition. Required when auth=ManagedIdentity;\nmust contain at least one non-whitespace character and not exceed 2,048 characters.\nThe caller must supply the scope; the platform does not infer it from the protocol\nor host. Create/update rejects a missing, blank, or overlength scope.\nOmit this property when auth=Credential; supplying it causes create/update to fail.",
  ).nullish(),
  "identityResourceId": z.string().describe(
    "Per-connection override for the user-assigned managed identity resource ID.\nUsed when multiple connections target different backends that require\ndifferent identities.\n\nOnly relevant when auth=ManagedIdentity. If omitted, create/update uses\nthe app's system-assigned identity and rejects the request if that identity\ndoes not exist. If supplied, the referenced identity must already be\nassigned to the app; otherwise create/update validation fails.",
  ).nullish(),
  "credentialInjection": VirtualConnectionCredentialInjection.describe(
    'How to inject a standalone credential into upstream HTTP requests.\nRequired when protocol=Http + auth=Credential and the credential is a\nseparate setting. Not needed for role="Value" or auth=ManagedIdentity.',
  ).nullish(),
});

const EgressConfigProperties = z.looseObject({
  "enabled": z.string().describe(
    "Whether virtual connections are enabled for this site.",
  ).nullish(),
  "connections": z.record(z.string(), VirtualConnection.nullable()).describe(
    'All virtualized connections. Key is a customer-chosen connection name\n(e.g., "sql", "cache", "storage") of at most 256 characters, which must not\nend in whitespace and must be unique within the site regardless of casing.\n\nThis collection is authoritative: a write replaces the stored connections in\nfull, and omitting it (or supplying an empty object) deletes the egress\nconfiguration for the site.',
  ).nullish(),
});

const EgressConfig = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the EgressConfig").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": EgressConfigProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": EgressConfigPropertiesCreate.nullish(),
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
  "subscriptionId": z.string().describe(
    "Subscription ID; defaults to AZURE_SUBSCRIPTION_ID.",
  ).optional(),
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "siteName": z.string().describe("Path parameter name.").optional(),
  "slot": z.string().describe("Path parameter slot.").optional(),
  "properties": EgressConfigPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Web/sites/slots/config. Registered at `@swamp/azure/web-site/site-slot-config-egress`. */
export const model = {
  type: "@swamp/azure/web-site/site-slot-config-egress",
  version: "2027.01.01.1",
  upgrades: [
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
      description: "Microsoft.Web/sites/slots/config as last read from Azure",
      schema: EgressConfig,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the site-slot-config-egress, or converge it to the definition (PUT is idempotent).",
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
      description:
        "Gets the egress configuration stored for a deployment slot, including its",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the site-slot-config-egress is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
