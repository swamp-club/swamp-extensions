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

// Auto-generated extension model for @swamp/azure/billing/billing-account-agreement
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Billing/billingAccounts/agreements.
 *
 * An agreement.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/agreements/{agreementName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
      "2020-05-01",
      "2019-10-01-preview",
      "2018-11-01-preview",
    ],
  },
  "list:listByBillingAccount": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/agreements",
    "lro": false,
    "query": [
      {
        "arg": "expand",
        "wire": "expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
      "2020-05-01",
      "2019-10-01-preview",
      "2018-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Billing",
    "resourceType": "billingAccounts/agreements",
    "instancePath":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/agreements/{agreementName}",
    "pathParams": {
      "billingAccountName": "billingAccountName",
      "agreementName": "name",
    },
    "knownApiVersions": [
      "2024-04-01",
      "2020-05-01",
      "2019-10-01-preview",
      "2018-11-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const BillingProfileInfo = z.looseObject({
  "billingAccountId": z.string().describe(
    "The fully qualified ID that uniquely identifies a billing account.",
  ).nullish(),
  "billingProfileDisplayName": z.string().describe(
    "The name of the billing profile.",
  ).nullish(),
  "billingProfileId": z.string().describe(
    "The friendly ID that uniquely identifies a billing profile.",
  ).nullish(),
  "billingProfileSystemId": z.string().describe(
    "The fully qualified ID that uniquely identifies a billing profile.",
  ).nullish(),
  "indirectRelationshipOrganizationName": z.string().describe(
    "Billing account name. Available for a specific type of agreement.",
  ).nullish(),
});

const Participant = z.looseObject({
  "email": z.string().describe("The email address of the participant.")
    .nullish(),
  "status": z.string().describe("The acceptance status of the participant.")
    .nullish(),
  "statusDate": z.string().describe("The date when the status got changed.")
    .nullish(),
});

const AgreementProperties = z.looseObject({
  "acceptanceMode": z.string().describe(
    "The mode of acceptance for an agreement.",
  ).nullish(),
  "agreementLink": z.string().describe("The URL to download the agreement.")
    .nullish(),
  "billingProfileInfo": z.array(BillingProfileInfo).describe(
    "The list of billing profiles associated with agreement and present only for specific agreements.",
  ).nullish(),
  "category": z.string().describe("The category of the agreement.").nullish(),
  "displayName": z.string().describe(
    "The name of the agreement signed by a customer.",
  ).nullish(),
  "effectiveDate": z.string().describe(
    "The date from which the agreement is effective.",
  ).nullish(),
  "expirationDate": z.string().describe("The date when the agreement expires.")
    .nullish(),
  "participants": z.array(Participant).describe(
    "The list of participants that participates in acceptance of an agreement.",
  ).nullish(),
  "status": z.string().describe("The current status of the agreement.")
    .nullish(),
  "leadBillingAccountName": z.string().describe(
    "The ID of the lead billing account if this agreement is part of the Customer Affiliate Purchase Terms.",
  ).nullish(),
});

const Agreement = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The ID that uniquely identifies an agreement.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AgreementProperties.describe("An agreement.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Dictionary of metadata associated with the resource. It may not be populated for all resource types. Maximum key/value length supported of 256 characters. Keys/value should not empty value nor null. Keys can not contain < > % & \\ ? /",
  ).nullish(),
});

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "billingAccountName": z.string().describe(
    "Path parameter billingAccountName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the billing-account-agreement (path parameter agreementName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Billing/billingAccounts/agreements. Registered at `@swamp/azure/billing/billing-account-agreement`. */
export const model = {
  type: "@swamp/azure/billing/billing-account-agreement",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: billingAccountName, name",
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
        "Microsoft.Billing/billingAccounts/agreements as last read from Azure",
      schema: Agreement,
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
        "A billing-account-agreement found by list, named from its ARM ID",
      schema: Agreement,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets an agreement by ID.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the billing-account-agreement is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List billing-account-agreement resources; each is stored as an item named from its ARM ID. Operations: listByBillingAccount.",
      arguments: z.object({
        listOperation: z.enum(["listByBillingAccount"]).default(
          "listByBillingAccount",
        )
          .describe("Which list operation to call"),
        "expand": z.string().describe("May be used to expand the participants.")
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
  },
};
