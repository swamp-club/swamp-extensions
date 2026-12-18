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

// Auto-generated extension model for @swamp/azure/kubernetesconfiguration/extension
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.KubernetesConfiguration/extensions.
 *
 * The Extension object.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{clusterRp}/{clusterResourceName}/{clusterName}/providers/Microsoft.KubernetesConfiguration/extensions/{extensionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01",
      "2024-11-01",
      "2023-05-01",
      "2022-11-01",
      "2022-07-01",
      "2022-04-02-preview",
      "2022-03-01",
      "2022-01-01-preview",
      "2021-11-01-preview",
      "2021-09-01",
      "2021-05-01-preview",
      "2020-07-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{clusterRp}/{clusterResourceName}/{clusterName}/providers/Microsoft.KubernetesConfiguration/extensions/{extensionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01",
      "2024-11-01",
      "2023-05-01",
      "2022-11-01",
      "2022-07-01",
      "2022-04-02-preview",
      "2022-03-01",
      "2022-01-01-preview",
      "2021-11-01-preview",
      "2021-09-01",
      "2021-05-01-preview",
      "2020-07-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{clusterRp}/{clusterResourceName}/{clusterName}/providers/Microsoft.KubernetesConfiguration/extensions/{extensionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01",
      "2024-11-01",
      "2023-05-01",
      "2022-11-01",
      "2022-07-01",
      "2022-04-02-preview",
      "2022-03-01",
      "2022-01-01-preview",
      "2021-11-01-preview",
      "2021-09-01",
      "2020-07-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{clusterRp}/{clusterResourceName}/{clusterName}/providers/Microsoft.KubernetesConfiguration/extensions/{extensionName}",
    "lro": true,
    "query": [
      {
        "arg": "forceDelete",
        "wire": "forceDelete",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-03-01",
      "2024-11-01",
      "2023-05-01",
      "2022-11-01",
      "2022-07-01",
      "2022-04-02-preview",
      "2022-03-01",
      "2022-01-01-preview",
      "2021-11-01-preview",
      "2021-09-01",
      "2021-05-01-preview",
      "2020-07-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{clusterRp}/{clusterResourceName}/{clusterName}/providers/Microsoft.KubernetesConfiguration/extensions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01",
      "2024-11-01",
      "2023-05-01",
      "2022-11-01",
      "2022-07-01",
      "2022-04-02-preview",
      "2022-03-01",
      "2022-01-01-preview",
      "2021-11-01-preview",
      "2021-09-01",
      "2021-05-01-preview",
      "2020-07-01-preview",
    ],
  },
  "operationStatusGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{clusterRp}/{clusterResourceName}/{clusterName}/providers/Microsoft.KubernetesConfiguration/extensions/{extensionName}/operations/{operationId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01",
      "2024-11-01",
      "2023-05-01",
      "2022-11-01",
      "2022-07-01",
      "2022-04-02-preview",
      "2022-03-01",
      "2022-01-01-preview",
      "2021-11-01-preview",
      "2021-09-01",
      "2021-05-01-preview",
    ],
    "pathArgs": {
      "operationId": "operationId",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.KubernetesConfiguration",
    "resourceType": "extensions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{clusterRp}/{clusterResourceName}/{clusterName}/providers/Microsoft.KubernetesConfiguration/extensions/{extensionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterRp": "clusterRp",
      "clusterResourceName": "clusterResourceName",
      "clusterName": "clusterName",
      "extensionName": "name",
    },
    "knownApiVersions": [
      "2025-03-01",
      "2024-11-01",
      "2023-05-01",
      "2022-11-01",
      "2022-07-01",
      "2022-04-02-preview",
      "2022-03-01",
      "2022-01-01-preview",
      "2021-11-01-preview",
      "2021-09-01",
      "2021-05-01-preview",
      "2020-07-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-11-01",
        null,
      ],
      [
        "properties",
        "2021-09-01",
        null,
      ],
      [
        "properties.extensionType",
        "2021-09-01",
        null,
      ],
      [
        "properties.autoUpgradeMinorVersion",
        "2021-09-01",
        null,
      ],
      [
        "properties.releaseTrain",
        "2021-09-01",
        null,
      ],
      [
        "properties.version",
        "2021-09-01",
        null,
      ],
      [
        "properties.scope",
        "2021-09-01",
        null,
      ],
      [
        "properties.scope.cluster",
        "2021-09-01",
        null,
      ],
      [
        "properties.scope.namespace",
        "2021-09-01",
        null,
      ],
      [
        "properties.configurationSettings",
        "2021-09-01",
        null,
      ],
      [
        "properties.configurationProtectedSettings",
        "2021-09-01",
        null,
      ],
      [
        "properties.statuses",
        "2021-09-01",
        null,
      ],
      [
        "properties.aksAssignedIdentity",
        "2021-09-01",
        null,
      ],
      [
        "properties.autoUpgradeMode",
        "2025-03-01",
        null,
      ],
      [
        "properties.managementDetails",
        "2025-03-01",
        null,
      ],
      [
        "properties.managementDetails.category",
        "2024-11-01",
        null,
      ],
      [
        "properties.managementDetails.accessDetails",
        "2024-11-01",
        null,
      ],
      [
        "properties.managementDetails.accessDetails[].entity",
        "2024-11-01",
        null,
      ],
      [
        "properties.managementDetails.accessDetails[].allowedActions",
        "2024-11-01",
        null,
      ],
      [
        "properties.managementDetails.accessDetails[].description",
        "2024-11-01",
        null,
      ],
      [
        "properties.additionalDetails",
        "2025-03-01",
        null,
      ],
      [
        "properties.additionalDetails.docs",
        "2024-11-01",
        null,
      ],
      [
        "properties.additionalDetails.releaseNotes",
        "2024-11-01",
        null,
      ],
      [
        "properties.additionalDetails.troubleshootingGuide",
        "2024-11-01",
        null,
      ],
      [
        "identity",
        "2021-09-01",
        null,
      ],
      [
        "identity.type",
        "2021-09-01",
        null,
      ],
      [
        "managedBy",
        "2025-03-01",
        null,
      ],
      [
        "plan",
        "2022-11-01",
        null,
      ],
      [
        "plan.name",
        "2022-11-01",
        null,
      ],
      [
        "plan.publisher",
        "2022-11-01",
        null,
      ],
      [
        "plan.product",
        "2022-11-01",
        null,
      ],
      [
        "plan.promotionCode",
        "2022-11-01",
        null,
      ],
      [
        "plan.version",
        "2022-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ScopeClusterInput: z.ZodType = z.object({
  "releaseNamespace": z.string().describe(
    "Namespace where the extension Release must be placed, for a Cluster scoped extension.  If this namespace does not exist, it will be created",
  ).nullish(),
});

