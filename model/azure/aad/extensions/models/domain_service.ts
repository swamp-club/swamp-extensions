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

// Auto-generated extension model for @swamp/azure/aad/domain-service
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AAD/domainServices.
 *
 * Domain service.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AAD/domainServices/{domainServiceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-31-preview",
      "2025-10-01-preview",
      "2025-06-01",
      "2025-05-01",
      "2022-12-01",
      "2022-09-01",
      "2021-05-01",
      "2021-03-01",
      "2020-01-01",
      "2017-06-01",
      "2017-01-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AAD/domainServices/{domainServiceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-31-preview",
      "2025-10-01-preview",
      "2025-06-01",
      "2025-05-01",
      "2022-12-01",
      "2022-09-01",
      "2021-05-01",
      "2021-03-01",
      "2020-01-01",
      "2017-06-01",
      "2017-01-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AAD/domainServices/{domainServiceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-31-preview",
      "2025-10-01-preview",
      "2025-06-01",
      "2025-05-01",
      "2022-12-01",
      "2022-09-01",
      "2021-05-01",
      "2021-03-01",
      "2020-01-01",
      "2017-06-01",
      "2017-01-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AAD/domainServices/{domainServiceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-31-preview",
      "2025-10-01-preview",
      "2025-06-01",
      "2025-05-01",
      "2022-12-01",
      "2022-09-01",
      "2021-05-01",
      "2021-03-01",
      "2020-01-01",
      "2017-06-01",
      "2017-01-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AAD/domainServices",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-31-preview",
      "2025-10-01-preview",
      "2025-06-01",
      "2025-05-01",
      "2022-12-01",
      "2022-09-01",
      "2021-05-01",
      "2021-03-01",
      "2020-01-01",
      "2017-06-01",
      "2017-01-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AAD/domainServices",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-31-preview",
      "2025-10-01-preview",
      "2025-06-01",
      "2025-05-01",
      "2022-12-01",
      "2022-09-01",
      "2021-05-01",
      "2021-03-01",
      "2020-01-01",
      "2017-06-01",
      "2017-01-01",
    ],
  },
  "unsuspend": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AAD/domainServices/{domainServiceName}/unsuspend",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-31-preview",
      "2025-10-01-preview",
      "2025-06-01",
      "2025-05-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AAD",
    "resourceType": "domainServices",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AAD/domainServices/{domainServiceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "domainServiceName": "name",
    },
    "knownApiVersions": [
      "2026-08-31-preview",
      "2025-10-01-preview",
      "2025-06-01",
      "2025-05-01",
      "2022-12-01",
      "2022-09-01",
      "2021-05-01",
      "2021-03-01",
      "2020-01-01",
      "2017-06-01",
      "2017-01-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-08-31-preview",
        null,
      ],
      [
        "properties.initialFilteredSyncGroupIds",
        "2026-08-31-preview",
        null,
      ],
      [
        "properties.replicaSets",
        "2020-01-01",
        null,
      ],
      [
        "properties.replicaSets[].location",
        "2020-01-01",
        null,
      ],
      [
        "properties.replicaSets[].subnetId",
        "2020-01-01",
        null,
      ],
      [
        "properties.resourceForestSettings",
        "2017-06-01",
        null,
      ],
      [
        "properties.resourceForestSettings.settings",
        "2017-06-01",
        null,
      ],
      [
        "properties.resourceForestSettings.settings[].trustedDomainFqdn",
        "2017-06-01",
        null,
      ],
      [
        "properties.resourceForestSettings.settings[].trustDirection",
        "2017-06-01",
        null,
      ],
      [
        "properties.resourceForestSettings.settings[].friendlyName",
        "2017-06-01",
        null,
      ],
      [
        "properties.resourceForestSettings.settings[].remoteDnsIps",
        "2017-06-01",
        null,
      ],
      [
        "properties.resourceForestSettings.settings[].trustPassword",
        "2017-06-01",
        null,
      ],
      [
        "properties.resourceForestSettings.resourceForest",
        "2017-06-01",
        null,
      ],
      [
        "properties.domainSecuritySettings.syncKerberosPasswords",
        "2017-06-01",
        null,
      ],
      [
        "properties.domainSecuritySettings.syncOnPremPasswords",
        "2017-06-01",
        null,
      ],
      [
        "properties.domainSecuritySettings.kerberosRc4Encryption",
        "2021-03-01",
        null,
      ],
      [
        "properties.domainSecuritySettings.kerberosArmoring",
        "2021-03-01",
        null,
      ],
      [
        "properties.domainSecuritySettings.ldapSigning",
        "2022-09-01",
        null,
      ],
      [
        "properties.domainSecuritySettings.channelBinding",
        "2022-09-01",
        null,
      ],
      [
        "properties.domainSecuritySettings.syncOnPremSamAccountName",
        "2025-06-01",
        null,
      ],
      [
        "properties.domainConfigurationType",
        "2017-06-01",
        null,
      ],
      [
        "properties.sku",
        "2017-06-01",
        null,
      ],
      [
        "properties.syncScope",
        "2022-09-01",
        null,
      ],
      [
        "properties.configDiagnostics",
        "2021-05-01",
        null,
      ],
      [
        "properties.configDiagnostics.lastExecuted",
        "2021-05-01",
        null,
      ],
      [
        "properties.configDiagnostics.validatorResults",
        "2021-05-01",
        null,
      ],
      [
        "properties.configDiagnostics.validatorResults[].validatorId",
        "2021-05-01",
        null,
      ],
      [
        "properties.configDiagnostics.validatorResults[].replicaSetSubnetDisplayName",
        "2021-05-01",
        null,
      ],
      [
        "properties.configDiagnostics.validatorResults[].status",
        "2021-05-01",
        null,
      ],
      [
        "properties.configDiagnostics.validatorResults[].issues",
        "2021-05-01",
        null,
      ],
      [
        "properties.configDiagnostics.validatorResults[].issues[].id",
        "2021-05-01",
        null,
      ],
      [
        "properties.configDiagnostics.validatorResults[].issues[].descriptionParams",
        "2021-05-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ReplicaSetInput = z.object({
  "location": z.string().describe("Virtual network location").nullish(),
  "subnetId": z.string().describe(
    "The name of the virtual network that Domain Services will be deployed on. The id of the subnet that Domain Services will be deployed on. /virtualNetwork/vnetName/subnets/subnetName.",
  ).nullish(),
});

