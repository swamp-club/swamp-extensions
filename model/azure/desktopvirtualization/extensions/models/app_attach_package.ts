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

// Auto-generated extension model for @swamp/azure/desktopvirtualization/app-attach-package
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DesktopVirtualization/appAttachPackages.
 *
 * Schema for App Attach Package properties.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/appAttachPackages/{appAttachPackageName}",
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
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/appAttachPackages/{appAttachPackageName}",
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
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/appAttachPackages/{appAttachPackageName}",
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
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/appAttachPackages/{appAttachPackageName}",
    "lro": false,
    "query": [
      {
        "arg": "force",
        "wire": "force",
      },
    ],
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
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/appAttachPackages",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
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
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DesktopVirtualization/appAttachPackages",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DesktopVirtualization",
    "resourceType": "appAttachPackages",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/appAttachPackages/{appAttachPackageName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "appAttachPackageName": "name",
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
    ],
    "fieldVersions": [
      [
        "name",
        "2026-04-16",
        null,
      ],
      [
        "tags",
        "2024-04-03",
        null,
      ],
      [
        "location",
        "2024-04-03",
        null,
      ],
      [
        "properties",
        "2024-04-03",
        null,
      ],
      [
        "properties.image",
        "2024-04-03",
        null,
      ],
      [
        "properties.image.packageAlias",
        "2024-04-03",
        null,
      ],
      [
        "properties.image.imagePath",
        "2024-04-03",
        null,
      ],
      [
        "properties.image.packageName",
        "2024-04-03",
        null,
      ],
      [
        "properties.image.packageFamilyName",
        "2024-04-03",
        null,
      ],
      [
        "properties.image.packageFullName",
        "2024-04-03",
        null,
      ],
      [
        "properties.image.displayName",
        "2024-04-03",
        null,
      ],
      [
        "properties.image.packageRelativePath",
        "2024-04-03",
        null,
      ],
      [
        "properties.image.isRegularRegistration",
        "2024-04-03",
        null,
      ],
      [
        "properties.image.isActive",
        "2024-04-03",
        null,
      ],
      [
        "properties.image.packageDependencies",
        "2024-04-03",
        null,
      ],
      [
        "properties.image.packageDependencies[].dependencyName",
        "2024-04-03",
        null,
      ],
      [
        "properties.image.packageDependencies[].publisher",
        "2024-04-03",
        null,
      ],
      [
        "properties.image.packageDependencies[].minVersion",
        "2024-04-03",
        null,
      ],
      [
        "properties.image.version",
        "2024-04-03",
        null,
      ],
      [
        "properties.image.lastUpdated",
        "2024-04-03",
        null,
      ],
      [
        "properties.image.packageApplications",
        "2024-04-03",
        null,
      ],
      [
        "properties.image.packageApplications[].appId",
        "2024-04-03",
        null,
      ],
      [
        "properties.image.packageApplications[].description",
        "2024-04-03",
        null,
      ],
      [
        "properties.image.packageApplications[].appUserModelID",
        "2024-04-03",
        null,
      ],
      [
        "properties.image.packageApplications[].friendlyName",
        "2024-04-03",
        null,
      ],
      [
        "properties.image.packageApplications[].iconImageName",
        "2024-04-03",
        null,
      ],
      [
        "properties.image.packageApplications[].rawIcon",
        "2024-04-03",
        null,
      ],
      [
        "properties.image.packageApplications[].rawPng",
        "2024-04-03",
        null,
      ],
      [
        "properties.image.certificateName",
        "2024-04-03",
        null,
      ],
      [
        "properties.image.certificateExpiry",
        "2024-04-03",
        null,
      ],
      [
        "properties.image.isPackageTimestamped",
        "2024-04-03",
        null,
      ],
      [
        "properties.hostPoolReferences",
        "2024-04-03",
        null,
      ],
      [
        "properties.keyVaultURL",
        "2024-04-03",
        null,
      ],
      [
        "properties.failHealthCheckOnStagingFailure",
        "2024-04-03",
        null,
      ],
      [
        "properties.packageOwnerName",
        "2026-04-16",
        null,
      ],
      [
        "properties.packageLookbackUrl",
        "2026-04-16",
        null,
      ],
      [
        "properties.customData",
        "2026-04-16",
        null,
      ],
      [
        "properties.deploymentScope",
        "2026-09-01-preview",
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

const AppAttachPackageInfoPropertiesInput = z.object({
  "packageAlias": z.string().describe(
    "Alias of App Attach Package. Assigned at import time",
  ).nullish(),
  "imagePath": z.string().describe("VHD/CIM image path on Network Share.")
    .nullish(),
  "packageName": z.string().describe("Package Name from appxmanifest.xml.")
    .nullish(),
  "packageFamilyName": z.string().describe(
    "Package Family Name from appxmanifest.xml. Contains Package Name and Publisher name.",
  ).nullish(),
  "packageFullName": z.string().describe(
    "Package Full Name from appxmanifest.xml.",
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
  "certificateName": z.string().describe(
    "Certificate name found in the appxmanifest.xml.",
  ).nullish(),
  "certificateExpiry": z.string().describe(
    "Date certificate expires, found in the appxmanifest.xml.",
  ).nullish(),
  "isPackageTimestamped": z.string().describe(
    "Is package timestamped so it can ignore the certificate expiry date Known values: Timestamped, NotTimestamped.",
  ).nullish(),
});

const AppAttachPackagePropertiesInput = z.object({
  "image": AppAttachPackageInfoPropertiesInput.describe(
    "Detailed properties for App Attach Package",
  ).nullish(),
  "hostPoolReferences": z.array(z.string()).describe(
    "List of Hostpool resource Ids.",
  ).nullish(),
  "keyVaultURL": z.string().describe(
    "URL path to certificate name located in keyVault",
  ).nullish(),
  "failHealthCheckOnStagingFailure": z.string().describe(
    "Parameter indicating how the health check should behave if this package fails staging Known values: Unhealthy, NeedsAssistance, DoNotFail.",
  ).nullish(),
  "packageOwnerName": z.string().describe(
    'Specific name of package owner, is "AppAttach" for native app attach packages',
  ).nullish(),
  "packageLookbackUrl": z.string().describe(
    "Lookback url to third party control plane, is null for native app attach packages",
  ).nullish(),
  "customData": z.string().describe(
    "Field that can be populated with custom data and filtered on in list GET calls",
  ).nullish(),
  "deploymentScope": z.string().describe(
    "DeploymentScope type for AppAttachPackage. Known values: Geographical, Regional.",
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

const AppAttachPackageInfoPropertiesCreate: z.ZodType = z.object({
  "packageAlias": z.string().nullish(),
  "imagePath": z.string().nullish(),
  "packageName": z.string().nullish(),
  "packageFamilyName": z.string().nullish(),
  "packageFullName": z.string().nullish(),
  "displayName": z.string().nullish(),
  "packageRelativePath": z.string().nullish(),
  "isRegularRegistration": z.boolean().nullish(),
  "isActive": z.boolean().nullish(),
  "packageDependencies": z.array(MsixPackageDependenciesCreate).nullish(),
  "version": z.string().nullish(),
  "lastUpdated": z.string().nullish(),
  "packageApplications": z.array(MsixPackageApplicationsCreate).nullish(),
  "certificateName": z.string().nullish(),
  "certificateExpiry": z.string().nullish(),
  "isPackageTimestamped": z.string().nullish(),
});

const AppAttachPackagePropertiesCreate: z.ZodType = z.object({
  "image": AppAttachPackageInfoPropertiesCreate.nullish(),
  "hostPoolReferences": z.array(z.string()).nullish(),
  "keyVaultURL": z.string().nullish(),
  "failHealthCheckOnStagingFailure": z.string().nullish(),
  "packageOwnerName": z.string().nullish(),
  "packageLookbackUrl": z.string().nullish(),
  "customData": z.string().nullish(),
  "deploymentScope": z.string().nullish(),
});

const MsixPackageDependenciesUpdate: z.ZodType = z.object({
  "dependencyName": z.string().nullish(),
  "publisher": z.string().nullish(),
  "minVersion": z.string().nullish(),
});

const MsixPackageApplicationsUpdate: z.ZodType = z.object({
  "appId": z.string().nullish(),
  "description": z.string().nullish(),
  "appUserModelID": z.string().nullish(),
  "friendlyName": z.string().nullish(),
  "iconImageName": z.string().nullish(),
  "rawIcon": z.string().nullish(),
  "rawPng": z.string().nullish(),
});

const AppAttachPackageInfoPropertiesUpdate: z.ZodType = z.object({
  "packageAlias": z.string().nullish(),
  "imagePath": z.string().nullish(),
  "packageName": z.string().nullish(),
  "packageFamilyName": z.string().nullish(),
  "packageFullName": z.string().nullish(),
  "displayName": z.string().nullish(),
  "packageRelativePath": z.string().nullish(),
  "isRegularRegistration": z.boolean().nullish(),
  "isActive": z.boolean().nullish(),
  "packageDependencies": z.array(MsixPackageDependenciesUpdate).nullish(),
  "version": z.string().nullish(),
  "lastUpdated": z.string().nullish(),
  "packageApplications": z.array(MsixPackageApplicationsUpdate).nullish(),
  "certificateName": z.string().nullish(),
  "certificateExpiry": z.string().nullish(),
  "isPackageTimestamped": z.string().nullish(),
});

const AppAttachPackagePatchPropertiesUpdate: z.ZodType = z.object({
  "image": AppAttachPackageInfoPropertiesUpdate.nullish(),
  "hostPoolReferences": z.array(z.string()).nullish(),
  "keyVaultURL": z.string().nullish(),
  "failHealthCheckOnStagingFailure": z.string().nullish(),
  "packageLookbackUrl": z.string().nullish(),
  "customData": z.string().nullish(),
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

const AppAttachPackageInfoProperties = z.looseObject({
  "packageAlias": z.string().describe(
    "Alias of App Attach Package. Assigned at import time",
  ).nullish(),
  "imagePath": z.string().describe("VHD/CIM image path on Network Share.")
    .nullish(),
  "packageName": z.string().describe("Package Name from appxmanifest.xml.")
    .nullish(),
  "packageFamilyName": z.string().describe(
    "Package Family Name from appxmanifest.xml. Contains Package Name and Publisher name.",
  ).nullish(),
  "packageFullName": z.string().describe(
    "Package Full Name from appxmanifest.xml.",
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
  "certificateName": z.string().describe(
    "Certificate name found in the appxmanifest.xml.",
  ).nullish(),
  "certificateExpiry": z.string().describe(
    "Date certificate expires, found in the appxmanifest.xml.",
  ).nullish(),
  "isPackageTimestamped": z.string().describe(
    "Is package timestamped so it can ignore the certificate expiry date",
  ).nullish(),
});

const AppAttachPackageProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state of the App Attach Package.",
  ).nullish(),
  "image": AppAttachPackageInfoProperties.describe(
    "Detailed properties for App Attach Package",
  ).nullish(),
  "hostPoolReferences": z.array(z.string()).describe(
    "List of Hostpool resource Ids.",
  ).nullish(),
  "keyVaultURL": z.string().describe(
    "URL path to certificate name located in keyVault",
  ).nullish(),
  "failHealthCheckOnStagingFailure": z.string().describe(
    "Parameter indicating how the health check should behave if this package fails staging",
  ).nullish(),
  "packageOwnerName": z.string().describe(
    'Specific name of package owner, is "AppAttach" for native app attach packages',
  ).nullish(),
  "packageLookbackUrl": z.string().describe(
    "Lookback url to third party control plane, is null for native app attach packages",
  ).nullish(),
  "customData": z.string().describe(
    "Field that can be populated with custom data and filtered on in list GET calls",
  ).nullish(),
  "deploymentScope": z.string().describe(
    "DeploymentScope type for AppAttachPackage.",
  ).nullish(),
});

const AppAttachPackage = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the App Attach package").nullish(),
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
  "properties": AppAttachPackageProperties.describe(
    "Detailed properties for App Attach Package",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": AppAttachPackagePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": AppAttachPackagePatchPropertiesUpdate.nullish(),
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
    "Name of the app-attach-package (path parameter appAttachPackageName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "image": AppAttachPackageInfoPropertiesInput.describe(
      "Detailed properties for App Attach Package",
    ).nullish(),
    "hostPoolReferences": z.array(z.string()).describe(
      "List of Hostpool resource Ids.",
    ).nullish(),
    "keyVaultURL": z.string().describe(
      "URL path to certificate name located in keyVault",
    ).nullish(),
    "failHealthCheckOnStagingFailure": z.string().describe(
      "Parameter indicating how the health check should behave if this package fails staging Known values: Unhealthy, NeedsAssistance, DoNotFail.",
    ).nullish(),
    "packageOwnerName": z.string().describe(
      'Specific name of package owner, is "AppAttach" for native app attach packages',
    ).nullish(),
    "packageLookbackUrl": z.string().describe(
      "Lookback url to third party control plane, is null for native app attach packages",
    ).nullish(),
    "customData": z.string().describe(
      "Field that can be populated with custom data and filtered on in list GET calls",
    ).nullish(),
    "deploymentScope": z.string().describe(
      "DeploymentScope type for AppAttachPackage. Known values: Geographical, Regional.",
    ).nullish(),
  }).describe("Detailed properties for App Attach Package").nullish(),
});

/** Swamp extension model for Microsoft.DesktopVirtualization/appAttachPackages. Registered at `@swamp/azure/desktopvirtualization/app-attach-package`. */
export const model = {
  type: "@swamp/azure/desktopvirtualization/app-attach-package",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.DesktopVirtualization/appAttachPackages as last read from Azure",
      schema: AppAttachPackage,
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
      description: "A app-attach-package found by list, named from its ARM ID",
      schema: AppAttachPackage,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the app-attach-package, or converge it to the definition (PUT is idempotent).",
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
      description: "Get an app attach package.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the app-attach-package is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update an App Attach Package",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Remove an App Attach Package.",
      arguments: z.object({
        "force": z.boolean().describe("Allows force delete").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List app-attach-package resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "OData filter expression. Valid properties for filtering are package name and host pool.",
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
