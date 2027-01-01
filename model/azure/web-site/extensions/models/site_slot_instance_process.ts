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

// Auto-generated extension model for @swamp/azure/web-site/site-slot-instance-process
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Web/sites/slots/instances/processes.
 *
 * Process Information.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  deleteResource,
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/instances/{instanceId}/processes/{processId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/instances/{instanceId}/processes/{processId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
  },
  "list:listInstanceProcessesSlot": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/instances/{instanceId}/processes",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
  },
  "getInstanceProcessDumpSlot": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/instances/{instanceId}/processes/{processId}/dump",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
  },
  "listInstanceProcessThreadsSlot": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/instances/{instanceId}/processes/{processId}/threads",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Web",
    "resourceType": "sites/slots/instances/processes",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/instances/{instanceId}/processes/{processId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "siteName",
      "slot": "slot",
      "instanceId": "instanceId",
      "processId": "name",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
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

const ProcessThreadInfoProperties = z.looseObject({
  "identifier": z.number().int().describe("Site extension ID.").nullish(),
  "href": z.string().describe("HRef URI.").nullish(),
  "process": z.string().describe("Process URI.").nullish(),
  "start_address": z.string().describe("Start address.").nullish(),
  "current_priority": z.number().int().describe("Current thread priority.")
    .nullish(),
  "priority_level": z.string().describe("Thread priority level.").nullish(),
  "base_priority": z.number().int().describe("Base priority.").nullish(),
  "start_time": z.string().describe("Start time.").nullish(),
  "total_processor_time": z.string().describe("Total processor time.")
    .nullish(),
  "user_processor_time": z.string().describe("User processor time.").nullish(),
  "state": z.string().describe("Thread state.").nullish(),
  "wait_reason": z.string().describe("Wait reason.").nullish(),
});

const ProcessThreadInfo = z.looseObject({
  "id": z.string().describe("Resource Id.").nullish(),
  "name": z.string().describe("Resource Name.").nullish(),
  "kind": z.string().describe("Kind of resource.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": ProcessThreadInfoProperties.describe(
    "ProcessThreadInfo resource specific properties",
  ).nullish(),
});

const ProcessModuleInfoProperties = z.looseObject({
  "base_address": z.string().describe(
    "Base address. Used as module identifier in ARM resource URI.",
  ).nullish(),
  "file_name": z.string().describe("File name.").nullish(),
  "href": z.string().describe("HRef URI.").nullish(),
  "file_path": z.string().describe("File path.").nullish(),
  "module_memory_size": z.number().int().describe("Module memory size.")
    .nullish(),
  "file_version": z.string().describe("File version.").nullish(),
  "file_description": z.string().describe("File description.").nullish(),
  "product": z.string().describe("Product name.").nullish(),
  "product_version": z.string().describe("Product version.").nullish(),
  "is_debug": z.boolean().describe("Is debug?").nullish(),
  "language": z.string().describe("Module language (locale).").nullish(),
});

const ProcessModuleInfo = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Module base address.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ProcessModuleInfoProperties.describe(
    "ProcessModuleInfo resource specific properties",
  ).nullish(),
  "kind": z.string().describe("Kind of resource.").nullish(),
});