const ScopeNamespaceInput: z.ZodType = z.object({
  "targetNamespace": z.string().describe(
    "Namespace where the extension will be created for an Namespace scoped extension.  If this namespace does not exist, it will be created",
  ).nullish(),
});

const ScopeInput: z.ZodType = z.object({
  "cluster": ScopeClusterInput.nullable().describe(
    "Specifies that the scope of the extension is Cluster",
  ).nullish(),
  "namespace": ScopeNamespaceInput.nullable().describe(
    "Specifies that the scope of the extension is Namespace",
  ).nullish(),
});

const ExtensionStatusInput: z.ZodType = z.object({
  "code": z.string().describe("Status code provided by the Extension")
    .nullish(),
  "displayStatus": z.string().describe(
    "Short description of status of the extension.",
  ).nullish(),
  "level": z.string().describe(
    "Level of the status. Known values: Error, Warning, Information.",
  ).nullish(),
  "message": z.string().describe(
    "Detailed message of the status from the Extension.",
  ).nullish(),
  "time": z.string().describe(
    "DateLiteral (per ISO8601) noting the time of installation status.",
  ).nullish(),
});

const ExtensionPropertiesAksAssignedIdentityInput: z.ZodType = z.object({
  "type": z.string().describe(
    "The identity type. Known values: SystemAssigned, UserAssigned, Workload.",
  ).nullish(),
  "objectId": z.string().describe("The object ID of resource identity.")
    .nullish(),
  "clientId": z.string().describe("The client ID of resource identity.")
    .nullish(),
  "resourceId": z.string().describe("The ID of the resource identity.")
    .nullish(),
});

