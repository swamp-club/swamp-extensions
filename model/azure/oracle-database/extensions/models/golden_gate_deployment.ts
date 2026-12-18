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

// Auto-generated extension model for @swamp/azure/oracle-database/golden-gate-deployment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Oracle.Database/goldenGateDeployments.
 *
 * GoldenGate Deployment resource definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/goldenGateDeployments/{goldenGateDeploymentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/goldenGateDeployments/{goldenGateDeploymentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/goldenGateDeployments/{goldenGateDeploymentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/goldenGateDeployments/{goldenGateDeploymentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Oracle.Database/goldenGateDeployments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/goldenGateDeployments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
    ],
  },
  "assignConnection": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/goldenGateDeployments/{goldenGateDeploymentName}/assignConnection",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "connectionId",
        "wire": "connectionId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
    ],
  },
  "unassignConnection": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/goldenGateDeployments/{goldenGateDeploymentName}/unassignConnection",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "connectionId",
        "wire": "connectionId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Oracle.Database",
    "resourceType": "goldenGateDeployments",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/goldenGateDeployments/{goldenGateDeploymentName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "goldenGateDeploymentName": "name",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
    ],
    "fieldVersions": [
      [
        "properties.oggData.groupToRolesMapping.oggVersion",
        null,
        "2026-06-01",
      ],
      [
        "properties.oggData.groupToRolesMapping.passwordSecretId",
        null,
        "2026-06-01",
      ],
      [
        "properties.oggData.oggVersion",
        "2026-06-01",
        null,
      ],
      [
        "properties.oggData.passwordSecretId",
        "2026-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const BackupScheduleTypeInput = z.object({
  "bucketName": z.string().describe("Bucket name.").nullish(),
  "compartmentId": z.string().describe("Compartment ID.").nullish(),
  "frequencyBackupScheduled": z.string().describe(
    "Backup schedule frequency. Known values: Daily, Weekly, Monthly.",
  ).nullish(),
  "isMetadataOnly": z.boolean().describe(
    "Indicates whether the backup contains metadata only.",
  ).nullish(),
  "namespaceName": z.string().describe("Namespace.").nullish(),
  "timeBackupScheduled": z.string().describe("Scheduled backup time.")
    .nullish(),
});

const MaintenanceConfigurationTypeInput = z.object({
  "bundleReleaseUpgradePeriodInDays": z.number().int().describe(
    "Bundle release period.",
  ).nullish(),
  "interimReleaseUpgradePeriodInDays": z.number().int().describe(
    "Interim release upgrade period in days.",
  ).nullish(),
  "isInterimReleaseAutoUpgradeEnabled": z.boolean().describe(
    "Indicates whether interim release auto-upgrade is enabled.",
  ).nullish(),
  "majorReleaseUpgradePeriodInDays": z.number().int().describe(
    "Major release upgrade period in days.",
  ).nullish(),
  "securityPatchUpgradePeriodInDays": z.number().int().describe(
    "Security patch upgrade period in days.",
  ).nullish(),
});

const MaintenanceWindowTypeInput = z.object({
  "day": z.string().describe(
    "The day of week. Known values: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.",
  ).nullish(),
  "startHour": z.number().int().describe("Start time in UTC.").nullish(),
});

const GroupToRolesMappingDetailsInput = z.object({
  "administratorGroupId": z.string().describe(
    "The OCID of the IDP group which will be mapped to goldengate role administratorGroup.It grants full access to the user, including the ability to alter general, non-security related operational parameters and profiles of the server.",
  ).nullish(),
  "operatorGroupId": z.string().describe(
    "The OCID of the IDP group which will be mapped to goldengate role operatorGroup.It allows users to perform only operational actions, like starting and stopping resources. Operators cannot alter the operational parameters or profiles of the MA server.",
  ).nullish(),
  "securityGroupId": z.string().describe(
    "The OCID of the IDP group which will be mapped to goldengate role securityGroup.It grants administration of security related objects and invoke security related service requests. This role has full privileges.",
  ).nullish(),
  "userGroupId": z.string().describe(
    "The OCID of the IDP group which will be mapped to goldengate role userGroup. It allows information-only service requests, which do not alter or affect the operation of either the MA. Examples of query and read-only information include performance metric information and resource status and monitoring information",
  ).nullish(),
  "identityDomainId": z.string().describe(
    "The OCID of the Identity Domain when IAM credential store is used.",
  ).nullish(),
  "key": z.string().meta({ sensitive: true }).describe(
    "The base64 encoded content of the PEM file containing the private key.",
  ).nullish(),
  "oggVersion": z.string().describe("OGG version.").nullish(),
  "passwordSecretId": z.string().describe(
    "The OCID of the Secret where the deployment password is stored.",
  ).nullish(),
});

