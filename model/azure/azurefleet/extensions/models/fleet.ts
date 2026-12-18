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

// Auto-generated extension model for @swamp/azure/azurefleet/fleet
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureFleet/fleets.
 *
 * An Compute Fleet resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureFleet/fleets/{fleetName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2024-11-01",
      "2024-05-01-preview",
      "2023-11-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureFleet/fleets/{fleetName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2024-11-01",
      "2024-05-01-preview",
      "2023-11-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureFleet/fleets/{fleetName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2024-11-01",
      "2024-05-01-preview",
      "2023-11-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureFleet/fleets/{fleetName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2024-11-01",
      "2024-05-01-preview",
      "2023-11-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureFleet/fleets",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2024-11-01",
      "2024-05-01-preview",
      "2023-11-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AzureFleet/fleets",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2024-11-01",
      "2024-05-01-preview",
      "2023-11-01-preview",
    ],
  },
  "listVirtualMachineScaleSets": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureFleet/fleets/{name}/virtualMachineScaleSets",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2024-11-01",
      "2024-05-01-preview",
      "2023-11-01-preview",
    ],
    "pathArgs": {
      "name": "name",
    },
  },
  "listVirtualMachines": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureFleet/fleets/{name}/virtualMachines",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01",
      "2026-06-01-preview",
      "2026-04-01-preview",
    ],
    "pathArgs": {
      "name": "name",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureFleet",
    "resourceType": "fleets",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureFleet/fleets/{fleetName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "fleetName": "name",
    },
    "knownApiVersions": [
      "2026-08-01",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2024-11-01",
      "2024-05-01-preview",
      "2023-11-01-preview",
    ],
    "fieldVersions": [
      [
        "properties.spotPriorityProfile.maintain",
        "2024-11-01",
        null,
      ],
      [
        "properties.vmSizesProfile[].rank",
        "2024-11-01",
        null,
      ],
      [
        "properties.vmAttributes",
        "2024-11-01",
        null,
      ],
      [
        "properties.additionalLocationsProfile",
        "2024-11-01",
        null,
      ],
      [
        "properties.computeProfile.platformFaultDomainCount",
        "2024-11-01",
        null,
      ],
      [
        "properties.computeProfile.additionalVirtualMachineCapabilities",
        "2024-11-01",
        null,
      ],
      [
        "properties.mode",
        "2026-08-01",
        null,
      ],
      [
        "properties.vmNamePrefix",
        "2026-08-01",
        null,
      ],
      [
        "properties.capacityType",
        "2026-08-01",
        null,
      ],
      [
        "properties.zoneAllocationPolicy",
        "2026-08-01",
        "2026-08-01",
      ],
    ],
  },
  read: OPS.get,
};

const SpotPriorityProfileInput = z.object({
  "capacity": z.number().int().describe(
    "Total capacity to achieve. It is currently in terms of number of VMs.",
  ).nullish(),
  "minCapacity": z.number().int().describe(
    'Minimum capacity to achieve which cannot be updated. If we will not be able to "guarantee" minimum capacity, we will reject the request in the sync path itself.',
  ).nullish(),
  "maxPricePerVM": z.number().describe(
    "Price per hour of each Spot VM will never exceed this.",
  ).nullish(),
  "evictionPolicy": z.string().describe(
    "Eviction Policy to follow when evicting Spot VMs. Known values: Delete, Deallocate.",
  ).nullish(),
  "allocationStrategy": z.string().describe(
    "Allocation strategy to follow when determining the VM sizes distribution for Spot VMs. Known values: PriceCapacityOptimized, LowestPrice, CapacityOptimized.",
  ).nullish(),
  "maintain": z.boolean().describe(
    "Flag to enable/disable continuous goal seeking for the desired capacity and restoration of evicted Spot VMs.\nIf maintain is enabled, AzureFleetRP will use all VM sizes in vmSizesProfile to create new VMs (if VMs are evicted deleted)\nor update existing VMs with new VM sizes (if VMs are evicted deallocated or failed to allocate due to capacity constraint) in order to achieve the desired capacity.\nMaintain is enabled by default.",
  ).nullish(),
});

const RegularPriorityProfileInput = z.object({
  "capacity": z.number().int().describe(
    "Total capacity to achieve. It is currently in terms of number of VMs.",
  ).nullish(),
  "minCapacity": z.number().int().describe(
    'Minimum capacity to achieve which cannot be updated. If we will not be able to "guarantee" minimum capacity, we will reject the request in the sync path itself.',
  ).nullish(),
  "allocationStrategy": z.string().describe(
    "Allocation strategy to follow when determining the VM sizes distribution for Regular VMs. Known values: LowestPrice, Prioritized.",
  ).nullish(),
});

const VmSizeProfileInput = z.object({
  "name": z.string().describe("The Sku name (e.g. 'Standard_DS1_v2')"),
  "rank": z.number().int().describe(
    "The rank of the VM size. This is used with 'RegularPriorityAllocationStrategy.Prioritized'\nThe lower the number, the higher the priority. Starting with 0.",
  ).nullish(),
});

const VMAttributeMinMaxIntegerInput = z.object({
  "min": z.number().int().describe(
    "Min VMSize from CRS, Min = 0 (uint.MinValue) if not specified.",
  ).nullish(),
  "max": z.number().int().describe(
    "Max VMSize from CRS, Max = 4294967295 (uint.MaxValue) if not specified.",
  ).nullish(),
});

const VMAttributeMinMaxDoubleInput = z.object({
  "min": z.number().describe("Minimum value. default 0. Double.MinValue()")
    .nullish(),
  "max": z.number().describe(
    "Maximum value. Double.MaxValue(1.7976931348623157E+308)",
  ).nullish(),
});

const VMAttributesInput = z.object({
  "vCpuCount": VMAttributeMinMaxIntegerInput.describe(
    "The range of vCpuCount specified from Min to Max. Must be specified if VMAttributes are specified, either Min or Max is required if specified.",
  ),
  "memoryInGiB": VMAttributeMinMaxDoubleInput.describe(
    "The range of memory specified from Min to Max. Must be specified if VMAttributes are specified, either Min or Max is required if specified.",
  ),
  "memoryInGiBPerVCpu": VMAttributeMinMaxDoubleInput.describe(
    "The range of memory in GiB per vCPU specified from min to max. Optional parameter. Either Min or Max is required if specified.",
  ).nullish(),
  "localStorageSupport": z.string().describe(
    "Specifies whether the VMSize supporting local storage should be used to build Fleet or not.\nIncluded - Default if not specified as most Azure VMs support local storage. Known values: Excluded, Included, Required.",
  ).nullish(),
  "localStorageInGiB": VMAttributeMinMaxDoubleInput.describe(
    'LocalStorageSupport should be set to "Included" or "Required" to use this VMAttribute. \nIf localStorageSupport is "Excluded", this VMAttribute can not be used.',
  ).nullish(),
  "localStorageDiskTypes": z.array(z.string()).describe(
    'The local storage disk types specified as a list. LocalStorageSupport should be set to "Included" or "Required" to use this VMAttribute. \nIf localStorageSupport is "Excluded", this VMAttribute can not be used.',
  ).nullish(),
  "dataDiskCount": VMAttributeMinMaxIntegerInput.describe(
    "The range of data disk count specified from Min to Max. Optional parameter. Either Min or Max is required if specified.",
  ).nullish(),
  "networkInterfaceCount": VMAttributeMinMaxIntegerInput.describe(
    "The range of network interface count specified from Min to Max. Optional parameter. Either Min or Max is required if specified.",
  ).nullish(),
  "networkBandwidthInMbps": VMAttributeMinMaxDoubleInput.describe(
    "The range of network bandwidth in Mbps specified from Min to Max. Optional parameter. Either Min or Max is required if specified.",
  ).nullish(),
  "rdmaSupport": z.string().describe(
    "Specifies whether the VMSize supporting RDMA (Remote Direct Memory Access) should be used to build Fleet or not. Known values: Excluded, Included, Required.",
  ).nullish(),
  "rdmaNetworkInterfaceCount": VMAttributeMinMaxIntegerInput.describe(
    'The range of RDMA (Remote Direct Memory Access) network interface count specified from Min to Max. Optional parameter. Either Min or Max is required if specified.\nrdmaSupport should be set to "Included" or "Required" to use this VMAttribute. \nIf rdmaSupport is "Excluded", this VMAttribute can not be used.',
  ).nullish(),
  "acceleratorSupport": z.string().describe(
    'Specifies whether the VMSize supporting accelerator should be used to build Fleet or not.\nacceleratorSupport should be set to "Included" or "Required" to use this VMAttribute. \nIf acceleratorSupport is "Excluded", this VMAttribute can not be used. Known values: Excluded, Included, Required.',
  ).nullish(),
  "acceleratorManufacturers": z.array(z.string()).describe(
    'The accelerator manufacturers specified as a list. \nacceleratorSupport should be set to "Included" or "Required" to use this VMAttribute. \nIf acceleratorSupport is "Excluded", this VMAttribute can not be used.',
  ).nullish(),
  "acceleratorTypes": z.array(z.string()).describe(
    'The accelerator types specified as a list. acceleratorSupport should be set to "Included" or "Required" to use this VMAttribute. \nIf acceleratorSupport is "Excluded", this VMAttribute can not be used.',
  ).nullish(),
  "acceleratorCount": VMAttributeMinMaxIntegerInput.describe(
    'The range of accelerator count specified from min to max. Optional parameter. Either Min or Max is required if specified.\nacceleratorSupport should be set to "Included" or "Required" to use this VMAttribute. \nIf acceleratorSupport is "Excluded", this VMAttribute can not be used.',
  ).nullish(),
  "vmCategories": z.array(z.string()).describe(
    "The VM category specified as a list. Optional parameter.",
  ).nullish(),
  "architectureTypes": z.array(z.string()).describe(
    "The VM architecture types specified as a list. Optional parameter.",
  ).nullish(),
  "cpuManufacturers": z.array(z.string()).describe(
    "The VM CPU manufacturers specified as a list. Optional parameter.",
  ).nullish(),
  "burstableSupport": z.string().describe(
    "Specifies whether the VMSize supporting burstable capability should be used to build Fleet or not. Known values: Excluded, Included, Required.",
  ).nullish(),
  "excludedVMSizes": z.array(z.string()).describe(
    "Specifies which VMSizes should be excluded while building Fleet. Optional parameter.",
  ).nullish(),
});

const AdditionalUnattendContentInput = z.object({
  "passName": z.literal("OobeSystem").describe(
    "The pass name. Currently, the only allowable value is OobeSystem.",
  ).nullish(),
  "componentName": z.literal("Microsoft-Windows-Shell-Setup").describe(
    "The component name. Currently, the only allowable value is\nMicrosoft-Windows-Shell-Setup.",
  ).nullish(),
  "settingName": z.string().describe(
    "Specifies the name of the setting to which the content applies. Possible values\nare: FirstLogonCommands and AutoLogon. Known values: AutoLogon, FirstLogonCommands.",
  ).nullish(),
  "content": z.string().meta({ sensitive: true }).describe(
    "Specifies the XML formatted content that is added to the unattend.xml file for\nthe specified path and component. The XML must be less than 4KB and must\ninclude the root element for the setting or feature that is being inserted.",
  ).nullish(),
});

const WindowsVMGuestPatchAutomaticByPlatformSettingsInput = z.object({
  "rebootSetting": z.string().describe(
    "Specifies the reboot setting for all AutomaticByPlatform patch installation\noperations. Known values: Unknown, IfRequired, Never, Always.",
  ).nullish(),
  "bypassPlatformSafetyChecksOnUserSchedule": z.boolean().describe(
    "Enables customer to schedule patching without accidental upgrades",
  ).nullish(),
});

const PatchSettingsInput = z.object({
  "patchMode": z.string().describe(
    "Specifies the mode of VM Guest Patching to IaaS virtual machine or virtual\nmachines associated to virtual machine scale set with OrchestrationMode as\nFlexible.<br /><br /> Possible values are:<br /><br /> **Manual** - You\ncontrol the application of patches to a virtual machine. You do this by\napplying patches manually inside the VM. In this mode, automatic updates are\ndisabled; the property WindowsConfiguration.enableAutomaticUpdates must be\nfalse<br /><br /> **AutomaticByOS** - The virtual machine will automatically be\nupdated by the OS. The property WindowsConfiguration.enableAutomaticUpdates\nmust be true. <br /><br /> **AutomaticByPlatform** - the virtual machine will\nautomatically updated by the platform. The properties provisionVMAgent and\nWindowsConfiguration.enableAutomaticUpdates must be true Known values: Manual, AutomaticByOS, AutomaticByPlatform.",
  ).nullish(),
  "enableHotpatching": z.boolean().describe(
    "Enables customers to patch their Azure VMs without requiring a reboot. For\nenableHotpatching, the 'provisionVMAgent' must be set to true and 'patchMode'\nmust be set to 'AutomaticByPlatform'.",
  ).nullish(),
  "assessmentMode": z.string().describe(
    "Specifies the mode of VM Guest patch assessment for the IaaS virtual\nmachine.<br /><br /> Possible values are:<br /><br /> **ImageDefault** - You\ncontrol the timing of patch assessments on a virtual machine.<br /><br />\n**AutomaticByPlatform** - The platform will trigger periodic patch assessments.\nThe property provisionVMAgent must be true. Known values: ImageDefault, AutomaticByPlatform.",
  ).nullish(),
  "automaticByPlatformSettings":
    WindowsVMGuestPatchAutomaticByPlatformSettingsInput.describe(
      "Specifies additional settings for patch mode AutomaticByPlatform in VM Guest\nPatching on Windows.",
    ).nullish(),
});

const WinRMListenerInput = z.object({
  "protocol": z.string().describe(
    "Specifies the protocol of WinRM listener. Possible values are: **http,**\n**https.** Known values: Http, Https.",
  ).nullish(),
  "certificateUrl": z.string().describe(
    'This is the URL of a certificate that has been uploaded to Key Vault as a\nsecret. For adding a secret to the Key Vault, see [Add a key or secret to the\nkey\nvault](https://learn.microsoft.com/azure/key-vault/key-vault-get-started/#add).\nIn this case, your certificate needs to be the Base64 encoding of the following\nJSON Object which is encoded in UTF-8: <br><br> {<br>\n"data":"<Base64-encoded-certificate>",<br>  "dataType":"pfx",<br>\n"password":"<pfx-file-password>"<br>} <br> To install certificates on a virtual\nmachine it is recommended to use the [Azure Key Vault virtual machine extension\nfor\nLinux](https://learn.microsoft.com/azure/virtual-machines/extensions/key-vault-linux)\nor the [Azure Key Vault virtual machine extension for\nWindows](https://learn.microsoft.com/azure/virtual-machines/extensions/key-vault-windows).',
  ).nullish(),
});

const WinRMConfigurationInput = z.object({
  "listeners": z.array(WinRMListenerInput).describe(
    "The list of Windows Remote Management listeners",
  ).nullish(),
});

const WindowsConfigurationInput = z.object({
  "provisionVMAgent": z.boolean().describe(
    "Indicates whether virtual machine agent should be provisioned on the virtual\nmachine. When this property is not specified in the request body, it is set to\ntrue by default. This will ensure that VM Agent is installed on the VM so that\nextensions can be added to the VM later.",
  ).nullish(),
  "enableAutomaticUpdates": z.boolean().describe(
    "Indicates whether Automatic Updates is enabled for the Windows virtual machine.\nDefault value is true. For virtual machine scale sets, this property can be\nupdated and updates will take effect on OS reprovisioning.",
  ).nullish(),
  "timeZone": z.string().describe(
    'Specifies the time zone of the virtual machine. e.g. "Pacific Standard Time".\nPossible values can be\n[TimeZoneInfo.Id](https://learn.microsoft.com/dotnet/api/system.timezoneinfo.id?#System_TimeZoneInfo_Id)\nvalue from time zones returned by\n[TimeZoneInfo.GetSystemTimeZones](https://learn.microsoft.com/dotnet/api/system.timezoneinfo.getsystemtimezones).',
  ).nullish(),
  "additionalUnattendContent": z.array(AdditionalUnattendContentInput).describe(
    "Specifies additional base-64 encoded XML formatted information that can be\nincluded in the Unattend.xml file, which is used by Windows Setup.",
  ).nullish(),
  "patchSettings": PatchSettingsInput.describe(
    "[Preview Feature] Specifies settings related to VM Guest Patching on Windows.",
  ).nullish(),
  "winRM": WinRMConfigurationInput.describe(
    "Specifies the Windows Remote Management listeners. This enables remote Windows\nPowerShell.",
  ).nullish(),
  "enableVMAgentPlatformUpdates": z.boolean().describe(
    "Indicates whether VMAgent Platform Updates is enabled for the Windows virtual\nmachine. Default value is false.",
  ).nullish(),
});

const SshPublicKeyInput = z.object({
  "path": z.string().describe(
    "Specifies the full path on the created VM where ssh public key is stored. If\nthe file already exists, the specified key is appended to the file. Example:\n/home/user/.ssh/authorized_keys",
  ).nullish(),
  "keyData": z.string().describe(
    "SSH public key certificate used to authenticate with the VM through ssh. The\nkey needs to be at least 2048-bit and in ssh-rsa format. For creating ssh keys,\nsee [Create SSH keys on Linux and Mac for Linux VMs in\nAzure]https://learn.microsoft.com/azure/virtual-machines/linux/create-ssh-keys-detailed).",
  ).nullish(),
});

const SshConfigurationInput = z.object({
  "publicKeys": z.array(SshPublicKeyInput).describe(
    "The list of SSH public keys used to authenticate with linux based VMs.",
  ).nullish(),
});

const LinuxVMGuestPatchAutomaticByPlatformSettingsInput = z.object({
  "rebootSetting": z.string().describe(
    "Specifies the reboot setting for all AutomaticByPlatform patch installation\noperations. Known values: Unknown, IfRequired, Never, Always.",
  ).nullish(),
  "bypassPlatformSafetyChecksOnUserSchedule": z.boolean().describe(
    "Enables customer to schedule patching without accidental upgrades",
  ).nullish(),
});

const LinuxPatchSettingsInput = z.object({
  "patchMode": z.string().describe(
    "Specifies the mode of VM Guest Patching to IaaS virtual machine or virtual\nmachines associated to virtual machine scale set with OrchestrationMode as\nFlexible.<br /><br /> Possible values are:<br /><br /> **ImageDefault** - The\nvirtual machine's default patching configuration is used. <br /><br />\n**AutomaticByPlatform** - The virtual machine will be automatically updated by\nthe platform. The property provisionVMAgent must be true Known values: ImageDefault, AutomaticByPlatform.",
  ).nullish(),
  "assessmentMode": z.string().describe(
    "Specifies the mode of VM Guest Patch Assessment for the IaaS virtual\nmachine.<br /><br /> Possible values are:<br /><br /> **ImageDefault** - You\ncontrol the timing of patch assessments on a virtual machine. <br /><br />\n**AutomaticByPlatform** - The platform will trigger periodic patch assessments.\nThe property provisionVMAgent must be true. Known values: ImageDefault, AutomaticByPlatform.",
  ).nullish(),
  "automaticByPlatformSettings":
    LinuxVMGuestPatchAutomaticByPlatformSettingsInput.describe(
      "Specifies additional settings for patch mode AutomaticByPlatform in VM Guest\nPatching on Linux.",
    ).nullish(),
});

const LinuxConfigurationInput = z.object({
  "disablePasswordAuthentication": z.boolean().describe(
    "Specifies whether password authentication should be disabled.",
  ).nullish(),
  "ssh": SshConfigurationInput.describe(
    "Specifies the ssh key configuration for a Linux OS.",
  ).nullish(),
  "provisionVMAgent": z.boolean().describe(
    "Indicates whether virtual machine agent should be provisioned on the virtual\nmachine. When this property is not specified in the request body, default\nbehavior is to set it to true. This will ensure that VM Agent is installed on\nthe VM so that extensions can be added to the VM later.",
  ).nullish(),
  "patchSettings": LinuxPatchSettingsInput.describe(
    "[Preview Feature] Specifies settings related to VM Guest Patching on Linux.",
  ).nullish(),
  "enableVMAgentPlatformUpdates": z.boolean().describe(
    "Indicates whether VMAgent Platform Updates is enabled for the Linux virtual\nmachine. Default value is false.",
  ).nullish(),
});

const SubResourceInput = z.object({
  "id": z.string().describe("Resource Id").nullish(),
});