const AccessDetailInput: z.ZodType = z.object({
  "entity": z.string().describe("The entity to which the access details apply")
    .nullish(),
  "allowedActions": z.array(z.string()).describe(
    "The list of allowed actions for the entity",
  ).nullish(),
  "description": z.string().describe("The description of the entity").nullish(),
});

const ManagementDetailsInput: z.ZodType = z.object({
  "category": z.string().describe("The category of the managing entity")
    .nullish(),
  "accessDetails": z.array(AccessDetailInput).describe(
    "The list of access details of the managing entity",
  ).nullish(),
});

const AdditionalDetailsInput: z.ZodType = z.object({
  "docs": z.string().describe("Documentation for the extension.").nullish(),
  "releaseNotes": z.string().describe("Release Notes of the extension.")
    .nullish(),
  "troubleshootingGuide": z.string().describe(
    "Troubleshooting guide for the extension.",
  ).nullish(),
});

const ExtensionPropertiesInput: z.ZodType = z.object({
  "extensionType": z.string().describe(
    "Type of the Extension, of which this resource is an instance of.  It must be one of the Extension Types registered with Microsoft.KubernetesConfiguration by the Extension publisher.",
  ).nullish(),
  "autoUpgradeMinorVersion": z.boolean().describe(
    "Flag to note if this extension participates in auto upgrade of minor version, or not.",
  ).nullish(),
  "releaseTrain": z.string().describe(
    "ReleaseTrain this extension participates in for auto-upgrade (e.g. Stable, Preview, etc.) - only if autoUpgradeMinorVersion is 'true'.",
  ).nullish(),
  "version": z.string().nullable().describe(
    "User-specified version of the extension for this extension to 'pin'. To use 'version', autoUpgradeMinorVersion must be 'false'.",
  ).nullish(),
  "scope": ScopeInput.describe("Scope at which the extension is installed.")
    .nullish(),
  "configurationSettings": z.record(z.string(), z.string().nullable())
    .nullable().describe(
      "Configuration settings, as name-value pairs for configuring this extension.",
    ).nullish(),
  "configurationProtectedSettings": z.record(z.string(), z.string().nullable())
    .nullable().describe(
      "Configuration settings that are sensitive, as name-value pairs for configuring this extension.",
    ).nullish(),
  "statuses": z.array(ExtensionStatusInput).nullable().describe(
    "Status from this extension.",
  ).nullish(),
  "aksAssignedIdentity": ExtensionPropertiesAksAssignedIdentityInput.nullable()
    .describe("Identity of the Extension resource in an AKS cluster").nullish(),
  "autoUpgradeMode": z.string().describe(
    'The upgrade mode for auto upgrade.\nThe default is "compatible". Known values: none, patch, compatible.',
  ).nullish(),
  "managementDetails": ManagementDetailsInput.describe(
    "Management details of the extension",
  ).nullish(),
  "additionalDetails": AdditionalDetailsInput.describe(
    "Additional details provided by the publisher of the extension.",
  ).nullish(),
});

const IdentityInput: z.ZodType = z.object({
  "type": z.enum(["SystemAssigned"]).describe("The identity type.").nullish(),
});