const LdapsSettingsInput = z.object({
  "ldaps": z.string().describe(
    "A flag to determine whether or not Secure LDAP is enabled or disabled. Known values: Enabled, Disabled.",
  ).nullish(),
  "pfxCertificate": z.string().describe(
    "The certificate required to configure Secure LDAP. The parameter passed here should be a base64encoded representation of the certificate pfx file.",
  ).nullish(),
  "pfxCertificatePassword": z.string().meta({ sensitive: true }).describe(
    "The password to decrypt the provided Secure LDAP certificate pfx file.",
  ).nullish(),
  "externalAccess": z.string().describe(
    "A flag to determine whether or not Secure LDAP access over the internet is enabled or disabled. Known values: Enabled, Disabled.",
  ).nullish(),
});

const ForestTrustInput = z.object({
  "trustedDomainFqdn": z.string().describe("Trusted Domain FQDN").nullish(),
  "trustDirection": z.string().describe("Trust Direction").nullish(),
  "friendlyName": z.string().describe("Friendly Name").nullish(),
  "remoteDnsIps": z.string().describe("Remote Dns ips").nullish(),
  "trustPassword": z.string().meta({ sensitive: true }).describe(
    "Trust Password",
  ).nullish(),
});

const ResourceForestSettingsInput = z.object({
  "settings": z.array(ForestTrustInput).describe(
    "List of settings for Resource Forest",
  ).nullish(),
  "resourceForest": z.string().describe("Resource Forest").nullish(),
});

