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

// Auto-generated extension model for @swamp/azure/edgeorder/address
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.EdgeOrder/addresses.
 *
 * Address Resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EdgeOrder/addresses/{addressName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01",
      "2022-05-01-preview",
      "2021-12-01",
      "2020-12-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EdgeOrder/addresses/{addressName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01",
      "2022-05-01-preview",
      "2021-12-01",
      "2020-12-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EdgeOrder/addresses/{addressName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01",
      "2022-05-01-preview",
      "2021-12-01",
      "2020-12-01-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EdgeOrder/addresses/{addressName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-02-01",
      "2022-05-01-preview",
      "2021-12-01",
      "2020-12-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EdgeOrder/addresses",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01",
      "2022-05-01-preview",
      "2021-12-01",
      "2020-12-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.EdgeOrder/addresses",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01",
      "2022-05-01-preview",
      "2021-12-01",
      "2020-12-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.EdgeOrder",
    "resourceType": "addresses",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EdgeOrder/addresses/{addressName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "addressName": "name",
    },
    "knownApiVersions": [
      "2024-02-01",
      "2022-05-01-preview",
      "2021-12-01",
      "2020-12-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-02-01",
        null,
      ],
      [
        "tags",
        "2021-12-01",
        null,
      ],
      [
        "location",
        "2021-12-01",
        null,
      ],
      [
        "properties",
        "2021-12-01",
        null,
      ],
      [
        "properties.addressClassification",
        "2024-02-01",
        null,
      ],
      [
        "properties.shippingAddress",
        "2021-12-01",
        null,
      ],
      [
        "properties.shippingAddress.streetAddress1",
        "2021-12-01",
        null,
      ],
      [
        "properties.shippingAddress.streetAddress2",
        "2021-12-01",
        null,
      ],
      [
        "properties.shippingAddress.streetAddress3",
        "2021-12-01",
        null,
      ],
      [
        "properties.shippingAddress.city",
        "2021-12-01",
        null,
      ],
      [
        "properties.shippingAddress.stateOrProvince",
        "2021-12-01",
        null,
      ],
      [
        "properties.shippingAddress.country",
        "2021-12-01",
        null,
      ],
      [
        "properties.shippingAddress.postalCode",
        "2021-12-01",
        null,
      ],
      [
        "properties.shippingAddress.zipExtendedCode",
        "2021-12-01",
        null,
      ],
      [
        "properties.shippingAddress.companyName",
        "2021-12-01",
        null,
      ],
      [
        "properties.shippingAddress.addressType",
        "2021-12-01",
        null,
      ],
      [
        "properties.contactDetails",
        "2021-12-01",
        null,
      ],
      [
        "properties.contactDetails.contactName",
        "2021-12-01",
        null,
      ],
      [
        "properties.contactDetails.phone",
        "2021-12-01",
        null,
      ],
      [
        "properties.contactDetails.phoneExtension",
        "2021-12-01",
        null,
      ],
      [
        "properties.contactDetails.mobile",
        "2021-12-01",
        null,
      ],
      [
        "properties.contactDetails.emailList",
        "2021-12-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ShippingAddressInput = z.object({
  "streetAddress1": z.string().describe("Street Address line 1.").nullish(),
  "streetAddress2": z.string().describe("Street Address line 2.").nullish(),
  "streetAddress3": z.string().describe("Street Address line 3.").nullish(),
  "city": z.string().describe("Name of the City.").nullish(),
  "stateOrProvince": z.string().describe("Name of the State or Province.")
    .nullish(),
  "country": z.string().describe("Name of the Country."),
  "postalCode": z.string().describe("Postal code.").nullish(),
  "zipExtendedCode": z.string().describe("Extended Zip Code.").nullish(),
  "companyName": z.string().describe("Name of the company.").nullish(),
  "addressType": z.string().describe(
    "Type of address. Known values: None, Residential, Commercial.",
  ).nullish(),
});

const ContactDetailsInput = z.object({
  "contactName": z.string().describe("Contact name of the person.").nullish(),
  "phone": z.string().describe("Phone number of the contact person.").nullish(),
  "phoneExtension": z.string().describe(
    "Phone extension number of the contact person.",
  ).nullish(),
  "mobile": z.string().describe("Mobile number of the contact person.")
    .nullish(),
  "emailList": z.array(z.string()).describe(
    "List of Email-ids to be notified about job progress.",
  ).nullish(),
});

const ShippingAddressCreate: z.ZodType = z.object({
  "streetAddress1": z.string().nullish(),
  "streetAddress2": z.string().nullish(),
  "streetAddress3": z.string().nullish(),
  "city": z.string().nullish(),
  "stateOrProvince": z.string().nullish(),
  "country": z.string().nullish(),
  "postalCode": z.string().nullish(),
  "zipExtendedCode": z.string().nullish(),
  "companyName": z.string().nullish(),
  "addressType": z.string().nullish(),
});