const PlanInput: z.ZodType = z.object({
  "name": z.string().describe(
    "A user defined name of the 3rd Party Artifact that is being procured.",
  ),
  "publisher": z.string().describe(
    "The publisher of the 3rd Party Artifact that is being bought. E.g. NewRelic",
  ),
  "product": z.string().describe(
    "The 3rd Party artifact that is being procured. E.g. NewRelic. Product maps to the OfferID specified for the artifact at the time of Data Market onboarding.",
  ),
  "promotionCode": z.string().describe(
    "A publisher provided promotion code as provisioned in Data Market for the said product/artifact.",
  ).nullish(),
  "version": z.string().describe("The version of the desired product/artifact.")
    .nullish(),
});

const ScopeClusterCreate: z.ZodType = z.object({
  "releaseNamespace": z.string().nullish(),
});

const ScopeNamespaceCreate: z.ZodType = z.object({
  "targetNamespace": z.string().nullish(),
});

const ScopeCreate: z.ZodType = z.object({
  "cluster": ScopeClusterCreate.nullable().nullish(),
  "namespace": ScopeNamespaceCreate.nullable().nullish(),
});

const ExtensionStatusCreate: z.ZodType = z.object({
  "code": z.string().nullish(),
  "displayStatus": z.string().nullish(),
  "level": z.string().nullish(),
  "message": z.string().nullish(),
  "time": z.string().nullish(),
});

const ExtensionPropertiesAksAssignedIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "objectId": z.string().nullish(),
  "clientId": z.string().nullish(),
  "resourceId": z.string().nullish(),
});

const AccessDetailCreate: z.ZodType = z.object({
  "entity": z.string().nullish(),
  "allowedActions": z.array(z.string()).nullish(),
  "description": z.string().nullish(),
});

const ManagementDetailsCreate: z.ZodType = z.object({
  "category": z.string().nullish(),
  "accessDetails": z.array(AccessDetailCreate).nullish(),
});

const AdditionalDetailsCreate: z.ZodType = z.object({
  "docs": z.string().nullish(),
  "releaseNotes": z.string().nullish(),
  "troubleshootingGuide": z.string().nullish(),
});

const ExtensionPropertiesCreate: z.ZodType = z.object({
  "extensionType": z.string().nullish(),
  "autoUpgradeMinorVersion": z.boolean().nullish(),
  "releaseTrain": z.string().nullish(),
  "version": z.string().nullable().nullish(),
  "scope": ScopeCreate.nullish(),
  "configurationSettings": z.record(z.string(), z.string().nullable())
    .nullable().nullish(),
  "configurationProtectedSettings": z.record(z.string(), z.string().nullable())
    .nullable().nullish(),
  "statuses": z.array(ExtensionStatusCreate).nullable().nullish(),
  "aksAssignedIdentity": ExtensionPropertiesAksAssignedIdentityCreate.nullable()
    .nullish(),
  "autoUpgradeMode": z.string().nullish(),
  "managementDetails": ManagementDetailsCreate.nullish(),
  "additionalDetails": AdditionalDetailsCreate.nullish(),
});

const IdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const PlanCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "publisher": z.string().nullish(),
  "product": z.string().nullish(),
  "promotionCode": z.string().nullish(),
  "version": z.string().nullish(),
});

const PatchExtensionPropertiesUpdate: z.ZodType = z.object({
  "autoUpgradeMinorVersion": z.boolean().nullish(),
  "autoUpgradeMode": z.string().nullish(),
  "releaseTrain": z.string().nullish(),
  "version": z.string().nullable().nullish(),
  "configurationSettings": z.record(z.string(), z.string().nullable())
    .nullable().nullish(),
  "configurationProtectedSettings": z.record(z.string(), z.string().nullable())
    .nullable().nullish(),
});