const VaultCertificateInput = z.object({
  "certificateUrl": z.string().describe(
    'This is the URL of a certificate that has been uploaded to Key Vault as a\nsecret. For adding a secret to the Key Vault, see [Add a key or secret to the\nkey\nvault](https://learn.microsoft.com/azure/key-vault/key-vault-get-started/#add).\nIn this case, your certificate needs to be It is the Base64 encoding of the\nfollowing JSON Object which is encoded in UTF-8: <br><br> {<br>\n"data":"<Base64-encoded-certificate>",<br>  "dataType":"pfx",<br>\n"password":"<pfx-file-password>"<br>} <br> To install certificates on a virtual\nmachine it is recommended to use the [Azure Key Vault virtual machine extension\nfor\nLinux](https://learn.microsoft.com/azure/virtual-machines/extensions/key-vault-linux)\nor the [Azure Key Vault virtual machine extension for\nWindows](https://learn.microsoft.com/azure/virtual-machines/extensions/key-vault-windows).',
  ).nullish(),
  "certificateStore": z.string().describe(
    "For Windows VMs, specifies the certificate store on the Virtual Machine to\nwhich the certificate should be added. The specified certificate store is\nimplicitly in the LocalMachine account. For Linux VMs, the certificate file is\nplaced under the /var/lib/waagent directory, with the file name\n&lt;UppercaseThumbprint&gt;.crt for the X509 certificate file and\n&lt;UppercaseThumbprint&gt;.prv for private key. Both of these files are .pem\nformatted.",
  ).nullish(),
});

const VaultSecretGroupInput = z.object({
  "sourceVault": SubResourceInput.describe(
    "The relative URL of the Key Vault containing all of the certificates in\nVaultCertificates.",
  ).nullish(),
  "vaultCertificates": z.array(VaultCertificateInput).describe(
    "The list of key vault references in SourceVault which contain certificates.",
  ).nullish(),
});

const VirtualMachineScaleSetOSProfileInput = z.object({
  "computerNamePrefix": z.string().describe(
    "Specifies the computer name prefix for all of the virtual machines in the scale\nset. Computer name prefixes must be 1 to 15 characters long.",
  ).nullish(),
  "adminUsername": z.string().describe(
    'Specifies the name of the administrator account. <br><br> **Windows-only\nrestriction:** Cannot end in "." <br><br> **Disallowed values:**\n"administrator", "admin", "user", "user1", "test", "user2", "test1", "user3",\n"admin1", "1", "123", "a", "actuser", "adm", "admin2", "aspnet", "backup",\n"console", "david", "guest", "john", "owner", "root", "server", "sql",\n"support", "support_388945a0", "sys", "test2", "test3", "user4", "user5".\n<br><br> **Minimum-length (Linux):** 1  character <br><br> **Max-length\n(Linux):** 64 characters <br><br> **Max-length (Windows):** 20 characters',
  ).nullish(),
  "adminPassword": z.string().meta({ sensitive: true }).describe(
    'Specifies the password of the administrator account. <br><br> **Minimum-length\n(Windows):** 8 characters <br><br> **Minimum-length (Linux):** 6 characters\n<br><br> **Max-length (Windows):** 123 characters <br><br> **Max-length\n(Linux):** 72 characters <br><br> **Complexity requirements:** 3 out of 4\nconditions below need to be fulfilled <br> Has lower characters <br>Has upper\ncharacters <br> Has a digit <br> Has a special character (Regex match [\\W_])\n<br><br> **Disallowed values:** "abc@123", "P@$$w0rd", "P@ssw0rd",\n"P@ssword123", "Pa$$word", "pass@word1", "Password!", "Password1",\n"Password22", "iloveyou!" <br><br> For resetting the password, see [How to\nreset the Remote Desktop service or its login password in a Windows\nVM](https://learn.microsoft.com/troubleshoot/azure/virtual-machines/reset-rdp)\n<br><br> For resetting root password, see [Manage users, SSH, and check or\nrepair disks on Azure Linux VMs using the VMAccess\nExtension](https://learn.microsoft.com/troubleshoot/azure/virtual-machines/troubleshoot-ssh-connection)',
  ).nullish(),
  "customData": z.string().meta({ sensitive: true }).describe(
    "Specifies a base-64 encoded string of custom data. The base-64 encoded string\nis decoded to a binary array that is saved as a file on the Virtual Machine.\nThe maximum length of the binary array is 65535 bytes. For using cloud-init for\nyour VM, see [Using cloud-init to customize a Linux VM during\ncreation](https://learn.microsoft.com/azure/virtual-machines/linux/using-cloud-init)",
  ).nullish(),
  "windowsConfiguration": WindowsConfigurationInput.describe(
    "Specifies Windows operating system settings on the virtual machine.",
  ).nullish(),
  "linuxConfiguration": LinuxConfigurationInput.describe(
    "Specifies the Linux operating system settings on the virtual machine. For a\nlist of supported Linux distributions, see [Linux on Azure-Endorsed\nDistributions](https://learn.microsoft.com/azure/virtual-machines/linux/endorsed-distros).",
  ).nullish(),
  "secrets": z.array(VaultSecretGroupInput).describe(
    "Specifies set of certificates that should be installed onto the virtual\nmachines in the scale set. To install certificates on a virtual machine it is\nrecommended to use the [Azure Key Vault virtual machine extension for\nLinux](https://learn.microsoft.com/azure/virtual-machines/extensions/key-vault-linux)\nor the [Azure Key Vault virtual machine extension for\nWindows](https://learn.microsoft.com/azure/virtual-machines/extensions/key-vault-windows).",
  ).nullish(),
  "allowExtensionOperations": z.boolean().describe(
    "Specifies whether extension operations should be allowed on the virtual machine\nscale set. This may only be set to False when no extensions are present on the\nvirtual machine scale set.",
  ).nullish(),
  "requireGuestProvisionSignal": z.boolean().describe(
    "Optional property which must either be set to True or omitted.",
  ).nullish(),
});

const ImageReferenceInput = z.object({
  "id": z.string().describe("Resource Id").nullish(),
  "publisher": z.string().describe("The image publisher.").nullish(),
  "offer": z.string().describe(
    "Specifies the offer of the platform image or marketplace image used to create\nthe virtual machine.",
  ).nullish(),
  "sku": z.string().describe("The image SKU.").nullish(),
  "version": z.string().describe(
    "Specifies the version of the platform image or marketplace image used to create\nthe virtual machine. The allowed formats are Major.Minor.Build or 'latest'.\nMajor, Minor, and Build are decimal numbers. Specify 'latest' to use the latest\nversion of an image available at deploy time. Even if you use 'latest', the VM\nimage will not automatically update after deploy time even if a new version\nbecomes available. Please do not use field 'version' for gallery image\ndeployment, gallery image should always use 'id' field for deployment, to use 'latest'\nversion of gallery image, just set\n'/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/images/{imageName}'\nin the 'id' field without version input.",
  ).nullish(),
  "sharedGalleryImageId": z.string().describe(
    "Specified the shared gallery image unique id for vm deployment. This can be\nfetched from shared gallery image GET call.",
  ).nullish(),
  "communityGalleryImageId": z.string().describe(
    "Specified the community gallery image unique id for vm deployment. This can be\nfetched from community gallery image GET call.",
  ).nullish(),
});

const DiffDiskSettingsInput = z.object({
  "option": z.string().describe(
    "Specifies the ephemeral disk settings for operating system disk. Known values: Local.",
  ).nullish(),
  "placement": z.string().describe(
    "Specifies the ephemeral disk placement for operating system disk. Possible\nvalues are: **CacheDisk,** **ResourceDisk.** The defaulting behavior is:\n**CacheDisk** if one is configured for the VM size otherwise **ResourceDisk**\nis used. Refer to the VM size documentation for Windows VM at\nhttps://learn.microsoft.com/azure/virtual-machines/windows/sizes and Linux VM at\nhttps://learn.microsoft.com/azure/virtual-machines/linux/sizes to check which VM\nsizes exposes a cache disk. Known values: CacheDisk, ResourceDisk, NvmeDisk.",
  ).nullish(),
});

const VirtualHardDiskInput = z.object({
  "uri": z.string().describe("Specifies the virtual hard disk's uri.")
    .nullish(),
});

const DiskEncryptionSetParametersInput = z.object({
  "id": z.string().describe("Resource Id").nullish(),
});

const VMDiskSecurityProfileInput = z.object({
  "securityEncryptionType": z.string().describe(
    "Specifies the EncryptionType of the managed disk. It is set to\nDiskWithVMGuestState for encryption of the managed disk along with VMGuestState\nblob, VMGuestStateOnly for encryption of just the VMGuestState blob, and\nNonPersistedTPM for not persisting firmware state in the VMGuestState blob..\n**Note:** It can be set for only Confidential VMs. Known values: VMGuestStateOnly, DiskWithVMGuestState, NonPersistedTPM.",
  ).nullish(),
  "diskEncryptionSet": DiskEncryptionSetParametersInput.describe(
    "Specifies the customer managed disk encryption set resource id for the managed\ndisk that is used for Customer Managed Key encrypted ConfidentialVM OS Disk and\nVMGuest blob.",
  ).nullish(),
});

const VirtualMachineScaleSetManagedDiskParametersInput = z.object({
  "storageAccountType": z.string().describe(
    "Specifies the storage account type for the managed disk. NOTE: UltraSSD_LRS can\nonly be used with data disks, it cannot be used with OS Disk. Known values: Standard_LRS, Premium_LRS, StandardSSD_LRS, UltraSSD_LRS, Premium_ZRS, StandardSSD_ZRS, PremiumV2_LRS.",
  ).nullish(),
  "diskEncryptionSet": DiskEncryptionSetParametersInput.describe(
    "Specifies the customer managed disk encryption set resource id for the managed\ndisk.",
  ).nullish(),
  "securityProfile": VMDiskSecurityProfileInput.describe(
    "Specifies the security profile for the managed disk.",
  ).nullish(),
});

const VirtualMachineScaleSetOSDiskInput = z.object({
  "name": z.string().describe("The disk name.").nullish(),
  "caching": z.string().describe(
    "Specifies the caching requirements. Possible values are: **None,**\n**ReadOnly,** **ReadWrite.** The default values are: **None for Standard\nstorage. ReadOnly for Premium storage.** Known values: None, ReadOnly, ReadWrite.",
  ).nullish(),
  "writeAcceleratorEnabled": z.boolean().describe(
    "Specifies whether writeAccelerator should be enabled or disabled on the disk.",
  ).nullish(),
  "createOption": z.string().describe(
    "Specifies how the virtual machines in the scale set should be created. The only\nallowed value is: **FromImage.** This value is used when you are using an image\nto create the virtual machine. If you are using a platform image, you also use\nthe imageReference element described above. If you are using a marketplace\nimage, you  also use the plan element previously described. Known values: FromImage, Empty, Attach, Copy, Restore.",
  ),
  "diffDiskSettings": DiffDiskSettingsInput.describe(
    "Specifies the ephemeral disk Settings for the operating system disk used by the\nvirtual machine scale set.",
  ).nullish(),
  "diskSizeGB": z.number().int().describe(
    "Specifies the size of an empty data disk in gigabytes. This element can be used\nto overwrite the size of the disk in a virtual machine image. The property 'diskSizeGB'\nis the number of bytes x 1024^3 for the disk and the value cannot\nbe larger than 1023.",
  ).nullish(),
  "osType": z.string().describe(
    "This property allows you to specify the type of the OS that is included in the\ndisk if creating a VM from user-image or a specialized VHD. Possible values\nare: **Windows,** **Linux.** Known values: Windows, Linux.",
  ).nullish(),
  "image": VirtualHardDiskInput.describe(
    "Specifies information about the unmanaged user image to base the scale set on.",
  ).nullish(),
  "vhdContainers": z.array(z.string()).describe(
    "Specifies the container urls that are used to store operating system disks for\nthe scale set.",
  ).nullish(),
  "managedDisk": VirtualMachineScaleSetManagedDiskParametersInput.describe(
    "The managed disk parameters.",
  ).nullish(),
  "deleteOption": z.string().describe(
    "Specifies whether OS Disk should be deleted or detached upon VMSS Flex deletion\n(This feature is available for VMSS with Flexible OrchestrationMode only).\n<br><br> Possible values: <br><br> **Delete** If this value is used, the OS\ndisk is deleted when VMSS Flex VM is deleted.<br><br> **Detach** If this value\nis used, the OS disk is retained after VMSS Flex VM is deleted. <br><br> The\ndefault value is set to **Delete**. For an Ephemeral OS Disk, the default value\nis set to **Delete**. User cannot change the delete option for Ephemeral OS\nDisk. Known values: Delete, Detach.",
  ).nullish(),
});

const VirtualMachineScaleSetDataDiskInput = z.object({
  "name": z.string().describe("The disk name.").nullish(),
  "lun": z.number().int().describe(
    "Specifies the logical unit number of the data disk. This value is used to\nidentify data disks within the VM and therefore must be unique for each data\ndisk attached to a VM.",
  ),
  "caching": z.string().describe(
    "Specifies the caching requirements. Possible values are: **None,**\n**ReadOnly,** **ReadWrite.** The default values are: **None for Standard\nstorage. ReadOnly for Premium storage.** Known values: None, ReadOnly, ReadWrite.",
  ).nullish(),
  "writeAcceleratorEnabled": z.boolean().describe(
    "Specifies whether writeAccelerator should be enabled or disabled on the disk.",
  ).nullish(),
  "createOption": z.string().describe(
    "The create option. Known values: FromImage, Empty, Attach, Copy, Restore.",
  ),
  "diskSizeGB": z.number().int().describe(
    "Specifies the size of an empty data disk in gigabytes. This element can be used\nto overwrite the size of the disk in a virtual machine image. The property\ndiskSizeGB is the number of bytes x 1024^3 for the disk and the value cannot be\nlarger than 1023.",
  ).nullish(),
  "managedDisk": VirtualMachineScaleSetManagedDiskParametersInput.describe(
    "The managed disk parameters.",
  ).nullish(),
  "diskIOPSReadWrite": z.number().int().describe(
    "Specifies the Read-Write IOPS for the managed disk. Should be used only when\nStorageAccountType is UltraSSD_LRS. If not specified, a default value would be\nassigned based on diskSizeGB.",
  ).nullish(),
  "diskMBpsReadWrite": z.number().int().describe(
    "Specifies the bandwidth in MB per second for the managed disk. Should be used\nonly when StorageAccountType is UltraSSD_LRS. If not specified, a default value\nwould be assigned based on diskSizeGB.",
  ).nullish(),
  "deleteOption": z.string().describe(
    "Specifies whether data disk should be deleted or detached upon VMSS Flex\ndeletion (This feature is available for VMSS with Flexible OrchestrationMode\nonly).<br><br> Possible values: <br><br> **Delete** If this value is used, the\ndata disk is deleted when the VMSS Flex VM is deleted.<br><br> **Detach** If\nthis value is used, the data disk is retained after VMSS Flex VM is\ndeleted.<br><br> The default value is set to **Delete**. Known values: Delete, Detach.",
  ).nullish(),
});

const VirtualMachineScaleSetStorageProfileInput = z.object({
  "imageReference": ImageReferenceInput.describe(
    "Specifies information about the image to use. You can specify information about\nplatform images, marketplace images, or virtual machine images. This element is\nrequired when you want to use a platform image, marketplace image, or virtual\nmachine image, but is not used in other creation operations.",
  ).nullish(),
  "osDisk": VirtualMachineScaleSetOSDiskInput.describe(
    "Specifies information about the operating system disk used by the virtual\nmachines in the scale set. For more information about disks, see [About disks\nand VHDs for Azure virtual\nmachines](https://learn.microsoft.com/azure/virtual-machines/managed-disks-overview).",
  ).nullish(),
  "dataDisks": z.array(VirtualMachineScaleSetDataDiskInput).describe(
    "Specifies the parameters that are used to add data disks to the virtual\nmachines in the scale set. For more information about disks, see [About disks\nand VHDs for Azure virtual\nmachines](https://learn.microsoft.com/azure/virtual-machines/managed-disks-overview).",
  ).nullish(),
  "diskControllerType": z.string().describe(
    "Specifies the disk controller type configured for the virtual machines in the scale set. Minimum api-version: 2022-08-01 Known values: SCSI, NVMe.",
  ).nullish(),
});

const ApiEntityReferenceInput = z.object({
  "id": z.string().describe(
    "The ARM resource id in the form of\n/subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/...",
  ).nullish(),
});

const VirtualMachineScaleSetNetworkConfigurationDnsSettingsInput = z.object({
  "dnsServers": z.array(z.string()).describe("List of DNS servers IP addresses")
    .nullish(),
});

const VirtualMachineScaleSetPublicIPAddressConfigurationDnsSettingsInput = z
  .object({
    "domainNameLabel": z.string().describe(
      "The Domain name label.The concatenation of the domain name label and vm index\nwill be the domain name labels of the PublicIPAddress resources that will be\ncreated",
    ),
    "domainNameLabelScope": z.string().describe(
      "The Domain name label scope.The concatenation of the hashed domain name label\nthat generated according to the policy from domain name label scope and vm\nindex will be the domain name labels of the PublicIPAddress resources that will\nbe created Known values: TenantReuse, SubscriptionReuse, ResourceGroupReuse, NoReuse.",
    ).nullish(),
  });

const VirtualMachineScaleSetIpTagInput = z.object({
  "ipTagType": z.string().describe("IP tag type. Example: FirstPartyUsage.")
    .nullish(),
  "tag": z.string().describe(
    "IP tag associated with the public IP. Example: SQL, Storage etc.",
  ).nullish(),
});

const VirtualMachineScaleSetPublicIPAddressConfigurationPropertiesInput = z
  .object({
    "idleTimeoutInMinutes": z.number().int().describe(
      "The idle timeout of the public IP address.",
    ).nullish(),
    "dnsSettings":
      VirtualMachineScaleSetPublicIPAddressConfigurationDnsSettingsInput
        .describe("The dns settings to be applied on the publicIP addresses .")
        .nullish(),
    "ipTags": z.array(VirtualMachineScaleSetIpTagInput).describe(
      "The list of IP tags associated with the public IP address.",
    ).nullish(),
    "publicIPPrefix": SubResourceInput.describe(
      "The PublicIPPrefix from which to allocate publicIP addresses.",
    ).nullish(),
    "publicIPAddressVersion": z.string().describe(
      "Available from Api-Version 2019-07-01 onwards, it represents whether the\nspecific ipconfiguration is IPv4 or IPv6. Default is taken as IPv4. Possible\nvalues are: 'IPv4' and 'IPv6'. Known values: IPv4, IPv6.",
    ).nullish(),
    "deleteOption": z.string().describe(
      "Specify what happens to the public IP when the VM is deleted Known values: Delete, Detach.",
    ).nullish(),
  });

const PublicIPAddressSkuInput = z.object({
  "name": z.string().describe(
    "Specify public IP sku name Known values: Basic, Standard.",
  ).nullish(),
  "tier": z.string().describe(
    "Specify public IP sku tier Known values: Regional, Global.",
  ).nullish(),
});

const VirtualMachineScaleSetPublicIPAddressConfigurationInput = z.object({
  "name": z.string().describe("The publicIP address configuration name."),
  "properties":
    VirtualMachineScaleSetPublicIPAddressConfigurationPropertiesInput.describe(
      "Describes a virtual machines scale set IP Configuration's PublicIPAddress\nconfiguration",
    ).nullish(),
  "sku": PublicIPAddressSkuInput.describe(
    "Describes the public IP Sku. It can only be set with OrchestrationMode as\nFlexible.",
  ).nullish(),
});

const VirtualMachineScaleSetIPConfigurationPropertiesInput = z.object({
  "subnet": ApiEntityReferenceInput.describe(
    "Specifies the identifier of the subnet.",
  ).nullish(),
  "primary": z.boolean().describe(
    "Specifies the primary network interface in case the virtual machine has more\nthan 1 network interface.",
  ).nullish(),
  "publicIPAddressConfiguration":
    VirtualMachineScaleSetPublicIPAddressConfigurationInput.describe(
      "The publicIPAddressConfiguration.",
    ).nullish(),
  "privateIPAddressVersion": z.string().describe(
    "Available from Api-Version 2017-03-30 onwards, it represents whether the\nspecific ipconfiguration is IPv4 or IPv6. Default is taken as IPv4.  Possible\nvalues are: 'IPv4' and 'IPv6'. Known values: IPv4, IPv6.",
  ).nullish(),
  "applicationGatewayBackendAddressPools": z.array(SubResourceInput).describe(
    "Specifies an array of references to backend address pools of application\ngateways. A scale set can reference backend address pools of multiple\napplication gateways. Multiple scale sets cannot use the same application\ngateway.",
  ).nullish(),
  "applicationSecurityGroups": z.array(SubResourceInput).describe(
    "Specifies an array of references to application security group.",
  ).nullish(),
  "loadBalancerBackendAddressPools": z.array(SubResourceInput).describe(
    "Specifies an array of references to backend address pools of load balancers. A\nscale set can reference backend address pools of one public and one internal\nload balancer. Multiple scale sets cannot use the same basic sku load balancer.",
  ).nullish(),
  "loadBalancerInboundNatPools": z.array(SubResourceInput).describe(
    "Specifies an array of references to inbound Nat pools of the load balancers. A\nscale set can reference inbound nat pools of one public and one internal load\nbalancer. Multiple scale sets cannot use the same basic sku load balancer.",
  ).nullish(),
});