const OggDeploymentDetailsInput = z.object({
  "adminPassword": z.string().meta({ sensitive: true }).describe(
    "The password associated with the GoldenGate deployment console username. The password must be 8 to 30 characters long and must contain at least 1 uppercase, 1 lowercase, 1 numeric, and 1 special character. Special characters such as '$', '^', or '?' are not allowed.",
  ).nullish(),
  "adminUsername": z.string().describe(
    "The GoldenGate deployment console username.",
  ).nullish(),
  "certificate": z.string().describe(
    "The base64 encoded content of the PEM file containing the SSL certificate.",
  ).nullish(),
  "credentialStore": z.string().describe(
    "The type of credential store for OGG. Known values: GoldenGate, IAM.",
  ).nullish(),
  "deploymentName": z.string().describe(
    "The name given to the GoldenGate service deployment.",
  ),
  "groupToRolesMapping": GroupToRolesMappingDetailsInput.describe(
    "Defines the IDP Groups to GoldenGate roles mapping.",
  ).nullish(),
  "oggVersion": z.string().describe("OGG version.").nullish(),
  "passwordSecretId": z.string().describe(
    "The OCID of the Secret where the deployment password is stored.",
  ).nullish(),
});

const DeploymentPropertiesInput = z.object({
  "backupSchedule": BackupScheduleTypeInput.describe("Backup schedule.")
    .nullish(),
  "cpuCoreCount": z.number().int().describe(
    "The minimum number of OCPUs to be made available for this deployment.",
  ).nullish(),
  "displayName": z.string().describe(
    "Display name. Set at create; cannot change.",
  ),
  "category": z.string().describe(
    "The deployment category. Known values: DataReplication, StreamAnalytics, DataTransforms. Set at create; cannot change.",
  ).nullish(),
  "deploymentType": z.string().describe(
    "The type of deployment. Known values: Ogg, DatabaseOracle, BigData, DatabaseMicrosoftSQLServer, DatabaseMySQL, DatabasePostGreSQL, DatabaseDB2ZOS, DATABASE_DB2I, GGSA, DataTransforms. Set at create; cannot change.",
  ).nullish(),
  "environmentType": z.string().describe(
    "Environment type. Known values: Production, DevelopmentOrTesting. Set at create; cannot change.",
  ).nullish(),
  "isAutoScalingEnabled": z.boolean().describe(
    "Indicates if auto scaling is enabled for the deployment's CPU core count. Set at create; cannot change.",
  ).nullish(),
  "isPublic": z.boolean().describe(
    "True if this object is publicly available. Set at create; cannot change.",
  ).nullish(),
  "licenseModel": z.string().describe(
    "The Oracle license model that applies to a Deployment. Known values: LicenseIncluded, BringYourOwnLicense.",
  ).nullish(),
  "maintenanceConfiguration": MaintenanceConfigurationTypeInput.describe(
    "Maintenance configuration.",
  ).nullish(),
  "maintenanceWindow": MaintenanceWindowTypeInput.describe(
    "Maintenance window.",
  ).nullish(),
  "networkAnchorId": z.string().describe(
    "Azure network anchor ID. Set at create; cannot change.",
  ),
  "oggData": OggDeploymentDetailsInput.describe(
    "Deployment data for creating an OGG deployment. Set at create; cannot change.",
  ).nullish(),
  "resourceAnchorId": z.string().describe(
    "Corresponding Azure resource anchor ID. Set at create; cannot change.",
  ),
  "timeZone": z.string().describe(
    "The time zone of the deployment, for example, UTC. Set at create; cannot change.",
  ).nullish(),
  "version": z.string().describe(
    "The current version. Set at create; cannot change.",
  ).nullish(),
});