const SystemData: z.ZodType = z.looseObject({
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

const ScopeCluster: z.ZodType = z.looseObject({
  "releaseNamespace": z.string().describe(
    "Namespace where the extension Release must be placed, for a Cluster scoped extension.  If this namespace does not exist, it will be created",
  ).nullish(),
});

const ScopeNamespace: z.ZodType = z.looseObject({
  "targetNamespace": z.string().describe(
    "Namespace where the extension will be created for an Namespace scoped extension.  If this namespace does not exist, it will be created",
  ).nullish(),
});

const Scope: z.ZodType = z.looseObject({
  "cluster": ScopeCluster.nullable().describe(
    "Specifies that the scope of the extension is Cluster",
  ).nullish(),
  "namespace": ScopeNamespace.nullable().describe(
    "Specifies that the scope of the extension is Namespace",
  ).nullish(),
});

const ExtensionStatus: z.ZodType = z.looseObject({
  "code": z.string().describe("Status code provided by the Extension")
    .nullish(),
  "displayStatus": z.string().describe(
    "Short description of status of the extension.",
  ).nullish(),
  "level": z.string().describe("Level of the status.").nullish(),
  "message": z.string().describe(
    "Detailed message of the status from the Extension.",
  ).nullish(),
  "time": z.string().describe(
    "DateLiteral (per ISO8601) noting the time of installation status.",
  ).nullish(),
});

const ErrorAdditionalInfo: z.ZodType = z.looseObject({
  "type": z.string().describe("The additional info type.").nullish(),
  "info": z.unknown().describe("The additional info.").nullish(),
});

const ErrorDetail: z.ZodType = z.looseObject({
  "code": z.string().describe("The error code.").nullish(),
  "message": z.string().describe("The error message.").nullish(),
  "target": z.string().describe("The error target.").nullish(),
  "details": z.array(z.lazy(() => ErrorDetail)).describe("The error details.")
    .nullish(),
  "additionalInfo": z.array(ErrorAdditionalInfo).describe(
    "The error additional info.",
  ).nullish(),
});

const ExtensionPropertiesAksAssignedIdentity: z.ZodType = z.looseObject({
  "principalId": z.string().describe("The principal ID of resource identity.")
    .nullish(),
  "tenantId": z.string().describe("The tenant ID of resource.").nullish(),
  "type": z.string().describe("The identity type.").nullish(),
  "objectId": z.string().describe("The object ID of resource identity.")
    .nullish(),
  "clientId": z.string().describe("The client ID of resource identity.")
    .nullish(),
  "resourceId": z.string().describe("The ID of the resource identity.")
    .nullish(),
});

const AccessDetail: z.ZodType = z.looseObject({
  "entity": z.string().describe("The entity to which the access details apply")
    .nullish(),
  "allowedActions": z.array(z.string()).describe(
    "The list of allowed actions for the entity",
  ).nullish(),
  "description": z.string().describe("The description of the entity").nullish(),
});

const ManagementDetails: z.ZodType = z.looseObject({
  "category": z.string().describe("The category of the managing entity")
    .nullish(),
  "accessDetails": z.array(AccessDetail).describe(
    "The list of access details of the managing entity",
  ).nullish(),
});

const AdditionalDetails: z.ZodType = z.looseObject({
  "docs": z.string().describe("Documentation for the extension.").nullish(),
  "releaseNotes": z.string().describe("Release Notes of the extension.")
    .nullish(),
  "troubleshootingGuide": z.string().describe(
    "Troubleshooting guide for the extension.",
  ).nullish(),
});

const ExtensionProperties: z.ZodType = z.looseObject({
  "extensionType": z.string().describe(
    "Type of the Extension, of which this resource is an instance of.  It must be one of the Extension Types registered with Microsoft.KubernetesConfiguration by the Extension publisher.",
  ).nullish(),
  "autoUpgradeMinorVersion": z.boolean().describe(
    "Flag to note if this extension participates in auto upgrade of minor version, or not.",
  ).nullish(),
  "releaseTrain": z.string().describe(
    "ReleaseTrain this extension participates in for auto-upgrade (e.g. Stable, Preview, etc.) - only if autoUpgradeMinorVersion is 'true'.",
  ).nullish(),
  "version": z.string().nullable().describe(
    "User-specified version of the extension for this extension to 'pin'. To use 'version', autoUpgradeMinorVersion must be 'false'.",
  ).nullish(),
  "scope": Scope.describe("Scope at which the extension is installed.")
    .nullish(),
  "configurationSettings": z.record(z.string(), z.string().nullable())
    .nullable().describe(
      "Configuration settings, as name-value pairs for configuring this extension.",
    ).nullish(),
  "configurationProtectedSettings": z.record(z.string(), z.string().nullable())
    .nullable().describe(
      "Configuration settings that are sensitive, as name-value pairs for configuring this extension.",
    ).nullish(),
  "currentVersion": z.string().nullable().describe(
    "Currently installed version of the extension.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Status of installation of this extension.",
  ).nullish(),
  "statuses": z.array(ExtensionStatus).nullable().describe(
    "Status from this extension.",
  ).nullish(),
  "errorInfo": ErrorDetail.nullable().describe(
    "Error information from the Agent - e.g. errors during installation.",
  ).nullish(),
  "customLocationSettings": z.record(z.string(), z.string().nullable())
    .nullable().describe("Custom Location settings properties.").nullish(),
  "packageUri": z.string().nullable().describe("Uri of the Helm package")
    .nullish(),
  "aksAssignedIdentity": ExtensionPropertiesAksAssignedIdentity.nullable()
    .describe("Identity of the Extension resource in an AKS cluster").nullish(),
  "isSystemExtension": z.boolean().describe(
    "Flag to note if this extension is a system extension",
  ).nullish(),
  "autoUpgradeMode": z.string().describe(
    'The upgrade mode for auto upgrade.\nThe default is "compatible".',
  ).nullish(),
  "managementDetails": ManagementDetails.describe(
    "Management details of the extension",
  ).nullish(),
  "additionalDetails": AdditionalDetails.describe(
    "Additional details provided by the publisher of the extension.",
  ).nullish(),
  "extensionState": z.string().describe(
    "State of the extension on the cluster.",
  ).nullish(),
});

const Identity: z.ZodType = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of resource identity. The value must be an UUID.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of resource. The value must be an UUID.",
  ).nullish(),
  "type": z.string().describe("The identity type.").nullish(),
});