const VirtualMachineScaleSetIPConfigurationInput = z.object({
  "name": z.string().describe("The IP configuration name."),
  "properties": VirtualMachineScaleSetIPConfigurationPropertiesInput.describe(
    "Describes a virtual machine scale set network profile's IP configuration\nproperties.",
  ).nullish(),
});

const VirtualMachineScaleSetNetworkConfigurationPropertiesInput = z.object({
  "primary": z.boolean().describe(
    "Specifies the primary network interface in case the virtual machine has more\nthan 1 network interface.",
  ).nullish(),
  "enableAcceleratedNetworking": z.boolean().describe(
    "Specifies whether the network interface is accelerated networking-enabled.",
  ).nullish(),
  "disableTcpStateTracking": z.boolean().describe(
    "Specifies whether the network interface is disabled for tcp state tracking.",
  ).nullish(),
  "enableFpga": z.boolean().describe(
    "Specifies whether the network interface is FPGA networking-enabled.",
  ).nullish(),
  "networkSecurityGroup": SubResourceInput.describe(
    "The network security group.",
  ).nullish(),
  "dnsSettings": VirtualMachineScaleSetNetworkConfigurationDnsSettingsInput
    .describe("The dns settings to be applied on the network interfaces.")
    .nullish(),
  "ipConfigurations": z.array(VirtualMachineScaleSetIPConfigurationInput)
    .describe("Specifies the IP configurations of the network interface."),
  "enableIPForwarding": z.boolean().describe(
    "Whether IP forwarding enabled on this NIC.",
  ).nullish(),
  "deleteOption": z.string().describe(
    "Specify what happens to the network interface when the VM is deleted Known values: Delete, Detach.",
  ).nullish(),
  "auxiliaryMode": z.string().describe(
    "Specifies whether the Auxiliary mode is enabled for the Network Interface\nresource. Known values: None, AcceleratedConnections, Floating.",
  ).nullish(),
  "auxiliarySku": z.string().describe(
    "Specifies whether the Auxiliary sku is enabled for the Network Interface\nresource. Known values: None, A1, A2, A4, A8.",
  ).nullish(),
});

const VirtualMachineScaleSetNetworkConfigurationInput = z.object({
  "name": z.string().describe("The network configuration name."),
  "properties": VirtualMachineScaleSetNetworkConfigurationPropertiesInput
    .describe(
      "Describes a virtual machine scale set network profile's IP configuration.",
    ).nullish(),
});

const VirtualMachineScaleSetNetworkProfileInput = z.object({
  "healthProbe": ApiEntityReferenceInput.describe(
    "A reference to a load balancer probe used to determine the health of an\ninstance in the virtual machine scale set. The reference will be in the form:\n'/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/loadBalancers/{loadBalancerName}/probes/{probeName}'.",
  ).nullish(),
  "networkInterfaceConfigurations": z.array(
    VirtualMachineScaleSetNetworkConfigurationInput,
  ).describe("The list of network configurations.").nullish(),
  "networkApiVersion": z.string().describe(
    "specifies the Microsoft.Network API version used when creating networking\nresources in the Network Interface Configurations for Virtual Machine Scale Set\nwith orchestration mode 'Flexible' Known values: 2020-11-01.",
  ).nullish(),
});

const UefiSettingsInput = z.object({
  "secureBootEnabled": z.boolean().describe(
    "Specifies whether secure boot should be enabled on the virtual machine. Minimum\napi-version: 2020-12-01.",
  ).nullish(),
  "vTpmEnabled": z.boolean().describe(
    "Specifies whether vTPM should be enabled on the virtual machine. Minimum\napi-version: 2020-12-01.",
  ).nullish(),
});

const EncryptionIdentityInput = z.object({
  "userAssignedIdentityResourceId": z.string().describe(
    "Specifies ARM Resource ID of one of the user identities associated with the VM.",
  ).nullish(),
});

const ProxyAgentSettingsInput = z.object({
  "enabled": z.boolean().describe(
    "Specifies whether ProxyAgent feature should be enabled on the virtual machine\nor virtual machine scale set.",
  ).nullish(),
  "mode": z.string().describe(
    "Specifies the mode that ProxyAgent will execute on if the feature is enabled.\nProxyAgent will start to audit or monitor but not enforce access control over\nrequests to host endpoints in Audit mode, while in Enforce mode it will enforce\naccess control. The default value is Enforce mode. Known values: Audit, Enforce.",
  ).nullish(),
  "keyIncarnationId": z.number().int().describe(
    "Increase the value of this property allows user to reset the key used for\nsecuring communication channel between guest and host.",
  ).nullish(),
});

const SecurityProfileInput = z.object({
  "uefiSettings": UefiSettingsInput.describe(
    "Specifies the security settings like secure boot and vTPM used while creating\nthe virtual machine. Minimum api-version: 2020-12-01.",
  ).nullish(),
  "encryptionAtHost": z.boolean().describe(
    "This property can be used by user in the request to enable or disable the Host\nEncryption for the virtual machine or virtual machine scale set. This will\nenable the encryption for all the disks including Resource/Temp disk at host\nitself. The default behavior is: The Encryption at host will be disabled unless\nthis property is set to true for the resource.",
  ).nullish(),
  "securityType": z.string().describe(
    "Specifies the SecurityType of the virtual machine. It has to be set to any\nspecified value to enable UefiSettings. The default behavior is: UefiSettings\nwill not be enabled unless this property is set. Known values: TrustedLaunch, ConfidentialVM.",
  ).nullish(),
  "encryptionIdentity": EncryptionIdentityInput.describe(
    "Specifies the Managed Identity used by ADE to get access token for keyvault\noperations.",
  ).nullish(),
  "proxyAgentSettings": ProxyAgentSettingsInput.describe(
    "Specifies ProxyAgent settings while creating the virtual machine. Minimum\napi-version: 2023-09-01.",
  ).nullish(),
});

const BootDiagnosticsInput = z.object({
  "enabled": z.boolean().describe(
    "Whether boot diagnostics should be enabled on the Virtual Machine.",
  ).nullish(),
  "storageUri": z.string().describe(
    "Uri of the storage account to use for placing the console output and\nscreenshot. If storageUri is not specified while enabling boot diagnostics,\nmanaged storage will be used.",
  ).nullish(),
});

const DiagnosticsProfileInput = z.object({
  "bootDiagnostics": BootDiagnosticsInput.describe(
    "Boot Diagnostics is a debugging feature which allows you to view Console Output\nand Screenshot to diagnose VM status. **NOTE**: If storageUri is being\nspecified then ensure that the storage account is in the same region and\nsubscription as the VM. You can easily view the output of your console log.\nAzure also enables you to see a screenshot of the VM from the hypervisor.",
  ).nullish(),
});

const KeyVaultSecretReferenceInput = z.object({
  "secretUrl": z.string().describe(
    "The URL referencing a secret in a Key Vault.",
  ),
  "sourceVault": SubResourceInput.describe(
    "The relative URL of the Key Vault containing the secret.",
  ),
});

const VirtualMachineScaleSetExtensionPropertiesInput = z.object({
  "forceUpdateTag": z.string().describe(
    "If a value is provided and is different from the previous value, the extension\nhandler will be forced to update even if the extension configuration has not\nchanged.",
  ).nullish(),
  "publisher": z.string().describe(
    "The name of the extension handler publisher.",
  ).nullish(),
  "type": z.string().describe(
    'Specifies the type of the extension; an example is "CustomScriptExtension".',
  ).nullish(),
  "typeHandlerVersion": z.string().describe(
    "Specifies the version of the script handler.",
  ).nullish(),
  "autoUpgradeMinorVersion": z.boolean().describe(
    "Indicates whether the extension should use a newer minor version if one is\navailable at deployment time. Once deployed, however, the extension will not\nupgrade minor versions unless redeployed, even with this property set to true.",
  ).nullish(),
  "enableAutomaticUpgrade": z.boolean().describe(
    "Indicates whether the extension should be automatically upgraded by the\nplatform if there is a newer version of the extension available.",
  ).nullish(),
  "settings": z.record(z.string(), z.unknown().nullable()).describe(
    "Json formatted public settings for the extension.",
  ).nullish(),
  "protectedSettings": z.record(z.string(), z.unknown().nullable()).meta({
    sensitive: true,
  }).describe(
    "The extension can contain either protectedSettings or\nprotectedSettingsFromKeyVault or no protected settings at all.",
  ).nullish(),
  "provisionAfterExtensions": z.array(z.string()).describe(
    "Collection of extension names after which this extension needs to be\nprovisioned.",
  ).nullish(),
  "suppressFailures": z.boolean().describe(
    "Indicates whether failures stemming from the extension will be suppressed\n(Operational failures such as not connecting to the VM will not be suppressed\nregardless of this value). The default is false.",
  ).nullish(),
  "protectedSettingsFromKeyVault": KeyVaultSecretReferenceInput.describe(
    "The extensions protected settings that are passed by reference, and consumed\nfrom key vault",
  ).nullish(),
});

const VirtualMachineScaleSetExtensionInput = z.object({
  "name": z.string().describe("The name of the extension.").nullish(),
  "properties": VirtualMachineScaleSetExtensionPropertiesInput.describe(
    "Describes the properties of a Virtual Machine Scale Set Extension.",
  ).nullish(),
});

const VirtualMachineScaleSetExtensionProfileInput = z.object({
  "extensions": z.array(VirtualMachineScaleSetExtensionInput).describe(
    "The virtual machine scale set child extension resources.",
  ).nullish(),
  "extensionsTimeBudget": z.string().describe(
    "Specifies the time alloted for all extensions to start. The time duration\nshould be between 15 minutes and 120 minutes (inclusive) and should be\nspecified in ISO 8601 format. The default value is 90 minutes (PT1H30M).\nMinimum api-version: 2020-06-01.",
  ).nullish(),
});

const TerminateNotificationProfileInput = z.object({
  "notBeforeTimeout": z.string().describe(
    "Configurable length of time a Virtual Machine being deleted will have to\npotentially approve the Terminate Scheduled Event before the event is auto\napproved (timed out). The configuration must be specified in ISO 8601 format,\nthe default value is 5 minutes (PT5M)",
  ).nullish(),
  "enable": z.boolean().describe(
    "Specifies whether the Terminate Scheduled event is enabled or disabled.",
  ).nullish(),
});

const OSImageNotificationProfileInput = z.object({
  "notBeforeTimeout": z.string().describe(
    "Length of time a Virtual Machine being reimaged or having its OS upgraded will\nhave to potentially approve the OS Image Scheduled Event before the event is\nauto approved (timed out). The configuration is specified in ISO 8601 format,\nand the value must not exceed 15 minutes (PT15M)",
  ).nullish(),
  "enable": z.boolean().describe(
    "Specifies whether the OS Image Scheduled event is enabled or disabled.",
  ).nullish(),
});

const ScheduledEventsProfileInput = z.object({
  "terminateNotificationProfile": TerminateNotificationProfileInput.describe(
    "Specifies Terminate Scheduled Event related configurations.",
  ).nullish(),
  "osImageNotificationProfile": OSImageNotificationProfileInput.describe(
    "Specifies OS Image Scheduled Event related configurations.",
  ).nullish(),
});

const CapacityReservationProfileInput = z.object({
  "capacityReservationGroup": SubResourceInput.describe(
    "Specifies the capacity reservation group resource id that should be used for\nallocating the virtual machine or scaleset vm instances provided enough\ncapacity has been reserved. Please refer to https://aka.ms/CapacityReservation\nfor more details.",
  ).nullish(),
});

const VMGalleryApplicationInput = z.object({
  "tags": z.string().describe(
    "Optional, Specifies a passthrough value for more generic context.",
  ).nullish(),
  "order": z.number().int().describe(
    "Optional, Specifies the order in which the packages have to be installed",
  ).nullish(),
  "packageReferenceId": z.string().describe(
    "Specifies the GalleryApplicationVersion resource id on the form of\n/subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/applications/{application}/versions/{version}",
  ),
  "configurationReference": z.string().describe(
    "Optional, Specifies the uri to an azure blob that will replace the default\nconfiguration for the package if provided",
  ).nullish(),
  "treatFailureAsDeploymentFailure": z.boolean().describe(
    "Optional, If true, any failure for any operation in the VmApplication will fail\nthe deployment",
  ).nullish(),
  "enableAutomaticUpgrade": z.boolean().describe(
    "If set to true, when a new Gallery Application version is available in PIR/SIG,\nit will be automatically updated for the VM/VMSS",
  ).nullish(),
});

const ApplicationProfileInput = z.object({
  "galleryApplications": z.array(VMGalleryApplicationInput).describe(
    "Specifies the gallery applications that should be made available to the VM/VMSS",
  ).nullish(),
});

const VMSizePropertiesInput = z.object({
  "vCPUsAvailable": z.number().int().describe(
    "Specifies the number of vCPUs available for the VM. When this property is not\nspecified in the request body the default behavior is to set it to the value of\nvCPUs available for that VM size exposed in api response of [List all available\nvirtual machine sizes in a\nregion](https://learn.microsoft.com/en-us/rest/api/compute/resource-skus/list).",
  ).nullish(),
  "vCPUsPerCore": z.number().int().describe(
    "Specifies the vCPU to physical core ratio. When this property is not specified\nin the request body the default behavior is set to the value of vCPUsPerCore\nfor the VM Size exposed in api response of [List all available virtual machine\nsizes in a\nregion](https://learn.microsoft.com/en-us/rest/api/compute/resource-skus/list).\n**Setting this property to 1 also means that hyper-threading is disabled.**",
  ).nullish(),
});

const VirtualMachineScaleSetHardwareProfileInput = z.object({
  "vmSizeProperties": VMSizePropertiesInput.describe(
    "Specifies the properties for customizing the size of the virtual machine.\nMinimum api-version: 2021-11-01. Please follow the instructions in [VM\nCustomization](https://aka.ms/vmcustomization) for more details.",
  ).nullish(),
});

const ServiceArtifactReferenceInput = z.object({
  "id": z.string().describe(
    "The service artifact reference id in the form of\n/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Compute/galleries/{galleryName}/serviceArtifacts/{serviceArtifactName}/vmArtifactsProfiles/{vmArtifactsProfilesName}",
  ).nullish(),
});

const SecurityPostureReferenceInput = z.object({
  "id": z.string().describe(
    "The security posture reference id in the form of\n/CommunityGalleries/{communityGalleryName}/securityPostures/{securityPostureName}/versions/{major.minor.patch}|{major.*}|latest",
  ).nullish(),
  "excludeExtensions": z.array(z.string()).describe(
    "List of virtual machine extension names to exclude when applying the security\nposture.",
  ).nullish(),
  "isOverridable": z.boolean().describe(
    "Whether the security posture can be overridden by the user.",
  ).nullish(),
});

const BaseVirtualMachineProfileInput = z.object({
  "osProfile": VirtualMachineScaleSetOSProfileInput.describe(
    "Specifies the operating system settings for the virtual machines in the scale\nset.",
  ).nullish(),
  "storageProfile": VirtualMachineScaleSetStorageProfileInput.describe(
    "Specifies the storage settings for the virtual machine disks.",
  ).nullish(),
  "networkProfile": VirtualMachineScaleSetNetworkProfileInput.describe(
    "Specifies properties of the network interfaces of the virtual machines in the\nscale set.",
  ).nullish(),
  "securityProfile": SecurityProfileInput.describe(
    "Specifies the Security related profile settings for the virtual machines in the\nscale set.",
  ).nullish(),
  "diagnosticsProfile": DiagnosticsProfileInput.describe(
    "Specifies the boot diagnostic settings state.",
  ).nullish(),
  "extensionProfile": VirtualMachineScaleSetExtensionProfileInput.describe(
    "Specifies a collection of settings for extensions installed on virtual machines\nin the scale set.",
  ).nullish(),
  "licenseType": z.string().describe(
    "Specifies that the image or disk that is being used was licensed on-premises.\n<br><br> Possible values for Windows Server operating system are: <br><br>\nWindows_Client <br><br> Windows_Server <br><br> Possible values for Linux\nServer operating system are: <br><br> RHEL_BYOS (for RHEL) <br><br> SLES_BYOS\n(for SUSE) <br><br> For more information, see [Azure Hybrid Use Benefit for\nWindows\nServer](https://learn.microsoft.com/azure/virtual-machines/windows/hybrid-use-benefit-licensing)\n<br><br> [Azure Hybrid Use Benefit for Linux\nServer](https://learn.microsoft.com/azure/virtual-machines/linux/azure-hybrid-benefit-linux)\n<br><br> Minimum api-version: 2015-06-15",
  ).nullish(),
  "scheduledEventsProfile": ScheduledEventsProfileInput.describe(
    "Specifies Scheduled Event related configurations.",
  ).nullish(),
  "userData": z.string().describe(
    "UserData for the virtual machines in the scale set, which must be base-64\nencoded. Customer should not pass any secrets in here. Minimum api-version:\n2021-03-01.",
  ).nullish(),
  "capacityReservation": CapacityReservationProfileInput.describe(
    "Specifies the capacity reservation related details of a scale set. Minimum\napi-version: 2021-04-01.",
  ).nullish(),
  "applicationProfile": ApplicationProfileInput.describe(
    "Specifies the gallery applications that should be made available to the VM/VMSS",
  ).nullish(),
  "hardwareProfile": VirtualMachineScaleSetHardwareProfileInput.describe(
    "Specifies the hardware profile related details of a scale set. Minimum\napi-version: 2021-11-01.",
  ).nullish(),
  "serviceArtifactReference": ServiceArtifactReferenceInput.describe(
    "Specifies the service artifact reference id used to set same image version for\nall virtual machines in the scale set when using 'latest' image version.\nMinimum api-version: 2022-11-01",
  ).nullish(),
  "securityPostureReference": SecurityPostureReferenceInput.describe(
    "Specifies the security posture to be used for all virtual machines in the scale\nset. Minimum api-version: 2023-03-01",
  ).nullish(),
});

const LocationProfileInput = z.object({
  "location": z.string().describe(
    "The ARM location name of the additional region. If LocationProfile is specified, then location is required.",
  ),
  "virtualMachineProfileOverride": BaseVirtualMachineProfileInput.describe(
    "An override for computeProfile.baseVirtualMachineProfile specific to this region. \nThis override is merged with the base virtual machine profile to define the final virtual machine profile for the resources deployed in this location.",
  ).nullish(),
});

const AdditionalLocationsProfileInput = z.object({
  "locationProfiles": z.array(LocationProfileInput).describe(
    "The list of location profiles.",
  ),
});

const AdditionalCapabilitiesInput = z.object({
  "ultraSSDEnabled": z.boolean().describe(
    "The flag that enables or disables a capability to have one or more managed data disks with UltraSSD_LRS storage account type on the VM or VMSS.\nManaged disks with storage account type UltraSSD_LRS can be added to a virtual machine or virtual machine scale set only if this property is enabled.",
  ).nullish(),
  "hibernationEnabled": z.boolean().describe(
    "The flag that enables or disables hibernation capability on the VM.",
  ).nullish(),
});

const ComputeProfileInput = z.object({
  "baseVirtualMachineProfile": BaseVirtualMachineProfileInput.describe(
    'Base Virtual Machine Profile Properties to be specified according to "specification/compute/resource-manager/Microsoft.Compute/ComputeRP/stable/{computeApiVersion}/virtualMachineScaleSet.json#/definitions/VirtualMachineScaleSetVMProfile"',
  ),
  "computeApiVersion": z.string().describe(
    "Specifies the Microsoft.Compute API version to use when creating underlying Virtual Machine scale sets and Virtual Machines.\nThe default value will be the latest supported computeApiVersion by Compute Fleet.",
  ).nullish(),
  "platformFaultDomainCount": z.number().int().describe(
    'Specifies the number of fault domains to use when creating the underlying VMSS.\nA fault domain is a logical group of hardware within an Azure datacenter.\nVMs in the same fault domain share a common power source and network switch.\nIf not specified, defaults to 1, which represents "Max Spreading" (using as many fault domains as possible).\nThis property cannot be updated.',
  ).nullish(),
  "additionalVirtualMachineCapabilities": AdditionalCapabilitiesInput.describe(
    "Specifies VMSS and VM API entity models support two additional capabilities as of today: ultraSSDEnabled and hibernationEnabled.\nultraSSDEnabled: Enables UltraSSD_LRS storage account type on the VMSS VMs.\nhibernationEnabled: Enables the hibernation capability on the VMSS VMs.\nDefault value is null if not specified. This property cannot be updated once set.",
  ).nullish(),
});

const ZonePreferenceInput = z.object({
  "zone": z.string().describe("Name of the zone."),
  "rank": z.number().int().describe(
    "The rank of the zone. This is used with 'Prioritized' ZoneDistributionStrategy.\nThe lower the number, the higher the priority, starting with 0.\n0 is the highest rank. If not specified, defaults to lowest rank.",
  ).nullish(),
});

const ZoneAllocationPolicyInput = z.object({
  "distributionStrategy": z.string().describe(
    "Distribution strategy used for zone allocation policy. Known values: BestEffortSingleZone, Prioritized.",
  ),
  "zonePreferences": z.array(ZonePreferenceInput).describe(
    "Zone preferences, required when zone distribution strategy is Prioritized.",
  ).nullish(),
});

