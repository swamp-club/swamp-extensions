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

// Auto-generated extension model for @swamp/azure/peering/peer-asn
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Peering/peerAsns.
 *
 * The essential information related to the peer's ASN.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Peering/peerAsns/{peerAsnName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-10-01",
      "2020-04-01",
      "2020-01-01-preview",
      "2019-09-01-preview",
      "2019-08-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Peering/peerAsns/{peerAsnName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-10-01",
      "2020-04-01",
      "2020-01-01-preview",
      "2019-09-01-preview",
      "2019-08-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Peering/peerAsns/{peerAsnName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-10-01",
      "2020-04-01",
      "2020-01-01-preview",
      "2019-09-01-preview",
      "2019-08-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Peering/peerAsns",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-10-01",
      "2020-04-01",
      "2020-01-01-preview",
      "2019-09-01-preview",
      "2019-08-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Peering",
    "resourceType": "peerAsns",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Peering/peerAsns/{peerAsnName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "peerAsnName": "name",
    },
    "knownApiVersions": [
      "2025-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-10-01",
      "2020-04-01",
      "2020-01-01-preview",
      "2019-09-01-preview",
      "2019-08-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-05-01",
        null,
      ],
      [
        "properties",
        "2020-04-01",
        null,
      ],
      [
        "properties.peerAsn",
        "2020-04-01",
        null,
      ],
      [
        "properties.peerContactDetail",
        "2020-04-01",
        null,
      ],
      [
        "properties.peerContactDetail[].role",
        "2020-04-01",
        null,
      ],
      [
        "properties.peerContactDetail[].email",
        "2020-04-01",
        null,
      ],
      [
        "properties.peerContactDetail[].phone",
        "2020-04-01",
        null,
      ],
      [
        "properties.peerName",
        "2020-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ContactDetailInput = z.object({
  "role": z.string().describe(
    "The role of the contact. Known values: Noc, Policy, Technical, Service, Escalation, Other.",
  ).nullish(),
  "email": z.string().describe("The e-mail address of the contact.").nullish(),
  "phone": z.string().describe("The phone number of the contact.").nullish(),
});

const PeerAsnPropertiesInput = z.object({
  "peerAsn": z.number().int().describe(
    "The Autonomous System Number (ASN) of the peer.",
  ).nullish(),
  "peerContactDetail": z.array(ContactDetailInput).describe(
    "The contact details of the peer.",
  ).nullish(),
  "peerName": z.string().describe("The name of the peer.").nullish(),
});

const ContactDetailCreate: z.ZodType = z.object({
  "role": z.string().nullish(),
  "email": z.string().nullish(),
  "phone": z.string().nullish(),
});

const PeerAsnPropertiesCreate: z.ZodType = z.object({
  "peerAsn": z.number().int().nullish(),
  "peerContactDetail": z.array(ContactDetailCreate).nullish(),
  "peerName": z.string().nullish(),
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

const ContactDetail = z.looseObject({
  "role": z.string().describe("The role of the contact.").nullish(),
  "email": z.string().describe("The e-mail address of the contact.").nullish(),
  "phone": z.string().describe("The phone number of the contact.").nullish(),
});

const PeerAsnProperties = z.looseObject({
  "peerAsn": z.number().int().describe(
    "The Autonomous System Number (ASN) of the peer.",
  ).nullish(),
  "peerContactDetail": z.array(ContactDetail).describe(
    "The contact details of the peer.",
  ).nullish(),
  "peerName": z.string().describe("The name of the peer.").nullish(),
  "validationState": z.string().describe(
    "The validation state of the ASN associated with the peer.",
  ).nullish(),
  "errorMessage": z.string().describe(
    "The error message for the validation state",
  ).nullish(),
});

const PeerAsn = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The peer ASN name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PeerAsnProperties.describe(
    "The properties that define a peer's ASN.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": PeerAsnPropertiesCreate.nullish(),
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
  "name": z.string().describe(
    "Name of the peer-asn (path parameter peerAsnName).",
  ).optional(),
  "properties": PeerAsnPropertiesInput.describe(
    "The properties that define a peer's ASN.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Peering/peerAsns. Registered at `@swamp/azure/peering/peer-asn`. */
export const model = {
  type: "@swamp/azure/peering/peer-asn",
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
      description: "Microsoft.Peering/peerAsns as last read from Azure",
      schema: PeerAsn,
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
      description: "A peer-asn found by list, named from its ARM ID",
      schema: PeerAsn,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the peer-asn, or converge it to the definition (PUT is idempotent).",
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
        "Gets the peer ASN with the specified name under the given subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the peer-asn is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes an existing peer ASN with the specified name under the given subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List peer-asn resources; each is stored as an item named from its ARM ID. Operations: listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listBySubscription"]).default(
          "listBySubscription",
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