const ProcessInfoProperties = z.looseObject({
  "identifier": z.number().int().describe("ARM Identifier for deployment.")
    .nullish(),
  "deployment_name": z.string().describe("Deployment name.").nullish(),
  "href": z.string().describe("HRef URI.").nullish(),
  "minidump": z.string().describe("Minidump URI.").nullish(),
  "is_profile_running": z.boolean().describe("Is profile running?").nullish(),
  "is_iis_profile_running": z.boolean().describe("Is the IIS Profile running?")
    .nullish(),
  "iis_profile_timeout_in_seconds": z.number().describe(
    "IIS Profile timeout (seconds).",
  ).nullish(),
  "parent": z.string().describe("Parent process.").nullish(),
  "children": z.array(z.string()).describe("Child process list.").nullish(),
  "threads": z.array(ProcessThreadInfo).describe("Thread list.").nullish(),
  "open_file_handles": z.array(z.string()).describe("List of open files.")
    .nullish(),
  "modules": z.array(ProcessModuleInfo).describe("List of modules.").nullish(),
  "file_name": z.string().describe("File name of this process.").nullish(),
  "command_line": z.string().describe("Command line.").nullish(),
  "user_name": z.string().describe("User name.").nullish(),
  "handle_count": z.number().int().describe("Handle count.").nullish(),
  "module_count": z.number().int().describe("Module count.").nullish(),
  "thread_count": z.number().int().describe("Thread count.").nullish(),
  "start_time": z.string().describe("Start time.").nullish(),
  "total_cpu_time": z.string().describe("Total CPU time.").nullish(),
  "user_cpu_time": z.string().describe("User CPU time.").nullish(),
  "privileged_cpu_time": z.string().describe("Privileged CPU time.").nullish(),
  "working_set": z.number().int().describe("Working set.").nullish(),
  "peak_working_set": z.number().int().describe("Peak working set.").nullish(),
  "private_memory": z.number().int().describe("Private memory size.").nullish(),
  "virtual_memory": z.number().int().describe("Virtual memory size.").nullish(),
  "peak_virtual_memory": z.number().int().describe("Peak virtual memory usage.")
    .nullish(),
  "paged_system_memory": z.number().int().describe("Paged system memory.")
    .nullish(),
  "non_paged_system_memory": z.number().int().describe(
    "Non-paged system memory.",
  ).nullish(),
  "paged_memory": z.number().int().describe("Paged memory.").nullish(),
  "peak_paged_memory": z.number().int().describe("Peak paged memory.")
    .nullish(),
  "time_stamp": z.string().describe("Time stamp.").nullish(),
  "environment_variables": z.record(z.string(), z.string().nullable()).describe(
    "List of environment variables.",
  ).nullish(),
  "is_scm_site": z.boolean().describe("Is this the SCM site?").nullish(),
  "is_webjob": z.boolean().describe("Is this a Web Job?").nullish(),
  "description": z.string().describe("Description of process.").nullish(),
});

const ProcessInfo = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("PID.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ProcessInfoProperties.describe(
    "ProcessInfo resource specific properties",
  ).nullish(),
  "kind": z.string().describe("Kind of resource.").nullish(),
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
  "siteName": z.string().describe("Path parameter name.").optional(),
  "slot": z.string().describe("Path parameter slot.").optional(),
  "instanceId": z.string().describe("Path parameter instanceId.").optional(),
  "name": z.string().describe(
    "Name of the site-slot-instance-process (path parameter processId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Web/sites/slots/instances/processes. Registered at `@swamp/azure/web-site/site-slot-instance-process`. */
export const model = {
  type: "@swamp/azure/web-site/site-slot-instance-process",
  version: "2027.01.01.1",
  upgrades: [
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
        "Microsoft.Web/sites/slots/instances/processes as last read from Azure",
      schema: ProcessInfo,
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
        "A site-slot-instance-process found by list, named from its ARM ID",
      schema: ProcessInfo,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Description for Get process information by its ID for a specific scaled-out instance in a web site.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the site-slot-instance-process is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Description for Terminate a process by its ID for a web site, or a deployment slot, or specific scaled-out instance in a web site.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List site-slot-instance-process resources; each is stored as an item named from its ARM ID. Operations: listInstanceProcessesSlot.",
      arguments: z.object({
        listOperation: z.enum(["listInstanceProcessesSlot"]).default(
          "listInstanceProcessesSlot",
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
    "getInstanceProcessDumpSlot": {
      description:
        "Description for Get a memory dump of a process by its ID for a specific scaled-out instance in a web site.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getInstanceProcessDumpSlot"],
          "getInstanceProcessDumpSlot",
          args,
          false,
        ),
    },
    "listInstanceProcessThreadsSlot": {
      description:
        "Description for List the threads in a process by its ID for a specific scaled-out instance in a web site.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listInstanceProcessThreadsSlot"],
          "listInstanceProcessThreadsSlot",
          args,
          false,
        ),
    },
  },
};