const DomainSecuritySettingsInput = z.object({
  "ntlmV1": z.string().describe(
    "A flag to determine whether or not NtlmV1 is enabled or disabled. Known values: Enabled, Disabled.",
  ).nullish(),
  "tlsV1": z.string().describe(
    "A flag to determine whether or not TlsV1 is enabled or disabled. Known values: Enabled, Disabled.",
  ).nullish(),
  "syncNtlmPasswords": z.string().describe(
    "A flag to determine whether or not SyncNtlmPasswords is enabled or disabled. Known values: Enabled, Disabled.",
  ).nullish(),
  "syncKerberosPasswords": z.string().describe(
    "A flag to determine whether or not SyncKerberosPasswords is enabled or disabled. Known values: Enabled, Disabled.",
  ).nullish(),
  "syncOnPremPasswords": z.string().describe(
    "A flag to determine whether or not SyncOnPremPasswords is enabled or disabled. Known values: Enabled, Disabled.",
  ).nullish(),
  "kerberosRc4Encryption": z.string().describe(
    "A flag to determine whether or not KerberosRc4Encryption is enabled or disabled. Known values: Enabled, Disabled.",
  ).nullish(),
  "kerberosArmoring": z.string().describe(
    "A flag to determine whether or not KerberosArmoring is enabled or disabled. Known values: Enabled, Disabled.",
  ).nullish(),
  "ldapSigning": z.string().describe(
    "A flag to determine whether or not LdapSigning is enabled or disabled. Known values: Enabled, Disabled.",
  ).nullish(),
  "channelBinding": z.string().describe(
    "A flag to determine whether or not ChannelBinding is enabled or disabled. Known values: Enabled, Disabled.",
  ).nullish(),
  "syncOnPremSamAccountName": z.string().describe(
    "A flag to determine whether the SyncOnPremSamAccountName feature is active. When enabled, the samAccountName attribute in Entra Domain Services is synchronized from the onPremisesSamAccountName attribute in Entra ID Known values: Enabled, Disabled.",
  ).nullish(),
});

const NotificationSettingsInput = z.object({
  "notifyGlobalAdmins": z.string().describe(
    "Should global admins be notified Known values: Enabled, Disabled.",
  ).nullish(),
  "notifyDcAdmins": z.string().describe(
    "Should domain controller admins be notified Known values: Enabled, Disabled.",
  ).nullish(),
  "additionalRecipients": z.array(z.string()).describe(
    "The list of additional recipients",
  ).nullish(),
});

const ConfigDiagnosticsValidatorResultIssueInput = z.object({
  "id": z.string().describe("Validation issue identifier.").nullish(),
  "descriptionParams": z.array(z.string()).describe(
    "List of domain resource property name or values used to compose a rich description.",
  ).nullish(),
});

const ConfigDiagnosticsValidatorResultInput = z.object({
  "validatorId": z.string().describe("Validator identifier").nullish(),
  "replicaSetSubnetDisplayName": z.string().describe(
    "Replica set location and subnet name",
  ).nullish(),
  "status": z.string().describe(
    "Status for individual validator after running diagnostics. Known values: None, Running, OK, Failure, Warning, Skipped.",
  ).nullish(),
  "issues": z.array(ConfigDiagnosticsValidatorResultIssueInput).describe(
    "List of resource config validation issues.",
  ).nullish(),
});

const ConfigDiagnosticsInput = z.object({
  "lastExecuted": z.string().describe(
    "Last domain configuration diagnostics DateTime",
  ).nullish(),
  "validatorResults": z.array(ConfigDiagnosticsValidatorResultInput).describe(
    "List of Configuration Diagnostics validator results.",
  ).nullish(),
});

