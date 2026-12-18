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

// Auto-generated extension model for @swamp/azure/testbase/test-base-account-draft-package
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.TestBase/testBaseAccounts/draftPackages.
 *
 * Gets a Test Base Draft Package.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TestBase/testBaseAccounts/{testBaseAccountName}/draftPackages/{draftPackageName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-11-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TestBase/testBaseAccounts/{testBaseAccountName}/draftPackages/{draftPackageName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-11-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TestBase/testBaseAccounts/{testBaseAccountName}/draftPackages/{draftPackageName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-11-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TestBase/testBaseAccounts/{testBaseAccountName}/draftPackages/{draftPackageName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-11-01-preview",
    ],
  },
  "list:listByTestBaseAccount": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TestBase/testBaseAccounts/{testBaseAccountName}/draftPackages",
    "lro": false,
    "query": [
      {
        "arg": "packageName",
        "wire": "packageName",
      },
      {
        "arg": "editPackage",
        "wire": "editPackage",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-11-01-preview",
    ],
  },
  "copyFromPackage": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TestBase/testBaseAccounts/{testBaseAccountName}/draftPackages/{draftPackageName}/copyFromPackage",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "packageId",
        "wire": "packageId",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-11-01-preview",
    ],
  },
  "extractFile": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TestBase/testBaseAccounts/{testBaseAccountName}/draftPackages/{draftPackageName}/extractFile",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "fileType",
        "wire": "fileType",
      },
      {
        "arg": "sourceFile",
        "wire": "sourceFile",
      },
      {
        "arg": "intuneAppId",
        "wire": "intuneAppId",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-11-01-preview",
    ],
  },
  "generateFoldersAndScripts": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TestBase/testBaseAccounts/{testBaseAccountName}/draftPackages/{draftPackageName}/generateFoldersAndScripts",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "forceGenerate",
        "wire": "forceGenerate",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-11-01-preview",
    ],
  },
  "getPath": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TestBase/testBaseAccounts/{testBaseAccountName}/draftPackages/{draftPackageName}/getPath",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.TestBase",
    "resourceType": "testBaseAccounts/draftPackages",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TestBase/testBaseAccounts/{testBaseAccountName}/draftPackages/{draftPackageName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "testBaseAccountName": "testBaseAccountName",
      "draftPackageName": "name",
    },
    "knownApiVersions": [
      "2023-11-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const DraftPackageIntuneAppMetadataItemInput = z.object({
  "appName": z.string().describe("Intune app name.").nullish(),
  "version": z.string().describe("Intune app version.").nullish(),
  "appId": z.string().describe("Intune app id.").nullish(),
  "publisher": z.string().describe("Publisher of the app.").nullish(),
  "description": z.string().describe("Description of the app.").nullish(),
  "owner": z.string().describe("Owner of the app.").nullish(),
  "createDate": z.string().describe("Creation date of the app.").nullish(),
  "dependentAppCount": z.number().int().describe("Count of dependency apps.")
    .nullish(),
  "installCommand": z.string().describe("Install command.").nullish(),
  "uninstallCommand": z.string().describe("Uninstall command.").nullish(),
  "lastProcessed": z.number().int().describe("last processed time tickets.")
    .nullish(),
  "dependencyIds": z.array(z.string()).describe("Ids of dependency apps.")
    .nullish(),
  "setupFile": z.string().describe("Setup file path.").nullish(),
  "minimumSupportedOS": z.string().describe(
    "Minimum supported OS. The OS version must be greater than this version to run this app.",
  ).nullish(),
  "status": z.string().describe(
    "Extract status. Known values: Ready, Uploading, UploadFailed, ExtractFailed, NoDependencyApp.",
  ).nullish(),
  "expectedExitCodes": z.array(z.string()).describe(
    "Expected exit codes returned from Intune App.",
  ).nullish(),
});

const DraftPackageIntuneAppMetadataInput = z.object({
  "intuneApp": DraftPackageIntuneAppMetadataItemInput.describe(
    "The Metadata of the Intune App through intunewin file uploading.",
  ).nullish(),
  "intuneAppDependencies": z.array(DraftPackageIntuneAppMetadataItemInput)
    .describe(
      "The Metadata of dependencies of the Intune App through intunewin file uploading.",
    ).nullish(),
});

const HighlightedFileInput = z.object({
  "path": z.string().describe("The path of the highlighted file."),
  "visited": z.boolean().describe(
    "A flag to save whether this file is viewed by user.",
  ).nullish(),
  "sections": z.array(z.string()).describe("The name of sections to highlight.")
    .nullish(),
});

const TabStateInput = z.object({
  "currentTab": z.string().describe(
    "Current tab. Known values: Unspecified, BasicsTab, ConfigureTestTab, EditPackageTab, TestMatrixTab, TagsTab, ReviewAndCreateTab.",
  ).nullish(),
  "visitedTabs": z.array(z.string()).describe("visited tabs.").nullish(),
});