const FleetPropertiesInput = z.object({
  "spotPriorityProfile": SpotPriorityProfileInput.describe(
    "Configuration Options for Spot instances in Compute Fleet.",
  ).nullish(),
  "regularPriorityProfile": RegularPriorityProfileInput.describe(
    "Configuration Options for Regular instances in Compute Fleet.",
  ).nullish(),
  "vmSizesProfile": z.array(VmSizeProfileInput).describe(
    "List of VM sizes supported for Compute Fleet",
  ),
  "vmAttributes": VMAttributesInput.describe("Attribute based Fleet.")
    .nullish(),
  "additionalLocationsProfile": AdditionalLocationsProfileInput.describe(
    "Represents the configuration for additional locations where Fleet resources may be deployed.",
  ).nullish(),
  "computeProfile": ComputeProfileInput.describe(
    "Compute Profile to use for running user's workloads.",
  ),
  "mode": z.string().describe(
    "Mode of the Fleet. Known values: Managed, Launch.",
  ).nullish(),
  "vmNamePrefix": z.string().describe(
    "VirtualMachine prefix to be used for the virtual machines launched by Fleet. Can be used only with Launch mode.",
  ).nullish(),
  "capacityType": z.string().describe(
    "Specifies capacity type for Fleet Regular and Spot priority profiles.\ncapacityType is an immutable property. Once set during Fleet creation, it cannot be updated.\nSpecifying different capacity type for Fleet Regular and Spot priority profiles is not allowed. Known values: VM, VCpu.",
  ).nullish(),
  "zoneAllocationPolicy": ZoneAllocationPolicyInput.describe(
    "Zone Allocation Policy for Fleet.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const PlanInput = z.object({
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

const SpotPriorityProfileCreate: z.ZodType = z.object({
  "capacity": z.number().int().nullish(),
  "minCapacity": z.number().int().nullish(),
  "maxPricePerVM": z.number().nullish(),
  "evictionPolicy": z.string().nullish(),
  "allocationStrategy": z.string().nullish(),
  "maintain": z.boolean().nullish(),
});

const RegularPriorityProfileCreate: z.ZodType = z.object({
  "capacity": z.number().int().nullish(),
  "minCapacity": z.number().int().nullish(),
  "allocationStrategy": z.string().nullish(),
});

const VmSizeProfileCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "rank": z.number().int().nullish(),
});

const VMAttributeMinMaxIntegerCreate: z.ZodType = z.object({
  "min": z.number().int().nullish(),
  "max": z.number().int().nullish(),
});

const VMAttributeMinMaxDoubleCreate: z.ZodType = z.object({
  "min": z.number().nullish(),
  "max": z.number().nullish(),
});

const VMAttributesCreate: z.ZodType = z.object({
  "vCpuCount": VMAttributeMinMaxIntegerCreate.nullish(),
  "memoryInGiB": VMAttributeMinMaxDoubleCreate.nullish(),
  "memoryInGiBPerVCpu": VMAttributeMinMaxDoubleCreate.nullish(),
  "localStorageSupport": z.string().nullish(),
  "localStorageInGiB": VMAttributeMinMaxDoubleCreate.nullish(),
  "localStorageDiskTypes": z.array(z.string()).nullish(),
  "dataDiskCount": VMAttributeMinMaxIntegerCreate.nullish(),
  "networkInterfaceCount": VMAttributeMinMaxIntegerCreate.nullish(),
  "networkBandwidthInMbps": VMAttributeMinMaxDoubleCreate.nullish(),
  "rdmaSupport": z.string().nullish(),
  "rdmaNetworkInterfaceCount": VMAttributeMinMaxIntegerCreate.nullish(),
  "acceleratorSupport": z.string().nullish(),
  "acceleratorManufacturers": z.array(z.string()).nullish(),
  "acceleratorTypes": z.array(z.string()).nullish(),
  "acceleratorCount": VMAttributeMinMaxIntegerCreate.nullish(),
  "vmCategories": z.array(z.string()).nullish(),
  "architectureTypes": z.array(z.string()).nullish(),
  "cpuManufacturers": z.array(z.string()).nullish(),
  "burstableSupport": z.string().nullish(),
  "excludedVMSizes": z.array(z.string()).nullish(),
});

const AdditionalUnattendContentCreate: z.ZodType = z.object({
  "passName": z.literal("OobeSystem").nullish(),
  "componentName": z.literal("Microsoft-Windows-Shell-Setup").nullish(),
  "settingName": z.string().nullish(),
  "content": z.string().nullish(),
});

const WindowsVMGuestPatchAutomaticByPlatformSettingsCreate: z.ZodType = z
  .object({
    "rebootSetting": z.string().nullish(),
    "bypassPlatformSafetyChecksOnUserSchedule": z.boolean().nullish(),
  });

const PatchSettingsCreate: z.ZodType = z.object({
  "patchMode": z.string().nullish(),
  "enableHotpatching": z.boolean().nullish(),
  "assessmentMode": z.string().nullish(),
  "automaticByPlatformSettings":
    WindowsVMGuestPatchAutomaticByPlatformSettingsCreate.nullish(),
});

const WinRMListenerCreate: z.ZodType = z.object({
  "protocol": z.string().nullish(),
  "certificateUrl": z.string().nullish(),
});

const WinRMConfigurationCreate: z.ZodType = z.object({
  "listeners": z.array(WinRMListenerCreate).nullish(),
});

const WindowsConfigurationCreate: z.ZodType = z.object({
  "provisionVMAgent": z.boolean().nullish(),
  "enableAutomaticUpdates": z.boolean().nullish(),
  "timeZone": z.string().nullish(),
  "additionalUnattendContent": z.array(AdditionalUnattendContentCreate)
    .nullish(),
  "patchSettings": PatchSettingsCreate.nullish(),
  "winRM": WinRMConfigurationCreate.nullish(),
  "enableVMAgentPlatformUpdates": z.boolean().nullish(),
});

const SshPublicKeyCreate: z.ZodType = z.object({
  "path": z.string().nullish(),
  "keyData": z.string().nullish(),
});

const SshConfigurationCreate: z.ZodType = z.object({
  "publicKeys": z.array(SshPublicKeyCreate).nullish(),
});

const LinuxVMGuestPatchAutomaticByPlatformSettingsCreate: z.ZodType = z.object({
  "rebootSetting": z.string().nullish(),
  "bypassPlatformSafetyChecksOnUserSchedule": z.boolean().nullish(),
});

const LinuxPatchSettingsCreate: z.ZodType = z.object({
  "patchMode": z.string().nullish(),
  "assessmentMode": z.string().nullish(),
  "automaticByPlatformSettings":
    LinuxVMGuestPatchAutomaticByPlatformSettingsCreate.nullish(),
});

const LinuxConfigurationCreate: z.ZodType = z.object({
  "disablePasswordAuthentication": z.boolean().nullish(),
  "ssh": SshConfigurationCreate.nullish(),
  "provisionVMAgent": z.boolean().nullish(),
  "patchSettings": LinuxPatchSettingsCreate.nullish(),
  "enableVMAgentPlatformUpdates": z.boolean().nullish(),
});

const SubResourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const VaultCertificateCreate: z.ZodType = z.object({
  "certificateUrl": z.string().nullish(),
  "certificateStore": z.string().nullish(),
});

const VaultSecretGroupCreate: z.ZodType = z.object({
  "sourceVault": SubResourceCreate.nullish(),
  "vaultCertificates": z.array(VaultCertificateCreate).nullish(),
});

const VirtualMachineScaleSetOSProfileCreate: z.ZodType = z.object({
  "computerNamePrefix": z.string().nullish(),
  "adminUsername": z.string().nullish(),
  "adminPassword": z.string().nullish(),
  "customData": z.string().nullish(),
  "windowsConfiguration": WindowsConfigurationCreate.nullish(),
  "linuxConfiguration": LinuxConfigurationCreate.nullish(),
  "secrets": z.array(VaultSecretGroupCreate).nullish(),
  "allowExtensionOperations": z.boolean().nullish(),
  "requireGuestProvisionSignal": z.boolean().nullish(),
});

const ImageReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "publisher": z.string().nullish(),
  "offer": z.string().nullish(),
  "sku": z.string().nullish(),
  "version": z.string().nullish(),
  "sharedGalleryImageId": z.string().nullish(),
  "communityGalleryImageId": z.string().nullish(),
});

const DiffDiskSettingsCreate: z.ZodType = z.object({
  "option": z.string().nullish(),
  "placement": z.string().nullish(),
});

const VirtualHardDiskCreate: z.ZodType = z.object({
  "uri": z.string().nullish(),
});

const DiskEncryptionSetParametersCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const VMDiskSecurityProfileCreate: z.ZodType = z.object({
  "securityEncryptionType": z.string().nullish(),
  "diskEncryptionSet": DiskEncryptionSetParametersCreate.nullish(),
});

const VirtualMachineScaleSetManagedDiskParametersCreate: z.ZodType = z.object({
  "storageAccountType": z.string().nullish(),
  "diskEncryptionSet": DiskEncryptionSetParametersCreate.nullish(),
  "securityProfile": VMDiskSecurityProfileCreate.nullish(),
});

const VirtualMachineScaleSetOSDiskCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "caching": z.string().nullish(),
  "writeAcceleratorEnabled": z.boolean().nullish(),
  "createOption": z.string().nullish(),
  "diffDiskSettings": DiffDiskSettingsCreate.nullish(),
  "diskSizeGB": z.number().int().nullish(),
  "osType": z.string().nullish(),
  "image": VirtualHardDiskCreate.nullish(),
  "vhdContainers": z.array(z.string()).nullish(),
  "managedDisk": VirtualMachineScaleSetManagedDiskParametersCreate.nullish(),
  "deleteOption": z.string().nullish(),
});

const VirtualMachineScaleSetDataDiskCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "lun": z.number().int().nullish(),
  "caching": z.string().nullish(),
  "writeAcceleratorEnabled": z.boolean().nullish(),
  "createOption": z.string().nullish(),
  "diskSizeGB": z.number().int().nullish(),
  "managedDisk": VirtualMachineScaleSetManagedDiskParametersCreate.nullish(),
  "diskIOPSReadWrite": z.number().int().nullish(),
  "diskMBpsReadWrite": z.number().int().nullish(),
  "deleteOption": z.string().nullish(),
});

const VirtualMachineScaleSetStorageProfileCreate: z.ZodType = z.object({
  "imageReference": ImageReferenceCreate.nullish(),
  "osDisk": VirtualMachineScaleSetOSDiskCreate.nullish(),
  "dataDisks": z.array(VirtualMachineScaleSetDataDiskCreate).nullish(),
  "diskControllerType": z.string().nullish(),
});

const ApiEntityReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const VirtualMachineScaleSetNetworkConfigurationDnsSettingsCreate: z.ZodType = z
  .object({
    "dnsServers": z.array(z.string()).nullish(),
  });

const VirtualMachineScaleSetPublicIPAddressConfigurationDnsSettingsCreate:
  z.ZodType = z.object({
    "domainNameLabel": z.string().nullish(),
    "domainNameLabelScope": z.string().nullish(),
  });

const VirtualMachineScaleSetIpTagCreate: z.ZodType = z.object({
  "ipTagType": z.string().nullish(),
  "tag": z.string().nullish(),
});

const VirtualMachineScaleSetPublicIPAddressConfigurationPropertiesCreate:
  z.ZodType = z.object({
    "idleTimeoutInMinutes": z.number().int().nullish(),
    "dnsSettings":
      VirtualMachineScaleSetPublicIPAddressConfigurationDnsSettingsCreate
        .nullish(),
    "ipTags": z.array(VirtualMachineScaleSetIpTagCreate).nullish(),
    "publicIPPrefix": SubResourceCreate.nullish(),
    "publicIPAddressVersion": z.string().nullish(),
    "deleteOption": z.string().nullish(),
  });

const PublicIPAddressSkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
});

const VirtualMachineScaleSetPublicIPAddressConfigurationCreate: z.ZodType = z
  .object({
    "name": z.string().nullish(),
    "properties":
      VirtualMachineScaleSetPublicIPAddressConfigurationPropertiesCreate
        .nullish(),
    "sku": PublicIPAddressSkuCreate.nullish(),
  });

const VirtualMachineScaleSetIPConfigurationPropertiesCreate: z.ZodType = z
  .object({
    "subnet": ApiEntityReferenceCreate.nullish(),
    "primary": z.boolean().nullish(),
    "publicIPAddressConfiguration":
      VirtualMachineScaleSetPublicIPAddressConfigurationCreate.nullish(),
    "privateIPAddressVersion": z.string().nullish(),
    "applicationGatewayBackendAddressPools": z.array(SubResourceCreate)
      .nullish(),
    "applicationSecurityGroups": z.array(SubResourceCreate).nullish(),
    "loadBalancerBackendAddressPools": z.array(SubResourceCreate).nullish(),
    "loadBalancerInboundNatPools": z.array(SubResourceCreate).nullish(),
  });

const VirtualMachineScaleSetIPConfigurationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": VirtualMachineScaleSetIPConfigurationPropertiesCreate.nullish(),
});

const VirtualMachineScaleSetNetworkConfigurationPropertiesCreate: z.ZodType = z
  .object({
    "primary": z.boolean().nullish(),
    "enableAcceleratedNetworking": z.boolean().nullish(),
    "disableTcpStateTracking": z.boolean().nullish(),
    "enableFpga": z.boolean().nullish(),
    "networkSecurityGroup": SubResourceCreate.nullish(),
    "dnsSettings": VirtualMachineScaleSetNetworkConfigurationDnsSettingsCreate
      .nullish(),
    "ipConfigurations": z.array(VirtualMachineScaleSetIPConfigurationCreate)
      .nullish(),
    "enableIPForwarding": z.boolean().nullish(),
    "deleteOption": z.string().nullish(),
    "auxiliaryMode": z.string().nullish(),
    "auxiliarySku": z.string().nullish(),
  });

const VirtualMachineScaleSetNetworkConfigurationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": VirtualMachineScaleSetNetworkConfigurationPropertiesCreate
    .nullish(),
});

const VirtualMachineScaleSetNetworkProfileCreate: z.ZodType = z.object({
  "healthProbe": ApiEntityReferenceCreate.nullish(),
  "networkInterfaceConfigurations": z.array(
    VirtualMachineScaleSetNetworkConfigurationCreate,
  ).nullish(),
  "networkApiVersion": z.string().nullish(),
});

const UefiSettingsCreate: z.ZodType = z.object({
  "secureBootEnabled": z.boolean().nullish(),
  "vTpmEnabled": z.boolean().nullish(),
});

const EncryptionIdentityCreate: z.ZodType = z.object({
  "userAssignedIdentityResourceId": z.string().nullish(),
});

const ProxyAgentSettingsCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "mode": z.string().nullish(),
  "keyIncarnationId": z.number().int().nullish(),
});

const SecurityProfileCreate: z.ZodType = z.object({
  "uefiSettings": UefiSettingsCreate.nullish(),
  "encryptionAtHost": z.boolean().nullish(),
  "securityType": z.string().nullish(),
  "encryptionIdentity": EncryptionIdentityCreate.nullish(),
  "proxyAgentSettings": ProxyAgentSettingsCreate.nullish(),
});

const BootDiagnosticsCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "storageUri": z.string().nullish(),
});

const DiagnosticsProfileCreate: z.ZodType = z.object({
  "bootDiagnostics": BootDiagnosticsCreate.nullish(),
});

const KeyVaultSecretReferenceCreate: z.ZodType = z.object({
  "secretUrl": z.string().nullish(),
  "sourceVault": SubResourceCreate.nullish(),
});

const VirtualMachineScaleSetExtensionPropertiesCreate: z.ZodType = z.object({
  "forceUpdateTag": z.string().nullish(),
  "publisher": z.string().nullish(),
  "type": z.string().nullish(),
  "typeHandlerVersion": z.string().nullish(),
  "autoUpgradeMinorVersion": z.boolean().nullish(),
  "enableAutomaticUpgrade": z.boolean().nullish(),
  "settings": z.record(z.string(), z.unknown().nullable()).nullish(),
  "protectedSettings": z.record(z.string(), z.unknown().nullable()).nullish(),
  "provisionAfterExtensions": z.array(z.string()).nullish(),
  "suppressFailures": z.boolean().nullish(),
  "protectedSettingsFromKeyVault": KeyVaultSecretReferenceCreate.nullish(),
});

const VirtualMachineScaleSetExtensionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": VirtualMachineScaleSetExtensionPropertiesCreate.nullish(),
});

const VirtualMachineScaleSetExtensionProfileCreate: z.ZodType = z.object({
  "extensions": z.array(VirtualMachineScaleSetExtensionCreate).nullish(),
  "extensionsTimeBudget": z.string().nullish(),
});

const TerminateNotificationProfileCreate: z.ZodType = z.object({
  "notBeforeTimeout": z.string().nullish(),
  "enable": z.boolean().nullish(),
});

const OSImageNotificationProfileCreate: z.ZodType = z.object({
  "notBeforeTimeout": z.string().nullish(),
  "enable": z.boolean().nullish(),
});

const ScheduledEventsProfileCreate: z.ZodType = z.object({
  "terminateNotificationProfile": TerminateNotificationProfileCreate.nullish(),
  "osImageNotificationProfile": OSImageNotificationProfileCreate.nullish(),
});

const CapacityReservationProfileCreate: z.ZodType = z.object({
  "capacityReservationGroup": SubResourceCreate.nullish(),
});

const VMGalleryApplicationCreate: z.ZodType = z.object({
  "tags": z.string().nullish(),
  "order": z.number().int().nullish(),
  "packageReferenceId": z.string().nullish(),
  "configurationReference": z.string().nullish(),
  "treatFailureAsDeploymentFailure": z.boolean().nullish(),
  "enableAutomaticUpgrade": z.boolean().nullish(),
});

const ApplicationProfileCreate: z.ZodType = z.object({
  "galleryApplications": z.array(VMGalleryApplicationCreate).nullish(),
});

const VMSizePropertiesCreate: z.ZodType = z.object({
  "vCPUsAvailable": z.number().int().nullish(),
  "vCPUsPerCore": z.number().int().nullish(),
});

const VirtualMachineScaleSetHardwareProfileCreate: z.ZodType = z.object({
  "vmSizeProperties": VMSizePropertiesCreate.nullish(),
});

const ServiceArtifactReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const SecurityPostureReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "excludeExtensions": z.array(z.string()).nullish(),
  "isOverridable": z.boolean().nullish(),
});

const BaseVirtualMachineProfileCreate: z.ZodType = z.object({
  "osProfile": VirtualMachineScaleSetOSProfileCreate.nullish(),
  "storageProfile": VirtualMachineScaleSetStorageProfileCreate.nullish(),
  "networkProfile": VirtualMachineScaleSetNetworkProfileCreate.nullish(),
  "securityProfile": SecurityProfileCreate.nullish(),
  "diagnosticsProfile": DiagnosticsProfileCreate.nullish(),
  "extensionProfile": VirtualMachineScaleSetExtensionProfileCreate.nullish(),
  "licenseType": z.string().nullish(),
  "scheduledEventsProfile": ScheduledEventsProfileCreate.nullish(),
  "userData": z.string().nullish(),
  "capacityReservation": CapacityReservationProfileCreate.nullish(),
  "applicationProfile": ApplicationProfileCreate.nullish(),
  "hardwareProfile": VirtualMachineScaleSetHardwareProfileCreate.nullish(),
  "serviceArtifactReference": ServiceArtifactReferenceCreate.nullish(),
  "securityPostureReference": SecurityPostureReferenceCreate.nullish(),
});

const LocationProfileCreate: z.ZodType = z.object({
  "location": z.string().nullish(),
  "virtualMachineProfileOverride": BaseVirtualMachineProfileCreate.nullish(),
});

const AdditionalLocationsProfileCreate: z.ZodType = z.object({
  "locationProfiles": z.array(LocationProfileCreate).nullish(),
});

const AdditionalCapabilitiesCreate: z.ZodType = z.object({
  "ultraSSDEnabled": z.boolean().nullish(),
  "hibernationEnabled": z.boolean().nullish(),
});

const ComputeProfileCreate: z.ZodType = z.object({
  "baseVirtualMachineProfile": BaseVirtualMachineProfileCreate.nullish(),
  "computeApiVersion": z.string().nullish(),
  "platformFaultDomainCount": z.number().int().nullish(),
  "additionalVirtualMachineCapabilities": AdditionalCapabilitiesCreate
    .nullish(),
});

const ZonePreferenceCreate: z.ZodType = z.object({
  "zone": z.string().nullish(),
  "rank": z.number().int().nullish(),
});

const ZoneAllocationPolicyCreate: z.ZodType = z.object({
  "distributionStrategy": z.string().nullish(),
  "zonePreferences": z.array(ZonePreferenceCreate).nullish(),
});

