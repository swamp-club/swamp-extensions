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

// Auto-generated extension model for @swamp/azure/desktopvirtualization/host-pool-msix-package
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DesktopVirtualization/hostPools/msixPackages.
 *
 * Schema for MSIX Package properties.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/msixPackages/{msixPackageFullName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-16",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-10-10",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-04-03",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
      "2023-10-04-preview",
      "2023-09-05",
      "2022-10-14-preview",
      "2022-09-09",
      "2022-04-01-preview",
      "2022-02-10-preview",
      "2021-09-03-preview",
      "2021-07-12",
      "2021-04-01-preview",
      "2021-03-09-preview",
      "2021-02-01-preview",
      "2021-01-14-preview",
      "2020-11-10-preview",
      "2020-11-02-preview",
      "2020-10-19-preview",
      "2020-09-21-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/msixPackages/{msixPackageFullName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-16",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-10-10",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-04-03",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
      "2023-10-04-preview",
      "2023-09-05",
      "2022-10-14-preview",
      "2022-09-09",
      "2022-04-01-preview",
      "2022-02-10-preview",
      "2021-09-03-preview",
      "2021-07-12",
      "2021-04-01-preview",
      "2021-03-09-preview",
      "2021-02-01-preview",
      "2021-01-14-preview",
      "2020-11-10-preview",
      "2020-11-02-preview",
      "2020-10-19-preview",
      "2020-09-21-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/msixPackages/{msixPackageFullName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-16",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-10-10",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-04-03",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
      "2023-10-04-preview",
      "2023-09-05",
      "2022-10-14-preview",
      "2022-09-09",
      "2022-04-01-preview",
      "2022-02-10-preview",
      "2021-09-03-preview",
      "2021-07-12",
      "2021-04-01-preview",
      "2021-03-09-preview",
      "2021-02-01-preview",
      "2021-01-14-preview",
      "2020-11-10-preview",
      "2020-11-02-preview",
      "2020-10-19-preview",
      "2020-09-21-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/msixPackages/{msixPackageFullName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-16",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-10-10",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-04-03",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
      "2023-10-04-preview",
      "2023-09-05",
      "2022-10-14-preview",
      "2022-09-09",
      "2022-04-01-preview",
      "2022-02-10-preview",
      "2021-09-03-preview",
      "2021-07-12",
      "2021-04-01-preview",
      "2021-03-09-preview",
      "2021-02-01-preview",
      "2021-01-14-preview",
      "2020-11-10-preview",
      "2020-11-02-preview",
      "2020-10-19-preview",
      "2020-09-21-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/msixPackages",
    "lro": false,
    "query": [
      {
        "arg": "pageSize",
        "wire": "pageSize",
      },
      {
        "arg": "isDescending",
        "wire": "isDescending",
      },
      {
        "arg": "initialSkip",
        "wire": "initialSkip",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-16",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-10-10",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-04-03",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
      "2023-10-04-preview",
      "2023-09-05",
      "2022-10-14-preview",
      "2022-09-09",
      "2022-04-01-preview",
      "2022-02-10-preview",
      "2021-09-03-preview",
      "2021-07-12",
      "2021-04-01-preview",
      "2021-03-09-preview",
      "2021-02-01-preview",
      "2021-01-14-preview",
      "2020-11-10-preview",
      "2020-11-02-preview",
      "2020-10-19-preview",
      "2020-09-21-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DesktopVirtualization",
    "resourceType": "hostPools/msixPackages",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/msixPackages/{msixPackageFullName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "hostPoolName": "hostPoolName",
      "msixPackageFullName": "name",
    },
    "knownApiVersions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-16",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-10-10",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-04-03",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
      "2023-10-04-preview",
      "2023-09-05",
      "2022-10-14-preview",
      "2022-09-09",
      "2022-04-01-preview",
      "2022-02-10-preview",
      "2021-09-03-preview",
      "2021-07-12",
      "2021-04-01-preview",
      "2021-03-09-preview",
      "2021-02-01-preview",
      "2021-01-14-preview",
      "2020-11-10-preview",
      "2020-11-02-preview",
      "2020-10-19-preview",
      "2020-09-21-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-04-16",
        null,
      ],
      [
        "properties",
        "2021-07-12",
        null,
      ],
      [
        "properties.imagePath",
        "2021-07-12",
        null,
      ],
      [
        "properties.packageName",
        "2021-07-12",
        null,
      ],
      [
        "properties.packageFamilyName",
        "2021-07-12",
        null,
      ],
      [
        "properties.displayName",
        "2021-07-12",
        null,
      ],
      [
        "properties.packageRelativePath",
        "2021-07-12",
        null,
      ],
      [
        "properties.isRegularRegistration",
        "2021-07-12",
        null,
      ],
      [
        "properties.isActive",
        "2021-07-12",
        null,
      ],
      [
        "properties.packageDependencies",
        "2021-07-12",
        null,
      ],
      [
        "properties.packageDependencies[].dependencyName",
        "2021-07-12",
        null,
      ],
      [
        "properties.packageDependencies[].publisher",
        "2021-07-12",
        null,
      ],
      [
        "properties.packageDependencies[].minVersion",
        "2021-07-12",
        null,
      ],
      [
        "properties.version",
        "2021-07-12",
        null,
      ],
      [
        "properties.lastUpdated",
        "2021-07-12",
        null,
      ],
      [
        "properties.packageApplications",
        "2021-07-12",
        null,
      ],
      [
        "properties.packageApplications[].appId",
        "2021-07-12",
        null,
      ],
      [
        "properties.packageApplications[].description",
        "2021-07-12",
        null,
      ],
      [
        "properties.packageApplications[].appUserModelID",
        "2021-07-12",
        null,
      ],
      [
        "properties.packageApplications[].friendlyName",
        "2021-07-12",
        null,
      ],
      [
        "properties.packageApplications[].iconImageName",
        "2021-07-12",
        null,
      ],
      [
        "properties.packageApplications[].rawIcon",
        "2021-07-12",
        null,
      ],
      [
        "properties.packageApplications[].rawPng",
        "2021-07-12",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const MsixPackageDependenciesInput = z.object({
  "dependencyName": z.string().describe("Name of package dependency.")
    .nullish(),
  "publisher": z.string().describe("Name of dependency publisher.").nullish(),
  "minVersion": z.string().describe("Dependency version required.").nullish(),
});

const MsixPackageApplicationsInput = z.object({
  "appId": z.string().describe(
    "Package Application Id, found in appxmanifest.xml.",
  ).nullish(),
  "description": z.string().describe("Description of Package Application.")
    .nullish(),
  "appUserModelID": z.string().describe(
    "Used to activate Package Application. Consists of Package Name and ApplicationID. Found in appxmanifest.xml.",
  ).nullish(),
  "friendlyName": z.string().describe("User friendly name.").nullish(),
  "iconImageName": z.string().describe("User friendly name.").nullish(),
  "rawIcon": z.string().describe("the icon a 64 bit string as a byte array.")
    .nullish(),
  "rawPng": z.string().describe("the icon a 64 bit string as a byte array.")
    .nullish(),
});

const MSIXPackagePropertiesInput = z.object({
  "imagePath": z.string().describe("VHD/CIM image path on Network Share.")
    .nullish(),
  "packageName": z.string().describe("Package Name from appxmanifest.xml.")
    .nullish(),
  "packageFamilyName": z.string().describe(
    "Package Family Name from appxmanifest.xml. Contains Package Name and Publisher name.",
  ).nullish(),
  "displayName": z.string().describe(
    "User friendly Name to be displayed in the portal.",
  ).nullish(),
  "packageRelativePath": z.string().describe(
    "Relative Path to the package inside the image.",
  ).nullish(),
  "isRegularRegistration": z.boolean().describe(
    "Specifies how to register Package in feed.",
  ).nullish(),
  "isActive": z.boolean().describe(
    "Make this version of the package the active one across the hostpool.",
  ).nullish(),
  "packageDependencies": z.array(MsixPackageDependenciesInput).describe(
    "List of package dependencies.",
  ).nullish(),
  "version": z.string().describe(
    "Package version found in the appxmanifest.xml.",
  ).nullish(),
  "lastUpdated": z.string().describe(
    "Date Package was last updated, found in the appxmanifest.xml.",
  ).nullish(),
  "packageApplications": z.array(MsixPackageApplicationsInput).describe(
    "List of package applications.",
  ).nullish(),
});

const MsixPackageDependenciesCreate: z.ZodType = z.object({
  "dependencyName": z.string().nullish(),
  "publisher": z.string().nullish(),
  "minVersion": z.string().nullish(),
});

const MsixPackageApplicationsCreate: z.ZodType = z.object({
  "appId": z.string().nullish(),
  "description": z.string().nullish(),
  "appUserModelID": z.string().nullish(),
  "friendlyName": z.string().nullish(),
  "iconImageName": z.string().nullish(),
  "rawIcon": z.string().nullish(),
  "rawPng": z.string().nullish(),
});

const MSIXPackagePropertiesCreate: z.ZodType = z.object({
  "imagePath": z.string().nullish(),
  "packageName": z.string().nullish(),
  "packageFamilyName": z.string().nullish(),
  "displayName": z.string().nullish(),
  "packageRelativePath": z.string().nullish(),
  "isRegularRegistration": z.boolean().nullish(),
  "isActive": z.boolean().nullish(),
  "packageDependencies": z.array(MsixPackageDependenciesCreate).nullish(),
  "version": z.string().nullish(),
  "lastUpdated": z.string().nullish(),
  "packageApplications": z.array(MsixPackageApplicationsCreate).nullish(),
});

const MSIXPackagePatchPropertiesUpdate: z.ZodType = z.object({
  "isActive": z.boolean().nullish(),
  "isRegularRegistration": z.boolean().nullish(),
  "displayName": z.string().nullish(),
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

const MsixPackageDependencies = z.looseObject({
  "dependencyName": z.string().describe("Name of package dependency.")
    .nullish(),
  "publisher": z.string().describe("Name of dependency publisher.").nullish(),
  "minVersion": z.string().describe("Dependency version required.").nullish(),
});

const MsixPackageApplications = z.looseObject({
  "appId": z.string().describe(
    "Package Application Id, found in appxmanifest.xml.",
  ).nullish(),
  "description": z.string().describe("Description of Package Application.")
    .nullish(),
  "appUserModelID": z.string().describe(
    "Used to activate Package Application. Consists of Package Name and ApplicationID. Found in appxmanifest.xml.",
  ).nullish(),
  "friendlyName": z.string().describe("User friendly name.").nullish(),
  "iconImageName": z.string().describe("User friendly name.").nullish(),
  "rawIcon": z.string().describe("the icon a 64 bit string as a byte array.")
    .nullish(),
  "rawPng": z.string().describe("the icon a 64 bit string as a byte array.")
    .nullish(),
});

const MSIXPackageProperties = z.looseObject({
  "imagePath": z.string().describe("VHD/CIM image path on Network Share.")
    .nullish(),
  "packageName": z.string().describe("Package Name from appxmanifest.xml.")
    .nullish(),
  "packageFamilyName": z.string().describe(
    "Package Family Name from appxmanifest.xml. Contains Package Name and Publisher name.",
  ).nullish(),
  "displayName": z.string().describe(
    "User friendly Name to be displayed in the portal.",
  ).nullish(),
  "packageRelativePath": z.string().describe(
    "Relative Path to the package inside the image.",
  ).nullish(),
  "isRegularRegistration": z.boolean().describe(
    "Specifies how to register Package in feed.",
  ).nullish(),
  "isActive": z.boolean().describe(
    "Make this version of the package the active one across the hostpool.",
  ).nullish(),
  "packageDependencies": z.array(MsixPackageDependencies).describe(
    "List of package dependencies.",
  ).nullish(),
  "version": z.string().describe(
    "Package version found in the appxmanifest.xml.",
  ).nullish(),
  "lastUpdated": z.string().describe(
    "Date Package was last updated, found in the appxmanifest.xml.",
  ).nullish(),
  "packageApplications": z.array(MsixPackageApplications).describe(
    "List of package applications.",
  ).nullish(),
});

const MSIXPackage = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The version specific package full name of the MSIX package within specified hostpool",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": MSIXPackageProperties.describe(
    "Detailed properties for MSIX Package",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": MSIXPackagePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": MSIXPackagePatchPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "hostPoolName": z.string().describe("Path parameter hostPoolName.")
    .optional(),
  "name": z.string().describe(
    "Name of the host-pool-msix-package (path parameter msixPackageFullName).",
  ).optional(),
  "properties": z.object({
    "imagePath": z.string().describe("VHD/CIM image path on Network Share.")
      .nullish(),
    "packageName": z.string().describe("Package Name from appxmanifest.xml.")
      .nullish(),
    "packageFamilyName": z.string().describe(
      "Package Family Name from appxmanifest.xml. Contains Package Name and Publisher name.",
    ).nullish(),
    "displayName": z.string().describe(
      "User friendly Name to be displayed in the portal.",
    ).nullish(),
    "packageRelativePath": z.string().describe(
      "Relative Path to the package inside the image.",
    ).nullish(),
    "isRegularRegistration": z.boolean().describe(
      "Specifies how to register Package in feed.",
    ).nullish(),
    "isActive": z.boolean().describe(
      "Make this version of the package the active one across the hostpool.",
    ).nullish(),
    "packageDependencies": z.array(MsixPackageDependenciesInput).describe(
      "List of package dependencies.",
    ).nullish(),
    "version": z.string().describe(
      "Package version found in the appxmanifest.xml.",
    ).nullish(),
    "lastUpdated": z.string().describe(
      "Date Package was last updated, found in the appxmanifest.xml.",
    ).nullish(),
    "packageApplications": z.array(MsixPackageApplicationsInput).describe(
      "List of package applications.",
    ).nullish(),
  }).describe("Detailed properties for MSIX Package").nullish(),
});

/** Swamp extension model for Microsoft.DesktopVirtualization/hostPools/msixPackages. Registered at `@swamp/azure/desktopvirtualization/host-pool-msix-package`. */
export const model = {
  type: "@swamp/azure/desktopvirtualization/host-pool-msix-package",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.DesktopVirtualization/hostPools/msixPackages as last read from Azure",
      schema: MSIXPackage,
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
        "A host-pool-msix-package found by list, named from its ARM ID",
      schema: MSIXPackage,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the host-pool-msix-package, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a msixpackage.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the host-pool-msix-package is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update an  MSIX Package.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Remove an MSIX Package.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List host-pool-msix-package resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "pageSize": z.number().int().describe("Number of items per page.")
          .optional(),
        "isDescending": z.boolean().describe(
          "Indicates whether the collection is descending.",
        ).optional(),
        "initialSkip": z.number().int().describe(
          "Initial number of items to skip.",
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