const TargetOSInfoInput = z.object({
  "osUpdateType": z.string().describe(
    "Specifies the OS update type to test against, e.g., 'Security updates' or 'Feature updates'.",
  ),
  "targetOSs": z.array(z.string()).describe(
    "Specifies the target OSs to be tested.",
  ).nullish(),
  "insiderChannelIds": z.array(z.string()).describe(
    "Insider Channel Ids. Only used for feature update.",
  ).nullish(),
  "baselineOSs": z.array(z.string()).describe(
    "Specifies the baseline OSs to be tested.",
  ).nullish(),
  "targetOSImageIds": z.array(z.string()).describe(
    "Specifies the ids of the target OSs from Custom Images to be tested.",
  ).nullish(),
});

const ReleasePropertiesInput = z.object({
  "releaseName": z.string().describe("The name of the OS release.").nullish(),
  "buildNumber": z.string().describe("The build number of the OS release.")
    .nullish(),
  "buildRevision": z.string().describe("The build revision of the OS release.")
    .nullish(),
  "releaseVersionDate": z.string().describe(
    "The release version date of the OS release.",
  ).nullish(),
});

const OsPropertiesInput = z.object({
  "osName": z.string().describe("The name of the OS.").nullish(),
  "customImageId": z.string().describe(
    "Specify the referenced Test Base Custom Image Id if available.",
  ).nullish(),
  "releaseProperties": ReleasePropertiesInput.describe(
    "The properties of the OS release.",
  ).nullish(),
});

const InplaceUpgradeOSInfoInput = z.object({
  "baselineOS": OsPropertiesInput.describe(
    "Specifies the baseline os for in-place upgrade tests.",
  ).nullish(),
  "targetOS": z.string().describe(
    "Specifies the target os for in-place upgrade tests.",
  ).nullish(),
});

const FirstPartyAppDefinitionInput = z.object({
  "name": z.string().describe(
    "The media name of a first party application of a Test Base Account.",
  ).nullish(),
  "architecture": z.string().describe(
    "The architecture of a first party application of a Test Base Account. Known values: x86, x64, arm64.",
  ).nullish(),
  "channel": z.string().describe(
    "The channel info of a first party application of a Test Base Account.",
  ).nullish(),
  "ring": z.string().describe(
    "The ring info of a first party application of a Test Base Account.",
  ).nullish(),
  "interopExecutionMode": z.string().describe(
    "Specifies how the first party applications should be inter-operated with user's application. Known values: firstPartyAppWithTests, firstPartyApp.",
  ).nullish(),
});

const GalleryAppDefinitionInput = z.object({
  "skuId": z.string().describe("The SKU id of the gallery application."),
  "isConsented": z.boolean().describe(
    "Whether the disclaimer of the gallery application is accepted.",
  ).nullish(),
});

const CommandInput = z.object({
  "name": z.string().describe("The name of the command."),
  "action": z.string().describe(
    "The action of the command. Known values: Install, Launch, Close, Uninstall, Custom, FlowDrivenCustom.",
  ),
  "contentType": z.string().describe(
    "The type of command content. Known values: Inline, File, Path.",
  ),
  "content": z.string().describe(
    "The content of the command. The content depends on source type.",
  ),
  "runElevated": z.boolean().describe(
    "Specifies whether to run the command as administrator.",
  ).nullish(),
  "restartAfter": z.boolean().describe(
    "Specifies whether to restart the VM after the command executed.",
  ).nullish(),
  "maxRunTime": z.number().int().describe(
    "Specifies the max run time of the command.",
  ).nullish(),
  "runAsInteractive": z.boolean().describe(
    "Specifies whether to run the command in interactive mode.",
  ).nullish(),
  "alwaysRun": z.boolean().describe(
    "Specifies whether to run the command even if a previous command is failed.",
  ).nullish(),
  "applyUpdateBefore": z.boolean().describe(
    "Specifies whether to apply update before the command.",
  ).nullish(),
  "install1PAppBefore": z.boolean().describe(
    "Specifies whether to install first party applications before running the command.",
  ).nullish(),
  "preUpgrade": z.boolean().describe(
    "Specifies whether the command is assigned to be executed before in-place upgrade.",
  ).nullish(),
  "postUpgrade": z.boolean().describe(
    "Specifies whether the command is assigned to be executed after in-place upgrade.",
  ).nullish(),
  "enrollIntuneBefore": z.boolean().describe(
    "Specifies whether to enroll Intune before the command.",
  ).nullish(),
});

const TestInput = z.object({
  "testType": z.string().describe(
    "The type of the test. Known values: OutOfBoxTest, FunctionalTest, FlowDrivenTest.",
  ),
  "isActive": z.boolean().describe(
    "Indicates if this test is active.It doesn't schedule test for not active Test.",
  ).nullish(),
  "commands": z.array(CommandInput).describe("The commands used in the test."),
});

const EnrolledIntuneAppInput = z.object({
  "appName": z.string().describe("Intune app name."),
  "appId": z.string().describe("Intune app id."),
  "expectedInstallationPath": z.string().describe(
    "Intune app expected installation path.",
  ),
});

const IntuneEnrollmentMetadataInput = z.object({
  "appList": z.array(EnrolledIntuneAppInput).describe(
    "The enrolled Intune apps.",
  ).nullish(),
  "credentialId": z.string().describe(
    "The id of the Intune enrollment credential.",
  ).nullish(),
  "expectedDeploymentDurationInMinute": z.number().int().describe(
    "The expected duration of Intune applications and policies deployment.",
  ).nullish(),
});

