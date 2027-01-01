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

// Auto-generated extension model for @swamp/azure/networksecurity/agent-fabric-egress-trust-bundle
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.NetworkSecurity/agentFabrics/egressTrustBundles.
 *
 * The egress TLS-inspection trust bundle for an agent fabric.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/agentFabrics/{agentFabricName}/egressTrustBundles/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-03-preview",
      "2026-11-02-preview",
      "2026-11-01-preview",
      "2026-10-07-preview",
    ],
  },
  "list:listByParent": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/agentFabrics/{agentFabricName}/egressTrustBundles",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-03-preview",
      "2026-11-02-preview",
      "2026-11-01-preview",
      "2026-10-07-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.NetworkSecurity",
    "resourceType": "agentFabrics/egressTrustBundles",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/agentFabrics/{agentFabricName}/egressTrustBundles/default",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "agentFabricName": "agentFabricName",
    },
    "knownApiVersions": [
      "2026-11-03-preview",
      "2026-11-02-preview",
      "2026-11-01-preview",
      "2026-10-07-preview",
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

const EgressTrustBundleCertificate = z.looseObject({
  "certificateId": z.string().describe(
    "Stable identifier of this anchor, unique within the bundle. Derived from the\ncertificate itself, so it is identical wherever the same anchor is served.",
  ).nullish(),
  "pem": z.string().describe(
    "The PEM-encoded X.509 public certificate. This never contains private key material.",
  ).nullish(),
  "thumbprintSha256": z.string().describe(
    "Lowercase hexadecimal SHA-256 fingerprint of the certificate's DER encoding.",
  ).nullish(),
  "notBefore": z.string().describe(
    "The time from which the certificate is valid.",
  ).nullish(),
  "notAfter": z.string().describe(
    "The time after which the certificate is no longer valid.",
  ).nullish(),
});

const EgressTrustBundleProperties = z.looseObject({
  "certificates": z.array(EgressTrustBundleCertificate).describe(
    "The public certificate authority anchors that make up the bundle, ordered with the\ncurrently signing anchor first. Always contains at least one entry.",
  ).nullish(),
  "bundleVersion": z.string().describe(
    "Opaque identifier of this bundle's content. It changes whenever the set of anchors\nchanges and is stable otherwise, so a caller can record what a sandbox was provisioned\nwith and detect drift without comparing certificate bytes.",
  ).nullish(),
  "cacheValiditySeconds": z.number().int().describe(
    "How long, in seconds, a caller may serve this bundle from its own cache. This is a\nceiling, not a target: refresh well before it elapses, at roughly half this value, so a\ntransient failure still leaves time to retry before the cached copy must be discarded.\nThe service sets this value and may change it to steer how often callers re-read, so\nhonour the value returned rather than hard-coding an interval. Callers are expected to\ncache; a synchronous dependency on this operation during every sandbox launch is not\nintended.",
  ).nullish(),
  "cacheExpiresAt": z.string().describe(
    "The absolute deadline matching `cacheValiditySeconds`. A cached copy must not be used\nafter this instant without re-reading. Reaching it means the earlier refresh was missed\nor failing; a caller that cannot obtain an acceptable bundle must fail or retry\nbring-up rather than silently skip anchor installation.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the resource. This resource is computed rather than\nprovisioned, so a successful read always reports `Succeeded`.",
  ).nullish(),
});

const EgressTrustBundle = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the EgressTrustBundle").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": EgressTrustBundleProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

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
  "agentFabricName": z.string().describe("Path parameter agentFabricName.")
    .optional(),
});

/** Swamp extension model for Microsoft.NetworkSecurity/agentFabrics/egressTrustBundles. Registered at `@swamp/azure/networksecurity/agent-fabric-egress-trust-bundle`. */
export const model = {
  type: "@swamp/azure/networksecurity/agent-fabric-egress-trust-bundle",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, resourceGroupName, agentFabricName",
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
        "Microsoft.NetworkSecurity/agentFabrics/egressTrustBundles as last read from Azure",
      schema: EgressTrustBundle,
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
        "A agent-fabric-egress-trust-bundle found by list, named from its ARM ID",
      schema: EgressTrustBundle,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Gets the egress TLS-inspection trust bundle for the fabric.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the agent-fabric-egress-trust-bundle is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List agent-fabric-egress-trust-bundle resources; each is stored as an item named from its ARM ID. Operations: listByParent.",
      arguments: z.object({
        listOperation: z.enum(["listByParent"]).default("listByParent")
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
