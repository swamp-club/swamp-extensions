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

// Auto-generated extension model for @swamp/azure/deviceregistry/namespace-credential-policy
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DeviceRegistry/namespaces/credentials/policies.
 *
 * A Credential Policy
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}/credentials/default/policies/{policyName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}/credentials/default/policies/{policyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}/credentials/default/policies/{policyName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}/credentials/default/policies/{policyName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}/credentials/default/policies",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
    ],
  },
  "revokeIssuer": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}/credentials/default/policies/{policyName}/revokeIssuer",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01-preview",
    ],
  },
  "activateBringYourOwnRoot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}/credentials/default/policies/{policyName}/activateBringYourOwnRoot",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "certificateChain",
        "wire": "certificateChain",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DeviceRegistry",
    "resourceType": "namespaces/credentials/policies",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}/credentials/default/policies/{policyName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "namespaceName": "namespaceName",
      "policyName": "name",
    },
    "knownApiVersions": [
      "2026-03-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const BringYourOwnRootInput = z.object({
  "enabled": z.boolean().describe(
    "Indicates whether Bring Your Own Root is enabled. This can only be set at creation time and cannot be changed afterward. Set at create; cannot change.",
  ),
});

const CertificateAuthorityConfigurationInput = z.object({
  "keyType": z.string().describe(
    "Crypto type: ECC. Known values: ECC. Set at create; cannot change.",
  ),
  "bringYourOwnRoot": BringYourOwnRootInput.describe(
    "Configuration for Bring Your Own Root.",
  ).nullish(),
});

const LeafCertificateConfigurationInput = z.object({
  "validityPeriodInDays": z.number().int().describe(
    "The validity period in days.",
  ),
});

const CertificateConfigurationInput = z.object({
  "certificateAuthorityConfiguration": CertificateAuthorityConfigurationInput
    .describe("The configuration to set up an ICA."),
  "leafCertificateConfiguration": LeafCertificateConfigurationInput.describe(
    "The leaf certificate configuration.",
  ),
});

const BringYourOwnRootCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const CertificateAuthorityConfigurationCreate: z.ZodType = z.object({
  "keyType": z.string().nullish(),
  "bringYourOwnRoot": BringYourOwnRootCreate.nullish(),
});

const LeafCertificateConfigurationCreate: z.ZodType = z.object({
  "validityPeriodInDays": z.number().int().nullish(),
});

const CertificateConfigurationCreate: z.ZodType = z.object({
  "certificateAuthorityConfiguration": CertificateAuthorityConfigurationCreate
    .nullish(),
  "leafCertificateConfiguration": LeafCertificateConfigurationCreate.nullish(),
});

const PolicyPropertiesCreate: z.ZodType = z.object({
  "certificate": CertificateConfigurationCreate.nullish(),
});

const BringYourOwnRootUpdate: z.ZodType = z.object({});

const CertificateAuthorityConfigurationUpdate: z.ZodType = z.object({
  "bringYourOwnRoot": BringYourOwnRootUpdate.nullish(),
});

const LeafCertificateConfigurationUpdate: z.ZodType = z.object({
  "validityPeriodInDays": z.number().int().nullish(),
});

const CertificateConfigurationUpdate: z.ZodType = z.object({
  "certificateAuthorityConfiguration": CertificateAuthorityConfigurationUpdate
    .nullish(),
  "leafCertificateConfiguration": LeafCertificateConfigurationUpdate.nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "certificate": CertificateConfigurationUpdate.nullish(),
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

const BringYourOwnRoot = z.looseObject({
  "enabled": z.boolean().describe(
    "Indicates whether Bring Your Own Root is enabled. This can only be set at creation time and cannot be changed afterward.",
  ).nullish(),
  "certificateSigningRequest": z.string().describe(
    "Certificate Signing Request (CSR) in PEM format, generated by the service. Sign this CSR with your Certificate Authority and activate via the activateBringYourOwnRoot action. A new CSR is generated at policy creation and when certificates near expiration.",
  ).nullish(),
  "issuingCertificateThumbprint": z.string().describe(
    "Thumbprint of the issuing certificate.",
  ).nullish(),
  "status": z.string().describe(
    "The status of the Bring Your Own Root configuration, indicating the current state of the certificate lifecycle.",
  ).nullish(),
});

const CertificateAuthorityConfiguration = z.looseObject({
  "keyType": z.string().describe("Crypto type: ECC.").nullish(),
  "subject": z.string().describe("Certificate subject.").nullish(),
  "validityNotBefore": z.string().describe(
    "Certificate is valid not before this date. Format ISO8601. Generated based on on validity period.",
  ).nullish(),
  "validityNotAfter": z.string().describe(
    "Certificate is valid not after this date. Format ISO8601. Generated based on validity period.",
  ).nullish(),
  "bringYourOwnRoot": BringYourOwnRoot.describe(
    "Configuration for Bring Your Own Root.",
  ).nullish(),
});

const LeafCertificateConfiguration = z.looseObject({
  "validityPeriodInDays": z.number().int().describe(
    "The validity period in days.",
  ).nullish(),
});

const CertificateConfiguration = z.looseObject({
  "certificateAuthorityConfiguration": CertificateAuthorityConfiguration
    .describe("The configuration to set up an ICA.").nullish(),
  "leafCertificateConfiguration": LeafCertificateConfiguration.describe(
    "The leaf certificate configuration.",
  ).nullish(),
});

const PolicyProperties = z.looseObject({
  "provisioningState": z.union([
    z.string(),
    z.literal("Accepted"),
    z.literal("Deleting"),
    z.string(),
  ]).describe("The status of the last operation.").nullish(),
  "certificate": CertificateConfiguration.describe(
    "The certificate configuration.",
  ).nullish(),
});

const Policy = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Policy proxy resource.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PolicyProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": PolicyPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ResourceUpdateModelPropertiesUpdate.nullish(),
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
  "namespaceName": z.string().describe("Path parameter namespaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the namespace-credential-policy (path parameter policyName).",
  ).optional(),
  "properties": z.object({
    "certificate": CertificateConfigurationInput.describe(
      "The certificate configuration.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.DeviceRegistry/namespaces/credentials/policies. Registered at `@swamp/azure/deviceregistry/namespace-credential-policy`. */
export const model = {
  type: "@swamp/azure/deviceregistry/namespace-credential-policy",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, namespaceName, name, properties",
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
        "Microsoft.DeviceRegistry/namespaces/credentials/policies as last read from Azure",
      schema: Policy,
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
        "A namespace-credential-policy found by list, named from its ARM ID",
      schema: Policy,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the namespace-credential-policy, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Policy",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the namespace-credential-policy is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a Policy",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a Policy",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List namespace-credential-policy resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup"]).default(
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
    "revokeIssuer": {
      description: "A long-running resource action.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["revokeIssuer"],
          "revokeIssuer",
          args,
          true,
        ),
    },
    "activateBringYourOwnRoot": {
      description:
        "Activates or renews a Bring Your Own Root policy by accepting a customer-provided signed certificate. This is a long-running operation that returns no content upon completion.",
      arguments: z.object({
        "certificateChain": z.string().describe(
          "Certificate chain in PEM format, including the signed certificate. The first certificate must be the signed certificate (matching the CSR generated by the service), followed by any intermediate CAs, and optionally the root CA. Certificates must be ordered from leaf to root and concatenated in PEM format.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["activateBringYourOwnRoot"],
          "activateBringYourOwnRoot",
          args,
          true,
        ),
    },
  },
};