const DraftPackagePropertiesInput = z.object({
  "applicationName": z.string().describe("Application name").nullish(),
  "version": z.string().describe("Application version").nullish(),
  "appFileName": z.string().describe("The name of the app file.").nullish(),
  "sourceType": z.string().describe(
    "The source type. Known values: Native, IntuneWin, TestBasePackage, GalleryApp, IntuneEnrollment.",
  ).nullish(),
  "useSample": z.boolean().describe(
    "Specifies whether a sample package should be used instead of the one uploaded by the user.",
  ).nullish(),
  "comments": z.string().describe("Comments added by user.").nullish(),
  "intuneMetadata": DraftPackageIntuneAppMetadataInput.describe(
    "Metadata used to generate draft package folder and scripts.",
  ).nullish(),
  "highlightedFiles": z.array(HighlightedFileInput).describe(
    "The highlight files in the package.",
  ).nullish(),
  "packageTags": z.record(z.string(), z.string().nullable()).describe(
    "Tags of the package to be created.",
  ).nullish(),
  "editPackage": z.boolean().describe(
    "Specifies whether this draft package is used to edit a package.",
  ).nullish(),
  "packageId": z.string().describe(
    "Specifies the package id from which the draft package copied.",
  ).nullish(),
  "useAutofill": z.boolean().describe(
    "Indicates whether user choose to enable script auto-fill.",
  ).nullish(),
  "executableLaunchCommand": z.string().describe(
    "The executable launch command for script auto-fill. Will be used to run the application.",
  ).nullish(),
  "processName": z.string().describe(
    "The process name for script auto-fill. Will be used to identify the application process.",
  ).nullish(),
  "tabState": TabStateInput.describe("Tab state.").nullish(),
  "testTypes": z.array(z.string()).describe(
    "OOB, functional or flow driven. Mapped to the data in 'tests' property.",
  ).nullish(),
  "targetOSList": z.array(TargetOSInfoInput).describe(
    "Specifies the target OSs of specific OS Update types.",
  ).nullish(),
  "inplaceUpgradeOSPair": InplaceUpgradeOSInfoInput.describe(
    "Specifies the baseline os and target os for inplace upgrade.",
  ).nullish(),
  "flightingRing": z.string().describe("The flighting ring for feature update.")
    .nullish(),
  "firstPartyApps": z.array(FirstPartyAppDefinitionInput).describe(
    "The list of first party applications to test along with user application.",
  ).nullish(),
  "galleryApps": z.array(GalleryAppDefinitionInput).describe(
    "The list of gallery apps to test along with user application.",
  ).nullish(),
  "tests": z.array(TestInput).describe("The detailed test information.")
    .nullish(),
  "intuneEnrollmentMetadata": IntuneEnrollmentMetadataInput.describe(
    "The metadata of Intune enrollment.",
  ).nullish(),
});

const DraftPackageIntuneAppMetadataItemCreate: z.ZodType = z.object({
  "appName": z.string().nullish(),
  "version": z.string().nullish(),
  "appId": z.string().nullish(),
  "publisher": z.string().nullish(),
  "description": z.string().nullish(),
  "owner": z.string().nullish(),
  "createDate": z.string().nullish(),
  "dependentAppCount": z.number().int().nullish(),
  "installCommand": z.string().nullish(),
  "uninstallCommand": z.string().nullish(),
  "lastProcessed": z.number().int().nullish(),
  "dependencyIds": z.array(z.string()).nullish(),
  "setupFile": z.string().nullish(),
  "minimumSupportedOS": z.string().nullish(),
  "status": z.string().nullish(),
  "expectedExitCodes": z.array(z.string()).nullish(),
});

const DraftPackageIntuneAppMetadataCreate: z.ZodType = z.object({
  "intuneApp": DraftPackageIntuneAppMetadataItemCreate.nullish(),
  "intuneAppDependencies": z.array(DraftPackageIntuneAppMetadataItemCreate)
    .nullish(),
});

const HighlightedFileCreate: z.ZodType = z.object({
  "path": z.string().nullish(),
  "visited": z.boolean().nullish(),
  "sections": z.array(z.string()).nullish(),
});

const TabStateCreate: z.ZodType = z.object({
  "currentTab": z.string().nullish(),
  "visitedTabs": z.array(z.string()).nullish(),
});

const TargetOSInfoCreate: z.ZodType = z.object({
  "osUpdateType": z.string().nullish(),
  "targetOSs": z.array(z.string()).nullish(),
  "insiderChannelIds": z.array(z.string()).nullish(),
  "baselineOSs": z.array(z.string()).nullish(),
  "targetOSImageIds": z.array(z.string()).nullish(),
});

const ReleasePropertiesCreate: z.ZodType = z.object({
  "releaseName": z.string().nullish(),
  "buildNumber": z.string().nullish(),
  "buildRevision": z.string().nullish(),
  "releaseVersionDate": z.string().nullish(),
});