const DomainServicePropertiesInput = z.object({
  "domainName": z.string().describe(
    "The name of the Azure domain that the user would like to deploy Domain Services to.",
  ).nullish(),
  "initialFilteredSyncGroupIds": z.array(z.string()).describe(
    "The group IDs used to initialize the filtered synchronization application app roles. Set at create; cannot change.",
  ).nullish(),
  "replicaSets": z.array(ReplicaSetInput).describe("List of ReplicaSets")
    .nullish(),
  "ldapsSettings": LdapsSettingsInput.describe("Secure LDAP Settings")
    .nullish(),
  "resourceForestSettings": ResourceForestSettingsInput.describe(
    "Resource Forest Settings",
  ).nullish(),
  "domainSecuritySettings": DomainSecuritySettingsInput.describe(
    "DomainSecurity Settings",
  ).nullish(),
  "domainConfigurationType": z.string().describe("Domain Configuration Type")
    .nullish(),
  "sku": z.string().describe("Sku Type").nullish(),
  "filteredSync": z.string().describe(
    "Enabled or Disabled flag to turn on Group-based filtered sync Known values: Enabled, Disabled.",
  ).nullish(),
  "syncScope": z.string().describe(
    "All or CloudOnly, All users in AAD are synced to AAD DS domain or only users actively syncing in the cloud Known values: All, CloudOnly.",
  ).nullish(),
  "notificationSettings": NotificationSettingsInput.describe(
    "Notification Settings",
  ).nullish(),
  "configDiagnostics": ConfigDiagnosticsInput.describe(
    "Configuration diagnostics data containing latest execution from client.",
  ).nullish(),
});

const ReplicaSetCreate: z.ZodType = z.object({
  "location": z.string().nullish(),
  "subnetId": z.string().nullish(),
});

const LdapsSettingsCreate: z.ZodType = z.object({
  "ldaps": z.string().nullish(),
  "pfxCertificate": z.string().nullish(),
  "pfxCertificatePassword": z.string().nullish(),
  "externalAccess": z.string().nullish(),
});

const ForestTrustCreate: z.ZodType = z.object({
  "trustedDomainFqdn": z.string().nullish(),
  "trustDirection": z.string().nullish(),
  "friendlyName": z.string().nullish(),
  "remoteDnsIps": z.string().nullish(),
  "trustPassword": z.string().nullish(),
});

const ResourceForestSettingsCreate: z.ZodType = z.object({
  "settings": z.array(ForestTrustCreate).nullish(),
  "resourceForest": z.string().nullish(),
});

const DomainSecuritySettingsCreate: z.ZodType = z.object({
  "ntlmV1": z.string().nullish(),
  "tlsV1": z.string().nullish(),
  "syncNtlmPasswords": z.string().nullish(),
  "syncKerberosPasswords": z.string().nullish(),
  "syncOnPremPasswords": z.string().nullish(),
  "kerberosRc4Encryption": z.string().nullish(),
  "kerberosArmoring": z.string().nullish(),
  "ldapSigning": z.string().nullish(),
  "channelBinding": z.string().nullish(),
  "syncOnPremSamAccountName": z.string().nullish(),
});

const NotificationSettingsCreate: z.ZodType = z.object({
  "notifyGlobalAdmins": z.string().nullish(),
  "notifyDcAdmins": z.string().nullish(),
  "additionalRecipients": z.array(z.string()).nullish(),
});

const ConfigDiagnosticsValidatorResultIssueCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "descriptionParams": z.array(z.string()).nullish(),
});

const ConfigDiagnosticsValidatorResultCreate: z.ZodType = z.object({
  "validatorId": z.string().nullish(),
  "replicaSetSubnetDisplayName": z.string().nullish(),
  "status": z.string().nullish(),
  "issues": z.array(ConfigDiagnosticsValidatorResultIssueCreate).nullish(),
});

const ConfigDiagnosticsCreate: z.ZodType = z.object({
  "lastExecuted": z.string().nullish(),
  "validatorResults": z.array(ConfigDiagnosticsValidatorResultCreate).nullish(),
});