const BackupScheduleTypeCreate: z.ZodType = z.object({
  "bucketName": z.string().nullish(),
  "compartmentId": z.string().nullish(),
  "frequencyBackupScheduled": z.string().nullish(),
  "isMetadataOnly": z.boolean().nullish(),
  "namespaceName": z.string().nullish(),
  "timeBackupScheduled": z.string().nullish(),
});

const MaintenanceConfigurationTypeCreate: z.ZodType = z.object({
  "bundleReleaseUpgradePeriodInDays": z.number().int().nullish(),
  "interimReleaseUpgradePeriodInDays": z.number().int().nullish(),
  "isInterimReleaseAutoUpgradeEnabled": z.boolean().nullish(),
  "majorReleaseUpgradePeriodInDays": z.number().int().nullish(),
  "securityPatchUpgradePeriodInDays": z.number().int().nullish(),
});

const MaintenanceWindowTypeCreate: z.ZodType = z.object({
  "day": z.string().nullish(),
  "startHour": z.number().int().nullish(),
});

const GroupToRolesMappingDetailsCreate: z.ZodType = z.object({
  "administratorGroupId": z.string().nullish(),
  "operatorGroupId": z.string().nullish(),
  "securityGroupId": z.string().nullish(),
  "userGroupId": z.string().nullish(),
  "identityDomainId": z.string().nullish(),
  "key": z.string().nullish(),
  "oggVersion": z.string().nullish(),
  "passwordSecretId": z.string().nullish(),
});

const OggDeploymentDetailsCreate: z.ZodType = z.object({
  "adminPassword": z.string().nullish(),
  "adminUsername": z.string().nullish(),
  "certificate": z.string().nullish(),
  "credentialStore": z.string().nullish(),
  "deploymentName": z.string().nullish(),
  "groupToRolesMapping": GroupToRolesMappingDetailsCreate.nullish(),
  "oggVersion": z.string().nullish(),
  "passwordSecretId": z.string().nullish(),
});

const DeploymentPropertiesCreate: z.ZodType = z.object({
  "backupSchedule": BackupScheduleTypeCreate.nullish(),
  "cpuCoreCount": z.number().int().nullish(),
  "displayName": z.string().nullish(),
  "category": z.string().nullish(),
  "deploymentType": z.string().nullish(),
  "environmentType": z.string().nullish(),
  "isAutoScalingEnabled": z.boolean().nullish(),
  "isPublic": z.boolean().nullish(),
  "licenseModel": z.string().nullish(),
  "maintenanceConfiguration": MaintenanceConfigurationTypeCreate.nullish(),
  "maintenanceWindow": MaintenanceWindowTypeCreate.nullish(),
  "networkAnchorId": z.string().nullish(),
  "oggData": OggDeploymentDetailsCreate.nullish(),
  "resourceAnchorId": z.string().nullish(),
  "timeZone": z.string().nullish(),
  "version": z.string().nullish(),
});

const BackupScheduleTypeUpdate: z.ZodType = z.object({
  "bucketName": z.string().nullish(),
  "compartmentId": z.string().nullish(),
  "frequencyBackupScheduled": z.string().nullish(),
  "isMetadataOnly": z.boolean().nullish(),
  "namespaceName": z.string().nullish(),
  "timeBackupScheduled": z.string().nullish(),
});

const MaintenanceConfigurationTypeUpdate: z.ZodType = z.object({
  "bundleReleaseUpgradePeriodInDays": z.number().int().nullish(),
  "interimReleaseUpgradePeriodInDays": z.number().int().nullish(),
  "isInterimReleaseAutoUpgradeEnabled": z.boolean().nullish(),
  "majorReleaseUpgradePeriodInDays": z.number().int().nullish(),
  "securityPatchUpgradePeriodInDays": z.number().int().nullish(),
});