const OsPropertiesCreate: z.ZodType = z.object({
  "osName": z.string().nullish(),
  "customImageId": z.string().nullish(),
  "releaseProperties": ReleasePropertiesCreate.nullish(),
});

const InplaceUpgradeOSInfoCreate: z.ZodType = z.object({
  "baselineOS": OsPropertiesCreate.nullish(),
  "targetOS": z.string().nullish(),
});

const FirstPartyAppDefinitionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "architecture": z.string().nullish(),
  "channel": z.string().nullish(),
  "ring": z.string().nullish(),
  "interopExecutionMode": z.string().nullish(),
});

const GalleryAppDefinitionCreate: z.ZodType = z.object({
  "skuId": z.string().nullish(),
  "isConsented": z.boolean().nullish(),
});

const CommandCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "action": z.string().nullish(),
  "contentType": z.string().nullish(),
  "content": z.string().nullish(),
  "runElevated": z.boolean().nullish(),
  "restartAfter": z.boolean().nullish(),
  "maxRunTime": z.number().int().nullish(),
  "runAsInteractive": z.boolean().nullish(),
  "alwaysRun": z.boolean().nullish(),
  "applyUpdateBefore": z.boolean().nullish(),
  "install1PAppBefore": z.boolean().nullish(),
  "preUpgrade": z.boolean().nullish(),
  "postUpgrade": z.boolean().nullish(),
  "enrollIntuneBefore": z.boolean().nullish(),
});

const TestCreate: z.ZodType = z.object({
  "testType": z.string().nullish(),
  "isActive": z.boolean().nullish(),
  "commands": z.array(CommandCreate).nullish(),
});

const EnrolledIntuneAppCreate: z.ZodType = z.object({
  "appName": z.string().nullish(),
  "appId": z.string().nullish(),
  "expectedInstallationPath": z.string().nullish(),
});

const IntuneEnrollmentMetadataCreate: z.ZodType = z.object({
  "appList": z.array(EnrolledIntuneAppCreate).nullish(),
  "credentialId": z.string().nullish(),
  "expectedDeploymentDurationInMinute": z.number().int().nullish(),
});

const DraftPackagePropertiesCreate: z.ZodType = z.object({
  "applicationName": z.string().nullish(),
  "version": z.string().nullish(),
  "appFileName": z.string().nullish(),
  "sourceType": z.string().nullish(),
  "useSample": z.boolean().nullish(),
  "comments": z.string().nullish(),
  "intuneMetadata": DraftPackageIntuneAppMetadataCreate.nullish(),
  "highlightedFiles": z.array(HighlightedFileCreate).nullish(),
  "packageTags": z.record(z.string(), z.string().nullable()).nullish(),
  "editPackage": z.boolean().nullish(),
  "packageId": z.string().nullish(),
  "useAutofill": z.boolean().nullish(),
  "executableLaunchCommand": z.string().nullish(),
  "processName": z.string().nullish(),
  "tabState": TabStateCreate.nullish(),
  "testTypes": z.array(z.string()).nullish(),
  "targetOSList": z.array(TargetOSInfoCreate).nullish(),
  "inplaceUpgradeOSPair": InplaceUpgradeOSInfoCreate.nullish(),
  "flightingRing": z.string().nullish(),
  "firstPartyApps": z.array(FirstPartyAppDefinitionCreate).nullish(),
  "galleryApps": z.array(GalleryAppDefinitionCreate).nullish(),
  "tests": z.array(TestCreate).nullish(),
  "intuneEnrollmentMetadata": IntuneEnrollmentMetadataCreate.nullish(),
});

const DraftPackageIntuneAppMetadataItemUpdate: z.ZodType = z.object({
  "appName": z.string().nullish(),
  "version": z.string().nullish(),
  "appId": z.string().nullish(),
  "publisher": z.string().nullish(),
  "description": z.string().nullish(),
  "owner": z.string().nullish(),
  "createDate": z.string().nullish(),
  "dependentAppCount": z.number().int().nullish(),
  "installCommand": z.string().nullish(),
  "uninstallCommand": z.string().nullish(),
  "lastProcessed": z.number().int().nullish(),
  "dependencyIds": z.array(z.string()).nullish(),
  "setupFile": z.string().nullish(),
  "minimumSupportedOS": z.string().nullish(),
  "status": z.string().nullish(),
  "expectedExitCodes": z.array(z.string()).nullish(),
});

const DraftPackageIntuneAppMetadataUpdate: z.ZodType = z.object({
  "intuneApp": DraftPackageIntuneAppMetadataItemUpdate.nullish(),
  "intuneAppDependencies": z.array(DraftPackageIntuneAppMetadataItemUpdate)
    .nullish(),
});

const HighlightedFileUpdate: z.ZodType = z.object({
  "path": z.string().nullish(),
  "visited": z.boolean().nullish(),
  "sections": z.array(z.string()).nullish(),
});

const TabStateUpdate: z.ZodType = z.object({
  "currentTab": z.string().nullish(),
  "visitedTabs": z.array(z.string()).nullish(),
});

const TargetOSInfoUpdate: z.ZodType = z.object({
  "osUpdateType": z.string().nullish(),
  "targetOSs": z.array(z.string()).nullish(),
  "insiderChannelIds": z.array(z.string()).nullish(),
  "baselineOSs": z.array(z.string()).nullish(),
  "targetOSImageIds": z.array(z.string()).nullish(),
});