const FleetPropertiesCreate: z.ZodType = z.object({
  "spotPriorityProfile": SpotPriorityProfileCreate.nullish(),
  "regularPriorityProfile": RegularPriorityProfileCreate.nullish(),
  "vmSizesProfile": z.array(VmSizeProfileCreate).nullish(),
  "vmAttributes": VMAttributesCreate.nullish(),
  "additionalLocationsProfile": AdditionalLocationsProfileCreate.nullish(),
  "computeProfile": ComputeProfileCreate.nullish(),
  "mode": z.string().nullish(),
  "vmNamePrefix": z.string().nullish(),
  "capacityType": z.string().nullish(),
  "zoneAllocationPolicy": ZoneAllocationPolicyCreate.nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const PlanCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "publisher": z.string().nullish(),
  "product": z.string().nullish(),
  "promotionCode": z.string().nullish(),
  "version": z.string().nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdateUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
});

const ResourcePlanUpdateUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "publisher": z.string().nullish(),
  "product": z.string().nullish(),
  "promotionCode": z.string().nullish(),
  "version": z.string().nullish(),
});

const SpotPriorityProfileUpdate: z.ZodType = z.object({
  "capacity": z.number().int().nullish(),
  "minCapacity": z.number().int().nullish(),
  "maxPricePerVM": z.number().nullish(),
  "evictionPolicy": z.string().nullish(),
  "allocationStrategy": z.string().nullish(),
  "maintain": z.boolean().nullish(),
});

const RegularPriorityProfileUpdate: z.ZodType = z.object({
  "capacity": z.number().int().nullish(),
  "minCapacity": z.number().int().nullish(),
  "allocationStrategy": z.string().nullish(),
});

const VmSizeProfileUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "rank": z.number().int().nullish(),
});

const VMAttributeMinMaxIntegerUpdate: z.ZodType = z.object({
  "min": z.number().int().nullish(),
  "max": z.number().int().nullish(),
});

const VMAttributeMinMaxDoubleUpdate: z.ZodType = z.object({
  "min": z.number().nullish(),
  "max": z.number().nullish(),
});

const VMAttributesUpdate: z.ZodType = z.object({
  "vCpuCount": VMAttributeMinMaxIntegerUpdate.nullish(),
  "memoryInGiB": VMAttributeMinMaxDoubleUpdate.nullish(),
  "memoryInGiBPerVCpu": VMAttributeMinMaxDoubleUpdate.nullish(),
  "localStorageSupport": z.string().nullish(),
  "localStorageInGiB": VMAttributeMinMaxDoubleUpdate.nullish(),
  "localStorageDiskTypes": z.array(z.string()).nullish(),
  "dataDiskCount": VMAttributeMinMaxIntegerUpdate.nullish(),
  "networkInterfaceCount": VMAttributeMinMaxIntegerUpdate.nullish(),
  "networkBandwidthInMbps": VMAttributeMinMaxDoubleUpdate.nullish(),
  "rdmaSupport": z.string().nullish(),
  "rdmaNetworkInterfaceCount": VMAttributeMinMaxIntegerUpdate.nullish(),
  "acceleratorSupport": z.string().nullish(),
  "acceleratorManufacturers": z.array(z.string()).nullish(),
  "acceleratorTypes": z.array(z.string()).nullish(),
  "acceleratorCount": VMAttributeMinMaxIntegerUpdate.nullish(),
  "vmCategories": z.array(z.string()).nullish(),
  "architectureTypes": z.array(z.string()).nullish(),
  "cpuManufacturers": z.array(z.string()).nullish(),
  "burstableSupport": z.string().nullish(),
  "excludedVMSizes": z.array(z.string()).nullish(),
});

const AdditionalUnattendContentUpdate: z.ZodType = z.object({
  "passName": z.literal("OobeSystem").nullish(),
  "componentName": z.literal("Microsoft-Windows-Shell-Setup").nullish(),
  "settingName": z.string().nullish(),
  "content": z.string().nullish(),
});

const WindowsVMGuestPatchAutomaticByPlatformSettingsUpdate: z.ZodType = z
  .object({
    "rebootSetting": z.string().nullish(),
    "bypassPlatformSafetyChecksOnUserSchedule": z.boolean().nullish(),
  });

const PatchSettingsUpdate: z.ZodType = z.object({
  "patchMode": z.string().nullish(),
  "enableHotpatching": z.boolean().nullish(),
  "assessmentMode": z.string().nullish(),
  "automaticByPlatformSettings":
    WindowsVMGuestPatchAutomaticByPlatformSettingsUpdate.nullish(),
});

const WinRMListenerUpdate: z.ZodType = z.object({
  "protocol": z.string().nullish(),
  "certificateUrl": z.string().nullish(),
});

const WinRMConfigurationUpdate: z.ZodType = z.object({
  "listeners": z.array(WinRMListenerUpdate).nullish(),
});

const WindowsConfigurationUpdate: z.ZodType = z.object({
  "provisionVMAgent": z.boolean().nullish(),
  "enableAutomaticUpdates": z.boolean().nullish(),
  "timeZone": z.string().nullish(),
  "additionalUnattendContent": z.array(AdditionalUnattendContentUpdate)
    .nullish(),
  "patchSettings": PatchSettingsUpdate.nullish(),
  "winRM": WinRMConfigurationUpdate.nullish(),
  "enableVMAgentPlatformUpdates": z.boolean().nullish(),
});

const SshPublicKeyUpdate: z.ZodType = z.object({
  "path": z.string().nullish(),
  "keyData": z.string().nullish(),
});

const SshConfigurationUpdate: z.ZodType = z.object({
  "publicKeys": z.array(SshPublicKeyUpdate).nullish(),
});

const LinuxVMGuestPatchAutomaticByPlatformSettingsUpdate: z.ZodType = z.object({
  "rebootSetting": z.string().nullish(),
  "bypassPlatformSafetyChecksOnUserSchedule": z.boolean().nullish(),
});

const LinuxPatchSettingsUpdate: z.ZodType = z.object({
  "patchMode": z.string().nullish(),
  "assessmentMode": z.string().nullish(),
  "automaticByPlatformSettings":
    LinuxVMGuestPatchAutomaticByPlatformSettingsUpdate.nullish(),
});

const LinuxConfigurationUpdate: z.ZodType = z.object({
  "disablePasswordAuthentication": z.boolean().nullish(),
  "ssh": SshConfigurationUpdate.nullish(),
  "provisionVMAgent": z.boolean().nullish(),
  "patchSettings": LinuxPatchSettingsUpdate.nullish(),
  "enableVMAgentPlatformUpdates": z.boolean().nullish(),
});

const SubResourceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const VaultCertificateUpdate: z.ZodType = z.object({
  "certificateUrl": z.string().nullish(),
  "certificateStore": z.string().nullish(),
});

const VaultSecretGroupUpdate: z.ZodType = z.object({
  "sourceVault": SubResourceUpdate.nullish(),
  "vaultCertificates": z.array(VaultCertificateUpdate).nullish(),
});

const VirtualMachineScaleSetOSProfileUpdate: z.ZodType = z.object({
  "computerNamePrefix": z.string().nullish(),
  "adminUsername": z.string().nullish(),
  "adminPassword": z.string().nullish(),
  "customData": z.string().nullish(),
  "windowsConfiguration": WindowsConfigurationUpdate.nullish(),
  "linuxConfiguration": LinuxConfigurationUpdate.nullish(),
  "secrets": z.array(VaultSecretGroupUpdate).nullish(),
  "allowExtensionOperations": z.boolean().nullish(),
  "requireGuestProvisionSignal": z.boolean().nullish(),
});

const ImageReferenceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "publisher": z.string().nullish(),
  "offer": z.string().nullish(),
  "sku": z.string().nullish(),
  "version": z.string().nullish(),
  "sharedGalleryImageId": z.string().nullish(),
  "communityGalleryImageId": z.string().nullish(),
});

const DiffDiskSettingsUpdate: z.ZodType = z.object({
  "option": z.string().nullish(),
  "placement": z.string().nullish(),
});

const VirtualHardDiskUpdate: z.ZodType = z.object({
  "uri": z.string().nullish(),
});

const DiskEncryptionSetParametersUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const VMDiskSecurityProfileUpdate: z.ZodType = z.object({
  "securityEncryptionType": z.string().nullish(),
  "diskEncryptionSet": DiskEncryptionSetParametersUpdate.nullish(),
});

const VirtualMachineScaleSetManagedDiskParametersUpdate: z.ZodType = z.object({
  "storageAccountType": z.string().nullish(),
  "diskEncryptionSet": DiskEncryptionSetParametersUpdate.nullish(),
  "securityProfile": VMDiskSecurityProfileUpdate.nullish(),
});

const VirtualMachineScaleSetOSDiskUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "caching": z.string().nullish(),
  "writeAcceleratorEnabled": z.boolean().nullish(),
  "createOption": z.string().nullish(),
  "diffDiskSettings": DiffDiskSettingsUpdate.nullish(),
  "diskSizeGB": z.number().int().nullish(),
  "osType": z.string().nullish(),
  "image": VirtualHardDiskUpdate.nullish(),
  "vhdContainers": z.array(z.string()).nullish(),
  "managedDisk": VirtualMachineScaleSetManagedDiskParametersUpdate.nullish(),
  "deleteOption": z.string().nullish(),
});

const VirtualMachineScaleSetDataDiskUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "lun": z.number().int().nullish(),
  "caching": z.string().nullish(),
  "writeAcceleratorEnabled": z.boolean().nullish(),
  "createOption": z.string().nullish(),
  "diskSizeGB": z.number().int().nullish(),
  "managedDisk": VirtualMachineScaleSetManagedDiskParametersUpdate.nullish(),
  "diskIOPSReadWrite": z.number().int().nullish(),
  "diskMBpsReadWrite": z.number().int().nullish(),
  "deleteOption": z.string().nullish(),
});

const VirtualMachineScaleSetStorageProfileUpdate: z.ZodType = z.object({
  "imageReference": ImageReferenceUpdate.nullish(),
  "osDisk": VirtualMachineScaleSetOSDiskUpdate.nullish(),
  "dataDisks": z.array(VirtualMachineScaleSetDataDiskUpdate).nullish(),
  "diskControllerType": z.string().nullish(),
});

const ApiEntityReferenceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const VirtualMachineScaleSetNetworkConfigurationDnsSettingsUpdate: z.ZodType = z
  .object({
    "dnsServers": z.array(z.string()).nullish(),
  });

const VirtualMachineScaleSetPublicIPAddressConfigurationDnsSettingsUpdate:
  z.ZodType = z.object({
    "domainNameLabel": z.string().nullish(),
    "domainNameLabelScope": z.string().nullish(),
  });

const VirtualMachineScaleSetIpTagUpdate: z.ZodType = z.object({
  "ipTagType": z.string().nullish(),
  "tag": z.string().nullish(),
});

const VirtualMachineScaleSetPublicIPAddressConfigurationPropertiesUpdate:
  z.ZodType = z.object({
    "idleTimeoutInMinutes": z.number().int().nullish(),
    "dnsSettings":
      VirtualMachineScaleSetPublicIPAddressConfigurationDnsSettingsUpdate
        .nullish(),
    "ipTags": z.array(VirtualMachineScaleSetIpTagUpdate).nullish(),
    "publicIPPrefix": SubResourceUpdate.nullish(),
    "publicIPAddressVersion": z.string().nullish(),
    "deleteOption": z.string().nullish(),
  });

const PublicIPAddressSkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
});

const VirtualMachineScaleSetPublicIPAddressConfigurationUpdate: z.ZodType = z
  .object({
    "name": z.string().nullish(),
    "properties":
      VirtualMachineScaleSetPublicIPAddressConfigurationPropertiesUpdate
        .nullish(),
    "sku": PublicIPAddressSkuUpdate.nullish(),
  });

const VirtualMachineScaleSetIPConfigurationPropertiesUpdate: z.ZodType = z
  .object({
    "subnet": ApiEntityReferenceUpdate.nullish(),
    "primary": z.boolean().nullish(),
    "publicIPAddressConfiguration":
      VirtualMachineScaleSetPublicIPAddressConfigurationUpdate.nullish(),
    "privateIPAddressVersion": z.string().nullish(),
    "applicationGatewayBackendAddressPools": z.array(SubResourceUpdate)
      .nullish(),
    "applicationSecurityGroups": z.array(SubResourceUpdate).nullish(),
    "loadBalancerBackendAddressPools": z.array(SubResourceUpdate).nullish(),
    "loadBalancerInboundNatPools": z.array(SubResourceUpdate).nullish(),
  });

const VirtualMachineScaleSetIPConfigurationUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": VirtualMachineScaleSetIPConfigurationPropertiesUpdate.nullish(),
});

const VirtualMachineScaleSetNetworkConfigurationPropertiesUpdate: z.ZodType = z
  .object({
    "primary": z.boolean().nullish(),
    "enableAcceleratedNetworking": z.boolean().nullish(),
    "disableTcpStateTracking": z.boolean().nullish(),
    "enableFpga": z.boolean().nullish(),
    "networkSecurityGroup": SubResourceUpdate.nullish(),
    "dnsSettings": VirtualMachineScaleSetNetworkConfigurationDnsSettingsUpdate
      .nullish(),
    "ipConfigurations": z.array(VirtualMachineScaleSetIPConfigurationUpdate)
      .nullish(),
    "enableIPForwarding": z.boolean().nullish(),
    "deleteOption": z.string().nullish(),
    "auxiliaryMode": z.string().nullish(),
    "auxiliarySku": z.string().nullish(),
  });

const VirtualMachineScaleSetNetworkConfigurationUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": VirtualMachineScaleSetNetworkConfigurationPropertiesUpdate
    .nullish(),
});

const VirtualMachineScaleSetNetworkProfileUpdate: z.ZodType = z.object({
  "healthProbe": ApiEntityReferenceUpdate.nullish(),
  "networkInterfaceConfigurations": z.array(
    VirtualMachineScaleSetNetworkConfigurationUpdate,
  ).nullish(),
  "networkApiVersion": z.string().nullish(),
});

const UefiSettingsUpdate: z.ZodType = z.object({
  "secureBootEnabled": z.boolean().nullish(),
  "vTpmEnabled": z.boolean().nullish(),
});

const EncryptionIdentityUpdate: z.ZodType = z.object({
  "userAssignedIdentityResourceId": z.string().nullish(),
});

const ProxyAgentSettingsUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "mode": z.string().nullish(),
  "keyIncarnationId": z.number().int().nullish(),
});

const SecurityProfileUpdate: z.ZodType = z.object({
  "uefiSettings": UefiSettingsUpdate.nullish(),
  "encryptionAtHost": z.boolean().nullish(),
  "securityType": z.string().nullish(),
  "encryptionIdentity": EncryptionIdentityUpdate.nullish(),
  "proxyAgentSettings": ProxyAgentSettingsUpdate.nullish(),
});

const BootDiagnosticsUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "storageUri": z.string().nullish(),
});

const DiagnosticsProfileUpdate: z.ZodType = z.object({
  "bootDiagnostics": BootDiagnosticsUpdate.nullish(),
});

const KeyVaultSecretReferenceUpdate: z.ZodType = z.object({
  "secretUrl": z.string().nullish(),
  "sourceVault": SubResourceUpdate.nullish(),
});

const VirtualMachineScaleSetExtensionPropertiesUpdate: z.ZodType = z.object({
  "forceUpdateTag": z.string().nullish(),
  "publisher": z.string().nullish(),
  "type": z.string().nullish(),
  "typeHandlerVersion": z.string().nullish(),
  "autoUpgradeMinorVersion": z.boolean().nullish(),
  "enableAutomaticUpgrade": z.boolean().nullish(),
  "settings": z.record(z.string(), z.unknown().nullable()).nullish(),
  "protectedSettings": z.record(z.string(), z.unknown().nullable()).nullish(),
  "provisionAfterExtensions": z.array(z.string()).nullish(),
  "suppressFailures": z.boolean().nullish(),
  "protectedSettingsFromKeyVault": KeyVaultSecretReferenceUpdate.nullish(),
});

const VirtualMachineScaleSetExtensionUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": VirtualMachineScaleSetExtensionPropertiesUpdate.nullish(),
});

const VirtualMachineScaleSetExtensionProfileUpdate: z.ZodType = z.object({
  "extensions": z.array(VirtualMachineScaleSetExtensionUpdate).nullish(),
  "extensionsTimeBudget": z.string().nullish(),
});

const TerminateNotificationProfileUpdate: z.ZodType = z.object({
  "notBeforeTimeout": z.string().nullish(),
  "enable": z.boolean().nullish(),
});

const OSImageNotificationProfileUpdate: z.ZodType = z.object({
  "notBeforeTimeout": z.string().nullish(),
  "enable": z.boolean().nullish(),
});

const ScheduledEventsProfileUpdate: z.ZodType = z.object({
  "terminateNotificationProfile": TerminateNotificationProfileUpdate.nullish(),
  "osImageNotificationProfile": OSImageNotificationProfileUpdate.nullish(),
});

const CapacityReservationProfileUpdate: z.ZodType = z.object({
  "capacityReservationGroup": SubResourceUpdate.nullish(),
});

const VMGalleryApplicationUpdate: z.ZodType = z.object({
  "tags": z.string().nullish(),
  "order": z.number().int().nullish(),
  "packageReferenceId": z.string().nullish(),
  "configurationReference": z.string().nullish(),
  "treatFailureAsDeploymentFailure": z.boolean().nullish(),
  "enableAutomaticUpgrade": z.boolean().nullish(),
});

const ApplicationProfileUpdate: z.ZodType = z.object({
  "galleryApplications": z.array(VMGalleryApplicationUpdate).nullish(),
});

const VMSizePropertiesUpdate: z.ZodType = z.object({
  "vCPUsAvailable": z.number().int().nullish(),
  "vCPUsPerCore": z.number().int().nullish(),
});

const VirtualMachineScaleSetHardwareProfileUpdate: z.ZodType = z.object({
  "vmSizeProperties": VMSizePropertiesUpdate.nullish(),
});

const ServiceArtifactReferenceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const SecurityPostureReferenceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "excludeExtensions": z.array(z.string()).nullish(),
  "isOverridable": z.boolean().nullish(),
});

const BaseVirtualMachineProfileUpdate: z.ZodType = z.object({
  "osProfile": VirtualMachineScaleSetOSProfileUpdate.nullish(),
  "storageProfile": VirtualMachineScaleSetStorageProfileUpdate.nullish(),
  "networkProfile": VirtualMachineScaleSetNetworkProfileUpdate.nullish(),
  "securityProfile": SecurityProfileUpdate.nullish(),
  "diagnosticsProfile": DiagnosticsProfileUpdate.nullish(),
  "extensionProfile": VirtualMachineScaleSetExtensionProfileUpdate.nullish(),
  "licenseType": z.string().nullish(),
  "scheduledEventsProfile": ScheduledEventsProfileUpdate.nullish(),
  "userData": z.string().nullish(),
  "capacityReservation": CapacityReservationProfileUpdate.nullish(),
  "applicationProfile": ApplicationProfileUpdate.nullish(),
  "hardwareProfile": VirtualMachineScaleSetHardwareProfileUpdate.nullish(),
  "serviceArtifactReference": ServiceArtifactReferenceUpdate.nullish(),
  "securityPostureReference": SecurityPostureReferenceUpdate.nullish(),
});

const LocationProfileUpdate: z.ZodType = z.object({
  "location": z.string().nullish(),
  "virtualMachineProfileOverride": BaseVirtualMachineProfileUpdate.nullish(),
});

const AdditionalLocationsProfileUpdate: z.ZodType = z.object({
  "locationProfiles": z.array(LocationProfileUpdate).nullish(),
});

const AdditionalCapabilitiesUpdate: z.ZodType = z.object({
  "ultraSSDEnabled": z.boolean().nullish(),
  "hibernationEnabled": z.boolean().nullish(),
});

const ComputeProfileUpdate: z.ZodType = z.object({
  "baseVirtualMachineProfile": BaseVirtualMachineProfileUpdate.nullish(),
  "computeApiVersion": z.string().nullish(),
  "platformFaultDomainCount": z.number().int().nullish(),
  "additionalVirtualMachineCapabilities": AdditionalCapabilitiesUpdate
    .nullish(),
});

const ZonePreferenceUpdate: z.ZodType = z.object({
  "zone": z.string().nullish(),
  "rank": z.number().int().nullish(),
});

const ZoneAllocationPolicyUpdate: z.ZodType = z.object({
  "distributionStrategy": z.string().nullish(),
  "zonePreferences": z.array(ZonePreferenceUpdate).nullish(),
});

