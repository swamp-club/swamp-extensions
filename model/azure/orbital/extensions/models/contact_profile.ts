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

// Auto-generated extension model for @swamp/azure/orbital/contact-profile
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Orbital/contactProfiles.
 *
 * Gets the specified contact Profile in a specified resource group.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Orbital/contactProfiles/{contactProfileName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-11-01",
      "2022-03-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Orbital/contactProfiles/{contactProfileName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-11-01",
      "2022-03-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Orbital/contactProfiles/{contactProfileName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-11-01",
      "2022-03-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Orbital/contactProfiles/{contactProfileName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2022-11-01",
      "2022-03-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Orbital/contactProfiles",
    "lro": false,
    "query": [
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-11-01",
      "2022-03-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Orbital/contactProfiles",
    "lro": false,
    "query": [
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-11-01",
      "2022-03-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Orbital",
    "resourceType": "contactProfiles",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Orbital/contactProfiles/{contactProfileName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "contactProfileName": "name",
    },
    "knownApiVersions": [
      "2022-11-01",
      "2022-03-01",
    ],
    "fieldVersions": [
      [
        "properties.thirdPartyConfigurations",
        "2022-11-01",
        null,
      ],
      [
        "properties.thirdPartyConfigurations[].providerName",
        "2022-11-01",
        null,
      ],
      [
        "properties.thirdPartyConfigurations[].missionConfiguration",
        "2022-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ContactProfileThirdPartyConfigurationInput = z.object({
  "providerName": z.string().describe("Name of the third-party provider."),
  "missionConfiguration": z.string().describe(
    "Name of string referencing the configuration describing contact set-up for a particular mission. Expected values are those which have been created in collaboration with the partner network.",
  ),
});

const EndPointInput = z.object({
  "ipAddress": z.string().describe("IP Address (IPv4)."),
  "endPointName": z.string().describe("Name of an end point."),
  "port": z.string().describe("TCP port to listen on to receive data."),
  "protocol": z.string().describe(
    "Protocol either UDP or TCP. Known values: TCP, UDP.",
  ),
});

const ContactProfileLinkChannelInput = z.object({
  "name": z.string().describe("Channel name."),
  "centerFrequencyMHz": z.number().describe("Center Frequency in MHz."),
  "bandwidthMHz": z.number().describe("Bandwidth in MHz."),
  "endPoint": EndPointInput.describe(
    "Customer end point to store and retrieve data during a contact with the spacecraft.",
  ),
  "modulationConfiguration": z.string().describe(
    "Copy of the modem configuration file such as Kratos QRadio. Only valid for uplink directions. If provided, the modem connects to the customer endpoint and accepts commands from the customer instead of a VITA.49 stream.",
  ).nullish(),
  "demodulationConfiguration": z.string().describe(
    "Copy of the modem configuration file such as Kratos QRadio or Kratos QuantumRx. Only valid for downlink directions. If provided, the modem connects to the customer endpoint and sends demodulated data instead of a VITA.49 stream.",
  ).nullish(),
  "encodingConfiguration": z.string().describe("Currently unused.").nullish(),
  "decodingConfiguration": z.string().describe("Currently unused.").nullish(),
});

const ContactProfileLinkInput = z.object({
  "name": z.string().describe("Link name."),
  "polarization": z.string().describe(
    "Polarization. e.g. (RHCP, LHCP). Known values: RHCP, LHCP, linearVertical, linearHorizontal.",
  ),
  "direction": z.string().describe(
    "Direction (Uplink or Downlink). Known values: Uplink, Downlink.",
  ),
  "gainOverTemperature": z.number().describe(
    "Gain to noise temperature in db/K. It is the required G/T by the customer. Not used yet.",
  ).nullish(),
  "eirpdBW": z.number().describe(
    "Effective Isotropic Radiated Power (EIRP) in dBW. It is the required EIRP by the customer. Not used yet.",
  ).nullish(),
  "channels": z.array(ContactProfileLinkChannelInput).describe(
    "Contact Profile Link Channel.",
  ),
});

const ContactProfileThirdPartyConfigurationCreate: z.ZodType = z.object({
  "providerName": z.string().nullish(),
  "missionConfiguration": z.string().nullish(),
});

const EndPointCreate: z.ZodType = z.object({
  "ipAddress": z.string().nullish(),
  "endPointName": z.string().nullish(),
  "port": z.string().nullish(),
  "protocol": z.string().nullish(),
});

const ContactProfileLinkChannelCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "centerFrequencyMHz": z.number().nullish(),
  "bandwidthMHz": z.number().nullish(),
  "endPoint": EndPointCreate.nullish(),
  "modulationConfiguration": z.string().nullish(),
  "demodulationConfiguration": z.string().nullish(),
  "encodingConfiguration": z.string().nullish(),
  "decodingConfiguration": z.string().nullish(),
});

const ContactProfileLinkCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "polarization": z.string().nullish(),
  "direction": z.string().nullish(),
  "gainOverTemperature": z.number().nullish(),
  "eirpdBW": z.number().nullish(),
  "channels": z.array(ContactProfileLinkChannelCreate).nullish(),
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

const ContactProfileThirdPartyConfiguration = z.looseObject({
  "providerName": z.string().describe("Name of the third-party provider.")
    .nullish(),
  "missionConfiguration": z.string().describe(
    "Name of string referencing the configuration describing contact set-up for a particular mission. Expected values are those which have been created in collaboration with the partner network.",
  ).nullish(),
});

const EndPoint = z.looseObject({
  "ipAddress": z.string().describe("IP Address (IPv4).").nullish(),
  "endPointName": z.string().describe("Name of an end point.").nullish(),
  "port": z.string().describe("TCP port to listen on to receive data.")
    .nullish(),
  "protocol": z.string().describe("Protocol either UDP or TCP.").nullish(),
});

const ContactProfileLinkChannel = z.looseObject({
  "name": z.string().describe("Channel name.").nullish(),
  "centerFrequencyMHz": z.number().describe("Center Frequency in MHz.")
    .nullish(),
  "bandwidthMHz": z.number().describe("Bandwidth in MHz.").nullish(),
  "endPoint": EndPoint.describe(
    "Customer end point to store and retrieve data during a contact with the spacecraft.",
  ).nullish(),
  "modulationConfiguration": z.string().describe(
    "Copy of the modem configuration file such as Kratos QRadio. Only valid for uplink directions. If provided, the modem connects to the customer endpoint and accepts commands from the customer instead of a VITA.49 stream.",
  ).nullish(),
  "demodulationConfiguration": z.string().describe(
    "Copy of the modem configuration file such as Kratos QRadio or Kratos QuantumRx. Only valid for downlink directions. If provided, the modem connects to the customer endpoint and sends demodulated data instead of a VITA.49 stream.",
  ).nullish(),
  "encodingConfiguration": z.string().describe("Currently unused.").nullish(),
  "decodingConfiguration": z.string().describe("Currently unused.").nullish(),
});

const ContactProfileLink = z.looseObject({
  "name": z.string().describe("Link name.").nullish(),
  "polarization": z.string().describe("Polarization. e.g. (RHCP, LHCP).")
    .nullish(),
  "direction": z.string().describe("Direction (Uplink or Downlink).").nullish(),
  "gainOverTemperature": z.number().describe(
    "Gain to noise temperature in db/K. It is the required G/T by the customer. Not used yet.",
  ).nullish(),
  "eirpdBW": z.number().describe(
    "Effective Isotropic Radiated Power (EIRP) in dBW. It is the required EIRP by the customer. Not used yet.",
  ).nullish(),
  "channels": z.array(ContactProfileLinkChannel).describe(
    "Contact Profile Link Channel.",
  ).nullish(),
});

const ContactProfile = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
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
  "properties": z.looseObject({
    "provisioningState": z.string().describe(
      "The current state of the resource's creation, deletion, or modification.",
    ).nullish(),
    "minimumViableContactDuration": z.string().describe(
      "Minimum viable contact duration in ISO 8601 format. Used for listing the available contacts with a spacecraft at a given ground station.",
    ).nullish(),
    "minimumElevationDegrees": z.number().describe(
      "Minimum viable elevation for the contact in decimal degrees. Used for listing the available contacts with a spacecraft at a given ground station.",
    ).nullish(),
    "autoTrackingConfiguration": z.string().describe(
      "Auto-tracking configuration.",
    ).nullish(),
    "eventHubUri": z.string().describe(
      "ARM resource identifier of the Event Hub used for telemetry. Requires granting Orbital Resource Provider the rights to send telemetry into the hub.",
    ).nullish(),
    "networkConfiguration": z.looseObject({
      "subnetId": z.string().describe(
        "ARM resource identifier of the subnet delegated to the Microsoft.Orbital/orbitalGateways. Needs to be at least a class C subnet, and should not have any IP created in it.",
      ).nullish(),
    }).describe("Network configuration of customer virtual network.").nullish(),
    "thirdPartyConfigurations": z.array(ContactProfileThirdPartyConfiguration)
      .describe(
        "Third-party mission configuration of the Contact Profile. Describes RF links, modem processing, and IP endpoints.",
      ).nullish(),
    "links": z.array(ContactProfileLink).describe(
      "Links of the Contact Profile. Describes RF links, modem processing, and IP endpoints.",
    ).nullish(),
  }).describe("Properties of the contact profile resource.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": z.object({
    "provisioningState": z.string().nullish(),
    "minimumViableContactDuration": z.string().nullish(),
    "minimumElevationDegrees": z.number().nullish(),
    "autoTrackingConfiguration": z.string().nullish(),
    "eventHubUri": z.string().nullish(),
    "networkConfiguration": z.object({
      "subnetId": z.string().nullish(),
    }).nullish(),
    "thirdPartyConfigurations": z.array(
      ContactProfileThirdPartyConfigurationCreate,
    ).nullish(),
    "links": z.array(ContactProfileLinkCreate).nullish(),
  }).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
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
    "Name of the contact-profile (path parameter contactProfileName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "provisioningState": z.string().describe(
      "The current state of the resource's creation, deletion, or modification.",
    ).nullish(),
    "minimumViableContactDuration": z.string().describe(
      "Minimum viable contact duration in ISO 8601 format. Used for listing the available contacts with a spacecraft at a given ground station.",
    ).nullish(),
    "minimumElevationDegrees": z.number().describe(
      "Minimum viable elevation for the contact in decimal degrees. Used for listing the available contacts with a spacecraft at a given ground station.",
    ).nullish(),
    "autoTrackingConfiguration": z.enum(["disabled", "xBand", "sBand"])
      .describe("Auto-tracking configuration.").nullish(),
    "eventHubUri": z.string().describe(
      "ARM resource identifier of the Event Hub used for telemetry. Requires granting Orbital Resource Provider the rights to send telemetry into the hub.",
    ).nullish(),
    "networkConfiguration": z.object({
      "subnetId": z.string().describe(
        "ARM resource identifier of the subnet delegated to the Microsoft.Orbital/orbitalGateways. Needs to be at least a class C subnet, and should not have any IP created in it.",
      ),
    }).describe("Network configuration of customer virtual network."),
    "thirdPartyConfigurations": z.array(
      ContactProfileThirdPartyConfigurationInput,
    ).describe(
      "Third-party mission configuration of the Contact Profile. Describes RF links, modem processing, and IP endpoints.",
    ).nullish(),
    "links": z.array(ContactProfileLinkInput).describe(
      "Links of the Contact Profile. Describes RF links, modem processing, and IP endpoints.",
    ),
  }).describe("Properties of the contact profile resource.").nullish(),
});

/** Swamp extension model for Microsoft.Orbital/contactProfiles. Registered at `@swamp/azure/orbital/contact-profile`. */
export const model = {
  type: "@swamp/azure/orbital/contact-profile",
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
      description: "Microsoft.Orbital/contactProfiles as last read from Azure",
      schema: ContactProfile,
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
      description: "A contact-profile found by list, named from its ARM ID",
      schema: ContactProfile,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the contact-profile, or converge it to the definition (PUT is idempotent).",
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
        "Gets the specified contact Profile in a specified resource group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the contact-profile is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates the specified contact profile tags.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a specified contact profile resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List contact-profile resources; each is stored as an item named from its ARM ID. Operations: list, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["list", "listBySubscription"]).default("list")
          .describe("Which list operation to call"),
        "$skiptoken": z.string().describe(
          "An opaque string that the resource provider uses to skip over previously-returned results. This is used when a previous list operation call returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls.",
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