const ReleasePropertiesUpdate: z.ZodType = z.object({
  "releaseName": z.string().nullish(),
  "buildNumber": z.string().nullish(),
  "buildRevision": z.string().nullish(),
  "releaseVersionDate": z.string().nullish(),
});

const OsPropertiesUpdate: z.ZodType = z.object({
  "osName": z.string().nullish(),
  "customImageId": z.string().nullish(),
  "releaseProperties": ReleasePropertiesUpdate.nullish(),
});

const InplaceUpgradeOSInfoUpdate: z.ZodType = z.object({
  "baselineOS": OsPropertiesUpdate.nullish(),
  "targetOS": z.string().nullish(),
});

const FirstPartyAppDefinitionUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "architecture": z.string().nullish(),
  "channel": z.string().nullish(),
  "ring": z.string().nullish(),
  "interopExecutionMode": z.string().nullish(),
});

const GalleryAppDefinitionUpdate: z.ZodType = z.object({
  "skuId": z.string().nullish(),
  "isConsented": z.boolean().nullish(),
});

const CommandUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "action": z.string().nullish(),
  "contentType": z.string().nullish(),
  "content": z.string().nullish(),
  "runElevated": z.boolean().nullish(),
  "restartAfter": z.boolean().nullish(),
  "maxRunTime": z.number().int().nullish(),
  "runAsInteractive": z.boolean().nullish(),
  "alwaysRun": z.boolean().nullish(),
  "applyUpdateBefore": z.boolean().nullish(),
  "install1PAppBefore": z.boolean().nullish(),
  "preUpgrade": z.boolean().nullish(),
  "postUpgrade": z.boolean().nullish(),
  "enrollIntuneBefore": z.boolean().nullish(),
});

const TestUpdate: z.ZodType = z.object({
  "testType": z.string().nullish(),
  "isActive": z.boolean().nullish(),
  "commands": z.array(CommandUpdate).nullish(),
});

const EnrolledIntuneAppUpdate: z.ZodType = z.object({
  "appName": z.string().nullish(),
  "appId": z.string().nullish(),
  "expectedInstallationPath": z.string().nullish(),
});

const IntuneEnrollmentMetadataUpdate: z.ZodType = z.object({
  "appList": z.array(EnrolledIntuneAppUpdate).nullish(),
  "credentialId": z.string().nullish(),
  "expectedDeploymentDurationInMinute": z.number().int().nullish(),
});