const DomainServicePropertiesCreate: z.ZodType = z.object({
  "domainName": z.string().nullish(),
  "initialFilteredSyncGroupIds": z.array(z.string()).nullish(),
  "replicaSets": z.array(ReplicaSetCreate).nullish(),
  "ldapsSettings": LdapsSettingsCreate.nullish(),
  "resourceForestSettings": ResourceForestSettingsCreate.nullish(),
  "domainSecuritySettings": DomainSecuritySettingsCreate.nullish(),
  "domainConfigurationType": z.string().nullish(),
  "sku": z.string().nullish(),
  "filteredSync": z.string().nullish(),
  "syncScope": z.string().nullish(),
  "notificationSettings": NotificationSettingsCreate.nullish(),
  "configDiagnostics": ConfigDiagnosticsCreate.nullish(),
});

const ReplicaSetUpdate: z.ZodType = z.object({
  "location": z.string().nullish(),
  "subnetId": z.string().nullish(),
});

const LdapsSettingsUpdate: z.ZodType = z.object({
  "ldaps": z.string().nullish(),
  "pfxCertificate": z.string().nullish(),
  "pfxCertificatePassword": z.string().nullish(),
  "externalAccess": z.string().nullish(),
});

const ForestTrustUpdate: z.ZodType = z.object({
  "trustedDomainFqdn": z.string().nullish(),
  "trustDirection": z.string().nullish(),
  "friendlyName": z.string().nullish(),
  "remoteDnsIps": z.string().nullish(),
  "trustPassword": z.string().nullish(),
});

const ResourceForestSettingsUpdate: z.ZodType = z.object({
  "settings": z.array(ForestTrustUpdate).nullish(),
  "resourceForest": z.string().nullish(),
});

const DomainSecuritySettingsUpdate: z.ZodType = z.object({
  "ntlmV1": z.string().nullish(),
  "tlsV1": z.string().nullish(),
  "syncNtlmPasswords": z.string().nullish(),
  "syncKerberosPasswords": z.string().nullish(),
  "syncOnPremPasswords": z.string().nullish(),
  "kerberosRc4Encryption": z.string().nullish(),
  "kerberosArmoring": z.string().nullish(),
  "ldapSigning": z.string().nullish(),
  "channelBinding": z.string().nullish(),
  "syncOnPremSamAccountName": z.string().nullish(),
});

const NotificationSettingsUpdate: z.ZodType = z.object({
  "notifyGlobalAdmins": z.string().nullish(),
  "notifyDcAdmins": z.string().nullish(),
  "additionalRecipients": z.array(z.string()).nullish(),
});

const ConfigDiagnosticsValidatorResultIssueUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "descriptionParams": z.array(z.string()).nullish(),
});

const ConfigDiagnosticsValidatorResultUpdate: z.ZodType = z.object({
  "validatorId": z.string().nullish(),
  "replicaSetSubnetDisplayName": z.string().nullish(),
  "status": z.string().nullish(),
  "issues": z.array(ConfigDiagnosticsValidatorResultIssueUpdate).nullish(),
});

const ConfigDiagnosticsUpdate: z.ZodType = z.object({
  "lastExecuted": z.string().nullish(),
  "validatorResults": z.array(ConfigDiagnosticsValidatorResultUpdate).nullish(),
});