const ContactDetailsCreate: z.ZodType = z.object({
  "contactName": z.string().nullish(),
  "phone": z.string().nullish(),
  "phoneExtension": z.string().nullish(),
  "mobile": z.string().nullish(),
  "emailList": z.array(z.string()).nullish(),
});

const AddressPropertiesCreate: z.ZodType = z.object({
  "addressClassification": z.string().nullish(),
  "shippingAddress": ShippingAddressCreate.nullish(),
  "contactDetails": ContactDetailsCreate.nullish(),
});

const ShippingAddressUpdate: z.ZodType = z.object({
  "streetAddress1": z.string().nullish(),
  "streetAddress2": z.string().nullish(),
  "streetAddress3": z.string().nullish(),
  "city": z.string().nullish(),
  "stateOrProvince": z.string().nullish(),
  "country": z.string().nullish(),
  "postalCode": z.string().nullish(),
  "zipExtendedCode": z.string().nullish(),
  "companyName": z.string().nullish(),
  "addressType": z.string().nullish(),
});

const ContactDetailsUpdate: z.ZodType = z.object({
  "contactName": z.string().nullish(),
  "phone": z.string().nullish(),
  "phoneExtension": z.string().nullish(),
  "mobile": z.string().nullish(),
  "emailList": z.array(z.string()).nullish(),
});

const AddressUpdatePropertiesUpdate: z.ZodType = z.object({
  "shippingAddress": ShippingAddressUpdate.nullish(),
  "contactDetails": ContactDetailsUpdate.nullish(),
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

const ShippingAddress = z.looseObject({
  "streetAddress1": z.string().describe("Street Address line 1.").nullish(),
  "streetAddress2": z.string().describe("Street Address line 2.").nullish(),
  "streetAddress3": z.string().describe("Street Address line 3.").nullish(),
  "city": z.string().describe("Name of the City.").nullish(),
  "stateOrProvince": z.string().describe("Name of the State or Province.")
    .nullish(),
  "country": z.string().describe("Name of the Country.").nullish(),
  "postalCode": z.string().describe("Postal code.").nullish(),
  "zipExtendedCode": z.string().describe("Extended Zip Code.").nullish(),
  "companyName": z.string().describe("Name of the company.").nullish(),
  "addressType": z.string().describe("Type of address.").nullish(),
});

const ContactDetails = z.looseObject({
  "contactName": z.string().describe("Contact name of the person.").nullish(),
  "phone": z.string().describe("Phone number of the contact person.").nullish(),
  "phoneExtension": z.string().describe(
    "Phone extension number of the contact person.",
  ).nullish(),
  "mobile": z.string().describe("Mobile number of the contact person.")
    .nullish(),
  "emailList": z.array(z.string()).describe(
    "List of Email-ids to be notified about job progress.",
  ).nullish(),
});

const AddressProperties = z.looseObject({
  "addressClassification": z.string().describe(
    "Type of address based on its usage context.",
  ).nullish(),
  "shippingAddress": ShippingAddress.describe(
    "Shipping details for the address.",
  ).nullish(),
  "contactDetails": ContactDetails.describe("Contact details for the address.")
    .nullish(),
  "addressValidationStatus": z.string().describe(
    "Status of address validation.",
  ).nullish(),
  "provisioningState": z.string().describe("Provisioning state").nullish(),
});

const AddressResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the address Resource within the specified resource group. address names must be between 3 and 24 characters in length and use any alphanumeric and underscore only.",
  ).nullish(),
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
  "properties": AddressProperties.describe("Properties of an address.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": AddressPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": AddressUpdatePropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location", "properties"];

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
    "Name of the address (path parameter addressName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "addressClassification": z.string().describe(
      "Type of address based on its usage context. Known values: Shipping, Site.",
    ).nullish(),
    "shippingAddress": ShippingAddressInput.describe(
      "Shipping details for the address.",
    ).nullish(),
    "contactDetails": ContactDetailsInput.describe(
      "Contact details for the address.",
    ).nullish(),
  }).describe("Properties of an address.").nullish(),
});

/** Swamp extension model for Microsoft.EdgeOrder/addresses. Registered at `@swamp/azure/edgeorder/address`. */
export const model = {
  type: "@swamp/azure/edgeorder/address",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties",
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
      description: "Microsoft.EdgeOrder/addresses as last read from Azure",
      schema: AddressResource,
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
      description: "A address found by list, named from its ARM ID",
      schema: AddressResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the address, or converge it to the definition (PUT is idempotent).",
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
      description: "Get information about the specified address.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the address is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update the properties of an existing address.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "Defines the If-Match condition. The patch will be performed only if the ETag of the job on the server matches this value.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete an address.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List address resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "$filter is supported to filter based on shipping address properties. Filter supports only equals operation.",
        ).optional(),
        "$skipToken": z.string().describe(
          "$skipToken is supported on Get list of addresses, which provides the next page in the list of addresses.",
        ).optional(),
        "$top": z.number().int().describe(
          "$top is supported on fetching list of resources. $top=10 means that the first 10 items in the list will be returned to the API caller.",
        ).optional(),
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