const DraftPackageUpdateParameterPropertiesUpdate: z.ZodType = z.object({
  "applicationName": z.string().nullish(),
  "version": z.string().nullish(),
  "appFileName": z.string().nullish(),
  "sourceType": z.string().nullish(),
  "useSample": z.boolean().nullish(),
  "comments": z.string().nullish(),
  "intuneMetadata": DraftPackageIntuneAppMetadataUpdate.nullish(),
  "highlightedFiles": z.array(HighlightedFileUpdate).nullish(),
  "packageTags": z.record(z.string(), z.string().nullable()).nullish(),
  "packageId": z.string().nullish(),
  "useAutofill": z.boolean().nullish(),
  "executableLaunchCommand": z.string().nullish(),
  "processName": z.string().nullish(),
  "tabState": TabStateUpdate.nullish(),
  "testTypes": z.array(z.string()).nullish(),
  "targetOSList": z.array(TargetOSInfoUpdate).nullish(),
  "inplaceUpgradeOSPair": InplaceUpgradeOSInfoUpdate.nullish(),
  "flightingRing": z.string().nullish(),
  "firstPartyApps": z.array(FirstPartyAppDefinitionUpdate).nullish(),
  "galleryApps": z.array(GalleryAppDefinitionUpdate).nullish(),
  "tests": z.array(TestUpdate).nullish(),
  "intuneEnrollmentMetadata": IntuneEnrollmentMetadataUpdate.nullish(),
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

const DraftPackageIntuneAppMetadataItem = z.looseObject({
  "appName": z.string().describe("Intune app name.").nullish(),
  "version": z.string().describe("Intune app version.").nullish(),
  "appId": z.string().describe("Intune app id.").nullish(),
  "publisher": z.string().describe("Publisher of the app.").nullish(),
  "description": z.string().describe("Description of the app.").nullish(),
  "owner": z.string().describe("Owner of the app.").nullish(),
  "createDate": z.string().describe("Creation date of the app.").nullish(),
  "dependentAppCount": z.number().int().describe("Count of dependency apps.")
    .nullish(),
  "installCommand": z.string().describe("Install command.").nullish(),
  "uninstallCommand": z.string().describe("Uninstall command.").nullish(),
  "lastProcessed": z.number().int().describe("last processed time tickets.")
    .nullish(),
  "dependencyIds": z.array(z.string()).describe("Ids of dependency apps.")
    .nullish(),
  "setupFile": z.string().describe("Setup file path.").nullish(),
  "minimumSupportedOS": z.string().describe(
    "Minimum supported OS. The OS version must be greater than this version to run this app.",
  ).nullish(),
  "status": z.string().describe("Extract status.").nullish(),
  "expectedExitCodes": z.array(z.string()).describe(
    "Expected exit codes returned from Intune App.",
  ).nullish(),
});

const DraftPackageIntuneAppMetadata = z.looseObject({
  "intuneApp": DraftPackageIntuneAppMetadataItem.describe(
    "The Metadata of the Intune App through intunewin file uploading.",
  ).nullish(),
  "intuneAppDependencies": z.array(DraftPackageIntuneAppMetadataItem).describe(
    "The Metadata of dependencies of the Intune App through intunewin file uploading.",
  ).nullish(),
});

const HighlightedFile = z.looseObject({
  "path": z.string().describe("The path of the highlighted file.").nullish(),
  "visited": z.boolean().describe(
    "A flag to save whether this file is viewed by user.",
  ).nullish(),
  "sections": z.array(z.string()).describe("The name of sections to highlight.")
    .nullish(),
});

const TabState = z.looseObject({
  "currentTab": z.string().describe("Current tab.").nullish(),
  "visitedTabs": z.array(z.string()).describe("visited tabs.").nullish(),
});

const TargetOSInfo = z.looseObject({
  "osUpdateType": z.string().describe(
    "Specifies the OS update type to test against, e.g., 'Security updates' or 'Feature updates'.",
  ).nullish(),
  "targetOSs": z.array(z.string()).describe(
    "Specifies the target OSs to be tested.",
  ).nullish(),
  "insiderChannelIds": z.array(z.string()).describe(
    "Insider Channel Ids. Only used for feature update.",
  ).nullish(),
  "baselineOSs": z.array(z.string()).describe(
    "Specifies the baseline OSs to be tested.",
  ).nullish(),
  "targetOSImageIds": z.array(z.string()).describe(
    "Specifies the ids of the target OSs from Custom Images to be tested.",
  ).nullish(),
});

const ReleaseProperties = z.looseObject({
  "releaseName": z.string().describe("The name of the OS release.").nullish(),
  "buildNumber": z.string().describe("The build number of the OS release.")
    .nullish(),
  "buildRevision": z.string().describe("The build revision of the OS release.")
    .nullish(),
  "releaseVersionDate": z.string().describe(
    "The release version date of the OS release.",
  ).nullish(),
});

const OsProperties = z.looseObject({
  "osName": z.string().describe("The name of the OS.").nullish(),
  "customImageId": z.string().describe(
    "Specify the referenced Test Base Custom Image Id if available.",
  ).nullish(),
  "customImageDisplayName": z.string().describe(
    "The name of the custom image resource.",
  ).nullish(),
  "releaseProperties": ReleaseProperties.describe(
    "The properties of the OS release.",
  ).nullish(),
});

const InplaceUpgradeOSInfo = z.looseObject({
  "baselineOS": OsProperties.describe(
    "Specifies the baseline os for in-place upgrade tests.",
  ).nullish(),
  "targetOS": z.string().describe(
    "Specifies the target os for in-place upgrade tests.",
  ).nullish(),
});

const FirstPartyAppDefinition = z.looseObject({
  "name": z.string().describe(
    "The media name of a first party application of a Test Base Account.",
  ).nullish(),
  "architecture": z.string().describe(
    "The architecture of a first party application of a Test Base Account.",
  ).nullish(),
  "channel": z.string().describe(
    "The channel info of a first party application of a Test Base Account.",
  ).nullish(),
  "ring": z.string().describe(
    "The ring info of a first party application of a Test Base Account.",
  ).nullish(),
  "interopExecutionMode": z.string().describe(
    "Specifies how the first party applications should be inter-operated with user's application.",
  ).nullish(),
});

const GalleryAppDefinition = z.looseObject({
  "skuId": z.string().describe("The SKU id of the gallery application.")
    .nullish(),
  "isConsented": z.boolean().describe(
    "Whether the disclaimer of the gallery application is accepted.",
  ).nullish(),
});

const Command = z.looseObject({
  "name": z.string().describe("The name of the command.").nullish(),
  "action": z.string().describe("The action of the command.").nullish(),
  "contentType": z.string().describe("The type of command content.").nullish(),
  "content": z.string().describe(
    "The content of the command. The content depends on source type.",
  ).nullish(),
  "runElevated": z.boolean().describe(
    "Specifies whether to run the command as administrator.",
  ).nullish(),
  "restartAfter": z.boolean().describe(
    "Specifies whether to restart the VM after the command executed.",
  ).nullish(),
  "maxRunTime": z.number().int().describe(
    "Specifies the max run time of the command.",
  ).nullish(),
  "runAsInteractive": z.boolean().describe(
    "Specifies whether to run the command in interactive mode.",
  ).nullish(),
  "alwaysRun": z.boolean().describe(
    "Specifies whether to run the command even if a previous command is failed.",
  ).nullish(),
  "applyUpdateBefore": z.boolean().describe(
    "Specifies whether to apply update before the command.",
  ).nullish(),
  "install1PAppBefore": z.boolean().describe(
    "Specifies whether to install first party applications before running the command.",
  ).nullish(),
  "preUpgrade": z.boolean().describe(
    "Specifies whether the command is assigned to be executed before in-place upgrade.",
  ).nullish(),
  "postUpgrade": z.boolean().describe(
    "Specifies whether the command is assigned to be executed after in-place upgrade.",
  ).nullish(),
  "enrollIntuneBefore": z.boolean().describe(
    "Specifies whether to enroll Intune before the command.",
  ).nullish(),
});

const Test = z.looseObject({
  "testType": z.string().describe("The type of the test.").nullish(),
  "validationRunStatus": z.string().describe(
    "The status of the validation run of the package.",
  ).nullish(),
  "validationResultId": z.string().describe(
    "Resource identifier of the validation test result.",
  ).nullish(),
  "isActive": z.boolean().describe(
    "Indicates if this test is active.It doesn't schedule test for not active Test.",
  ).nullish(),
  "commands": z.array(Command).describe("The commands used in the test.")
    .nullish(),
});

const EnrolledIntuneApp = z.looseObject({
  "appName": z.string().describe("Intune app name.").nullish(),
  "appId": z.string().describe("Intune app id.").nullish(),
  "expectedInstallationPath": z.string().describe(
    "Intune app expected installation path.",
  ).nullish(),
});

const IntuneEnrollmentMetadata = z.looseObject({
  "appList": z.array(EnrolledIntuneApp).describe("The enrolled Intune apps.")
    .nullish(),
  "credentialId": z.string().describe(
    "The id of the Intune enrollment credential.",
  ).nullish(),
  "expectedDeploymentDurationInMinute": z.number().int().describe(
    "The expected duration of Intune applications and policies deployment.",
  ).nullish(),
});

const DraftPackageProperties = z.looseObject({
  "applicationName": z.string().describe("Application name").nullish(),
  "version": z.string().describe("Application version").nullish(),
  "draftPackagePath": z.string().describe(
    "The relative path of the folder hosting package files.",
  ).nullish(),
  "workingPath": z.string().describe(
    "The relative path for a temporarily folder for package creation work.",
  ).nullish(),
  "appFileName": z.string().describe("The name of the app file.").nullish(),
  "sourceType": z.string().describe("The source type.").nullish(),
  "useSample": z.boolean().describe(
    "Specifies whether a sample package should be used instead of the one uploaded by the user.",
  ).nullish(),
  "comments": z.string().describe("Comments added by user.").nullish(),
  "intuneMetadata": DraftPackageIntuneAppMetadata.describe(
    "Metadata used to generate draft package folder and scripts.",
  ).nullish(),
  "highlightedFiles": z.array(HighlightedFile).describe(
    "The highlight files in the package.",
  ).nullish(),
  "packageTags": z.record(z.string(), z.string().nullable()).describe(
    "Tags of the package to be created.",
  ).nullish(),
  "editPackage": z.boolean().describe(
    "Specifies whether this draft package is used to edit a package.",
  ).nullish(),
  "packageId": z.string().describe(
    "Specifies the package id from which the draft package copied.",
  ).nullish(),
  "useAutofill": z.boolean().describe(
    "Indicates whether user choose to enable script auto-fill.",
  ).nullish(),
  "executableLaunchCommand": z.string().describe(
    "The executable launch command for script auto-fill. Will be used to run the application.",
  ).nullish(),
  "processName": z.string().describe(
    "The process name for script auto-fill. Will be used to identify the application process.",
  ).nullish(),
  "tabState": TabState.describe("Tab state.").nullish(),
  "testTypes": z.array(z.string()).describe(
    "OOB, functional or flow driven. Mapped to the data in 'tests' property.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the resource.",
  ).nullish(),
  "targetOSList": z.array(TargetOSInfo).describe(
    "Specifies the target OSs of specific OS Update types.",
  ).nullish(),
  "inplaceUpgradeOSPair": InplaceUpgradeOSInfo.describe(
    "Specifies the baseline os and target os for inplace upgrade.",
  ).nullish(),
  "lastModifiedTime": z.string().describe(
    "The UTC timestamp when the package was last modified.",
  ).nullish(),
  "flightingRing": z.string().describe("The flighting ring for feature update.")
    .nullish(),
  "firstPartyApps": z.array(FirstPartyAppDefinition).describe(
    "The list of first party applications to test along with user application.",
  ).nullish(),
  "galleryApps": z.array(GalleryAppDefinition).describe(
    "The list of gallery apps to test along with user application.",
  ).nullish(),
  "tests": z.array(Test).describe("The detailed test information.").nullish(),
  "intuneEnrollmentMetadata": IntuneEnrollmentMetadata.describe(
    "The metadata of Intune enrollment.",
  ).nullish(),
});

const DraftPackageResource = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DraftPackageProperties.describe(
    "Test Base Draft Package properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DraftPackagePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": DraftPackageUpdateParameterPropertiesUpdate.nullish(),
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
  "testBaseAccountName": z.string().describe(
    "Path parameter testBaseAccountName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the test-base-account-draft-package (path parameter draftPackageName).",
  ).optional(),
  "properties": z.object({
    "applicationName": z.string().describe("Application name").nullish(),
    "version": z.string().describe("Application version").nullish(),
    "appFileName": z.string().describe("The name of the app file.").nullish(),
    "sourceType": z.string().describe(
      "The source type. Known values: Native, IntuneWin, TestBasePackage, GalleryApp, IntuneEnrollment.",
    ).nullish(),
    "useSample": z.boolean().describe(
      "Specifies whether a sample package should be used instead of the one uploaded by the user.",
    ).nullish(),
    "comments": z.string().describe("Comments added by user.").nullish(),
    "intuneMetadata": DraftPackageIntuneAppMetadataInput.describe(
      "Metadata used to generate draft package folder and scripts.",
    ).nullish(),
    "highlightedFiles": z.array(HighlightedFileInput).describe(
      "The highlight files in the package.",
    ).nullish(),
    "packageTags": z.record(z.string(), z.string().nullable()).describe(
      "Tags of the package to be created.",
    ).nullish(),
    "editPackage": z.boolean().describe(
      "Specifies whether this draft package is used to edit a package.",
    ).nullish(),
    "packageId": z.string().describe(
      "Specifies the package id from which the draft package copied.",
    ).nullish(),
    "useAutofill": z.boolean().describe(
      "Indicates whether user choose to enable script auto-fill.",
    ).nullish(),
    "executableLaunchCommand": z.string().describe(
      "The executable launch command for script auto-fill. Will be used to run the application.",
    ).nullish(),
    "processName": z.string().describe(
      "The process name for script auto-fill. Will be used to identify the application process.",
    ).nullish(),
    "tabState": TabStateInput.describe("Tab state.").nullish(),
    "testTypes": z.array(z.string()).describe(
      "OOB, functional or flow driven. Mapped to the data in 'tests' property.",
    ).nullish(),
    "targetOSList": z.array(TargetOSInfoInput).describe(
      "Specifies the target OSs of specific OS Update types.",
    ).nullish(),
    "inplaceUpgradeOSPair": InplaceUpgradeOSInfoInput.describe(
      "Specifies the baseline os and target os for inplace upgrade.",
    ).nullish(),
    "flightingRing": z.string().describe(
      "The flighting ring for feature update.",
    ).nullish(),
    "firstPartyApps": z.array(FirstPartyAppDefinitionInput).describe(
      "The list of first party applications to test along with user application.",
    ).nullish(),
    "galleryApps": z.array(GalleryAppDefinitionInput).describe(
      "The list of gallery apps to test along with user application.",
    ).nullish(),
    "tests": z.array(TestInput).describe("The detailed test information.")
      .nullish(),
    "intuneEnrollmentMetadata": IntuneEnrollmentMetadataInput.describe(
      "The metadata of Intune enrollment.",
    ).nullish(),
  }).describe("Test Base Draft Package properties.").nullish(),
});

/** Swamp extension model for Microsoft.TestBase/testBaseAccounts/draftPackages. Registered at `@swamp/azure/testbase/test-base-account-draft-package`. */
export const model = {
  type: "@swamp/azure/testbase/test-base-account-draft-package",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.TestBase/testBaseAccounts/draftPackages as last read from Azure",
      schema: DraftPackageResource,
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
        "A test-base-account-draft-package found by list, named from its ARM ID",
      schema: DraftPackageResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    secretResult: {
      description:
        "Response body of an action that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the test-base-account-draft-package, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a Test Base Draft Package.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the test-base-account-draft-package is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates an existing Test Base Draft Package.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a Test Base Draft Package.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List test-base-account-draft-package resources; each is stored as an item named from its ARM ID. Operations: listByTestBaseAccount.",
      arguments: z.object({
        listOperation: z.enum(["listByTestBaseAccount"]).default(
          "listByTestBaseAccount",
        )
          .describe("Which list operation to call"),
        "packageName": z.string().describe(
          "Parameter used to filter draft packages by linked Test Base Package.",
        ).optional(),
        "editPackage": z.boolean().describe(
          "Parameter used to filter draft packages by editPackage property.",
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
    "copyFromPackage": {
      description:
        "Copy package file and metadata from a package to this draft package",
      arguments: z.object({
        "packageId": z.string().describe("The id of the package to copy from.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["copyFromPackage"],
          "copyFromPackage",
          args,
          true,
        ),
    },
    "extractFile": {
      description:
        "Performs extracting file operation for a Test Base Draft Package",
      arguments: z.object({
        "fileType": z.string().describe(
          "The type of file to extract. Known values: TestBasePackage, IntuneWinPackage.",
        ).nullish(),
        "sourceFile": z.string().describe(
          "Relative path of the file to be extracted, the path must under working path of this draft package.",
        ).nullish(),
        "intuneAppId": z.string().describe("Intune application id.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["extractFile"],
          "extractFile",
          args,
          true,
        ),
    },
    "generateFoldersAndScripts": {
      description: "Generates folders and scripts",
      arguments: z.object({
        "forceGenerate": z.boolean().describe(
          "Force to generate package files even if no metadata changed.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["generateFoldersAndScripts"],
          "generateFoldersAndScripts",
          args,
          true,
        ),
    },
    "getPath": {
      description: "Gets draft package path and temp working path with SAS.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getPath"],
          "getPath",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