const FleetPropertiesUpdate: z.ZodType = z.object({
  "spotPriorityProfile": SpotPriorityProfileUpdate.nullish(),
  "regularPriorityProfile": RegularPriorityProfileUpdate.nullish(),
  "vmSizesProfile": z.array(VmSizeProfileUpdate).nullish(),
  "vmAttributes": VMAttributesUpdate.nullish(),
  "additionalLocationsProfile": AdditionalLocationsProfileUpdate.nullish(),
  "computeProfile": ComputeProfileUpdate.nullish(),
  "mode": z.string().nullish(),
  "vmNamePrefix": z.string().nullish(),
  "capacityType": z.string().nullish(),
  "zoneAllocationPolicy": ZoneAllocationPolicyUpdate.nullish(),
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

const SpotPriorityProfile = z.looseObject({
  "capacity": z.number().int().describe(
    "Total capacity to achieve. It is currently in terms of number of VMs.",
  ).nullish(),
  "minCapacity": z.number().int().describe(
    'Minimum capacity to achieve which cannot be updated. If we will not be able to "guarantee" minimum capacity, we will reject the request in the sync path itself.',
  ).nullish(),
  "maxPricePerVM": z.number().describe(
    "Price per hour of each Spot VM will never exceed this.",
  ).nullish(),
  "evictionPolicy": z.string().describe(
    "Eviction Policy to follow when evicting Spot VMs.",
  ).nullish(),
  "allocationStrategy": z.string().describe(
    "Allocation strategy to follow when determining the VM sizes distribution for Spot VMs.",
  ).nullish(),
  "maintain": z.boolean().describe(
    "Flag to enable/disable continuous goal seeking for the desired capacity and restoration of evicted Spot VMs.\nIf maintain is enabled, AzureFleetRP will use all VM sizes in vmSizesProfile to create new VMs (if VMs are evicted deleted)\nor update existing VMs with new VM sizes (if VMs are evicted deallocated or failed to allocate due to capacity constraint) in order to achieve the desired capacity.\nMaintain is enabled by default.",
  ).nullish(),
});

const RegularPriorityProfile = z.looseObject({
  "capacity": z.number().int().describe(
    "Total capacity to achieve. It is currently in terms of number of VMs.",
  ).nullish(),
  "minCapacity": z.number().int().describe(
    'Minimum capacity to achieve which cannot be updated. If we will not be able to "guarantee" minimum capacity, we will reject the request in the sync path itself.',
  ).nullish(),
  "allocationStrategy": z.string().describe(
    "Allocation strategy to follow when determining the VM sizes distribution for Regular VMs.",
  ).nullish(),
});

const VmSizeProfile = z.looseObject({
  "name": z.string().describe("The Sku name (e.g. 'Standard_DS1_v2')")
    .nullish(),
  "rank": z.number().int().describe(
    "The rank of the VM size. This is used with 'RegularPriorityAllocationStrategy.Prioritized'\nThe lower the number, the higher the priority. Starting with 0.",
  ).nullish(),
});

const VMAttributeMinMaxInteger = z.looseObject({
  "min": z.number().int().describe(
    "Min VMSize from CRS, Min = 0 (uint.MinValue) if not specified.",
  ).nullish(),
  "max": z.number().int().describe(
    "Max VMSize from CRS, Max = 4294967295 (uint.MaxValue) if not specified.",
  ).nullish(),
});

const VMAttributeMinMaxDouble = z.looseObject({
  "min": z.number().describe("Minimum value. default 0. Double.MinValue()")
    .nullish(),
  "max": z.number().describe(
    "Maximum value. Double.MaxValue(1.7976931348623157E+308)",
  ).nullish(),
});

const VMAttributes = z.looseObject({
  "vCpuCount": VMAttributeMinMaxInteger.describe(
    "The range of vCpuCount specified from Min to Max. Must be specified if VMAttributes are specified, either Min or Max is required if specified.",
  ).nullish(),
  "memoryInGiB": VMAttributeMinMaxDouble.describe(
    "The range of memory specified from Min to Max. Must be specified if VMAttributes are specified, either Min or Max is required if specified.",
  ).nullish(),
  "memoryInGiBPerVCpu": VMAttributeMinMaxDouble.describe(
    "The range of memory in GiB per vCPU specified from min to max. Optional parameter. Either Min or Max is required if specified.",
  ).nullish(),
  "localStorageSupport": z.string().describe(
    "Specifies whether the VMSize supporting local storage should be used to build Fleet or not.\nIncluded - Default if not specified as most Azure VMs support local storage.",
  ).nullish(),
  "localStorageInGiB": VMAttributeMinMaxDouble.describe(
    'LocalStorageSupport should be set to "Included" or "Required" to use this VMAttribute. \nIf localStorageSupport is "Excluded", this VMAttribute can not be used.',
  ).nullish(),
  "localStorageDiskTypes": z.array(z.string()).describe(
    'The local storage disk types specified as a list. LocalStorageSupport should be set to "Included" or "Required" to use this VMAttribute. \nIf localStorageSupport is "Excluded", this VMAttribute can not be used.',
  ).nullish(),
  "dataDiskCount": VMAttributeMinMaxInteger.describe(
    "The range of data disk count specified from Min to Max. Optional parameter. Either Min or Max is required if specified.",
  ).nullish(),
  "networkInterfaceCount": VMAttributeMinMaxInteger.describe(
    "The range of network interface count specified from Min to Max. Optional parameter. Either Min or Max is required if specified.",
  ).nullish(),
  "networkBandwidthInMbps": VMAttributeMinMaxDouble.describe(
    "The range of network bandwidth in Mbps specified from Min to Max. Optional parameter. Either Min or Max is required if specified.",
  ).nullish(),
  "rdmaSupport": z.string().describe(
    "Specifies whether the VMSize supporting RDMA (Remote Direct Memory Access) should be used to build Fleet or not.",
  ).nullish(),
  "rdmaNetworkInterfaceCount": VMAttributeMinMaxInteger.describe(
    'The range of RDMA (Remote Direct Memory Access) network interface count specified from Min to Max. Optional parameter. Either Min or Max is required if specified.\nrdmaSupport should be set to "Included" or "Required" to use this VMAttribute. \nIf rdmaSupport is "Excluded", this VMAttribute can not be used.',
  ).nullish(),
  "acceleratorSupport": z.string().describe(
    'Specifies whether the VMSize supporting accelerator should be used to build Fleet or not.\nacceleratorSupport should be set to "Included" or "Required" to use this VMAttribute. \nIf acceleratorSupport is "Excluded", this VMAttribute can not be used.',
  ).nullish(),
  "acceleratorManufacturers": z.array(z.string()).describe(
    'The accelerator manufacturers specified as a list. \nacceleratorSupport should be set to "Included" or "Required" to use this VMAttribute. \nIf acceleratorSupport is "Excluded", this VMAttribute can not be used.',
  ).nullish(),
  "acceleratorTypes": z.array(z.string()).describe(
    'The accelerator types specified as a list. acceleratorSupport should be set to "Included" or "Required" to use this VMAttribute. \nIf acceleratorSupport is "Excluded", this VMAttribute can not be used.',
  ).nullish(),
  "acceleratorCount": VMAttributeMinMaxInteger.describe(
    'The range of accelerator count specified from min to max. Optional parameter. Either Min or Max is required if specified.\nacceleratorSupport should be set to "Included" or "Required" to use this VMAttribute. \nIf acceleratorSupport is "Excluded", this VMAttribute can not be used.',
  ).nullish(),
  "vmCategories": z.array(z.string()).describe(
    "The VM category specified as a list. Optional parameter.",
  ).nullish(),
  "architectureTypes": z.array(z.string()).describe(
    "The VM architecture types specified as a list. Optional parameter.",
  ).nullish(),
  "cpuManufacturers": z.array(z.string()).describe(
    "The VM CPU manufacturers specified as a list. Optional parameter.",
  ).nullish(),
  "burstableSupport": z.string().describe(
    "Specifies whether the VMSize supporting burstable capability should be used to build Fleet or not.",
  ).nullish(),
  "excludedVMSizes": z.array(z.string()).describe(
    "Specifies which VMSizes should be excluded while building Fleet. Optional parameter.",
  ).nullish(),
});

const AdditionalUnattendContent = z.looseObject({
  "passName": z.literal("OobeSystem").describe(
    "The pass name. Currently, the only allowable value is OobeSystem.",
  ).nullish(),
  "componentName": z.literal("Microsoft-Windows-Shell-Setup").describe(
    "The component name. Currently, the only allowable value is\nMicrosoft-Windows-Shell-Setup.",
  ).nullish(),
  "settingName": z.string().describe(
    "Specifies the name of the setting to which the content applies. Possible values\nare: FirstLogonCommands and AutoLogon.",
  ).nullish(),
  "content": z.string().meta({ sensitive: true }).describe(
    "Specifies the XML formatted content that is added to the unattend.xml file for\nthe specified path and component. The XML must be less than 4KB and must\ninclude the root element for the setting or feature that is being inserted.",
  ).nullish(),
});

const WindowsVMGuestPatchAutomaticByPlatformSettings = z.looseObject({
  "rebootSetting": z.string().describe(
    "Specifies the reboot setting for all AutomaticByPlatform patch installation\noperations.",
  ).nullish(),
  "bypassPlatformSafetyChecksOnUserSchedule": z.boolean().describe(
    "Enables customer to schedule patching without accidental upgrades",
  ).nullish(),
});

const PatchSettings = z.looseObject({
  "patchMode": z.string().describe(
    "Specifies the mode of VM Guest Patching to IaaS virtual machine or virtual\nmachines associated to virtual machine scale set with OrchestrationMode as\nFlexible.<br /><br /> Possible values are:<br /><br /> **Manual** - You\ncontrol the application of patches to a virtual machine. You do this by\napplying patches manually inside the VM. In this mode, automatic updates are\ndisabled; the property WindowsConfiguration.enableAutomaticUpdates must be\nfalse<br /><br /> **AutomaticByOS** - The virtual machine will automatically be\nupdated by the OS. The property WindowsConfiguration.enableAutomaticUpdates\nmust be true. <br /><br /> **AutomaticByPlatform** - the virtual machine will\nautomatically updated by the platform. The properties provisionVMAgent and\nWindowsConfiguration.enableAutomaticUpdates must be true",
  ).nullish(),
  "enableHotpatching": z.boolean().describe(
    "Enables customers to patch their Azure VMs without requiring a reboot. For\nenableHotpatching, the 'provisionVMAgent' must be set to true and 'patchMode'\nmust be set to 'AutomaticByPlatform'.",
  ).nullish(),
  "assessmentMode": z.string().describe(
    "Specifies the mode of VM Guest patch assessment for the IaaS virtual\nmachine.<br /><br /> Possible values are:<br /><br /> **ImageDefault** - You\ncontrol the timing of patch assessments on a virtual machine.<br /><br />\n**AutomaticByPlatform** - The platform will trigger periodic patch assessments.\nThe property provisionVMAgent must be true.",
  ).nullish(),
  "automaticByPlatformSettings": WindowsVMGuestPatchAutomaticByPlatformSettings
    .describe(
      "Specifies additional settings for patch mode AutomaticByPlatform in VM Guest\nPatching on Windows.",
    ).nullish(),
});

const WinRMListener = z.looseObject({
  "protocol": z.string().describe(
    "Specifies the protocol of WinRM listener. Possible values are: **http,**\n**https.**",
  ).nullish(),
  "certificateUrl": z.string().describe(
    'This is the URL of a certificate that has been uploaded to Key Vault as a\nsecret. For adding a secret to the Key Vault, see [Add a key or secret to the\nkey\nvault](https://learn.microsoft.com/azure/key-vault/key-vault-get-started/#add).\nIn this case, your certificate needs to be the Base64 encoding of the following\nJSON Object which is encoded in UTF-8: <br><br> {<br>\n"data":"<Base64-encoded-certificate>",<br>  "dataType":"pfx",<br>\n"password":"<pfx-file-password>"<br>} <br> To install certificates on a virtual\nmachine it is recommended to use the [Azure Key Vault virtual machine extension\nfor\nLinux](https://learn.microsoft.com/azure/virtual-machines/extensions/key-vault-linux)\nor the [Azure Key Vault virtual machine extension for\nWindows](https://learn.microsoft.com/azure/virtual-machines/extensions/key-vault-windows).',
  ).nullish(),
});

const WinRMConfiguration = z.looseObject({
  "listeners": z.array(WinRMListener).describe(
    "The list of Windows Remote Management listeners",
  ).nullish(),
});

const WindowsConfiguration = z.looseObject({
  "provisionVMAgent": z.boolean().describe(
    "Indicates whether virtual machine agent should be provisioned on the virtual\nmachine. When this property is not specified in the request body, it is set to\ntrue by default. This will ensure that VM Agent is installed on the VM so that\nextensions can be added to the VM later.",
  ).nullish(),
  "enableAutomaticUpdates": z.boolean().describe(
    "Indicates whether Automatic Updates is enabled for the Windows virtual machine.\nDefault value is true. For virtual machine scale sets, this property can be\nupdated and updates will take effect on OS reprovisioning.",
  ).nullish(),
  "timeZone": z.string().describe(
    'Specifies the time zone of the virtual machine. e.g. "Pacific Standard Time".\nPossible values can be\n[TimeZoneInfo.Id](https://learn.microsoft.com/dotnet/api/system.timezoneinfo.id?#System_TimeZoneInfo_Id)\nvalue from time zones returned by\n[TimeZoneInfo.GetSystemTimeZones](https://learn.microsoft.com/dotnet/api/system.timezoneinfo.getsystemtimezones).',
  ).nullish(),
  "additionalUnattendContent": z.array(AdditionalUnattendContent).describe(
    "Specifies additional base-64 encoded XML formatted information that can be\nincluded in the Unattend.xml file, which is used by Windows Setup.",
  ).nullish(),
  "patchSettings": PatchSettings.describe(
    "[Preview Feature] Specifies settings related to VM Guest Patching on Windows.",
  ).nullish(),
  "winRM": WinRMConfiguration.describe(
    "Specifies the Windows Remote Management listeners. This enables remote Windows\nPowerShell.",
  ).nullish(),
  "enableVMAgentPlatformUpdates": z.boolean().describe(
    "Indicates whether VMAgent Platform Updates is enabled for the Windows virtual\nmachine. Default value is false.",
  ).nullish(),
});

const SshPublicKey = z.looseObject({
  "path": z.string().describe(
    "Specifies the full path on the created VM where ssh public key is stored. If\nthe file already exists, the specified key is appended to the file. Example:\n/home/user/.ssh/authorized_keys",
  ).nullish(),
  "keyData": z.string().describe(
    "SSH public key certificate used to authenticate with the VM through ssh. The\nkey needs to be at least 2048-bit and in ssh-rsa format. For creating ssh keys,\nsee [Create SSH keys on Linux and Mac for Linux VMs in\nAzure]https://learn.microsoft.com/azure/virtual-machines/linux/create-ssh-keys-detailed).",
  ).nullish(),
});

const SshConfiguration = z.looseObject({
  "publicKeys": z.array(SshPublicKey).describe(
    "The list of SSH public keys used to authenticate with linux based VMs.",
  ).nullish(),
});

const LinuxVMGuestPatchAutomaticByPlatformSettings = z.looseObject({
  "rebootSetting": z.string().describe(
    "Specifies the reboot setting for all AutomaticByPlatform patch installation\noperations.",
  ).nullish(),
  "bypassPlatformSafetyChecksOnUserSchedule": z.boolean().describe(
    "Enables customer to schedule patching without accidental upgrades",
  ).nullish(),
});

const LinuxPatchSettings = z.looseObject({
  "patchMode": z.string().describe(
    "Specifies the mode of VM Guest Patching to IaaS virtual machine or virtual\nmachines associated to virtual machine scale set with OrchestrationMode as\nFlexible.<br /><br /> Possible values are:<br /><br /> **ImageDefault** - The\nvirtual machine's default patching configuration is used. <br /><br />\n**AutomaticByPlatform** - The virtual machine will be automatically updated by\nthe platform. The property provisionVMAgent must be true",
  ).nullish(),
  "assessmentMode": z.string().describe(
    "Specifies the mode of VM Guest Patch Assessment for the IaaS virtual\nmachine.<br /><br /> Possible values are:<br /><br /> **ImageDefault** - You\ncontrol the timing of patch assessments on a virtual machine. <br /><br />\n**AutomaticByPlatform** - The platform will trigger periodic patch assessments.\nThe property provisionVMAgent must be true.",
  ).nullish(),
  "automaticByPlatformSettings": LinuxVMGuestPatchAutomaticByPlatformSettings
    .describe(
      "Specifies additional settings for patch mode AutomaticByPlatform in VM Guest\nPatching on Linux.",
    ).nullish(),
});

const LinuxConfiguration = z.looseObject({
  "disablePasswordAuthentication": z.boolean().describe(
    "Specifies whether password authentication should be disabled.",
  ).nullish(),
  "ssh": SshConfiguration.describe(
    "Specifies the ssh key configuration for a Linux OS.",
  ).nullish(),
  "provisionVMAgent": z.boolean().describe(
    "Indicates whether virtual machine agent should be provisioned on the virtual\nmachine. When this property is not specified in the request body, default\nbehavior is to set it to true. This will ensure that VM Agent is installed on\nthe VM so that extensions can be added to the VM later.",
  ).nullish(),
  "patchSettings": LinuxPatchSettings.describe(
    "[Preview Feature] Specifies settings related to VM Guest Patching on Linux.",
  ).nullish(),
  "enableVMAgentPlatformUpdates": z.boolean().describe(
    "Indicates whether VMAgent Platform Updates is enabled for the Linux virtual\nmachine. Default value is false.",
  ).nullish(),
});

const SubResource = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
});

const VaultCertificate = z.looseObject({
  "certificateUrl": z.string().describe(
    'This is the URL of a certificate that has been uploaded to Key Vault as a\nsecret. For adding a secret to the Key Vault, see [Add a key or secret to the\nkey\nvault](https://learn.microsoft.com/azure/key-vault/key-vault-get-started/#add).\nIn this case, your certificate needs to be It is the Base64 encoding of the\nfollowing JSON Object which is encoded in UTF-8: <br><br> {<br>\n"data":"<Base64-encoded-certificate>",<br>  "dataType":"pfx",<br>\n"password":"<pfx-file-password>"<br>} <br> To install certificates on a virtual\nmachine it is recommended to use the [Azure Key Vault virtual machine extension\nfor\nLinux](https://learn.microsoft.com/azure/virtual-machines/extensions/key-vault-linux)\nor the [Azure Key Vault virtual machine extension for\nWindows](https://learn.microsoft.com/azure/virtual-machines/extensions/key-vault-windows).',
  ).nullish(),
  "certificateStore": z.string().describe(
    "For Windows VMs, specifies the certificate store on the Virtual Machine to\nwhich the certificate should be added. The specified certificate store is\nimplicitly in the LocalMachine account. For Linux VMs, the certificate file is\nplaced under the /var/lib/waagent directory, with the file name\n&lt;UppercaseThumbprint&gt;.crt for the X509 certificate file and\n&lt;UppercaseThumbprint&gt;.prv for private key. Both of these files are .pem\nformatted.",
  ).nullish(),
});

const VaultSecretGroup = z.looseObject({
  "sourceVault": SubResource.describe(
    "The relative URL of the Key Vault containing all of the certificates in\nVaultCertificates.",
  ).nullish(),
  "vaultCertificates": z.array(VaultCertificate).describe(
    "The list of key vault references in SourceVault which contain certificates.",
  ).nullish(),
});

const VirtualMachineScaleSetOSProfile = z.looseObject({
  "computerNamePrefix": z.string().describe(
    "Specifies the computer name prefix for all of the virtual machines in the scale\nset. Computer name prefixes must be 1 to 15 characters long.",
  ).nullish(),
  "adminUsername": z.string().describe(
    'Specifies the name of the administrator account. <br><br> **Windows-only\nrestriction:** Cannot end in "." <br><br> **Disallowed values:**\n"administrator", "admin", "user", "user1", "test", "user2", "test1", "user3",\n"admin1", "1", "123", "a", "actuser", "adm", "admin2", "aspnet", "backup",\n"console", "david", "guest", "john", "owner", "root", "server", "sql",\n"support", "support_388945a0", "sys", "test2", "test3", "user4", "user5".\n<br><br> **Minimum-length (Linux):** 1  character <br><br> **Max-length\n(Linux):** 64 characters <br><br> **Max-length (Windows):** 20 characters',
  ).nullish(),
  "adminPassword": z.string().meta({ sensitive: true }).describe(
    'Specifies the password of the administrator account. <br><br> **Minimum-length\n(Windows):** 8 characters <br><br> **Minimum-length (Linux):** 6 characters\n<br><br> **Max-length (Windows):** 123 characters <br><br> **Max-length\n(Linux):** 72 characters <br><br> **Complexity requirements:** 3 out of 4\nconditions below need to be fulfilled <br> Has lower characters <br>Has upper\ncharacters <br> Has a digit <br> Has a special character (Regex match [\\W_])\n<br><br> **Disallowed values:** "abc@123", "P@$$w0rd", "P@ssw0rd",\n"P@ssword123", "Pa$$word", "pass@word1", "Password!", "Password1",\n"Password22", "iloveyou!" <br><br> For resetting the password, see [How to\nreset the Remote Desktop service or its login password in a Windows\nVM](https://learn.microsoft.com/troubleshoot/azure/virtual-machines/reset-rdp)\n<br><br> For resetting root password, see [Manage users, SSH, and check or\nrepair disks on Azure Linux VMs using the VMAccess\nExtension](https://learn.microsoft.com/troubleshoot/azure/virtual-machines/troubleshoot-ssh-connection)',
  ).nullish(),
  "customData": z.string().meta({ sensitive: true }).describe(
    "Specifies a base-64 encoded string of custom data. The base-64 encoded string\nis decoded to a binary array that is saved as a file on the Virtual Machine.\nThe maximum length of the binary array is 65535 bytes. For using cloud-init for\nyour VM, see [Using cloud-init to customize a Linux VM during\ncreation](https://learn.microsoft.com/azure/virtual-machines/linux/using-cloud-init)",
  ).nullish(),
  "windowsConfiguration": WindowsConfiguration.describe(
    "Specifies Windows operating system settings on the virtual machine.",
  ).nullish(),
  "linuxConfiguration": LinuxConfiguration.describe(
    "Specifies the Linux operating system settings on the virtual machine. For a\nlist of supported Linux distributions, see [Linux on Azure-Endorsed\nDistributions](https://learn.microsoft.com/azure/virtual-machines/linux/endorsed-distros).",
  ).nullish(),
  "secrets": z.array(VaultSecretGroup).describe(
    "Specifies set of certificates that should be installed onto the virtual\nmachines in the scale set. To install certificates on a virtual machine it is\nrecommended to use the [Azure Key Vault virtual machine extension for\nLinux](https://learn.microsoft.com/azure/virtual-machines/extensions/key-vault-linux)\nor the [Azure Key Vault virtual machine extension for\nWindows](https://learn.microsoft.com/azure/virtual-machines/extensions/key-vault-windows).",
  ).nullish(),
  "allowExtensionOperations": z.boolean().describe(
    "Specifies whether extension operations should be allowed on the virtual machine\nscale set. This may only be set to False when no extensions are present on the\nvirtual machine scale set.",
  ).nullish(),
  "requireGuestProvisionSignal": z.boolean().describe(
    "Optional property which must either be set to True or omitted.",
  ).nullish(),
});

