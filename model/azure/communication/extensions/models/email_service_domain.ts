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

// Auto-generated extension model for @swamp/azure/communication/email-service-domain
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Communication/emailServices/domains.
 *
 * A class representing a Domains resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Communication/emailServices/{emailServiceName}/domains/{domainName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-18",
      "2025-09-01",
      "2025-05-01-preview",
      "2025-05-01",
      "2024-09-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-03-31",
      "2023-03-01-preview",
      "2022-07-01-preview",
      "2021-10-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Communication/emailServices/{emailServiceName}/domains/{domainName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-18",
      "2025-09-01",
      "2025-05-01-preview",
      "2025-05-01",
      "2024-09-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-03-31",
      "2023-03-01-preview",
      "2022-07-01-preview",
      "2021-10-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Communication/emailServices/{emailServiceName}/domains/{domainName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-18",
      "2025-09-01",
      "2025-05-01-preview",
      "2025-05-01",
      "2024-09-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-03-31",
      "2023-03-01-preview",
      "2022-07-01-preview",
      "2021-10-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Communication/emailServices/{emailServiceName}/domains/{domainName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-18",
      "2025-09-01",
      "2025-05-01-preview",
      "2025-05-01",
      "2024-09-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-03-31",
      "2023-03-01-preview",
      "2022-07-01-preview",
      "2021-10-01-preview",
    ],
  },
  "list:listByEmailServiceResource": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Communication/emailServices/{emailServiceName}/domains",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-18",
      "2025-09-01",
      "2025-05-01-preview",
      "2025-05-01",
      "2024-09-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-03-31",
      "2023-03-01-preview",
      "2022-07-01-preview",
      "2021-10-01-preview",
    ],
  },
  "initiateVerification": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Communication/emailServices/{emailServiceName}/domains/{domainName}/initiateVerification",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "verificationType",
        "wire": "verificationType",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-18",
      "2025-09-01",
      "2025-05-01-preview",
      "2025-05-01",
      "2024-09-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-03-31",
      "2023-03-01-preview",
      "2022-07-01-preview",
      "2021-10-01-preview",
    ],
  },
  "cancelVerification": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Communication/emailServices/{emailServiceName}/domains/{domainName}/cancelVerification",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "verificationType",
        "wire": "verificationType",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-18",
      "2025-09-01",
      "2025-05-01-preview",
      "2025-05-01",
      "2024-09-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-03-31",
      "2023-03-01-preview",
      "2022-07-01-preview",
      "2021-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Communication",
    "resourceType": "emailServices/domains",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Communication/emailServices/{emailServiceName}/domains/{domainName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "emailServiceName": "emailServiceName",
      "domainName": "name",
    },
    "knownApiVersions": [
      "2026-03-18",
      "2025-09-01",
      "2025-05-01-preview",
      "2025-05-01",
      "2024-09-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-03-31",
      "2023-03-01-preview",
      "2022-07-01-preview",
      "2021-10-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-09-01",
        null,
      ],
      [
        "tags",
        "2023-03-31",
        null,
      ],
      [
        "location",
        "2023-03-31",
        null,
      ],
      [
        "properties",
        "2023-03-31",
        null,
      ],
      [
        "properties.domainManagement",
        "2023-03-31",
        null,
      ],
      [
        "properties.userEngagementTracking",
        "2023-03-31",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DomainPropertiesCreate: z.ZodType = z.object({
  "domainManagement": z.string().nullish(),
  "userEngagementTracking": z.string().nullish(),
});

const UpdateDomainPropertiesUpdate: z.ZodType = z.object({
  "userEngagementTracking": z.string().nullish(),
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

const VerificationStatusRecord = z.looseObject({
  "status": z.string().describe("Status of the verification operation.")
    .nullish(),
  "errorCode": z.string().describe(
    "Error code. This property will only be present if the status is UnableToVerify.",
  ).nullish(),
});

const DomainPropertiesVerificationStates = z.looseObject({
  "Domain": VerificationStatusRecord.describe(
    "A class that represents a VerificationStatus record.",
  ).nullish(),
  "SPF": VerificationStatusRecord.describe(
    "A class that represents a VerificationStatus record.",
  ).nullish(),
  "DKIM": VerificationStatusRecord.describe(
    "A class that represents a VerificationStatus record.",
  ).nullish(),
  "DKIM2": VerificationStatusRecord.describe(
    "A class that represents a VerificationStatus record.",
  ).nullish(),
  "DMARC": VerificationStatusRecord.describe(
    "A class that represents a VerificationStatus record.",
  ).nullish(),
});

const DnsRecord = z.looseObject({
  "type": z.string().describe("Type of the DNS record. Example: TXT").nullish(),
  "name": z.string().describe("Name of the DNS record.").nullish(),
  "value": z.string().describe("Value of the DNS record.").nullish(),
  "ttl": z.number().int().describe(
    "Represents an expiry time in seconds to represent how long this entry can be cached by the resolver, default = 3600sec.",
  ).nullish(),
});

const DomainPropertiesVerificationRecords = z.looseObject({
  "Domain": DnsRecord.describe(
    "A class that represents a VerificationStatus record.",
  ).nullish(),
  "SPF": DnsRecord.describe(
    "A class that represents a VerificationStatus record.",
  ).nullish(),
  "DKIM": DnsRecord.describe(
    "A class that represents a VerificationStatus record.",
  ).nullish(),
  "DKIM2": DnsRecord.describe(
    "A class that represents a VerificationStatus record.",
  ).nullish(),
  "DMARC": DnsRecord.describe(
    "A class that represents a VerificationStatus record.",
  ).nullish(),
});

const DomainProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Provisioning state of the resource.",
  ).nullish(),
  "dataLocation": z.string().describe(
    "The location where the Domains resource data is stored at rest.",
  ).nullish(),
  "fromSenderDomain": z.string().describe(
    "P2 sender domain that is displayed to the email recipients [RFC 5322].",
  ).nullish(),
  "mailFromSenderDomain": z.string().describe(
    "P1 sender domain that is present on the email envelope [RFC 5321].",
  ).nullish(),
  "domainManagement": z.string().describe(
    "Describes how a Domains resource is being managed.",
  ).nullish(),
  "verificationStates": DomainPropertiesVerificationStates.describe(
    "List of VerificationStatusRecord",
  ).nullish(),
  "verificationRecords": DomainPropertiesVerificationRecords.describe(
    "List of DnsRecord",
  ).nullish(),
  "userEngagementTracking": z.string().describe(
    "Describes whether user engagement tracking is enabled or disabled.",
  ).nullish(),
});

const DomainResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Domains resource.").nullish(),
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
  "properties": DomainProperties.describe(
    "The properties of a Domains resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": DomainPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": UpdateDomainPropertiesUpdate.nullish(),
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
  "emailServiceName": z.string().describe("Path parameter emailServiceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the email-service-domain (path parameter domainName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "domainManagement": z.string().describe(
      "Describes how a Domains resource is being managed. Known values: AzureManaged, CustomerManaged, CustomerManagedInExchangeOnline.",
    ).nullish(),
    "userEngagementTracking": z.string().describe(
      "Describes whether user engagement tracking is enabled or disabled. Known values: Disabled, Enabled.",
    ).nullish(),
  }).describe("The properties of a Domains resource.").nullish(),
});

/** Swamp extension model for Microsoft.Communication/emailServices/domains. Registered at `@swamp/azure/communication/email-service-domain`. */
export const model = {
  type: "@swamp/azure/communication/email-service-domain",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, emailServiceName, name, tags, location, properties",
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
        "Microsoft.Communication/emailServices/domains as last read from Azure",
      schema: DomainResource,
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
        "A email-service-domain found by list, named from its ARM ID",
      schema: DomainResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the email-service-domain, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the Domains resource and its properties.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the email-service-domain is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Operation to update an existing Domains resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Operation to delete a Domains resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List email-service-domain resources; each is stored as an item named from its ARM ID. Operations: listByEmailServiceResource.",
      arguments: z.object({
        listOperation: z.enum(["listByEmailServiceResource"]).default(
          "listByEmailServiceResource",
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
    "initiateVerification": {
      description: "Initiate verification of DNS record.",
      arguments: z.object({
        "verificationType": z.string().describe(
          "Type of verification. Known values: Domain, SPF, DKIM, DKIM2, DMARC.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["initiateVerification"],
          "initiateVerification",
          args,
          true,
        ),
    },
    "cancelVerification": {
      description: "Cancel verification of DNS record.",
      arguments: z.object({
        "verificationType": z.string().describe(
          "Type of verification. Known values: Domain, SPF, DKIM, DKIM2, DMARC.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["cancelVerification"],
          "cancelVerification",
          args,
          true,
        ),
    },
  },
};
