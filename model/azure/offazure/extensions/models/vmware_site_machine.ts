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

// Auto-generated extension model for @swamp/azure/offazure/vmware-site-machine
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.OffAzure/vmwareSites/machines.
 *
 * An machine resource belonging to a site resource.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type BodySpec,
  listResources,
  type ModelContext,
  type OpDescriptor,
  patchResource,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/vmwareSites/{siteName}/machines/{machineName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01-preview",
      "2024-07-01-preview",
      "2024-05-01-preview",
      "2023-10-01-preview",
      "2023-06-06",
      "2020-07-07",
      "2020-01-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/vmwareSites/{siteName}/machines/{machineName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01-preview",
      "2024-07-01-preview",
      "2024-05-01-preview",
      "2023-10-01-preview",
      "2023-06-06",
    ],
  },
  "list:listByVmwareSite": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/vmwareSites/{siteName}/machines",
    "lro": false,
    "query": [
      {
        "arg": "filter",
        "wire": "filter",
      },
      {
        "arg": "top",
        "wire": "top",
      },
      {
        "arg": "continuationToken",
        "wire": "continuationToken",
      },
      {
        "arg": "totalRecordCount",
        "wire": "totalRecordCount",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01-preview",
      "2024-07-01-preview",
      "2024-05-01-preview",
      "2023-10-01-preview",
      "2023-06-06",
      "2020-07-07",
      "2020-01-01",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/vmwareSites/{siteName}/machines/{machineName}/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-12-01-preview",
      "2024-07-01-preview",
      "2024-05-01-preview",
      "2023-10-01-preview",
      "2023-06-06",
      "2020-07-07",
      "2020-01-01",
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/vmwareSites/{siteName}/machines/{machineName}/stop",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-12-01-preview",
      "2024-07-01-preview",
      "2024-05-01-preview",
      "2023-10-01-preview",
      "2023-06-06",
      "2020-07-07",
      "2020-01-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.OffAzure",
    "resourceType": "vmwareSites/machines",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/vmwareSites/{siteName}/machines/{machineName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "siteName": "siteName",
      "machineName": "name",
    },
    "knownApiVersions": [
      "2024-12-01-preview",
      "2024-07-01-preview",
      "2024-05-01-preview",
      "2023-10-01-preview",
      "2023-06-06",
      "2020-07-07",
      "2020-01-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ProductSupportStatusInput = z.object({
  "currentVersion": z.string().describe("current version.").nullish(),
  "esuStatus": z.string().describe(
    "esu status. Known values: Unknown, Active, InActive.",
  ).nullish(),
  "supportStatus": z.string().describe(
    "support status. Known values: Unknown, Mainstream, Extended.",
  ).nullish(),
  "supportEndDate": z.string().describe("support end date.").nullish(),
  "esuYear": z.string().describe(
    "esu year. Known values: Unknown, FirstYear, SecondYear, ThirdYear, UpgradeYear.",
  ).nullish(),
});

const OperatingSystemInput = z.object({
  "osType": z.string().describe(
    "Gets or sets the type of the operating system.",
  ).nullish(),
  "osName": z.string().describe(
    "Gets or sets the Name of the operating system.",
  ).nullish(),
  "osVersion": z.string().describe(
    "Gets or sets the Version of the operating system.",
  ).nullish(),
  "osArchitecture": z.string().describe(
    "Gets or sets the Architecture of the operating system.",
  ).nullish(),
  "osDistro": z.string().describe(
    "Gets or sets the Distro of the operating system.",
  ).nullish(),
  "osMajorVersion": z.string().describe(
    "Gets or sets the Major Version of the operating system.",
  ).nullish(),
  "osVariant": z.string().describe(
    "Gets or sets the Variant of the operating system.",
  ).nullish(),
});

const MachineResourceUpdatePropertiesInput = z.object({
  "firmware": z.string().describe("Gets or sets the firmware.").nullish(),
  "runAsAccountId": z.string().describe(
    "Gets or sets the run as account ID of the machine.",
  ).nullish(),
  "productSupportStatus": ProductSupportStatusInput.describe(
    "product support status.",
  ).nullish(),
  "numberOfProcessorCore": z.number().int().describe(
    "Gets or sets the Number of Processor Cores\nallocated for the\nmachine.",
  ).nullish(),
  "allocatedMemoryInMb": z.number().describe(
    "Gets or sets the allocated Memory in MB.",
  ).nullish(),
  "operatingSystemDetails": OperatingSystemInput.describe(
    "Gets or sets the Operating System Details installed on the machine.",
  ).nullish(),
  "biosSerialNumber": z.string().describe(
    "Gets or sets the Machine BIOS serial number.",
  ).nullish(),
  "biosGuid": z.string().describe("Gets or sets the BIOS GUID.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets tags on the VMware machine.",
  ).nullish(),
});

const ProductSupportStatusUpdate: z.ZodType = z.object({
  "currentVersion": z.string().nullish(),
  "esuStatus": z.string().nullish(),
  "supportStatus": z.string().nullish(),
  "supportEndDate": z.string().nullish(),
  "esuYear": z.string().nullish(),
});

const OperatingSystemUpdate: z.ZodType = z.object({
  "osType": z.string().nullish(),
  "osName": z.string().nullish(),
  "osVersion": z.string().nullish(),
  "osArchitecture": z.string().nullish(),
  "osDistro": z.string().nullish(),
  "osMajorVersion": z.string().nullish(),
  "osVariant": z.string().nullish(),
});

const MachineResourceUpdatePropertiesUpdate: z.ZodType = z.object({
  "firmware": z.string().nullish(),
  "runAsAccountId": z.string().nullish(),
  "productSupportStatus": ProductSupportStatusUpdate.nullish(),
  "numberOfProcessorCore": z.number().int().nullish(),
  "allocatedMemoryInMb": z.number().nullish(),
  "operatingSystemDetails": OperatingSystemUpdate.nullish(),
  "biosSerialNumber": z.string().nullish(),
  "biosGuid": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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

const VmwareDisk = z.looseObject({
  "uuid": z.string().describe("Disk UUID.").nullish(),
  "label": z.string().describe("Label of the disk.").nullish(),
  "diskProvisioningPolicy": z.string().describe(
    "The provisioning policy of the disk.\nIt is Thin or Thick or\nUnknown for the VMWare VMDK.",
  ).nullish(),
  "diskScrubbingPolicy": z.string().describe(
    "The scrubbing policy of disks which can be\neagerly zeroed or\nlazily zeroed.",
  ).nullish(),
  "diskMode": z.string().describe(
    "Disk mode property used for identifying independent disks.",
  ).nullish(),
  "controllerType": z.string().describe(
    "Gets or sets a value indicating the type of the disk controller type.",
  ).nullish(),
  "maxSizeInBytes": z.number().int().describe(
    "Gets or sets Bytes allocated for the disk.",
  ).nullish(),
  "name": z.string().describe("Gets or sets Name of the disk.").nullish(),
  "diskType": z.string().describe("Gets or sets Type of the disk.").nullish(),
  "lun": z.number().int().describe("Gets or sets LUN of the disk.").nullish(),
  "isOSDisk": z.string().describe(
    "Gets or sets a value indicating whether disk is os disk.",
  ).nullish(),
  "path": z.string().describe("Gets or sets Path of the disk.").nullish(),
});

const VmwareNetworkAdapter = z.looseObject({
  "label": z.string().describe("Label of the NIC.").nullish(),
  "adapterType": z.string().describe("Gets or sets the adapter type.")
    .nullish(),
  "nicId": z.string().describe("Gets or sets the NIC Id.").nullish(),
  "macAddress": z.string().describe("Gets or sets Mac address of the NIC.")
    .nullish(),
  "ipAddressList": z.array(z.string()).describe(
    "Gets IP addresses for the machine.",
  ).nullish(),
  "networkName": z.string().describe("Gets or sets Network Name.").nullish(),
  "ipAddressType": z.string().describe("Gets or sets Type of the IP address.")
    .nullish(),
});

const GuestOsDetails = z.looseObject({
  "osType": z.string().describe(
    "Gets or sets the type of the operating system.",
  ).nullish(),
  "osName": z.string().describe(
    "Gets or sets the Name of the operating system.",
  ).nullish(),
  "osVersion": z.string().describe(
    "Gets or sets the Version of the operating system.",
  ).nullish(),
  "osArchitecture": z.string().describe(
    "Gets or sets the Architecture of the operating system.",
  ).nullish(),
  "osDistro": z.string().describe(
    "Gets or sets the Distro of the operating system.",
  ).nullish(),
  "osMajorVersion": z.string().describe(
    "Gets or sets the Major Version of the operating system.",
  ).nullish(),
  "osVariant": z.string().describe(
    "Gets or sets the Variant of the operating system.",
  ).nullish(),
  "kernelVersion": z.string().describe(
    "Gets or sets the Kernel Version of the operating system.",
  ).nullish(),
});

const HealthErrorDetails = z.looseObject({
  "message": z.string().describe("Gets the error message.").nullish(),
  "messageParameters": z.record(z.string(), z.string().nullable()).describe(
    "Gets the message parameters.",
  ).nullish(),
  "applianceName": z.string().describe("Gets the appliance name.").nullish(),
  "id": z.number().int().describe("Gets the error ID.").nullish(),
  "code": z.string().describe("Gets the error name.").nullish(),
  "possibleCauses": z.string().describe("Gets the possible causes of error.")
    .nullish(),
  "recommendedAction": z.string().describe(
    "Gets the recommended action to resolve error.",
  ).nullish(),
  "severity": z.string().describe("Gets the error severity.").nullish(),
  "summaryMessage": z.string().describe("Gets the error summary message.")
    .nullish(),
  "source": z.string().describe("Gets the error source.").nullish(),
  "updatedTimeStamp": z.string().describe(
    "Gets the time stamp when the error was updated.",
  ).nullish(),
  "runAsAccountId": z.string().describe(
    "Gets run as account id used while performing discovery             of entity.",
  ).nullish(),
  "discoveryScope": z.string().describe(
    "Gets discovery scope for which             error is encountered.",
  ).nullish(),
});

const ApplicationDiscovery = z.looseObject({
  "discoveryScopeStatus": z.string().describe("Gets discovery scope status.")
    .nullish(),
  "errors": z.array(HealthErrorDetails).describe(
    "Gets errors for discovery scope.",
  ).nullish(),
  "hydratedRunAsAccountId": z.string().describe(
    "Gets the run as account ID with which feature worked successfully.\n\nIt is discovered by the agent from the list of credentials.",
  ).nullish(),
});

const DependencyMapDiscovery = z.looseObject({
  "discoveryScopeStatus": z.string().describe("Gets discovery scope status.")
    .nullish(),
  "errors": z.array(HealthErrorDetails).describe(
    "Gets errors for discovery scope.",
  ).nullish(),
  "hydratedRunAsAccountId": z.string().describe(
    "Gets the run as account ID with which feature worked successfully.\n\nIt is discovered by the agent from the list of credentials.",
  ).nullish(),
});

const StaticDiscovery = z.looseObject({
  "discoveryScopeStatus": z.string().describe("Gets discovery scope status.")
    .nullish(),
  "errors": z.array(HealthErrorDetails).describe(
    "Gets errors for discovery scope.",
  ).nullish(),
  "hydratedRunAsAccountId": z.string().describe(
    "Gets the run as account ID with which feature worked successfully.\n\nIt is discovered by the agent from the list of credentials.",
  ).nullish(),
});

const SqlDiscovery = z.looseObject({
  "successfullyDiscoveredServerCount": z.number().int().describe(
    "successfully Discovered ServerCount",
  ).nullish(),
  "totalServerCount": z.number().int().describe("total Server Count").nullish(),
  "sqlMetadataHydratedRunAsAccountId": z.string().describe(
    "sql Metadata Hydrated RunAsAccountId",
  ).nullish(),
  "sqlMetadataDiscoveryPipe": z.string().describe("sql Metadata DiscoveryPipe")
    .nullish(),
  "discoveryScopeStatus": z.string().describe("discovery Scope Status")
    .nullish(),
});

const WebAppDiscovery = z.looseObject({
  "totalWebServerCount": z.number().int().describe(
    "Gets or sets number of successfully discovered web servers..",
  ).nullish(),
  "totalWebApplicationCount": z.number().int().describe(
    "Gets or sets number of successfully discovered web applications.",
  ).nullish(),
  "discoveryScopeStatus": z.string().describe(
    "Gets or sets status of partner discovery.",
  ).nullish(),
});

const OracleDiscovery = z.looseObject({
  "totalInstanceCount": z.number().int().describe(
    "Gets or sets number of successfully discovered instances.",
  ).nullish(),
  "totalDatabaseCount": z.number().int().describe(
    "Gets or sets number of successfully discovered databases.",
  ).nullish(),
  "shallowDiscoveryStatus": z.string().describe(
    "Gets or sets status of partner shallow discovery.",
  ).nullish(),
  "discoveryScopeStatus": z.string().describe(
    "Gets or sets status of partner discovery.",
  ).nullish(),
});

const SpringBootDiscovery = z.looseObject({
  "totalInstanceCount": z.number().int().describe(
    "Gets or sets number of successfully discovered instances.",
  ).nullish(),
  "totalApplicationCount": z.number().int().describe(
    "Gets or sets number of successfully discovered applications.",
  ).nullish(),
  "shallowDiscoveryStatus": z.string().describe(
    "Gets or sets status of partner shallow discovery.",
  ).nullish(),
  "discoveryScopeStatus": z.string().describe(
    "Gets or sets status of partner discovery.",
  ).nullish(),
});

const Application = z.looseObject({
  "name": z.string().describe("Gets or sets Name of the Application.")
    .nullish(),
  "version": z.string().describe("Gets or sets Version of the Application.")
    .nullish(),
  "provider": z.string().describe("Gets or sets Provider of the Application.")
    .nullish(),
});

const WebApplicationAppsAndRolesModel = z.looseObject({
  "name": z.string().describe("Gets or sets Name of the WebApplication.")
    .nullish(),
  "status": z.string().describe("Gets or sets Status of the WebApplication.")
    .nullish(),
  "platform": z.string().describe(
    "Gets or sets Platform of the WebApplication.",
  ).nullish(),
  "groupName": z.string().describe(
    "Gets or sets GroupName of the WebApplication.",
  ).nullish(),
  "webServer": z.string().describe(
    "Gets or sets WebServer of the WebApplication.",
  ).nullish(),
  "applicationPool": z.string().describe(
    "Gets or sets ApplicationPool of the WebApplication.",
  ).nullish(),
});

const Feature = z.looseObject({
  "name": z.string().describe("Gets or sets Name of the Feature.").nullish(),
  "featureType": z.string().describe("Gets or sets FeatureType of the Feature.")
    .nullish(),
  "parent": z.string().describe("Gets or sets Parent of the Feature.")
    .nullish(),
  "status": z.string().describe("Gets or sets Status of the Feature.")
    .nullish(),
});

const SqlServerApplication = z.looseObject({
  "name": z.string().describe("Gets or sets Name of the SQLServer.").nullish(),
  "edition": z.string().describe("Gets or sets Edition of the SQLServer.")
    .nullish(),
  "servicePack": z.string().describe(
    "Gets or sets ServicePack of the SQLServer.",
  ).nullish(),
  "version": z.string().describe("Gets or sets Version of the SQLServer.")
    .nullish(),
  "clustered": z.string().describe("Gets or sets Clustered of the SQLServer.")
    .nullish(),
  "clusterName": z.string().describe(
    "Gets or sets ClusterName of the SQLServer.",
  ).nullish(),
  "dnsHostName": z.string().describe(
    "Gets or sets the DNS host name of SQLServer.",
  ).nullish(),
  "port": z.string().describe("Gets or sets the port of the SQLServer.")
    .nullish(),
  "commaSeparatedIps": z.string().describe(
    "Gets or sets the comma separated IPs of the SQLServer.",
  ).nullish(),
  "status": z.string().describe("Gets the status.").nullish(),
  "isNamedPipeEnabled": z.boolean().describe(
    "Gets or sets the value which reflects if Named Pipe is enabled or not.",
  ).nullish(),
  "isTcpIpEnabled": z.boolean().describe(
    "Gets or sets the value which reflects if Named Pipe is enabled or not.",
  ).nullish(),
  "namedPipeName": z.string().describe("Gets the status.").nullish(),
});

const SharePointServer = z.looseObject({
  "productName": z.string().describe(
    "Gets or sets ProductName of the SharePointServer.",
  ).nullish(),
  "isEnterprise": z.boolean().describe(
    "Gets or sets a value indicating whether the SharePointServer is Enterprise.",
  ).nullish(),
  "status": z.string().describe("Gets or sets Status of the SharePointServer.")
    .nullish(),
  "version": z.string().describe(
    "Gets or sets Version of the SharePointServer.",
  ).nullish(),
});

const SystemCenter = z.looseObject({
  "productName": z.string().describe(
    "Gets or sets ProductName of the SystemCenter.",
  ).nullish(),
  "status": z.string().describe("Gets or sets Status of the SystemCenter.")
    .nullish(),
  "version": z.string().describe("Gets or sets Version of the SystemCenter.")
    .nullish(),
});

const BizTalkServer = z.looseObject({
  "productName": z.string().describe(
    "Gets or sets ProductName of the BizTalkServer.",
  ).nullish(),
  "status": z.string().describe("Gets or sets Status of the BizTalkServer.")
    .nullish(),
});

const ExchangeServer = z.looseObject({
  "productName": z.string().describe(
    "Gets or sets ProductName of the ExchangeServer.",
  ).nullish(),
  "edition": z.string().describe("Gets or sets Edition of the ExchangeServer.")
    .nullish(),
  "roles": z.string().describe("Gets or sets Roles of the ExchangeServer.")
    .nullish(),
  "servicePack": z.string().describe(
    "Gets or sets ServicePack of the ExchangeServer.",
  ).nullish(),
  "version": z.string().describe("Gets or sets Version of the ExchangeServer.")
    .nullish(),
});

const OtherDatabase = z.looseObject({
  "databaseType": z.string().describe(
    "Gets or sets DatabaseType of the OtherDatabase.",
  ).nullish(),
  "instance": z.string().describe("Gets or sets Instance of the OtherDatabase.")
    .nullish(),
  "version": z.string().describe("Gets or sets Version of the OtherDatabase.")
    .nullish(),
});

const AppsAndRoles = z.looseObject({
  "applications": z.array(Application).describe(
    "Gets or sets Applications of the AppsAndRoles.",
  ).nullish(),
  "webApplications": z.array(WebApplicationAppsAndRolesModel).describe(
    "Gets or sets WebApplications of the AppsAndRoles.",
  ).nullish(),
  "features": z.array(Feature).describe(
    "Gets or sets Features of the AppsAndRoles.",
  ).nullish(),
  "sqlServers": z.array(SqlServerApplication).describe(
    "Gets or sets SQLServers of the AppsAndRoles.",
  ).nullish(),
  "sharePointServers": z.array(SharePointServer).describe(
    "Gets or sets SharePointServers of the AppsAndRoles.",
  ).nullish(),
  "systemCenters": z.array(SystemCenter).describe(
    "Gets or sets SystemCenters of the AppsAndRoles.",
  ).nullish(),
  "bizTalkServers": z.array(BizTalkServer).describe(
    "Gets or sets BizTalkServers of the AppsAndRoles.",
  ).nullish(),
  "exchangeServers": z.array(ExchangeServer).describe(
    "Gets or sets ExchangeServers of the AppsAndRoles.",
  ).nullish(),
  "otherDatabases": z.array(OtherDatabase).describe(
    "Gets or sets OtherDatabaseServers of the AppsAndRoles.",
  ).nullish(),
});

const ProductSupportStatus = z.looseObject({
  "currentVersion": z.string().describe("current version.").nullish(),
  "esuStatus": z.string().describe("esu status.").nullish(),
  "supportStatus": z.string().describe("support status.").nullish(),
  "supportEndDate": z.string().describe("support end date.").nullish(),
  "esuYear": z.string().describe("esu year.").nullish(),
});

const OperatingSystem = z.looseObject({
  "osType": z.string().describe(
    "Gets or sets the type of the operating system.",
  ).nullish(),
  "osName": z.string().describe(
    "Gets or sets the Name of the operating system.",
  ).nullish(),
  "osVersion": z.string().describe(
    "Gets or sets the Version of the operating system.",
  ).nullish(),
  "osArchitecture": z.string().describe(
    "Gets or sets the Architecture of the operating system.",
  ).nullish(),
  "osDistro": z.string().describe(
    "Gets or sets the Distro of the operating system.",
  ).nullish(),
  "osMajorVersion": z.string().describe(
    "Gets or sets the Major Version of the operating system.",
  ).nullish(),
  "osVariant": z.string().describe(
    "Gets or sets the Variant of the operating system.",
  ).nullish(),
});

const ArcDiscovery = z.looseObject({
  "status": z.string().describe(
    "AzureArc status indicates whether arc discovery has successfully completed or not.",
  ).nullish(),
  "machineResourceId": z.string().describe("Machine Resource Id.").nullish(),
});

const VmwareMachineProperties = z.looseObject({
  "vCenterFqdn": z.string().describe("VCenter FQDN/IPAddress.").nullish(),
  "vCenterId": z.string().describe("VCenter ARM ID.").nullish(),
  "instanceUuid": z.string().describe(
    "On-premise Instance UUID of the machine.",
  ).nullish(),
  "dataCenterScope": z.string().describe("Scope of the data center.").nullish(),
  "description": z.string().describe("User description of the machine.")
    .nullish(),
  "disks": z.array(VmwareDisk).describe("Disks attached to the machine.")
    .nullish(),
  "hostInMaintenanceMode": z.boolean().describe(
    "Indicates whether the host is in maintenance mode.",
  ).nullish(),
  "hostName": z.string().describe("The host name.").nullish(),
  "hostPowerState": z.string().describe("The host power state.").nullish(),
  "hostVersion": z.string().describe("The host version.").nullish(),
  "networkAdapters": z.array(VmwareNetworkAdapter).describe(
    "Network adapters attached to the machine.",
  ).nullish(),
  "vMwareToolsStatus": z.string().describe("VMware tools status.").nullish(),
  "vMwareToolsVersion": z.string().describe("VMware tools version.").nullish(),
  "changeTrackingSupported": z.boolean().describe(
    "Value indicating whether change tracking is supported.",
  ).nullish(),
  "changeTrackingEnabled": z.boolean().describe(
    "Value indicating whether change tracking is enabled.",
  ).nullish(),
  "secureBootEnabled": z.boolean().describe(
    "Gets or sets a value indicating whether Secure boot is enabled for the VM.",
  ).nullish(),
  "maxSnapshots": z.number().int().describe(
    "Maximum number of snapshots for the VM.            Default value is -1.",
  ).nullish(),
  "diskEnabledUuid": z.string().describe(
    "Gets or sets whether Disk Enabled UUID is set or not.",
  ).nullish(),
  "numberOfSnapshots": z.number().int().describe(
    "Number of snapshots for the VM.             Default value is -1.",
  ).nullish(),
  "altGuestName": z.string().describe(
    "Gets or sets the machine alt guest name.",
  ).nullish(),
  "powerStatus": z.string().describe("Gets the Machine power status.")
    .nullish(),
  "vmFqdn": z.string().describe("Gets the VM FQDN.").nullish(),
  "vmConfigurationFileLocation": z.string().describe(
    "Gets the Root location of the VM configuration file.",
  ).nullish(),
  "firmware": z.string().describe("Gets or sets the firmware.").nullish(),
  "guestOsDetails": GuestOsDetails.describe(
    "Operating System Details extracted from the guest\nbu executing\nscript inside the guest VM.",
  ).nullish(),
  "numberOfApplications": z.number().int().describe(
    "Number of applications installed in the guest VM.",
  ).nullish(),
  "numberOfSoftware": z.number().int().describe(
    "Number of software installed in the guest VM.",
  ).nullish(),
  "numberOfSecurityRisks": z.number().int().describe(
    "Number of security risks identified on the guest VM.",
  ).nullish(),
  "guestDetailsDiscoveryTimestamp": z.string().describe(
    "The last time at which the Guest Details was discovered\nor the\nerror while discovering guest details based discovery\nof the\nmachine.",
  ).nullish(),
  "isGuestDetailsDiscoveryInProgress": z.boolean().describe(
    "Whether Refresh Fabric Layout Guest Details has been completed once.\n\nPortal will show discovery in progress, if this value is true.",
  ).nullish(),
  "dependencyMapping": z.string().describe(
    "Gets or sets if dependency mapping feature is enabled or not\nfor\nthe VM.",
  ).nullish(),
  "dependencyMappingStartTime": z.string().describe(
    "Gets or sets when dependency mapping collection is last started.",
  ).nullish(),
  "dependencyMappingEndTime": z.string().describe(
    "Gets or sets when dependency mapping collection was last disabled.",
  ).nullish(),
  "runAsAccountId": z.string().describe(
    "Gets or sets the run as account ID of the machine.",
  ).nullish(),
  "applianceNames": z.array(z.string()).describe("Gets the appliance names.")
    .nullish(),
  "errors": z.array(HealthErrorDetails).describe("Errors for machine.")
    .nullish(),
  "applicationDiscovery": ApplicationDiscovery.describe(
    "Gets the data related to application discovery.",
  ).nullish(),
  "dependencyMapDiscovery": DependencyMapDiscovery.describe(
    "Gets the data related to dependency map discovery.",
  ).nullish(),
  "staticDiscovery": StaticDiscovery.describe(
    "Gets the data related to static discovery.",
  ).nullish(),
  "sqlDiscovery": SqlDiscovery.describe(
    "Gets the data related to SQL discovery.",
  ).nullish(),
  "webAppDiscovery": WebAppDiscovery.describe(
    "Gets the data related to Web application discovery.",
  ).nullish(),
  "oracleDiscovery": OracleDiscovery.describe(
    "Gets the data related to Oracle discovery.",
  ).nullish(),
  "springBootDiscovery": SpringBootDiscovery.describe(
    "Gets the data related to SpringBoot discovery.",
  ).nullish(),
  "iisDiscovery": WebAppDiscovery.describe(
    "Gets the data related to iis discovery.",
  ).nullish(),
  "tomcatDiscovery": WebAppDiscovery.describe(
    "Gets the data related to tomcat discovery.",
  ).nullish(),
  "appsAndRoles": AppsAndRoles.describe("Apps And Roles of the Server.")
    .nullish(),
  "productSupportStatus": ProductSupportStatus.describe(
    "product support status.",
  ).nullish(),
  "numberOfProcessorCore": z.number().int().describe(
    "Gets or sets the Number of Processor Cores\nallocated for the\nmachine.",
  ).nullish(),
  "allocatedMemoryInMb": z.number().describe(
    "Gets or sets the allocated Memory in MB.",
  ).nullish(),
  "operatingSystemDetails": OperatingSystem.describe(
    "Gets or sets the Operating System Details installed on the machine.",
  ).nullish(),
  "biosSerialNumber": z.string().describe(
    "Gets or sets the Machine BIOS serial number.",
  ).nullish(),
  "biosGuid": z.string().describe("Gets or sets the BIOS GUID.").nullish(),
  "displayName": z.string().describe("Gets the Display name of the machine.")
    .nullish(),
  "isDeleted": z.boolean().describe("Value indicating whether VM is deleted.")
    .nullish(),
  "createdTimestamp": z.string().describe("Gets the marking machine creation.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets tags on the VMware machine.",
  ).nullish(),
  "updatedTimestamp": z.string().describe(
    "Gets the timestamp marking last updated on the machine.",
  ).nullish(),
  "provisioningState": z.string().describe("The status of the last operation.")
    .nullish(),
  "arcDiscovery": ArcDiscovery.describe(
    "Gets the data related to Azure arc discovery.",
  ).nullish(),
});

const MachineResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Machine name").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": VmwareMachineProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": MachineResourceUpdatePropertiesUpdate.nullish(),
});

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
  "siteName": z.string().describe("Path parameter siteName.").optional(),
  "name": z.string().describe(
    "Name of the vmware-site-machine (path parameter machineName).",
  ).optional(),
  "properties": MachineResourceUpdatePropertiesInput.describe(
    "The updatable properties of the MachineResource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.OffAzure/vmwareSites/machines. Registered at `@swamp/azure/offazure/vmware-site-machine`. */
export const model = {
  type: "@swamp/azure/offazure/vmware-site-machine",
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
      description:
        "Microsoft.OffAzure/vmwareSites/machines as last read from Azure",
      schema: MachineResource,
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
      description: "A vmware-site-machine found by list, named from its ARM ID",
      schema: MachineResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a MachineResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the vmware-site-machine is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a MachineResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    list: {
      description:
        "List vmware-site-machine resources; each is stored as an item named from its ARM ID. Operations: listByVmwareSite.",
      arguments: z.object({
        listOperation: z.enum(["listByVmwareSite"]).default("listByVmwareSite")
          .describe("Which list operation to call"),
        "filter": z.string().describe("filter query").optional(),
        "top": z.number().int().describe("page size  query").optional(),
        "continuationToken": z.string().describe(
          "Optional parameter for continuation token.",
        ).optional(),
        "totalRecordCount": z.number().int().describe(
          "Total count of machines in the given site.",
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
    "start": {
      description: "Method to start a machine.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "stop": {
      description: "Method to stop a machine.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
  },
};