const MaintenanceWindowTypeUpdate: z.ZodType = z.object({
  "day": z.string().nullish(),
  "startHour": z.number().int().nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "backupSchedule": BackupScheduleTypeUpdate.nullish(),
  "cpuCoreCount": z.number().int().nullish(),
  "licenseModel": z.string().nullish(),
  "maintenanceConfiguration": MaintenanceConfigurationTypeUpdate.nullish(),
  "maintenanceWindow": MaintenanceWindowTypeUpdate.nullish(),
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

const BackupScheduleType = z.looseObject({
  "bucketName": z.string().describe("Bucket name.").nullish(),
  "compartmentId": z.string().describe("Compartment ID.").nullish(),
  "frequencyBackupScheduled": z.string().describe("Backup schedule frequency.")
    .nullish(),
  "isMetadataOnly": z.boolean().describe(
    "Indicates whether the backup contains metadata only.",
  ).nullish(),
  "namespaceName": z.string().describe("Namespace.").nullish(),
  "timeBackupScheduled": z.string().describe("Scheduled backup time.")
    .nullish(),
});

const MaintenanceConfigurationType = z.looseObject({
  "bundleReleaseUpgradePeriodInDays": z.number().int().describe(
    "Bundle release period.",
  ).nullish(),
  "interimReleaseUpgradePeriodInDays": z.number().int().describe(
    "Interim release upgrade period in days.",
  ).nullish(),
  "isInterimReleaseAutoUpgradeEnabled": z.boolean().describe(
    "Indicates whether interim release auto-upgrade is enabled.",
  ).nullish(),
  "majorReleaseUpgradePeriodInDays": z.number().int().describe(
    "Major release upgrade period in days.",
  ).nullish(),
  "securityPatchUpgradePeriodInDays": z.number().int().describe(
    "Security patch upgrade period in days.",
  ).nullish(),
});

const MaintenanceWindowType = z.looseObject({
  "day": z.string().describe("The day of week.").nullish(),
  "startHour": z.number().int().describe("Start time in UTC.").nullish(),
});

const GroupToRolesMappingDetails = z.looseObject({
  "administratorGroupId": z.string().describe(
    "The OCID of the IDP group which will be mapped to goldengate role administratorGroup.It grants full access to the user, including the ability to alter general, non-security related operational parameters and profiles of the server.",
  ).nullish(),
  "operatorGroupId": z.string().describe(
    "The OCID of the IDP group which will be mapped to goldengate role operatorGroup.It allows users to perform only operational actions, like starting and stopping resources. Operators cannot alter the operational parameters or profiles of the MA server.",
  ).nullish(),
  "securityGroupId": z.string().describe(
    "The OCID of the IDP group which will be mapped to goldengate role securityGroup.It grants administration of security related objects and invoke security related service requests. This role has full privileges.",
  ).nullish(),
  "userGroupId": z.string().describe(
    "The OCID of the IDP group which will be mapped to goldengate role userGroup. It allows information-only service requests, which do not alter or affect the operation of either the MA. Examples of query and read-only information include performance metric information and resource status and monitoring information",
  ).nullish(),
  "identityDomainId": z.string().describe(
    "The OCID of the Identity Domain when IAM credential store is used.",
  ).nullish(),
  "key": z.string().meta({ sensitive: true }).describe(
    "The base64 encoded content of the PEM file containing the private key.",
  ).nullish(),
  "oggVersion": z.string().describe("OGG version.").nullish(),
  "passwordSecretId": z.string().describe(
    "The OCID of the Secret where the deployment password is stored.",
  ).nullish(),
});

const OggDeploymentDetails = z.looseObject({
  "adminPassword": z.string().meta({ sensitive: true }).describe(
    "The password associated with the GoldenGate deployment console username. The password must be 8 to 30 characters long and must contain at least 1 uppercase, 1 lowercase, 1 numeric, and 1 special character. Special characters such as '$', '^', or '?' are not allowed.",
  ).nullish(),
  "adminUsername": z.string().describe(
    "The GoldenGate deployment console username.",
  ).nullish(),
  "certificate": z.string().describe(
    "The base64 encoded content of the PEM file containing the SSL certificate.",
  ).nullish(),
  "credentialStore": z.string().describe(
    "The type of credential store for OGG.",
  ).nullish(),
  "deploymentName": z.string().describe(
    "The name given to the GoldenGate service deployment.",
  ).nullish(),
  "groupToRolesMapping": GroupToRolesMappingDetails.describe(
    "Defines the IDP Groups to GoldenGate roles mapping.",
  ).nullish(),
  "oggVersion": z.string().describe("OGG version.").nullish(),
  "passwordSecretId": z.string().describe(
    "The OCID of the Secret where the deployment password is stored.",
  ).nullish(),
});

const DeploymentProperties = z.looseObject({
  "backupSchedule": BackupScheduleType.describe("Backup schedule.").nullish(),
  "compartment": z.string().describe("OCI compartment.").nullish(),
  "ocid": z.string().describe("The OCID of the deployment being referenced.")
    .nullish(),
  "cpuCoreCount": z.number().int().describe(
    "The minimum number of OCPUs to be made available for this deployment.",
  ).nullish(),
  "displayName": z.string().describe("Display name.").nullish(),
  "category": z.string().describe("The deployment category.").nullish(),
  "deploymentType": z.string().describe("The type of deployment.").nullish(),
  "deploymentUrl": z.string().describe(
    "HTTPS link to OCI resource exposed to Azure Customer via Azure Interface.",
  ).nullish(),
  "environmentType": z.string().describe("Environment type.").nullish(),
  "isAutoScalingEnabled": z.boolean().describe(
    "Indicates if auto scaling is enabled for the deployment's CPU core count.",
  ).nullish(),
  "ingressIps": z.array(z.string()).describe("Connection IP address.")
    .nullish(),
  "isPublic": z.boolean().describe("True if this object is publicly available.")
    .nullish(),
  "licenseModel": z.string().describe(
    "The Oracle license model that applies to a Deployment.",
  ).nullish(),
  "lifecycleDetails": z.string().describe(
    "Describes the object's current state in detail.",
  ).nullish(),
  "lifecycleState": z.string().describe("Possible lifecycle states.").nullish(),
  "timeCreated": z.string().describe(
    "The date time the resource was created in OCI.",
  ).nullish(),
  "timeUpdated": z.string().describe(
    "The date time the resource was last updated in OCI.",
  ).nullish(),
  "maintenanceConfiguration": MaintenanceConfigurationType.describe(
    "Maintenance configuration.",
  ).nullish(),
  "maintenanceWindow": MaintenanceWindowType.describe("Maintenance window.")
    .nullish(),
  "networkAnchorId": z.string().describe("Azure network anchor ID.").nullish(),
  "oggData": OggDeploymentDetails.describe(
    "Deployment data for creating an OGG deployment.",
  ).nullish(),
  "privateIpAddress": z.string().describe(
    "The private IP address of VCN representing the access point for the associated endpoint service in the GoldenGate service VCN",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Provisioning"),
    z.string(),
  ]).describe("Deployment provisioning state.").nullish(),
  "resourceAnchorId": z.string().describe(
    "Corresponding Azure resource anchor ID.",
  ).nullish(),
  "storageUtilizationInBytes": z.number().int().describe(
    "Storage utilization in bytes.",
  ).nullish(),
  "timeZone": z.string().describe(
    "The time zone of the deployment, for example, UTC.",
  ).nullish(),
  "version": z.string().describe("The current version.").nullish(),
});

const GoldenGateDeployment = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the GoldenGateDeployment").nullish(),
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
  "properties": DeploymentProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "zones": z.array(z.string()).describe("The availability zones.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": DeploymentPropertiesCreate.nullish(),
  "zones": z.array(z.string()).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "zones": z.array(z.string()).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ResourceUpdateModelPropertiesUpdate.nullish(),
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
  "name": z.string().describe(
    "Name of the golden-gate-deployment (path parameter goldenGateDeploymentName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "backupSchedule": BackupScheduleTypeInput.describe("Backup schedule.")
      .nullish(),
    "cpuCoreCount": z.number().int().describe(
      "The minimum number of OCPUs to be made available for this deployment.",
    ).nullish(),
    "displayName": z.string().describe(
      "Display name. Set at create; cannot change.",
    ).nullish(),
    "category": z.string().describe(
      "The deployment category. Known values: DataReplication, StreamAnalytics, DataTransforms. Set at create; cannot change.",
    ).nullish(),
    "deploymentType": z.string().describe(
      "The type of deployment. Known values: Ogg, DatabaseOracle, BigData, DatabaseMicrosoftSQLServer, DatabaseMySQL, DatabasePostGreSQL, DatabaseDB2ZOS, DATABASE_DB2I, GGSA, DataTransforms. Set at create; cannot change.",
    ).nullish(),
    "environmentType": z.string().describe(
      "Environment type. Known values: Production, DevelopmentOrTesting. Set at create; cannot change.",
    ).nullish(),
    "isAutoScalingEnabled": z.boolean().describe(
      "Indicates if auto scaling is enabled for the deployment's CPU core count. Set at create; cannot change.",
    ).nullish(),
    "isPublic": z.boolean().describe(
      "True if this object is publicly available. Set at create; cannot change.",
    ).nullish(),
    "licenseModel": z.string().describe(
      "The Oracle license model that applies to a Deployment. Known values: LicenseIncluded, BringYourOwnLicense.",
    ).nullish(),
    "maintenanceConfiguration": MaintenanceConfigurationTypeInput.describe(
      "Maintenance configuration.",
    ).nullish(),
    "maintenanceWindow": MaintenanceWindowTypeInput.describe(
      "Maintenance window.",
    ).nullish(),
    "networkAnchorId": z.string().describe(
      "Azure network anchor ID. Set at create; cannot change.",
    ).nullish(),
    "oggData": OggDeploymentDetailsInput.describe(
      "Deployment data for creating an OGG deployment. Set at create; cannot change.",
    ).nullish(),
    "resourceAnchorId": z.string().describe(
      "Corresponding Azure resource anchor ID. Set at create; cannot change.",
    ).nullish(),
    "timeZone": z.string().describe(
      "The time zone of the deployment, for example, UTC. Set at create; cannot change.",
    ).nullish(),
    "version": z.string().describe(
      "The current version. Set at create; cannot change.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "zones": z.array(z.string()).describe("The availability zones.").nullish(),
});

/** Swamp extension model for Oracle.Database/goldenGateDeployments. Registered at `@swamp/azure/oracle-database/golden-gate-deployment`. */
export const model = {
  type: "@swamp/azure/oracle-database/golden-gate-deployment",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Oracle.Database/goldenGateDeployments as last read from Azure",
      schema: GoldenGateDeployment,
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
        "A golden-gate-deployment found by list, named from its ARM ID",
      schema: GoldenGateDeployment,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the golden-gate-deployment, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a GoldenGateDeployment",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the golden-gate-deployment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a GoldenGateDeployment",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a GoldenGateDeployment",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List golden-gate-deployment resources; each is stored as an item named from its ARM ID. Operations: listBySubscription, listByResourceGroup.",
      arguments: z.object({
        listOperation: z.enum(["listBySubscription", "listByResourceGroup"])
          .default("listBySubscription")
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
    "assignConnection": {
      description: "Assign a GoldenGate connection to a deployment.",
      arguments: z.object({
        "connectionId": z.string().describe(
          "The Azure resource ID of the connection to assign or unassign.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["assignConnection"],
          "assignConnection",
          args,
          true,
        ),
    },
    "unassignConnection": {
      description: "Unassign a GoldenGate connection from a deployment.",
      arguments: z.object({
        "connectionId": z.string().describe(
          "The Azure resource ID of the connection to assign or unassign.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["unassignConnection"],
          "unassignConnection",
          args,
          true,
        ),
    },
  },
};