const DomainServicePropertiesUpdate: z.ZodType = z.object({
  "domainName": z.string().nullish(),
  "replicaSets": z.array(ReplicaSetUpdate).nullish(),
  "ldapsSettings": LdapsSettingsUpdate.nullish(),
  "resourceForestSettings": ResourceForestSettingsUpdate.nullish(),
  "domainSecuritySettings": DomainSecuritySettingsUpdate.nullish(),
  "domainConfigurationType": z.string().nullish(),
  "sku": z.string().nullish(),
  "filteredSync": z.string().nullish(),
  "syncScope": z.string().nullish(),
  "notificationSettings": NotificationSettingsUpdate.nullish(),
  "configDiagnostics": ConfigDiagnosticsUpdate.nullish(),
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

const HealthMonitor = z.looseObject({
  "id": z.string().describe("Health Monitor Id").nullish(),
  "name": z.string().describe("Health Monitor Name").nullish(),
  "details": z.string().describe("Health Monitor Details").nullish(),
});

const HealthAlert = z.looseObject({
  "id": z.string().describe("Health Alert Id").nullish(),
  "name": z.string().describe("Health Alert Name").nullish(),
  "issue": z.string().describe("Health Alert Issue").nullish(),
  "severity": z.string().describe("Health Alert Severity").nullish(),
  "raised": z.string().describe("Health Alert Raised DateTime").nullish(),
  "lastDetected": z.string().describe("Health Alert Last Detected DateTime")
    .nullish(),
  "resolutionUri": z.string().describe("Health Alert TSG Link").nullish(),
});

const ReplicaSet = z.looseObject({
  "replicaSetId": z.string().describe("ReplicaSet Id").nullish(),
  "location": z.string().describe("Virtual network location").nullish(),
  "vnetSiteId": z.string().describe("Virtual network site id").nullish(),
  "subnetId": z.string().describe(
    "The name of the virtual network that Domain Services will be deployed on. The id of the subnet that Domain Services will be deployed on. /virtualNetwork/vnetName/subnets/subnetName.",
  ).nullish(),
  "domainControllerIpAddress": z.array(z.string()).describe(
    "List of Domain Controller IP Address",
  ).nullish(),
  "externalAccessIpAddress": z.string().describe("External access ip address.")
    .nullish(),
  "serviceStatus": z.string().describe("Status of Domain Service instance")
    .nullish(),
  "selfUnsuspendCounter": z.number().int().describe(
    "Number of times the customer has self-resumed the domain service. Valid values range from 0 to 5, where 5 is the maximum allowed count before further self-resume is denied and support intervention is required.",
  ).nullish(),
  "healthLastEvaluated": z.string().describe(
    "Last domain evaluation run DateTime",
  ).nullish(),
  "healthMonitors": z.array(HealthMonitor).describe(
    "List of Domain Health Monitors",
  ).nullish(),
  "healthAlerts": z.array(HealthAlert).describe("List of Domain Health Alerts")
    .nullish(),
});

const LdapsSettings = z.looseObject({
  "ldaps": z.string().describe(
    "A flag to determine whether or not Secure LDAP is enabled or disabled.",
  ).nullish(),
  "pfxCertificate": z.string().describe(
    "The certificate required to configure Secure LDAP. The parameter passed here should be a base64encoded representation of the certificate pfx file.",
  ).nullish(),
  "pfxCertificatePassword": z.string().meta({ sensitive: true }).describe(
    "The password to decrypt the provided Secure LDAP certificate pfx file.",
  ).nullish(),
  "publicCertificate": z.string().describe(
    "Public certificate used to configure secure ldap.",
  ).nullish(),
  "certificateThumbprint": z.string().describe(
    "Thumbprint of configure ldaps certificate.",
  ).nullish(),
  "certificateNotAfter": z.string().describe(
    "NotAfter DateTime of configure ldaps certificate.",
  ).nullish(),
  "externalAccess": z.string().describe(
    "A flag to determine whether or not Secure LDAP access over the internet is enabled or disabled.",
  ).nullish(),
});

const ForestTrust = z.looseObject({
  "trustedDomainFqdn": z.string().describe("Trusted Domain FQDN").nullish(),
  "trustDirection": z.string().describe("Trust Direction").nullish(),
  "friendlyName": z.string().describe("Friendly Name").nullish(),
  "remoteDnsIps": z.string().describe("Remote Dns ips").nullish(),
  "trustPassword": z.string().meta({ sensitive: true }).describe(
    "Trust Password",
  ).nullish(),
});

const ResourceForestSettings = z.looseObject({
  "settings": z.array(ForestTrust).describe(
    "List of settings for Resource Forest",
  ).nullish(),
  "resourceForest": z.string().describe("Resource Forest").nullish(),
});

const DomainSecuritySettings = z.looseObject({
  "ntlmV1": z.string().describe(
    "A flag to determine whether or not NtlmV1 is enabled or disabled.",
  ).nullish(),
  "tlsV1": z.string().describe(
    "A flag to determine whether or not TlsV1 is enabled or disabled.",
  ).nullish(),
  "syncNtlmPasswords": z.string().describe(
    "A flag to determine whether or not SyncNtlmPasswords is enabled or disabled.",
  ).nullish(),
  "syncKerberosPasswords": z.string().describe(
    "A flag to determine whether or not SyncKerberosPasswords is enabled or disabled.",
  ).nullish(),
  "syncOnPremPasswords": z.string().describe(
    "A flag to determine whether or not SyncOnPremPasswords is enabled or disabled.",
  ).nullish(),
  "kerberosRc4Encryption": z.string().describe(
    "A flag to determine whether or not KerberosRc4Encryption is enabled or disabled.",
  ).nullish(),
  "kerberosArmoring": z.string().describe(
    "A flag to determine whether or not KerberosArmoring is enabled or disabled.",
  ).nullish(),
  "ldapSigning": z.string().describe(
    "A flag to determine whether or not LdapSigning is enabled or disabled.",
  ).nullish(),
  "channelBinding": z.string().describe(
    "A flag to determine whether or not ChannelBinding is enabled or disabled.",
  ).nullish(),
  "syncOnPremSamAccountName": z.string().describe(
    "A flag to determine whether the SyncOnPremSamAccountName feature is active. When enabled, the samAccountName attribute in Entra Domain Services is synchronized from the onPremisesSamAccountName attribute in Entra ID",
  ).nullish(),
});

const NotificationSettings = z.looseObject({
  "notifyGlobalAdmins": z.string().describe("Should global admins be notified")
    .nullish(),
  "notifyDcAdmins": z.string().describe(
    "Should domain controller admins be notified",
  ).nullish(),
  "additionalRecipients": z.array(z.string()).describe(
    "The list of additional recipients",
  ).nullish(),
});

const MigrationProgress = z.looseObject({
  "completionPercentage": z.number().describe("Completion Percentage")
    .nullish(),
  "progressMessage": z.string().describe("Progress Message").nullish(),
});

const MigrationProperties = z.looseObject({
  "oldSubnetId": z.string().describe("Old Subnet Id").nullish(),
  "oldVnetSiteId": z.string().describe("Old Vnet Site Id").nullish(),
  "migrationProgress": MigrationProgress.describe("Migration Progress")
    .nullish(),
});

const ConfigDiagnosticsValidatorResultIssue = z.looseObject({
  "id": z.string().describe("Validation issue identifier.").nullish(),
  "descriptionParams": z.array(z.string()).describe(
    "List of domain resource property name or values used to compose a rich description.",
  ).nullish(),
});

const ConfigDiagnosticsValidatorResult = z.looseObject({
  "validatorId": z.string().describe("Validator identifier").nullish(),
  "replicaSetSubnetDisplayName": z.string().describe(
    "Replica set location and subnet name",
  ).nullish(),
  "status": z.string().describe(
    "Status for individual validator after running diagnostics.",
  ).nullish(),
  "issues": z.array(ConfigDiagnosticsValidatorResultIssue).describe(
    "List of resource config validation issues.",
  ).nullish(),
});

const ConfigDiagnostics = z.looseObject({
  "lastExecuted": z.string().describe(
    "Last domain configuration diagnostics DateTime",
  ).nullish(),
  "validatorResults": z.array(ConfigDiagnosticsValidatorResult).describe(
    "List of Configuration Diagnostics validator results.",
  ).nullish(),
});

const DomainServiceProperties = z.looseObject({
  "version": z.number().int().describe("Data Model Version").nullish(),
  "tenantId": z.string().describe("Azure Active Directory Tenant Id").nullish(),
  "domainName": z.string().describe(
    "The name of the Azure domain that the user would like to deploy Domain Services to.",
  ).nullish(),
  "deploymentId": z.string().describe("Deployment Id").nullish(),
  "syncOwner": z.string().describe("SyncOwner ReplicaSet Id").nullish(),
  "syncApplicationId": z.string().describe(
    "The unique sync application id of the Azure AD Domain Services deployment.",
  ).nullish(),
  "adminGroupObjectId": z.string().describe(
    "The object ID of the administrator group associated with the Domain Services deployment.",
  ).nullish(),
  "entitlementSourceMode": z.string().describe(
    "The source used for filtered synchronization group entitlements.",
  ).nullish(),
  "initialFilteredSyncGroupIds": z.array(z.string()).describe(
    "The group IDs used to initialize the filtered synchronization application app roles.",
  ).nullish(),
  "replicaSets": z.array(ReplicaSet).describe("List of ReplicaSets").nullish(),
  "ldapsSettings": LdapsSettings.describe("Secure LDAP Settings").nullish(),
  "resourceForestSettings": ResourceForestSettings.describe(
    "Resource Forest Settings",
  ).nullish(),
  "domainSecuritySettings": DomainSecuritySettings.describe(
    "DomainSecurity Settings",
  ).nullish(),
  "domainConfigurationType": z.string().describe("Domain Configuration Type")
    .nullish(),
  "sku": z.string().describe("Sku Type").nullish(),
  "filteredSync": z.string().describe(
    "Enabled or Disabled flag to turn on Group-based filtered sync",
  ).nullish(),
  "syncScope": z.string().describe(
    "All or CloudOnly, All users in AAD are synced to AAD DS domain or only users actively syncing in the cloud",
  ).nullish(),
  "notificationSettings": NotificationSettings.describe("Notification Settings")
    .nullish(),
  "migrationProperties": MigrationProperties.describe("Migration Properties")
    .nullish(),
  "provisioningState": z.string().describe(
    "the current deployment or provisioning state, which only appears in the response.",
  ).nullish(),
  "configDiagnostics": ConfigDiagnostics.describe(
    "Configuration diagnostics data containing latest execution from client.",
  ).nullish(),
});

const DomainService = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the domain service.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DomainServiceProperties.describe("Domain service properties")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "etag": z.string().describe("Resource etag").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DomainServicePropertiesCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "etag": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": DomainServicePropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "etag": z.string().nullish(),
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
  "name": z.string().describe(
    "Name of the domain-service (path parameter domainServiceName).",
  ).optional(),
  "properties": DomainServicePropertiesInput.describe(
    "Domain service properties",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "etag": z.string().describe("Resource etag").nullish(),
});

/** Swamp extension model for Microsoft.AAD/domainServices. Registered at `@swamp/azure/aad/domain-service`. */
export const model = {
  type: "@swamp/azure/aad/domain-service",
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
      description: "Microsoft.AAD/domainServices as last read from Azure",
      schema: DomainService,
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
      description: "A domain-service found by list, named from its ARM ID",
      schema: DomainService,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the domain-service, or converge it to the definition (PUT is idempotent).",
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
        "The Get Domain Service operation retrieves a json representation of the Domain Service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the domain-service is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "The Update Domain Service operation can be used to update the existing deployment. The update call only supports the properties listed in the PATCH body.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "The Delete Domain Service operation deletes an existing Domain Service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List domain-service resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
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
    "unsuspend": {
      description: "Unsuspend a suspended Domain Service resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["unsuspend"], "unsuspend", args, true),
    },
  },
};