const ImageReference = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
  "publisher": z.string().describe("The image publisher.").nullish(),
  "offer": z.string().describe(
    "Specifies the offer of the platform image or marketplace image used to create\nthe virtual machine.",
  ).nullish(),
  "sku": z.string().describe("The image SKU.").nullish(),
  "version": z.string().describe(
    "Specifies the version of the platform image or marketplace image used to create\nthe virtual machine. The allowed formats are Major.Minor.Build or 'latest'.\nMajor, Minor, and Build are decimal numbers. Specify 'latest' to use the latest\nversion of an image available at deploy time. Even if you use 'latest', the VM\nimage will not automatically update after deploy time even if a new version\nbecomes available. Please do not use field 'version' for gallery image\ndeployment, gallery image should always use 'id' field for deployment, to use 'latest'\nversion of gallery image, just set\n'/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/images/{imageName}'\nin the 'id' field without version input.",
  ).nullish(),
  "exactVersion": z.string().describe(
    "Specifies in decimal numbers, the version of platform image or marketplace\nimage used to create the virtual machine. This readonly field differs from 'version',\nonly if the value specified in 'version' field is 'latest'.",
  ).nullish(),
  "sharedGalleryImageId": z.string().describe(
    "Specified the shared gallery image unique id for vm deployment. This can be\nfetched from shared gallery image GET call.",
  ).nullish(),
  "communityGalleryImageId": z.string().describe(
    "Specified the community gallery image unique id for vm deployment. This can be\nfetched from community gallery image GET call.",
  ).nullish(),
});

const DiffDiskSettings = z.looseObject({
  "option": z.string().describe(
    "Specifies the ephemeral disk settings for operating system disk.",
  ).nullish(),
  "placement": z.string().describe(
    "Specifies the ephemeral disk placement for operating system disk. Possible\nvalues are: **CacheDisk,** **ResourceDisk.** The defaulting behavior is:\n**CacheDisk** if one is configured for the VM size otherwise **ResourceDisk**\nis used. Refer to the VM size documentation for Windows VM at\nhttps://learn.microsoft.com/azure/virtual-machines/windows/sizes and Linux VM at\nhttps://learn.microsoft.com/azure/virtual-machines/linux/sizes to check which VM\nsizes exposes a cache disk.",
  ).nullish(),
});

const VirtualHardDisk = z.looseObject({
  "uri": z.string().describe("Specifies the virtual hard disk's uri.")
    .nullish(),
});

const DiskEncryptionSetParameters = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
});

const VMDiskSecurityProfile = z.looseObject({
  "securityEncryptionType": z.string().describe(
    "Specifies the EncryptionType of the managed disk. It is set to\nDiskWithVMGuestState for encryption of the managed disk along with VMGuestState\nblob, VMGuestStateOnly for encryption of just the VMGuestState blob, and\nNonPersistedTPM for not persisting firmware state in the VMGuestState blob..\n**Note:** It can be set for only Confidential VMs.",
  ).nullish(),
  "diskEncryptionSet": DiskEncryptionSetParameters.describe(
    "Specifies the customer managed disk encryption set resource id for the managed\ndisk that is used for Customer Managed Key encrypted ConfidentialVM OS Disk and\nVMGuest blob.",
  ).nullish(),
});

const VirtualMachineScaleSetManagedDiskParameters = z.looseObject({
  "storageAccountType": z.string().describe(
    "Specifies the storage account type for the managed disk. NOTE: UltraSSD_LRS can\nonly be used with data disks, it cannot be used with OS Disk.",
  ).nullish(),
  "diskEncryptionSet": DiskEncryptionSetParameters.describe(
    "Specifies the customer managed disk encryption set resource id for the managed\ndisk.",
  ).nullish(),
  "securityProfile": VMDiskSecurityProfile.describe(
    "Specifies the security profile for the managed disk.",
  ).nullish(),
});

const VirtualMachineScaleSetOSDisk = z.looseObject({
  "name": z.string().describe("The disk name.").nullish(),
  "caching": z.string().describe(
    "Specifies the caching requirements. Possible values are: **None,**\n**ReadOnly,** **ReadWrite.** The default values are: **None for Standard\nstorage. ReadOnly for Premium storage.**",
  ).nullish(),
  "writeAcceleratorEnabled": z.boolean().describe(
    "Specifies whether writeAccelerator should be enabled or disabled on the disk.",
  ).nullish(),
  "createOption": z.string().describe(
    "Specifies how the virtual machines in the scale set should be created. The only\nallowed value is: **FromImage.** This value is used when you are using an image\nto create the virtual machine. If you are using a platform image, you also use\nthe imageReference element described above. If you are using a marketplace\nimage, you  also use the plan element previously described.",
  ).nullish(),
  "diffDiskSettings": DiffDiskSettings.describe(
    "Specifies the ephemeral disk Settings for the operating system disk used by the\nvirtual machine scale set.",
  ).nullish(),
  "diskSizeGB": z.number().int().describe(
    "Specifies the size of an empty data disk in gigabytes. This element can be used\nto overwrite the size of the disk in a virtual machine image. The property 'diskSizeGB'\nis the number of bytes x 1024^3 for the disk and the value cannot\nbe larger than 1023.",
  ).nullish(),
  "osType": z.string().describe(
    "This property allows you to specify the type of the OS that is included in the\ndisk if creating a VM from user-image or a specialized VHD. Possible values\nare: **Windows,** **Linux.**",
  ).nullish(),
  "image": VirtualHardDisk.describe(
    "Specifies information about the unmanaged user image to base the scale set on.",
  ).nullish(),
  "vhdContainers": z.array(z.string()).describe(
    "Specifies the container urls that are used to store operating system disks for\nthe scale set.",
  ).nullish(),
  "managedDisk": VirtualMachineScaleSetManagedDiskParameters.describe(
    "The managed disk parameters.",
  ).nullish(),
  "deleteOption": z.string().describe(
    "Specifies whether OS Disk should be deleted or detached upon VMSS Flex deletion\n(This feature is available for VMSS with Flexible OrchestrationMode only).\n<br><br> Possible values: <br><br> **Delete** If this value is used, the OS\ndisk is deleted when VMSS Flex VM is deleted.<br><br> **Detach** If this value\nis used, the OS disk is retained after VMSS Flex VM is deleted. <br><br> The\ndefault value is set to **Delete**. For an Ephemeral OS Disk, the default value\nis set to **Delete**. User cannot change the delete option for Ephemeral OS\nDisk.",
  ).nullish(),
});

const VirtualMachineScaleSetDataDisk = z.looseObject({
  "name": z.string().describe("The disk name.").nullish(),
  "lun": z.number().int().describe(
    "Specifies the logical unit number of the data disk. This value is used to\nidentify data disks within the VM and therefore must be unique for each data\ndisk attached to a VM.",
  ).nullish(),
  "caching": z.string().describe(
    "Specifies the caching requirements. Possible values are: **None,**\n**ReadOnly,** **ReadWrite.** The default values are: **None for Standard\nstorage. ReadOnly for Premium storage.**",
  ).nullish(),
  "writeAcceleratorEnabled": z.boolean().describe(
    "Specifies whether writeAccelerator should be enabled or disabled on the disk.",
  ).nullish(),
  "createOption": z.string().describe("The create option.").nullish(),
  "diskSizeGB": z.number().int().describe(
    "Specifies the size of an empty data disk in gigabytes. This element can be used\nto overwrite the size of the disk in a virtual machine image. The property\ndiskSizeGB is the number of bytes x 1024^3 for the disk and the value cannot be\nlarger than 1023.",
  ).nullish(),
  "managedDisk": VirtualMachineScaleSetManagedDiskParameters.describe(
    "The managed disk parameters.",
  ).nullish(),
  "diskIOPSReadWrite": z.number().int().describe(
    "Specifies the Read-Write IOPS for the managed disk. Should be used only when\nStorageAccountType is UltraSSD_LRS. If not specified, a default value would be\nassigned based on diskSizeGB.",
  ).nullish(),
  "diskMBpsReadWrite": z.number().int().describe(
    "Specifies the bandwidth in MB per second for the managed disk. Should be used\nonly when StorageAccountType is UltraSSD_LRS. If not specified, a default value\nwould be assigned based on diskSizeGB.",
  ).nullish(),
  "deleteOption": z.string().describe(
    "Specifies whether data disk should be deleted or detached upon VMSS Flex\ndeletion (This feature is available for VMSS with Flexible OrchestrationMode\nonly).<br><br> Possible values: <br><br> **Delete** If this value is used, the\ndata disk is deleted when the VMSS Flex VM is deleted.<br><br> **Detach** If\nthis value is used, the data disk is retained after VMSS Flex VM is\ndeleted.<br><br> The default value is set to **Delete**.",
  ).nullish(),
});

const VirtualMachineScaleSetStorageProfile = z.looseObject({
  "imageReference": ImageReference.describe(
    "Specifies information about the image to use. You can specify information about\nplatform images, marketplace images, or virtual machine images. This element is\nrequired when you want to use a platform image, marketplace image, or virtual\nmachine image, but is not used in other creation operations.",
  ).nullish(),
  "osDisk": VirtualMachineScaleSetOSDisk.describe(
    "Specifies information about the operating system disk used by the virtual\nmachines in the scale set. For more information about disks, see [About disks\nand VHDs for Azure virtual\nmachines](https://learn.microsoft.com/azure/virtual-machines/managed-disks-overview).",
  ).nullish(),
  "dataDisks": z.array(VirtualMachineScaleSetDataDisk).describe(
    "Specifies the parameters that are used to add data disks to the virtual\nmachines in the scale set. For more information about disks, see [About disks\nand VHDs for Azure virtual\nmachines](https://learn.microsoft.com/azure/virtual-machines/managed-disks-overview).",
  ).nullish(),
  "diskControllerType": z.string().describe(
    "Specifies the disk controller type configured for the virtual machines in the scale set. Minimum api-version: 2022-08-01",
  ).nullish(),
});

const ApiEntityReference = z.looseObject({
  "id": z.string().describe(
    "The ARM resource id in the form of\n/subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/...",
  ).nullish(),
});

const VirtualMachineScaleSetNetworkConfigurationDnsSettings = z.looseObject({
  "dnsServers": z.array(z.string()).describe("List of DNS servers IP addresses")
    .nullish(),
});

const VirtualMachineScaleSetPublicIPAddressConfigurationDnsSettings = z
  .looseObject({
    "domainNameLabel": z.string().describe(
      "The Domain name label.The concatenation of the domain name label and vm index\nwill be the domain name labels of the PublicIPAddress resources that will be\ncreated",
    ).nullish(),
    "domainNameLabelScope": z.string().describe(
      "The Domain name label scope.The concatenation of the hashed domain name label\nthat generated according to the policy from domain name label scope and vm\nindex will be the domain name labels of the PublicIPAddress resources that will\nbe created",
    ).nullish(),
  });

const VirtualMachineScaleSetIpTag = z.looseObject({
  "ipTagType": z.string().describe("IP tag type. Example: FirstPartyUsage.")
    .nullish(),
  "tag": z.string().describe(
    "IP tag associated with the public IP. Example: SQL, Storage etc.",
  ).nullish(),
});

const VirtualMachineScaleSetPublicIPAddressConfigurationProperties = z
  .looseObject({
    "idleTimeoutInMinutes": z.number().int().describe(
      "The idle timeout of the public IP address.",
    ).nullish(),
    "dnsSettings": VirtualMachineScaleSetPublicIPAddressConfigurationDnsSettings
      .describe("The dns settings to be applied on the publicIP addresses .")
      .nullish(),
    "ipTags": z.array(VirtualMachineScaleSetIpTag).describe(
      "The list of IP tags associated with the public IP address.",
    ).nullish(),
    "publicIPPrefix": SubResource.describe(
      "The PublicIPPrefix from which to allocate publicIP addresses.",
    ).nullish(),
    "publicIPAddressVersion": z.string().describe(
      "Available from Api-Version 2019-07-01 onwards, it represents whether the\nspecific ipconfiguration is IPv4 or IPv6. Default is taken as IPv4. Possible\nvalues are: 'IPv4' and 'IPv6'.",
    ).nullish(),
    "deleteOption": z.string().describe(
      "Specify what happens to the public IP when the VM is deleted",
    ).nullish(),
  });

const PublicIPAddressSku = z.looseObject({
  "name": z.string().describe("Specify public IP sku name").nullish(),
  "tier": z.string().describe("Specify public IP sku tier").nullish(),
});

const VirtualMachineScaleSetPublicIPAddressConfiguration = z.looseObject({
  "name": z.string().describe("The publicIP address configuration name.")
    .nullish(),
  "properties": VirtualMachineScaleSetPublicIPAddressConfigurationProperties
    .describe(
      "Describes a virtual machines scale set IP Configuration's PublicIPAddress\nconfiguration",
    ).nullish(),
  "sku": PublicIPAddressSku.describe(
    "Describes the public IP Sku. It can only be set with OrchestrationMode as\nFlexible.",
  ).nullish(),
});

const VirtualMachineScaleSetIPConfigurationProperties = z.looseObject({
  "subnet": ApiEntityReference.describe(
    "Specifies the identifier of the subnet.",
  ).nullish(),
  "primary": z.boolean().describe(
    "Specifies the primary network interface in case the virtual machine has more\nthan 1 network interface.",
  ).nullish(),
  "publicIPAddressConfiguration":
    VirtualMachineScaleSetPublicIPAddressConfiguration.describe(
      "The publicIPAddressConfiguration.",
    ).nullish(),
  "privateIPAddressVersion": z.string().describe(
    "Available from Api-Version 2017-03-30 onwards, it represents whether the\nspecific ipconfiguration is IPv4 or IPv6. Default is taken as IPv4.  Possible\nvalues are: 'IPv4' and 'IPv6'.",
  ).nullish(),
  "applicationGatewayBackendAddressPools": z.array(SubResource).describe(
    "Specifies an array of references to backend address pools of application\ngateways. A scale set can reference backend address pools of multiple\napplication gateways. Multiple scale sets cannot use the same application\ngateway.",
  ).nullish(),
  "applicationSecurityGroups": z.array(SubResource).describe(
    "Specifies an array of references to application security group.",
  ).nullish(),
  "loadBalancerBackendAddressPools": z.array(SubResource).describe(
    "Specifies an array of references to backend address pools of load balancers. A\nscale set can reference backend address pools of one public and one internal\nload balancer. Multiple scale sets cannot use the same basic sku load balancer.",
  ).nullish(),
  "loadBalancerInboundNatPools": z.array(SubResource).describe(
    "Specifies an array of references to inbound Nat pools of the load balancers. A\nscale set can reference inbound nat pools of one public and one internal load\nbalancer. Multiple scale sets cannot use the same basic sku load balancer.",
  ).nullish(),
});

const VirtualMachineScaleSetIPConfiguration = z.looseObject({
  "name": z.string().describe("The IP configuration name.").nullish(),
  "properties": VirtualMachineScaleSetIPConfigurationProperties.describe(
    "Describes a virtual machine scale set network profile's IP configuration\nproperties.",
  ).nullish(),
});

const VirtualMachineScaleSetNetworkConfigurationProperties = z.looseObject({
  "primary": z.boolean().describe(
    "Specifies the primary network interface in case the virtual machine has more\nthan 1 network interface.",
  ).nullish(),
  "enableAcceleratedNetworking": z.boolean().describe(
    "Specifies whether the network interface is accelerated networking-enabled.",
  ).nullish(),
  "disableTcpStateTracking": z.boolean().describe(
    "Specifies whether the network interface is disabled for tcp state tracking.",
  ).nullish(),
  "enableFpga": z.boolean().describe(
    "Specifies whether the network interface is FPGA networking-enabled.",
  ).nullish(),
  "networkSecurityGroup": SubResource.describe("The network security group.")
    .nullish(),
  "dnsSettings": VirtualMachineScaleSetNetworkConfigurationDnsSettings.describe(
    "The dns settings to be applied on the network interfaces.",
  ).nullish(),
  "ipConfigurations": z.array(VirtualMachineScaleSetIPConfiguration).describe(
    "Specifies the IP configurations of the network interface.",
  ).nullish(),
  "enableIPForwarding": z.boolean().describe(
    "Whether IP forwarding enabled on this NIC.",
  ).nullish(),
  "deleteOption": z.string().describe(
    "Specify what happens to the network interface when the VM is deleted",
  ).nullish(),
  "auxiliaryMode": z.string().describe(
    "Specifies whether the Auxiliary mode is enabled for the Network Interface\nresource.",
  ).nullish(),
  "auxiliarySku": z.string().describe(
    "Specifies whether the Auxiliary sku is enabled for the Network Interface\nresource.",
  ).nullish(),
});

const VirtualMachineScaleSetNetworkConfiguration = z.looseObject({
  "name": z.string().describe("The network configuration name.").nullish(),
  "properties": VirtualMachineScaleSetNetworkConfigurationProperties.describe(
    "Describes a virtual machine scale set network profile's IP configuration.",
  ).nullish(),
});

const VirtualMachineScaleSetNetworkProfile = z.looseObject({
  "healthProbe": ApiEntityReference.describe(
    "A reference to a load balancer probe used to determine the health of an\ninstance in the virtual machine scale set. The reference will be in the form:\n'/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/loadBalancers/{loadBalancerName}/probes/{probeName}'.",
  ).nullish(),
  "networkInterfaceConfigurations": z.array(
    VirtualMachineScaleSetNetworkConfiguration,
  ).describe("The list of network configurations.").nullish(),
  "networkApiVersion": z.string().describe(
    "specifies the Microsoft.Network API version used when creating networking\nresources in the Network Interface Configurations for Virtual Machine Scale Set\nwith orchestration mode 'Flexible'",
  ).nullish(),
});

const UefiSettings = z.looseObject({
  "secureBootEnabled": z.boolean().describe(
    "Specifies whether secure boot should be enabled on the virtual machine. Minimum\napi-version: 2020-12-01.",
  ).nullish(),
  "vTpmEnabled": z.boolean().describe(
    "Specifies whether vTPM should be enabled on the virtual machine. Minimum\napi-version: 2020-12-01.",
  ).nullish(),
});

const EncryptionIdentity = z.looseObject({
  "userAssignedIdentityResourceId": z.string().describe(
    "Specifies ARM Resource ID of one of the user identities associated with the VM.",
  ).nullish(),
});

const ProxyAgentSettings = z.looseObject({
  "enabled": z.boolean().describe(
    "Specifies whether ProxyAgent feature should be enabled on the virtual machine\nor virtual machine scale set.",
  ).nullish(),
  "mode": z.string().describe(
    "Specifies the mode that ProxyAgent will execute on if the feature is enabled.\nProxyAgent will start to audit or monitor but not enforce access control over\nrequests to host endpoints in Audit mode, while in Enforce mode it will enforce\naccess control. The default value is Enforce mode.",
  ).nullish(),
  "keyIncarnationId": z.number().int().describe(
    "Increase the value of this property allows user to reset the key used for\nsecuring communication channel between guest and host.",
  ).nullish(),
});