const Plan: z.ZodType = z.looseObject({
  "name": z.string().describe(
    "A user defined name of the 3rd Party Artifact that is being procured.",
  ).nullish(),
  "publisher": z.string().describe(
    "The publisher of the 3rd Party Artifact that is being bought. E.g. NewRelic",
  ).nullish(),
  "product": z.string().describe(
    "The 3rd Party artifact that is being procured. E.g. NewRelic. Product maps to the OfferID specified for the artifact at the time of Data Market onboarding.",
  ).nullish(),
  "promotionCode": z.string().describe(
    "A publisher provided promotion code as provisioned in Data Market for the said product/artifact.",
  ).nullish(),
  "version": z.string().describe("The version of the desired product/artifact.")
    .nullish(),
});

const Extension: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the Extension.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ExtensionProperties.describe(
    "Properties of an Extension resource",
  ).nullish(),
  "identity": Identity.describe("Identity of the Extension resource").nullish(),
  "managedBy": z.string().describe(
    "The fully qualified resource ID of the resource that manages this resource. Indicates if this resource is managed by another Azure resource. If this is present, complete mode deployment will not delete the resource if it is removed from the template since it is managed by another resource.",
  ).nullish(),
  "plan": Plan.describe("Details of the resource plan.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ExtensionPropertiesCreate.nullish(),
  "identity": IdentityCreate.nullish(),
  "managedBy": z.string().nullish(),
  "plan": PlanCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": PatchExtensionPropertiesUpdate.nullish(),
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
  "clusterRp": z.string().describe("Path parameter clusterRp.").optional(),
  "clusterResourceName": z.string().describe(
    "Path parameter clusterResourceName.",
  ).optional(),
  "clusterName": z.string().describe("Path parameter clusterName.").optional(),
  "name": z.string().describe(
    "Name of the extension (path parameter extensionName).",
  ).optional(),
  "properties": z.object({
    "extensionType": z.string().describe(
      "Type of the Extension, of which this resource is an instance of.  It must be one of the Extension Types registered with Microsoft.KubernetesConfiguration by the Extension publisher.",
    ).nullish(),
    "autoUpgradeMinorVersion": z.boolean().describe(
      "Flag to note if this extension participates in auto upgrade of minor version, or not.",
    ).nullish(),
    "releaseTrain": z.string().describe(
      "ReleaseTrain this extension participates in for auto-upgrade (e.g. Stable, Preview, etc.) - only if autoUpgradeMinorVersion is 'true'.",
    ).nullish(),
    "version": z.string().nullable().describe(
      "User-specified version of the extension for this extension to 'pin'. To use 'version', autoUpgradeMinorVersion must be 'false'.",
    ).nullish(),
    "scope": ScopeInput.describe("Scope at which the extension is installed.")
      .nullish(),
    "configurationSettings": z.record(z.string(), z.string().nullable())
      .nullable().describe(
        "Configuration settings, as name-value pairs for configuring this extension.",
      ).nullish(),
    "configurationProtectedSettings": z.record(
      z.string(),
      z.string().nullable(),
    ).nullable().describe(
      "Configuration settings that are sensitive, as name-value pairs for configuring this extension.",
    ).nullish(),
    "statuses": z.array(ExtensionStatusInput).nullable().describe(
      "Status from this extension.",
    ).nullish(),
    "aksAssignedIdentity": ExtensionPropertiesAksAssignedIdentityInput
      .nullable().describe(
        "Identity of the Extension resource in an AKS cluster",
      ).nullish(),
    "autoUpgradeMode": z.string().describe(
      'The upgrade mode for auto upgrade.\nThe default is "compatible". Known values: none, patch, compatible.',
    ).nullish(),
    "managementDetails": ManagementDetailsInput.describe(
      "Management details of the extension",
    ).nullish(),
    "additionalDetails": AdditionalDetailsInput.describe(
      "Additional details provided by the publisher of the extension.",
    ).nullish(),
  }).describe("Properties of an Extension resource").nullish(),
  "identity": IdentityInput.describe("Identity of the Extension resource")
    .nullish(),
  "managedBy": z.string().describe(
    "The fully qualified resource ID of the resource that manages this resource. Indicates if this resource is managed by another Azure resource. If this is present, complete mode deployment will not delete the resource if it is removed from the template since it is managed by another resource. Set at create; cannot change.",
  ).nullish(),
  "plan": PlanInput.describe("Details of the resource plan.").nullish(),
});

/** Swamp extension model for Microsoft.KubernetesConfiguration/extensions. Registered at `@swamp/azure/kubernetesconfiguration/extension`. */
export const model = {
  type: "@swamp/azure/kubernetesconfiguration/extension",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.KubernetesConfiguration/extensions as last read from Azure",
      schema: Extension,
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
      description: "A extension found by list, named from its ARM ID",
      schema: Extension,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the extension, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets Kubernetes Cluster Extension.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the extension is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Patch an existing Kubernetes Cluster Extension.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Delete a Kubernetes Cluster Extension. This will cause the Agent to Uninstall the extension from the cluster.",
      arguments: z.object({
        "forceDelete": z.boolean().describe(
          "Delete the extension resource in Azure - not the normal asynchronous delete.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List extension resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
    "operationStatusGet": {
      description: "Get Async Operation status",
      arguments: z.object({
        "operationId": z.string().describe("Path parameter operationId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["operationStatusGet"],
          "operationStatusGet",
          args,
          false,
        ),
    },
  },
};