const SecurityProfile = z.looseObject({
  "uefiSettings": UefiSettings.describe(
    "Specifies the security settings like secure boot and vTPM used while creating\nthe virtual machine. Minimum api-version: 2020-12-01.",
  ).nullish(),
  "encryptionAtHost": z.boolean().describe(
    "This property can be used by user in the request to enable or disable the Host\nEncryption for the virtual machine or virtual machine scale set. This will\nenable the encryption for all the disks including Resource/Temp disk at host\nitself. The default behavior is: The Encryption at host will be disabled unless\nthis property is set to true for the resource.",
  ).nullish(),
  "securityType": z.string().describe(
    "Specifies the SecurityType of the virtual machine. It has to be set to any\nspecified value to enable UefiSettings. The default behavior is: UefiSettings\nwill not be enabled unless this property is set.",
  ).nullish(),
  "encryptionIdentity": EncryptionIdentity.describe(
    "Specifies the Managed Identity used by ADE to get access token for keyvault\noperations.",
  ).nullish(),
  "proxyAgentSettings": ProxyAgentSettings.describe(
    "Specifies ProxyAgent settings while creating the virtual machine. Minimum\napi-version: 2023-09-01.",
  ).nullish(),
});

const BootDiagnostics = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether boot diagnostics should be enabled on the Virtual Machine.",
  ).nullish(),
  "storageUri": z.string().describe(
    "Uri of the storage account to use for placing the console output and\nscreenshot. If storageUri is not specified while enabling boot diagnostics,\nmanaged storage will be used.",
  ).nullish(),
});

const DiagnosticsProfile = z.looseObject({
  "bootDiagnostics": BootDiagnostics.describe(
    "Boot Diagnostics is a debugging feature which allows you to view Console Output\nand Screenshot to diagnose VM status. **NOTE**: If storageUri is being\nspecified then ensure that the storage account is in the same region and\nsubscription as the VM. You can easily view the output of your console log.\nAzure also enables you to see a screenshot of the VM from the hypervisor.",
  ).nullish(),
});

const KeyVaultSecretReference = z.looseObject({
  "secretUrl": z.string().describe(
    "The URL referencing a secret in a Key Vault.",
  ).nullish(),
  "sourceVault": SubResource.describe(
    "The relative URL of the Key Vault containing the secret.",
  ).nullish(),
});

const VirtualMachineScaleSetExtensionProperties = z.looseObject({
  "forceUpdateTag": z.string().describe(
    "If a value is provided and is different from the previous value, the extension\nhandler will be forced to update even if the extension configuration has not\nchanged.",
  ).nullish(),
  "publisher": z.string().describe(
    "The name of the extension handler publisher.",
  ).nullish(),
  "type": z.string().describe(
    'Specifies the type of the extension; an example is "CustomScriptExtension".',
  ).nullish(),
  "typeHandlerVersion": z.string().describe(
    "Specifies the version of the script handler.",
  ).nullish(),
  "autoUpgradeMinorVersion": z.boolean().describe(
    "Indicates whether the extension should use a newer minor version if one is\navailable at deployment time. Once deployed, however, the extension will not\nupgrade minor versions unless redeployed, even with this property set to true.",
  ).nullish(),
  "enableAutomaticUpgrade": z.boolean().describe(
    "Indicates whether the extension should be automatically upgraded by the\nplatform if there is a newer version of the extension available.",
  ).nullish(),
  "settings": z.record(z.string(), z.unknown().nullable()).describe(
    "Json formatted public settings for the extension.",
  ).nullish(),
  "protectedSettings": z.record(z.string(), z.unknown().nullable()).meta({
    sensitive: true,
  }).describe(
    "The extension can contain either protectedSettings or\nprotectedSettingsFromKeyVault or no protected settings at all.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state, which only appears in the response.",
  ).nullish(),
  "provisionAfterExtensions": z.array(z.string()).describe(
    "Collection of extension names after which this extension needs to be\nprovisioned.",
  ).nullish(),
  "suppressFailures": z.boolean().describe(
    "Indicates whether failures stemming from the extension will be suppressed\n(Operational failures such as not connecting to the VM will not be suppressed\nregardless of this value). The default is false.",
  ).nullish(),
  "protectedSettingsFromKeyVault": KeyVaultSecretReference.describe(
    "The extensions protected settings that are passed by reference, and consumed\nfrom key vault",
  ).nullish(),
});

const VirtualMachineScaleSetExtension = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
  "name": z.string().describe("The name of the extension.").nullish(),
  "type": z.string().describe("Resource type").nullish(),
  "properties": VirtualMachineScaleSetExtensionProperties.describe(
    "Describes the properties of a Virtual Machine Scale Set Extension.",
  ).nullish(),
});

const VirtualMachineScaleSetExtensionProfile = z.looseObject({
  "extensions": z.array(VirtualMachineScaleSetExtension).describe(
    "The virtual machine scale set child extension resources.",
  ).nullish(),
  "extensionsTimeBudget": z.string().describe(
    "Specifies the time alloted for all extensions to start. The time duration\nshould be between 15 minutes and 120 minutes (inclusive) and should be\nspecified in ISO 8601 format. The default value is 90 minutes (PT1H30M).\nMinimum api-version: 2020-06-01.",
  ).nullish(),
});

const TerminateNotificationProfile = z.looseObject({
  "notBeforeTimeout": z.string().describe(
    "Configurable length of time a Virtual Machine being deleted will have to\npotentially approve the Terminate Scheduled Event before the event is auto\napproved (timed out). The configuration must be specified in ISO 8601 format,\nthe default value is 5 minutes (PT5M)",
  ).nullish(),
  "enable": z.boolean().describe(
    "Specifies whether the Terminate Scheduled event is enabled or disabled.",
  ).nullish(),
});

const OSImageNotificationProfile = z.looseObject({
  "notBeforeTimeout": z.string().describe(
    "Length of time a Virtual Machine being reimaged or having its OS upgraded will\nhave to potentially approve the OS Image Scheduled Event before the event is\nauto approved (timed out). The configuration is specified in ISO 8601 format,\nand the value must not exceed 15 minutes (PT15M)",
  ).nullish(),
  "enable": z.boolean().describe(
    "Specifies whether the OS Image Scheduled event is enabled or disabled.",
  ).nullish(),
});

const ScheduledEventsProfile = z.looseObject({
  "terminateNotificationProfile": TerminateNotificationProfile.describe(
    "Specifies Terminate Scheduled Event related configurations.",
  ).nullish(),
  "osImageNotificationProfile": OSImageNotificationProfile.describe(
    "Specifies OS Image Scheduled Event related configurations.",
  ).nullish(),
});

const CapacityReservationProfile = z.looseObject({
  "capacityReservationGroup": SubResource.describe(
    "Specifies the capacity reservation group resource id that should be used for\nallocating the virtual machine or scaleset vm instances provided enough\ncapacity has been reserved. Please refer to https://aka.ms/CapacityReservation\nfor more details.",
  ).nullish(),
});

const VMGalleryApplication = z.looseObject({
  "tags": z.string().describe(
    "Optional, Specifies a passthrough value for more generic context.",
  ).nullish(),
  "order": z.number().int().describe(
    "Optional, Specifies the order in which the packages have to be installed",
  ).nullish(),
  "packageReferenceId": z.string().describe(
    "Specifies the GalleryApplicationVersion resource id on the form of\n/subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/applications/{application}/versions/{version}",
  ).nullish(),
  "configurationReference": z.string().describe(
    "Optional, Specifies the uri to an azure blob that will replace the default\nconfiguration for the package if provided",
  ).nullish(),
  "treatFailureAsDeploymentFailure": z.boolean().describe(
    "Optional, If true, any failure for any operation in the VmApplication will fail\nthe deployment",
  ).nullish(),
  "enableAutomaticUpgrade": z.boolean().describe(
    "If set to true, when a new Gallery Application version is available in PIR/SIG,\nit will be automatically updated for the VM/VMSS",
  ).nullish(),
});

const ApplicationProfile = z.looseObject({
  "galleryApplications": z.array(VMGalleryApplication).describe(
    "Specifies the gallery applications that should be made available to the VM/VMSS",
  ).nullish(),
});

const VMSizeProperties = z.looseObject({
  "vCPUsAvailable": z.number().int().describe(
    "Specifies the number of vCPUs available for the VM. When this property is not\nspecified in the request body the default behavior is to set it to the value of\nvCPUs available for that VM size exposed in api response of [List all available\nvirtual machine sizes in a\nregion](https://learn.microsoft.com/en-us/rest/api/compute/resource-skus/list).",
  ).nullish(),
  "vCPUsPerCore": z.number().int().describe(
    "Specifies the vCPU to physical core ratio. When this property is not specified\nin the request body the default behavior is set to the value of vCPUsPerCore\nfor the VM Size exposed in api response of [List all available virtual machine\nsizes in a\nregion](https://learn.microsoft.com/en-us/rest/api/compute/resource-skus/list).\n**Setting this property to 1 also means that hyper-threading is disabled.**",
  ).nullish(),
});

const VirtualMachineScaleSetHardwareProfile = z.looseObject({
  "vmSizeProperties": VMSizeProperties.describe(
    "Specifies the properties for customizing the size of the virtual machine.\nMinimum api-version: 2021-11-01. Please follow the instructions in [VM\nCustomization](https://aka.ms/vmcustomization) for more details.",
  ).nullish(),
});

const ServiceArtifactReference = z.looseObject({
  "id": z.string().describe(
    "The service artifact reference id in the form of\n/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Compute/galleries/{galleryName}/serviceArtifacts/{serviceArtifactName}/vmArtifactsProfiles/{vmArtifactsProfilesName}",
  ).nullish(),
});

const SecurityPostureReference = z.looseObject({
  "id": z.string().describe(
    "The security posture reference id in the form of\n/CommunityGalleries/{communityGalleryName}/securityPostures/{securityPostureName}/versions/{major.minor.patch}|{major.*}|latest",
  ).nullish(),
  "excludeExtensions": z.array(z.string()).describe(
    "List of virtual machine extension names to exclude when applying the security\nposture.",
  ).nullish(),
  "isOverridable": z.boolean().describe(
    "Whether the security posture can be overridden by the user.",
  ).nullish(),
});

const BaseVirtualMachineProfile = z.looseObject({
  "osProfile": VirtualMachineScaleSetOSProfile.describe(
    "Specifies the operating system settings for the virtual machines in the scale\nset.",
  ).nullish(),
  "storageProfile": VirtualMachineScaleSetStorageProfile.describe(
    "Specifies the storage settings for the virtual machine disks.",
  ).nullish(),
  "networkProfile": VirtualMachineScaleSetNetworkProfile.describe(
    "Specifies properties of the network interfaces of the virtual machines in the\nscale set.",
  ).nullish(),
  "securityProfile": SecurityProfile.describe(
    "Specifies the Security related profile settings for the virtual machines in the\nscale set.",
  ).nullish(),
  "diagnosticsProfile": DiagnosticsProfile.describe(
    "Specifies the boot diagnostic settings state.",
  ).nullish(),
  "extensionProfile": VirtualMachineScaleSetExtensionProfile.describe(
    "Specifies a collection of settings for extensions installed on virtual machines\nin the scale set.",
  ).nullish(),
  "licenseType": z.string().describe(
    "Specifies that the image or disk that is being used was licensed on-premises.\n<br><br> Possible values for Windows Server operating system are: <br><br>\nWindows_Client <br><br> Windows_Server <br><br> Possible values for Linux\nServer operating system are: <br><br> RHEL_BYOS (for RHEL) <br><br> SLES_BYOS\n(for SUSE) <br><br> For more information, see [Azure Hybrid Use Benefit for\nWindows\nServer](https://learn.microsoft.com/azure/virtual-machines/windows/hybrid-use-benefit-licensing)\n<br><br> [Azure Hybrid Use Benefit for Linux\nServer](https://learn.microsoft.com/azure/virtual-machines/linux/azure-hybrid-benefit-linux)\n<br><br> Minimum api-version: 2015-06-15",
  ).nullish(),
  "scheduledEventsProfile": ScheduledEventsProfile.describe(
    "Specifies Scheduled Event related configurations.",
  ).nullish(),
  "userData": z.string().describe(
    "UserData for the virtual machines in the scale set, which must be base-64\nencoded. Customer should not pass any secrets in here. Minimum api-version:\n2021-03-01.",
  ).nullish(),
  "capacityReservation": CapacityReservationProfile.describe(
    "Specifies the capacity reservation related details of a scale set. Minimum\napi-version: 2021-04-01.",
  ).nullish(),
  "applicationProfile": ApplicationProfile.describe(
    "Specifies the gallery applications that should be made available to the VM/VMSS",
  ).nullish(),
  "hardwareProfile": VirtualMachineScaleSetHardwareProfile.describe(
    "Specifies the hardware profile related details of a scale set. Minimum\napi-version: 2021-11-01.",
  ).nullish(),
  "serviceArtifactReference": ServiceArtifactReference.describe(
    "Specifies the service artifact reference id used to set same image version for\nall virtual machines in the scale set when using 'latest' image version.\nMinimum api-version: 2022-11-01",
  ).nullish(),
  "securityPostureReference": SecurityPostureReference.describe(
    "Specifies the security posture to be used for all virtual machines in the scale\nset. Minimum api-version: 2023-03-01",
  ).nullish(),
  "timeCreated": z.string().describe(
    'Specifies the time in which this VM profile for the Virtual Machine Scale Set\nwas created. Minimum API version for this property is 2023-09-01. This value\nwill be added to VMSS Flex VM tags when creating/updating the VMSS VM Profile\nwith minimum api-version 2023-09-01. Examples: "2024-07-01T00:00:01.1234567+00:00"',
  ).nullish(),
});

const LocationProfile = z.looseObject({
  "location": z.string().describe(
    "The ARM location name of the additional region. If LocationProfile is specified, then location is required.",
  ).nullish(),
  "virtualMachineProfileOverride": BaseVirtualMachineProfile.describe(
    "An override for computeProfile.baseVirtualMachineProfile specific to this region. \nThis override is merged with the base virtual machine profile to define the final virtual machine profile for the resources deployed in this location.",
  ).nullish(),
});

const AdditionalLocationsProfile = z.looseObject({
  "locationProfiles": z.array(LocationProfile).describe(
    "The list of location profiles.",
  ).nullish(),
});

const AdditionalCapabilities = z.looseObject({
  "ultraSSDEnabled": z.boolean().describe(
    "The flag that enables or disables a capability to have one or more managed data disks with UltraSSD_LRS storage account type on the VM or VMSS.\nManaged disks with storage account type UltraSSD_LRS can be added to a virtual machine or virtual machine scale set only if this property is enabled.",
  ).nullish(),
  "hibernationEnabled": z.boolean().describe(
    "The flag that enables or disables hibernation capability on the VM.",
  ).nullish(),
});

const ComputeProfile = z.looseObject({
  "baseVirtualMachineProfile": BaseVirtualMachineProfile.describe(
    'Base Virtual Machine Profile Properties to be specified according to "specification/compute/resource-manager/Microsoft.Compute/ComputeRP/stable/{computeApiVersion}/virtualMachineScaleSet.json#/definitions/VirtualMachineScaleSetVMProfile"',
  ).nullish(),
  "computeApiVersion": z.string().describe(
    "Specifies the Microsoft.Compute API version to use when creating underlying Virtual Machine scale sets and Virtual Machines.\nThe default value will be the latest supported computeApiVersion by Compute Fleet.",
  ).nullish(),
  "platformFaultDomainCount": z.number().int().describe(
    'Specifies the number of fault domains to use when creating the underlying VMSS.\nA fault domain is a logical group of hardware within an Azure datacenter.\nVMs in the same fault domain share a common power source and network switch.\nIf not specified, defaults to 1, which represents "Max Spreading" (using as many fault domains as possible).\nThis property cannot be updated.',
  ).nullish(),
  "additionalVirtualMachineCapabilities": AdditionalCapabilities.describe(
    "Specifies VMSS and VM API entity models support two additional capabilities as of today: ultraSSDEnabled and hibernationEnabled.\nultraSSDEnabled: Enables UltraSSD_LRS storage account type on the VMSS VMs.\nhibernationEnabled: Enables the hibernation capability on the VMSS VMs.\nDefault value is null if not specified. This property cannot be updated once set.",
  ).nullish(),
});

const ZonePreference = z.looseObject({
  "zone": z.string().describe("Name of the zone.").nullish(),
  "rank": z.number().int().describe(
    "The rank of the zone. This is used with 'Prioritized' ZoneDistributionStrategy.\nThe lower the number, the higher the priority, starting with 0.\n0 is the highest rank. If not specified, defaults to lowest rank.",
  ).nullish(),
});

const ZoneAllocationPolicy = z.looseObject({
  "distributionStrategy": z.string().describe(
    "Distribution strategy used for zone allocation policy.",
  ).nullish(),
  "zonePreferences": z.array(ZonePreference).describe(
    "Zone preferences, required when zone distribution strategy is Prioritized.",
  ).nullish(),
});

const FleetProperties = z.looseObject({
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Creating"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Migrating"),
  ]).describe("The status of the last operation.").nullish(),
  "spotPriorityProfile": SpotPriorityProfile.describe(
    "Configuration Options for Spot instances in Compute Fleet.",
  ).nullish(),
  "regularPriorityProfile": RegularPriorityProfile.describe(
    "Configuration Options for Regular instances in Compute Fleet.",
  ).nullish(),
  "vmSizesProfile": z.array(VmSizeProfile).describe(
    "List of VM sizes supported for Compute Fleet",
  ).nullish(),
  "vmAttributes": VMAttributes.describe("Attribute based Fleet.").nullish(),
  "additionalLocationsProfile": AdditionalLocationsProfile.describe(
    "Represents the configuration for additional locations where Fleet resources may be deployed.",
  ).nullish(),
  "computeProfile": ComputeProfile.describe(
    "Compute Profile to use for running user's workloads.",
  ).nullish(),
  "timeCreated": z.string().describe(
    "Specifies the time at which the Compute Fleet is created.",
  ).nullish(),
  "uniqueId": z.string().describe(
    "Specifies the ID which uniquely identifies a Compute Fleet.",
  ).nullish(),
  "mode": z.string().describe("Mode of the Fleet.").nullish(),
  "vmNamePrefix": z.string().describe(
    "VirtualMachine prefix to be used for the virtual machines launched by Fleet. Can be used only with Launch mode.",
  ).nullish(),
  "capacityType": z.string().describe(
    "Specifies capacity type for Fleet Regular and Spot priority profiles.\ncapacityType is an immutable property. Once set during Fleet creation, it cannot be updated.\nSpecifying different capacity type for Fleet Regular and Spot priority profiles is not allowed.",
  ).nullish(),
  "zoneAllocationPolicy": ZoneAllocationPolicy.describe(
    "Zone Allocation Policy for Fleet.",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ManagedServiceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of managed identity assigned to this resource.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const Plan = z.looseObject({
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

const Fleet = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Compute Fleet").nullish(),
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
  "properties": FleetProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "zones": z.array(z.string()).describe(
    "Zones in which the Compute Fleet is available",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
  "plan": Plan.describe("Details of the resource plan.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": FleetPropertiesCreate.nullish(),
  "zones": z.array(z.string()).nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
  "plan": PlanCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": ManagedServiceIdentityUpdateUpdate.nullish(),
  "plan": ResourcePlanUpdateUpdate.nullish(),
  "properties": FleetPropertiesUpdate.nullish(),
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
  "name": z.string().describe("Name of the fleet (path parameter fleetName).")
    .optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": FleetPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "zones": z.array(z.string()).describe(
    "Zones in which the Compute Fleet is available",
  ).nullish(),
  "identity": z.object({
    "type": z.string().describe(
      "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
    ).nullish(),
    "userAssignedIdentities": z.record(
      z.string(),
      UserAssignedIdentityInput.nullable().nullable(),
    ).describe("The identities assigned to this resource by the user.")
      .nullish(),
  }).describe("The managed service identities assigned to this resource.")
    .nullish(),
  "plan": z.object({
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
    "version": z.string().describe(
      "The version of the desired product/artifact.",
    ).nullish(),
  }).describe("Details of the resource plan.").nullish(),
});

/** Swamp extension model for Microsoft.AzureFleet/fleets. Registered at `@swamp/azure/azurefleet/fleet`. */
export const model = {
  type: "@swamp/azure/azurefleet/fleet",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.AzureFleet/fleets as last read from Azure",
      schema: Fleet,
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
      description: "A fleet found by list, named from its ARM ID",
      schema: Fleet,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the fleet, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Fleet",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the fleet is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a Fleet",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a Fleet",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List fleet resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
    "listVirtualMachineScaleSets": {
      description: "List VirtualMachineScaleSet resources by Fleet",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listVirtualMachineScaleSets"],
          "listVirtualMachineScaleSets",
          args,
          false,
        ),
    },
    "listVirtualMachines": {
      description: "List VirtualMachine resources of a Launch mode Fleet.",
      arguments: z.object({
        "$filter": z.string().describe(
          "Filter expression to filter the virtual machines.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skip token for pagination. Uses the token from a previous response to fetch the next page of results.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listVirtualMachines"],
          "listVirtualMachines",
          args,
          false,
        ),
    },
  },
};
