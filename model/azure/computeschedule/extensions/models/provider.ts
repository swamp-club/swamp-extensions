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

// Auto-generated extension model for @swamp/azure/computeschedule/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ComputeSchedule operations with no resource
 * behind them: name checks, a location's capabilities and usages, queries.
 *
 * Methods only: each calls one operation and stores its response as
 * provider-<method>, one version per run. The API version is chosen at run
 * time from the provider registration.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "listOccurrenceByVms": {
    "verb": "GET",
    "path":
      "/{resourceUri}/providers/Microsoft.ComputeSchedule/associatedOccurrences",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-15-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-05-01",
      "2025-04-15-preview",
    ],
    "pathArgs": {
      "resourceUri": "resourceUri",
    },
  },
  "listByVms": {
    "verb": "GET",
    "path":
      "/{resourceUri}/providers/Microsoft.ComputeSchedule/associatedScheduledActions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-15-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-05-01",
      "2025-04-15-preview",
    ],
    "pathArgs": {
      "resourceUri": "resourceUri",
    },
  },
  "virtualMachinesCancelOperations": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ComputeSchedule/locations/{locationparameter}/virtualMachinesCancelOperations",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "operationIds",
        "wire": "operationIds",
      },
      {
        "arg": "correlationid",
        "wire": "correlationid",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-15-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-05-01",
      "2025-04-15-preview",
      "2024-10-01",
      "2024-08-15-preview",
      "2024-06-01-preview",
    ],
    "pathArgs": {
      "locationparameter": "locationparameter",
    },
  },
  "virtualMachinesExecuteCreate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ComputeSchedule/locations/{locationparameter}/virtualMachinesExecuteCreate",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceConfigParameters",
        "wire": "resourceConfigParameters",
      },
      {
        "arg": "executionParameters",
        "wire": "executionParameters",
      },
      {
        "arg": "correlationid",
        "wire": "correlationid",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-15-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-05-01",
      "2025-04-15-preview",
    ],
    "pathArgs": {
      "locationparameter": "locationparameter",
    },
  },
  "virtualMachinesExecuteCreateFlex": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ComputeSchedule/locations/{locationparameter}/virtualMachinesExecuteCreateFlex",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceConfigParameters",
        "wire": "resourceConfigParameters",
      },
      {
        "arg": "executionParameters",
        "wire": "executionParameters",
      },
      {
        "arg": "correlationid",
        "wire": "correlationid",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-15-preview",
      "2026-03-01-preview",
    ],
    "pathArgs": {
      "locationparameter": "locationparameter",
    },
  },
  "virtualMachinesExecuteDeallocate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ComputeSchedule/locations/{locationparameter}/virtualMachinesExecuteDeallocate",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "executionParameters",
        "wire": "executionParameters",
      },
      {
        "arg": "resources",
        "wire": "resources",
      },
      {
        "arg": "correlationid",
        "wire": "correlationid",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-15-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-05-01",
      "2025-04-15-preview",
      "2024-10-01",
      "2024-08-15-preview",
      "2024-06-01-preview",
    ],
    "pathArgs": {
      "locationparameter": "locationparameter",
    },
  },
  "virtualMachinesExecuteDelete": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ComputeSchedule/locations/{locationparameter}/virtualMachinesExecuteDelete",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "executionParameters",
        "wire": "executionParameters",
      },
      {
        "arg": "resources",
        "wire": "resources",
      },
      {
        "arg": "correlationid",
        "wire": "correlationid",
      },
      {
        "arg": "forceDeletion",
        "wire": "forceDeletion",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-15-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-05-01",
      "2025-04-15-preview",
    ],
    "pathArgs": {
      "locationparameter": "locationparameter",
    },
  },
  "virtualMachinesExecuteHibernate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ComputeSchedule/locations/{locationparameter}/virtualMachinesExecuteHibernate",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "executionParameters",
        "wire": "executionParameters",
      },
      {
        "arg": "resources",
        "wire": "resources",
      },
      {
        "arg": "correlationid",
        "wire": "correlationid",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-15-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-05-01",
      "2025-04-15-preview",
      "2024-10-01",
      "2024-08-15-preview",
      "2024-06-01-preview",
    ],
    "pathArgs": {
      "locationparameter": "locationparameter",
    },
  },
  "virtualMachinesExecuteStart": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ComputeSchedule/locations/{locationparameter}/virtualMachinesExecuteStart",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "executionParameters",
        "wire": "executionParameters",
      },
      {
        "arg": "resources",
        "wire": "resources",
      },
      {
        "arg": "correlationid",
        "wire": "correlationid",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-15-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-05-01",
      "2025-04-15-preview",
      "2024-10-01",
      "2024-08-15-preview",
      "2024-06-01-preview",
    ],
    "pathArgs": {
      "locationparameter": "locationparameter",
    },
  },
  "virtualMachinesGetOperationErrors": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ComputeSchedule/locations/{locationparameter}/virtualMachinesGetOperationErrors",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "operationIds",
        "wire": "operationIds",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-15-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-05-01",
      "2025-04-15-preview",
      "2024-10-01",
      "2024-08-15-preview",
    ],
    "pathArgs": {
      "locationparameter": "locationparameter",
    },
  },
  "virtualMachinesSubmitDeallocate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ComputeSchedule/locations/{locationparameter}/virtualMachinesSubmitDeallocate",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "schedule",
        "wire": "schedule",
      },
      {
        "arg": "executionParameters",
        "wire": "executionParameters",
      },
      {
        "arg": "resources",
        "wire": "resources",
      },
      {
        "arg": "correlationid",
        "wire": "correlationid",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-15-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-05-01",
      "2025-04-15-preview",
      "2024-10-01",
      "2024-08-15-preview",
      "2024-06-01-preview",
    ],
    "pathArgs": {
      "locationparameter": "locationparameter",
    },
  },
  "virtualMachinesSubmitHibernate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ComputeSchedule/locations/{locationparameter}/virtualMachinesSubmitHibernate",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "schedule",
        "wire": "schedule",
      },
      {
        "arg": "executionParameters",
        "wire": "executionParameters",
      },
      {
        "arg": "resources",
        "wire": "resources",
      },
      {
        "arg": "correlationid",
        "wire": "correlationid",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-15-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-05-01",
      "2025-04-15-preview",
      "2024-10-01",
      "2024-08-15-preview",
      "2024-06-01-preview",
    ],
    "pathArgs": {
      "locationparameter": "locationparameter",
    },
  },
  "virtualMachinesSubmitStart": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ComputeSchedule/locations/{locationparameter}/virtualMachinesSubmitStart",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "schedule",
        "wire": "schedule",
      },
      {
        "arg": "executionParameters",
        "wire": "executionParameters",
      },
      {
        "arg": "resources",
        "wire": "resources",
      },
      {
        "arg": "correlationid",
        "wire": "correlationid",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-15-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-05-01",
      "2025-04-15-preview",
      "2024-10-01",
      "2024-08-15-preview",
      "2024-06-01-preview",
    ],
    "pathArgs": {
      "locationparameter": "locationparameter",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "listOccurrenceByVms": {
    "provider": "Microsoft.ComputeSchedule",
    "resourceType": "associatedOccurrences",
    "instancePath": "/providers/Microsoft.ComputeSchedule/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-15-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-05-01",
      "2025-04-15-preview",
    ],
    "fieldVersions": [],
  },
  "listByVms": {
    "provider": "Microsoft.ComputeSchedule",
    "resourceType": "associatedScheduledActions",
    "instancePath": "/providers/Microsoft.ComputeSchedule/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-15-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-05-01",
      "2025-04-15-preview",
    ],
    "fieldVersions": [],
  },
  "virtualMachinesCancelOperations": {
    "provider": "Microsoft.ComputeSchedule",
    "resourceType": "locations/virtualMachinesCancelOperations",
    "instancePath": "/providers/Microsoft.ComputeSchedule/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-15-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-05-01",
      "2025-04-15-preview",
      "2024-10-01",
      "2024-08-15-preview",
      "2024-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "virtualMachinesExecuteCreate": {
    "provider": "Microsoft.ComputeSchedule",
    "resourceType": "locations/virtualMachinesExecuteCreate",
    "instancePath": "/providers/Microsoft.ComputeSchedule/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-15-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-05-01",
      "2025-04-15-preview",
    ],
    "fieldVersions": [],
  },
  "virtualMachinesExecuteCreateFlex": {
    "provider": "Microsoft.ComputeSchedule",
    "resourceType": "locations/virtualMachinesExecuteCreateFlex",
    "instancePath": "/providers/Microsoft.ComputeSchedule/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-15-preview",
      "2026-03-01-preview",
    ],
    "fieldVersions": [],
  },
  "virtualMachinesExecuteDeallocate": {
    "provider": "Microsoft.ComputeSchedule",
    "resourceType": "locations/virtualMachinesExecuteDeallocate",
    "instancePath": "/providers/Microsoft.ComputeSchedule/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-15-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-05-01",
      "2025-04-15-preview",
      "2024-10-01",
      "2024-08-15-preview",
      "2024-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "virtualMachinesExecuteDelete": {
    "provider": "Microsoft.ComputeSchedule",
    "resourceType": "locations/virtualMachinesExecuteDelete",
    "instancePath": "/providers/Microsoft.ComputeSchedule/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-15-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-05-01",
      "2025-04-15-preview",
    ],
    "fieldVersions": [],
  },
  "virtualMachinesExecuteHibernate": {
    "provider": "Microsoft.ComputeSchedule",
    "resourceType": "locations/virtualMachinesExecuteHibernate",
    "instancePath": "/providers/Microsoft.ComputeSchedule/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-15-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-05-01",
      "2025-04-15-preview",
      "2024-10-01",
      "2024-08-15-preview",
      "2024-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "virtualMachinesExecuteStart": {
    "provider": "Microsoft.ComputeSchedule",
    "resourceType": "locations/virtualMachinesExecuteStart",
    "instancePath": "/providers/Microsoft.ComputeSchedule/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-15-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-05-01",
      "2025-04-15-preview",
      "2024-10-01",
      "2024-08-15-preview",
      "2024-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "virtualMachinesGetOperationErrors": {
    "provider": "Microsoft.ComputeSchedule",
    "resourceType": "locations/virtualMachinesGetOperationErrors",
    "instancePath": "/providers/Microsoft.ComputeSchedule/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-15-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-05-01",
      "2025-04-15-preview",
      "2024-10-01",
      "2024-08-15-preview",
    ],
    "fieldVersions": [],
  },
  "virtualMachinesSubmitDeallocate": {
    "provider": "Microsoft.ComputeSchedule",
    "resourceType": "locations/virtualMachinesSubmitDeallocate",
    "instancePath": "/providers/Microsoft.ComputeSchedule/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-15-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-05-01",
      "2025-04-15-preview",
      "2024-10-01",
      "2024-08-15-preview",
      "2024-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "virtualMachinesSubmitHibernate": {
    "provider": "Microsoft.ComputeSchedule",
    "resourceType": "locations/virtualMachinesSubmitHibernate",
    "instancePath": "/providers/Microsoft.ComputeSchedule/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-15-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-05-01",
      "2025-04-15-preview",
      "2024-10-01",
      "2024-08-15-preview",
      "2024-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "virtualMachinesSubmitStart": {
    "provider": "Microsoft.ComputeSchedule",
    "resourceType": "locations/virtualMachinesSubmitStart",
    "instancePath": "/providers/Microsoft.ComputeSchedule/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-15-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-05-01",
      "2025-04-15-preview",
      "2024-10-01",
      "2024-08-15-preview",
      "2024-06-01-preview",
    ],
    "fieldVersions": [],
  },
};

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

const UserAssignedIdentitiesValueInput = z.object({});

const VirtualMachineIdentityInput = z.object({
  "type": z.enum([
    "SystemAssigned",
    "UserAssigned",
    "SystemAssigned, UserAssigned",
    "None",
  ]).describe(
    "The type of identity used for the virtual machine. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user assigned identities. The type 'None' will remove any identities from the virtual machine.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentitiesValueInput.nullable(),
  ).describe(
    "The list of user identities associated with the Virtual Machine. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location."),
  "type": z.string().describe(
    "The type of the extended location. Known values: EdgeZone, CustomLocation.",
  ),
});

const PlacementInput = z.object({
  "zonePlacementPolicy": z.string().describe(
    "Specifies the policy for resource's placement in availability zone. Possible values are: **Any** (used for Virtual Machines), **Auto** (used for Virtual Machine Scale Sets) - An availability zone will be automatically picked by system as part of resource creation. Known values: Any, Auto.",
  ).nullish(),
  "includeZones": z.array(z.string()).describe(
    "This property supplements the 'zonePlacementPolicy' property. If 'zonePlacementPolicy' is set to 'Any'/'Auto', availability zone selected by the system must be present in the list of availability zones passed with 'includeZones'. If 'includeZones' is not provided, all availability zones in region will be considered for selection.",
  ).nullish(),
  "excludeZones": z.array(z.string()).describe(
    "This property supplements the 'zonePlacementPolicy' property. If 'zonePlacementPolicy' is set to 'Any'/'Auto', availability zone selected by the system must not be present in the list of availability zones passed with 'excludeZones'. If 'excludeZones' is not provided, all availability zones in region will be considered for selection.",
  ).nullish(),
});

const UserInitiatedRedeployInput = z.object({
  "automaticallyApprove": z.boolean().describe(
    "Specifies Redeploy Scheduled Event related configurations.",
  ).nullish(),
});

const UserInitiatedRebootInput = z.object({
  "automaticallyApprove": z.boolean().describe(
    "Specifies Reboot Scheduled Event related configurations.",
  ).nullish(),
});

const EventGridAndResourceGraphInput = z.object({
  "enable": z.boolean().describe(
    "Specifies if event grid and resource graph is enabled for Scheduled event related configurations.",
  ).nullish(),
  "scheduledEventsApiVersion": z.string().describe(
    "Specifies the api-version to determine which Scheduled Events configuration schema version will be delivered.",
  ).nullish(),
});

const ScheduledEventsAdditionalPublishingTargetsInput = z.object({
  "eventGridAndResourceGraph": EventGridAndResourceGraphInput.describe(
    "The configuration parameters used while creating eventGridAndResourceGraph Scheduled Event setting.",
  ).nullish(),
});

const AllInstancesDownInput = z.object({
  "automaticallyApprove": z.boolean().describe(
    "Specifies if Scheduled Events should be auto-approved when all instances are down. Its default value is true.",
  ).nullish(),
});

const ScheduledEventsPolicyInput = z.object({
  "userInitiatedRedeploy": UserInitiatedRedeployInput.describe(
    "The configuration parameters used while creating userInitiatedRedeploy scheduled event setting creation.",
  ).nullish(),
  "userInitiatedReboot": UserInitiatedRebootInput.describe(
    "The configuration parameters used while creating userInitiatedReboot scheduled event setting creation.",
  ).nullish(),
  "scheduledEventsAdditionalPublishingTargets":
    ScheduledEventsAdditionalPublishingTargetsInput.describe(
      "The configuration parameters used while publishing scheduledEventsAdditionalPublishingTargets.",
    ).nullish(),
  "allInstancesDown": AllInstancesDownInput.describe(
    "The configuration parameters used while creating AllInstancesDown scheduled event setting creation.",
  ).nullish(),
});

const ImageReferenceInput = z.object({
  "id": z.string().describe("The ID of the sub-resource.").nullish(),
  "publisher": z.string().describe("The image publisher.").nullish(),
  "offer": z.string().describe(
    "Specifies the offer of the platform image or marketplace image used to create the virtual machine.",
  ).nullish(),
  "sku": z.string().describe("The image SKU.").nullish(),
  "version": z.string().describe(
    "Specifies the version of the platform image or marketplace image used to create the virtual machine. The allowed formats are Major.Minor.Build or 'latest'. Major, Minor, and Build are decimal numbers. Specify 'latest' to use the latest version of an image available at deploy time. Even if you use 'latest', the VM image will not automatically update after deploy time even if a new version becomes available. Please do not use field 'version' for gallery image deployment, gallery image should always use 'id' field for deployment, to use 'latest' version of gallery image, just set '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/images/{imageName}' in the 'id' field without version input.",
  ).nullish(),
  "sharedGalleryImageId": z.string().describe(
    "Specified the shared gallery image unique id for vm deployment. This can be fetched from shared gallery image GET call.",
  ).nullish(),
  "communityGalleryImageId": z.string().describe(
    "Specified the community gallery image unique id for vm deployment. This can be fetched from community gallery image GET call.",
  ).nullish(),
});

const SubResourceInput = z.object({
  "id": z.string().describe("The ID of the sub-resource.").nullish(),
});

const KeyVaultSecretReferenceInput = z.object({
  "secretUrl": z.string().describe(
    "The URL referencing a secret in a Key Vault.",
  ),
  "sourceVault": SubResourceInput.describe(
    "The relative URL of the Key Vault containing the secret.",
  ),
});

const KeyVaultKeyReferenceInput = z.object({
  "keyUrl": z.string().describe(
    "The URL referencing a key encryption key in Key Vault.",
  ),
  "sourceVault": SubResourceInput.describe(
    "The relative URL of the Key Vault containing the key.",
  ),
});

const DiskEncryptionSettingsInput = z.object({
  "diskEncryptionKey": KeyVaultSecretReferenceInput.describe(
    "Specifies the location of the disk encryption key, which is a Key Vault Secret.",
  ).nullish(),
  "keyEncryptionKey": KeyVaultKeyReferenceInput.describe(
    "Specifies the location of the key encryption key in Key Vault.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "Specifies whether disk encryption should be enabled on the virtual machine.",
  ).nullish(),
});

const VirtualHardDiskInput = z.object({
  "uri": z.string().describe("Specifies the virtual hard disk's uri.")
    .nullish(),
});

const DiffDiskSettingsInput = z.object({
  "option": z.string().describe(
    "Specifies the ephemeral disk settings for operating system disk. Known values: Local.",
  ).nullish(),
  "placement": z.string().describe(
    "Specifies the ephemeral disk placement for operating system disk. Possible values are: CacheDisk, ResourceDisk, NvmeDisk. The defaulting behavior is: CacheDisk if one is configured for the VM size otherwise ResourceDisk or NvmeDisk is used. Minimum api-version for NvmeDisk: 2024-03-01. Known values: CacheDisk, ResourceDisk, NvmeDisk.",
  ).nullish(),
});

const DiskEncryptionSetParametersInput = z.object({
  "id": z.string().describe("The ID of the sub-resource.").nullish(),
});

const VMDiskSecurityProfileInput = z.object({
  "securityEncryptionType": z.string().describe(
    "Specifies the EncryptionType of the managed disk. It is set to DiskWithVMGuestState for encryption of the managed disk along with VMGuestState blob, VMGuestStateOnly for encryption of just the VMGuestState blob, and NonPersistedTPM for not persisting firmware state in the VMGuestState blob.. **Note:** It can be set for only Confidential VMs. Known values: VMGuestStateOnly, DiskWithVMGuestState, NonPersistedTPM.",
  ).nullish(),
  "diskEncryptionSet": DiskEncryptionSetParametersInput.describe(
    "Specifies the customer managed disk encryption set resource id for the managed disk that is used for Customer Managed Key encrypted ConfidentialVM OS Disk and VMGuest blob.",
  ).nullish(),
});

const ManagedDiskParametersInput = z.object({
  "id": z.string().describe("The ID of the sub-resource.").nullish(),
  "storageAccountType": z.string().describe(
    "Specifies the storage account type for the managed disk. NOTE: UltraSSD_LRS can only be used with data disks, it cannot be used with OS Disk. Known values: Standard_LRS, Premium_LRS, StandardSSD_LRS, UltraSSD_LRS, Premium_ZRS, StandardSSD_ZRS, PremiumV2_LRS.",
  ).nullish(),
  "diskEncryptionSet": DiskEncryptionSetParametersInput.describe(
    "Specifies the customer managed disk encryption set resource id for the managed disk.",
  ).nullish(),
  "securityProfile": VMDiskSecurityProfileInput.describe(
    "Specifies the security profile for the managed disk.",
  ).nullish(),
});

const OSDiskInput = z.object({
  "osType": z.string().describe(
    "This property allows you to specify the type of the OS that is included in the disk if creating a VM from user-image or a specialized VHD. Possible values are: Windows, Linux. Known values: Windows, Linux.",
  ).nullish(),
  "encryptionSettings": DiskEncryptionSettingsInput.describe(
    "Specifies the encryption settings for the OS Disk. Minimum compute api-version: 2015-06-15.",
  ).nullish(),
  "name": z.string().describe("The disk name.").nullish(),
  "vhd": VirtualHardDiskInput.describe("The virtual hard disk.").nullish(),
  "image": VirtualHardDiskInput.describe(
    "The source user image virtual hard disk. The virtual hard disk will be copied before being attached to the virtual machine. If SourceImage is provided, the destination virtual hard drive must not exist.",
  ).nullish(),
  "caching": z.string().describe(
    "Specifies the caching requirements. Possible values are: None, ReadOnly, ReadWrite. The defaulting behavior is: None for Standard storage. ReadOnly for Premium storage. Known values: None, ReadOnly, ReadWrite.",
  ).nullish(),
  "writeAcceleratorEnabled": z.boolean().describe(
    "Specifies whether writeAccelerator should be enabled or disabled on the disk.",
  ).nullish(),
  "diffDiskSettings": DiffDiskSettingsInput.describe(
    "Specifies the ephemeral Disk Settings for the operating system disk used by the virtual machine.",
  ).nullish(),
  "createOption": z.string().describe(
    "Specifies how the virtual machine disk should be created. Possible values are Attach, FromImage. If you are using a platform image, you should also use the imageReference element described above. If you are using a marketplace image, you should also use the plan element previously described. Known values: FromImage, Empty, Attach, Copy, Restore.",
  ),
  "diskSizeGB": z.number().int().describe(
    "Specifies the size of an empty data disk in gigabytes. This element can be used to overwrite the size of the disk in a virtual machine image. The property 'diskSizeGB' is the number of bytes x 1024^3 for the disk and the value cannot be larger than 1023.",
  ).nullish(),
  "managedDisk": ManagedDiskParametersInput.describe(
    "The managed disk parameters.",
  ).nullish(),
  "deleteOption": z.string().describe(
    "Specifies whether OS Disk should be deleted or detached upon VM deletion. Possible values are: Delete, Detach. The default value is set to Detach. For an ephemeral OS Disk, the default value is set to Delete. The user cannot change the delete option for an ephemeral OS Disk. Known values: Delete, Detach.",
  ).nullish(),
});

const ApiEntityReferenceInput = z.object({
  "id": z.string().describe(
    "The ARM resource id in the form of /subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/...",
  ).nullish(),
});

const DataDiskInput = z.object({
  "lun": z.number().int().describe(
    "Specifies the logical unit number of the data disk. This value is used to identify data disks within the VM and therefore must be unique for each data disk attached to a VM.",
  ),
  "name": z.string().describe("The disk name.").nullish(),
  "vhd": VirtualHardDiskInput.describe("The virtual hard disk.").nullish(),
  "image": VirtualHardDiskInput.describe(
    "The source user image virtual hard disk. The virtual hard disk will be copied before being attached to the virtual machine. If SourceImage is provided, the destination virtual hard drive must not exist.",
  ).nullish(),
  "caching": z.string().describe(
    "Specifies the caching requirements. Possible values are: None, ReadOnly, ReadWrite. The defaulting behavior is: None for Standard storage. ReadOnly for Premium storage. Known values: None, ReadOnly, ReadWrite.",
  ).nullish(),
  "writeAcceleratorEnabled": z.boolean().describe(
    "Specifies whether writeAccelerator should be enabled or disabled on the disk.",
  ).nullish(),
  "createOption": z.string().describe(
    "Specifies how the virtual machine disk should be created. Possible values are Attach, FromImage, Empty, Copy, Restore. Known values: FromImage, Empty, Attach, Copy, Restore.",
  ),
  "diskSizeGB": z.number().int().describe(
    "Specifies the size of an empty data disk in gigabytes. This element can be used to overwrite the size of the disk in a virtual machine image. The property 'diskSizeGB' is the number of bytes x 1024^3 for the disk and the value cannot be larger than 1023.",
  ).nullish(),
  "managedDisk": ManagedDiskParametersInput.describe(
    "The managed disk parameters.",
  ).nullish(),
  "sourceResource": ApiEntityReferenceInput.describe(
    "The source resource identifier. It can be a snapshot, or disk restore point from which to create a disk.",
  ).nullish(),
  "toBeDetached": z.boolean().describe(
    "Specifies whether the data disk is in process of detachment from the VirtualMachine/VirtualMachineScaleset.",
  ).nullish(),
  "detachOption": z.string().describe(
    "Specifies the detach behavior to be used while detaching a disk or which is already in the process of detachment from the virtual machine. Supported values: ForceDetach. This feature is still in preview. To force-detach a data disk update toBeDetached to 'true' along with setting detachOption: 'ForceDetach'. Known values: ForceDetach.",
  ).nullish(),
  "deleteOption": z.string().describe(
    "Specifies whether data disk should be deleted or detached upon VM deletion. Possible values are: Delete, Detach. The default value is set to Detach. Known values: Delete, Detach.",
  ).nullish(),
});

const StorageProfileInput = z.object({
  "imageReference": ImageReferenceInput.describe(
    "Specifies information about the image to use. You can specify information about platform images, marketplace images, or virtual machine images. This element is required when you want to use a platform image, marketplace image, or virtual machine image, but is not used in other creation operations.",
  ).nullish(),
  "osDisk": OSDiskInput.describe(
    "Specifies information about the operating system disk used by the virtual machine. For more information about disks, see [About disks and VHDs for Azure virtual machines](https://docs.microsoft.com/azure/virtual-machines/managed-disks-overview).",
  ).nullish(),
  "dataDisks": z.array(DataDiskInput).describe(
    "Specifies the parameters that are used to add a data disk to a virtual machine. For more information about disks, see [About disks and VHDs for Azure virtual machines](https://docs.microsoft.com/azure/virtual-machines/managed-disks-overview).",
  ).nullish(),
  "diskControllerType": z.string().describe(
    "Specifies the disk controller type configured for the VM. **Note:** This property will be set to the default disk controller type if not specified provided virtual machine is being created with 'hyperVGeneration' set to V2 based on the capabilities of the operating system disk and VM size from the the specified minimum api version. You need to deallocate the VM before updating its disk controller type unless you are updating the VM size in the VM configuration which implicitly deallocates and reallocates the VM. Minimum api-version: 2022-08-01. Known values: SCSI, NVMe.",
  ).nullish(),
});

const AdditionalCapabilitiesInput = z.object({
  "ultraSSDEnabled": z.boolean().describe(
    "The flag that enables or disables a capability to have one or more managed data disks with UltraSSD_LRS storage account type on the VM or VMSS. Managed disks with storage account type UltraSSD_LRS can be added to a virtual machine or virtual machine scale set only if this property is enabled.",
  ).nullish(),
  "hibernationEnabled": z.boolean().describe(
    "The flag that enables or disables hibernation capability on the VM.",
  ).nullish(),
});

const AdditionalUnattendContentInput = z.object({
  "passName": z.literal("OobeSystem").describe(
    "The pass name. Currently, the only allowable value is OobeSystem.",
  ).nullish(),
  "componentName": z.literal("Microsoft-Windows-Shell-Setup").describe(
    "The component name. Currently, the only allowable value is Microsoft-Windows-Shell-Setup.",
  ).nullish(),
  "settingName": z.string().describe(
    "Specifies the name of the setting to which the content applies. Possible values are: FirstLogonCommands and AutoLogon. Known values: AutoLogon, FirstLogonCommands.",
  ).nullish(),
  "content": z.string().describe(
    "Specifies the XML formatted content that is added to the unattend.xml file for the specified path and component. The XML must be less than 4KB and must include the root element for the setting or feature that is being inserted.",
  ).nullish(),
});

const WindowsVMGuestPatchAutomaticByPlatformSettingsInput = z.object({
  "rebootSetting": z.string().describe(
    "Specifies the reboot setting for all AutomaticByPlatform patch installation operations. Known values: Unknown, IfRequired, Never, Always.",
  ).nullish(),
  "bypassPlatformSafetyChecksOnUserSchedule": z.boolean().describe(
    "Enables customer to schedule patching without accidental upgrades",
  ).nullish(),
});

const PatchSettingsInput = z.object({
  "patchMode": z.string().describe(
    "Specifies the mode of VM Guest Patching to IaaS virtual machine or virtual machines associated to virtual machine scale set with OrchestrationMode as Flexible.<br /><br /> Possible values are:<br /><br /> **Manual** - You  control the application of patches to a virtual machine. You do this by applying patches manually inside the VM. In this mode, automatic updates are disabled; the property WindowsConfiguration.enableAutomaticUpdates must be false<br /><br /> **AutomaticByOS** - The virtual machine will automatically be updated by the OS. The property WindowsConfiguration.enableAutomaticUpdates must be true. <br /><br /> **AutomaticByPlatform** - the virtual machine will automatically updated by the platform. The properties provisionVMAgent and WindowsConfiguration.enableAutomaticUpdates must be true Known values: Manual, AutomaticByOS, AutomaticByPlatform.",
  ).nullish(),
  "enableHotpatching": z.boolean().describe(
    "Enables customers to patch their Azure VMs without requiring a reboot. For enableHotpatching, the 'provisionVMAgent' must be set to true and 'patchMode' must be set to 'AutomaticByPlatform'.",
  ).nullish(),
  "assessmentMode": z.string().describe(
    "Specifies the mode of VM Guest patch assessment for the IaaS virtual machine.<br /><br /> Possible values are:<br /><br /> **ImageDefault** - You control the timing of patch assessments on a virtual machine.<br /><br /> **AutomaticByPlatform** - The platform will trigger periodic patch assessments. The property provisionVMAgent must be true. Known values: ImageDefault, AutomaticByPlatform.",
  ).nullish(),
  "automaticByPlatformSettings":
    WindowsVMGuestPatchAutomaticByPlatformSettingsInput.describe(
      "Specifies additional settings for patch mode AutomaticByPlatform in VM Guest Patching on Windows.",
    ).nullish(),
});

const WinRMListenerInput = z.object({
  "protocol": z.string().describe(
    "Specifies the protocol of WinRM listener. Possible values are: **http,** **https.** Known values: Http, Https.",
  ).nullish(),
  "certificateUrl": z.string().describe(
    'This is the URL of a certificate that has been uploaded to Key Vault as a secret. For adding a secret to the Key Vault, see [Add a key or secret to the key vault](https://docs.microsoft.com/azure/key-vault/key-vault-get-started/#add). In this case, your certificate needs to be the Base64 encoding of the following JSON Object which is encoded in UTF-8: <br><br> {<br>  "data":"<Base64-encoded-certificate>",<br>  "dataType":"pfx",<br>  "password":"<pfx-file-password>"<br>} <br> To install certificates on a virtual machine it is recommended to use the [Azure Key Vault virtual machine extension for Linux](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-linux) or the [Azure Key Vault virtual machine extension for Windows](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-windows).',
  ).nullish(),
});

const WinRMConfigurationInput = z.object({
  "listeners": z.array(WinRMListenerInput).describe(
    "The list of Windows Remote Management listeners",
  ).nullish(),
});

const WindowsConfigurationInput = z.object({
  "provisionVMAgent": z.boolean().describe(
    "Indicates whether virtual machine agent should be provisioned on the virtual machine. When this property is not specified in the request body, it is set to true by default. This will ensure that VM Agent is installed on the VM so that extensions can be added to the VM later.",
  ).nullish(),
  "enableAutomaticUpdates": z.boolean().describe(
    "Indicates whether Automatic Updates is enabled for the Windows virtual machine. Default value is true. For virtual machine scale sets, this property can be updated and updates will take effect on OS reprovisioning.",
  ).nullish(),
  "timeZone": z.string().describe(
    'Specifies the time zone of the virtual machine. e.g. "Pacific Standard Time". Possible values can be [TimeZoneInfo.Id](https://docs.microsoft.com/dotnet/api/system.timezoneinfo.id?#System_TimeZoneInfo_Id) value from time zones returned by [TimeZoneInfo.GetSystemTimeZones](https://docs.microsoft.com/dotnet/api/system.timezoneinfo.getsystemtimezones).',
  ).nullish(),
  "additionalUnattendContent": z.array(AdditionalUnattendContentInput).describe(
    "Specifies additional base-64 encoded XML formatted information that can be included in the Unattend.xml file, which is used by Windows Setup.",
  ).nullish(),
  "patchSettings": PatchSettingsInput.describe(
    "[Preview Feature] Specifies settings related to VM Guest Patching on Windows.",
  ).nullish(),
  "winRM": WinRMConfigurationInput.describe(
    "Specifies the Windows Remote Management listeners. This enables remote Windows PowerShell.",
  ).nullish(),
});

const SshPublicKeyInput = z.object({
  "path": z.string().describe(
    "Specifies the full path on the created VM where ssh public key is stored. If the file already exists, the specified key is appended to the file. Example: /home/user/.ssh/authorized_keys",
  ).nullish(),
  "keyData": z.string().describe(
    "SSH public key certificate used to authenticate with the VM through ssh. The key needs to be at least 2048-bit and in ssh-rsa format. For creating ssh keys, see [Create SSH keys on Linux and Mac for Linux VMs in Azure]https://docs.microsoft.com/azure/virtual-machines/linux/create-ssh-keys-detailed).",
  ).nullish(),
});

const SshConfigurationInput = z.object({
  "publicKeys": z.array(SshPublicKeyInput).describe(
    "The list of SSH public keys used to authenticate with linux based VMs.",
  ).nullish(),
});

const LinuxVMGuestPatchAutomaticByPlatformSettingsInput = z.object({
  "rebootSetting": z.string().describe(
    "Specifies the reboot setting for all AutomaticByPlatform patch installation operations. Known values: Unknown, IfRequired, Never, Always.",
  ).nullish(),
  "bypassPlatformSafetyChecksOnUserSchedule": z.boolean().describe(
    "Enables customer to schedule patching without accidental upgrades",
  ).nullish(),
});

const LinuxPatchSettingsInput = z.object({
  "patchMode": z.string().describe(
    "Specifies the mode of VM Guest Patching to IaaS virtual machine or virtual machines associated to virtual machine scale set with OrchestrationMode as Flexible.<br /><br /> Possible values are:<br /><br /> **ImageDefault** - The virtual machine's default patching configuration is used. <br /><br /> **AutomaticByPlatform** - The virtual machine will be automatically updated by the platform. The property provisionVMAgent must be true Known values: ImageDefault, AutomaticByPlatform.",
  ).nullish(),
  "assessmentMode": z.string().describe(
    "Specifies the mode of VM Guest Patch Assessment for the IaaS virtual machine.<br /><br /> Possible values are:<br /><br /> **ImageDefault** - You control the timing of patch assessments on a virtual machine. <br /><br /> **AutomaticByPlatform** - The platform will trigger periodic patch assessments. The property provisionVMAgent must be true. Known values: ImageDefault, AutomaticByPlatform.",
  ).nullish(),
  "automaticByPlatformSettings":
    LinuxVMGuestPatchAutomaticByPlatformSettingsInput.describe(
      "Specifies additional settings for patch mode AutomaticByPlatform in VM Guest Patching on Linux.",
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
    "Indicates whether virtual machine agent should be provisioned on the virtual machine. When this property is not specified in the request body, default behavior is to set it to true. This will ensure that VM Agent is installed on the VM so that extensions can be added to the VM later.",
  ).nullish(),
  "patchSettings": LinuxPatchSettingsInput.describe(
    "[Preview Feature] Specifies settings related to VM Guest Patching on Linux.",
  ).nullish(),
  "enableVMAgentPlatformUpdates": z.boolean().describe(
    "Indicates whether VMAgent Platform Updates is enabled for the Linux virtual machine. Default value is false.",
  ).nullish(),
});

const VaultCertificateInput = z.object({
  "certificateUrl": z.string().describe(
    "This is the URL of a certificate that has been uploaded to Key Vault as a secret. For adding a secret to the Key Vault, see [Add a key or secret to the key vault](https://docs.microsoft.com/azure/key-vault/key-vault-get-started/#add). In this case, your certificate needs to be It is the Base64 encoding of the following JSON Object which is encoded in UTF-8: <br><br> {<br>  'data':'<Base64-encoded-certificate>',<br>  'dataType':'pfx',<br>  'password':'<pfx-file-password>'<br>} <br> To install certificates on a virtual machine it is recommended to use the [Azure Key Vault virtual machine extension for Linux](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-linux) or the [Azure Key Vault virtual machine extension for Windows](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-windows).",
  ).nullish(),
  "certificateStore": z.string().describe(
    "For Windows VMs, specifies the certificate store on the Virtual Machine to which the certificate should be added. The specified certificate store is implicitly in the LocalMachine account. For Linux VMs, the certificate file is placed under the /var/lib/waagent directory, with the file name <UppercaseThumbprint>.crt for the X509 certificate file and <UppercaseThumbprint>.prv for private key. Both of these files are .pem formatted.",
  ).nullish(),
});

const VaultSecretGroupInput = z.object({
  "sourceVault": SubResourceInput.describe(
    "The relative URL of the Key Vault containing all of the certificates in VaultCertificates.",
  ).nullish(),
  "vaultCertificates": z.array(VaultCertificateInput).describe(
    "The list of key vault references in SourceVault which contain certificates.",
  ).nullish(),
});

const OSProfileInput = z.object({
  "computerName": z.string().describe(
    "Specifies the host OS name of the virtual machine. This name cannot be updated after the VM is created. **Max-length (Windows):** 15 characters. **Max-length (Linux):** 64 characters. For naming conventions and restrictions see [Azure infrastructure services implementation guidelines](https://docs.microsoft.com/azure/azure-resource-manager/management/resource-name-rules).",
  ).nullish(),
  "adminUsername": z.string().describe(
    'Specifies the name of the administrator account. <br><br> This property cannot be updated after the VM is created. <br><br> **Windows-only restriction:** Cannot end in "." <br><br> **Disallowed values:** "administrator", "admin", "user", "user1", "test", "user2", "test1", "user3", "admin1", "1", "123", "a", "actuser", "adm", "admin2", "aspnet", "backup", "console", "david", "guest", "john", "owner", "root", "server", "sql", "support", "support_388945a0", "sys", "test2", "test3", "user4", "user5". <br><br> **Minimum-length (Linux):** 1  character <br><br> **Max-length (Linux):** 64 characters <br><br> **Max-length (Windows):** 20 characters.',
  ).nullish(),
  "adminPassword": z.string().meta({ sensitive: true }).describe(
    'Specifies the password of the administrator account. <br><br> **Minimum-length (Windows):** 8 characters <br><br> **Minimum-length (Linux):** 6 characters <br><br> **Max-length (Windows):** 123 characters <br><br> **Max-length (Linux):** 72 characters <br><br> **Complexity requirements:** 3 out of 4 conditions below need to be fulfilled <br> Has lower characters <br>Has upper characters <br> Has a digit <br> Has a special character (Regex match [\\W_]) <br><br> **Disallowed values:** "abc@123", "P@$$w0rd", "P@ssw0rd", "P@ssword123", "Pa$$word", "pass@word1", "Password!", "Password1", "Password22", "iloveyou!" <br><br> For resetting the password, see [How to reset the Remote Desktop service or its login password in a Windows VM](https://docs.microsoft.com/troubleshoot/azure/virtual-machines/reset-rdp) <br><br> For resetting root password, see [Manage users, SSH, and check or repair disks on Azure Linux VMs using the VMAccess Extension](https://docs.microsoft.com/troubleshoot/azure/virtual-machines/troubleshoot-ssh-connection)',
  ).nullish(),
  "customData": z.string().describe(
    "Specifies a base-64 encoded string of custom data. The base-64 encoded string is decoded to a binary array that is saved as a file on the Virtual Machine. The maximum length of the binary array is 65535 bytes. **Note: Do not pass any secrets or passwords in customData property.** This property cannot be updated after the VM is created. The property 'customData' is passed to the VM to be saved as a file, for more information see [Custom Data on Azure VMs](https://azure.microsoft.com/blog/custom-data-and-cloud-init-on-windows-azure/). For using cloud-init for your Linux VM, see [Using cloud-init to customize a Linux VM during creation](https://docs.microsoft.com/azure/virtual-machines/linux/using-cloud-init).",
  ).nullish(),
  "windowsConfiguration": WindowsConfigurationInput.describe(
    "Specifies Windows operating system settings on the virtual machine.",
  ).nullish(),
  "linuxConfiguration": LinuxConfigurationInput.describe(
    "Specifies the Linux operating system settings on the virtual machine. For a list of supported Linux distributions, see [Linux on Azure-Endorsed Distributions](https://docs.microsoft.com/azure/virtual-machines/linux/endorsed-distros).",
  ).nullish(),
  "secrets": z.array(VaultSecretGroupInput).describe(
    "Specifies set of certificates that should be installed onto the virtual machine. To install certificates on a virtual machine it is recommended to use the [Azure Key Vault virtual machine extension for Linux](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-linux) or the [Azure Key Vault virtual machine extension for Windows](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-windows).",
  ).nullish(),
  "allowExtensionOperations": z.boolean().describe(
    "Specifies whether extension operations should be allowed on the virtual machine. This may only be set to False when no extensions are present on the virtual machine.",
  ).nullish(),
  "requireGuestProvisionSignal": z.boolean().describe(
    "Optional property which must either be set to True or omitted.",
  ).nullish(),
});

const NetworkInterfaceReferencePropertiesInput = z.object({
  "primary": z.boolean().describe(
    "Specifies the primary network interface in case the virtual machine has more than 1 network interface.",
  ).nullish(),
  "deleteOption": z.string().describe(
    "Specify what happens to the network interface when the VM is deleted Known values: Delete, Detach.",
  ).nullish(),
});

const NetworkInterfaceReferenceInput = z.object({
  "id": z.string().describe("The ID of the sub-resource.").nullish(),
  "properties": NetworkInterfaceReferencePropertiesInput.describe(
    "Describes a network interface reference properties.",
  ).nullish(),
});

const VirtualMachineNetworkInterfaceDnsSettingsConfigurationInput = z.object({
  "dnsServers": z.array(z.string()).describe("List of DNS servers IP addresses")
    .nullish(),
});

const VirtualMachinePublicIPAddressDnsSettingsConfigurationInput = z.object({
  "domainNameLabel": z.string().describe(
    "The Domain name label prefix of the PublicIPAddress resources that will be created. The generated name label is the concatenation of the domain name label and vm network profile unique ID.",
  ),
  "domainNameLabelScope": z.string().describe(
    "The Domain name label scope of the PublicIPAddress resources that will be created. The generated name label is the concatenation of the hashed domain name label with policy according to the domain name label scope and vm network profile unique ID. Known values: TenantReuse, SubscriptionReuse, ResourceGroupReuse, NoReuse.",
  ).nullish(),
});

const VirtualMachineIpTagInput = z.object({
  "ipTagType": z.string().describe("IP tag type. Example: FirstPartyUsage.")
    .nullish(),
  "tag": z.string().describe(
    "IP tag associated with the public IP. Example: SQL, Storage etc.",
  ).nullish(),
});

const VirtualMachinePublicIPAddressConfigurationPropertiesInput = z.object({
  "idleTimeoutInMinutes": z.number().int().describe(
    "The idle timeout of the public IP address.",
  ).nullish(),
  "deleteOption": z.string().describe(
    "Specify what happens to the public IP address when the VM is deleted Known values: Delete, Detach.",
  ).nullish(),
  "dnsSettings": VirtualMachinePublicIPAddressDnsSettingsConfigurationInput
    .describe("The dns settings to be applied on the publicIP addresses .")
    .nullish(),
  "ipTags": z.array(VirtualMachineIpTagInput).describe(
    "The list of IP tags associated with the public IP address.",
  ).nullish(),
  "publicIPPrefix": SubResourceInput.describe(
    "The PublicIPPrefix from which to allocate publicIP addresses.",
  ).nullish(),
  "publicIPAddressVersion": z.string().describe(
    "Available from Api-Version 2019-07-01 onwards, it represents whether the specific ipconfiguration is IPv4 or IPv6. Default is taken as IPv4. Possible values are: 'IPv4' and 'IPv6'. Known values: IPv4, IPv6.",
  ).nullish(),
  "publicIPAllocationMethod": z.string().describe(
    "Specify the public IP allocation type Known values: Dynamic, Static.",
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

const VirtualMachinePublicIPAddressConfigurationInput = z.object({
  "name": z.string().describe("The publicIP address configuration name."),
  "properties": VirtualMachinePublicIPAddressConfigurationPropertiesInput
    .describe(
      "Describes a virtual machines IP Configuration's PublicIPAddress configuration",
    ).nullish(),
  "sku": PublicIPAddressSkuInput.describe(
    "Describes the public IP Sku. It can only be set with OrchestrationMode as Flexible.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Resource tags applied to the publicIP address created by this PublicIPAddressConfiguration",
  ).nullish(),
});

const VirtualMachineNetworkInterfaceIPConfigurationPropertiesInput = z.object({
  "subnet": SubResourceInput.describe("Specifies the identifier of the subnet.")
    .nullish(),
  "primary": z.boolean().describe(
    "Specifies the primary network interface in case the virtual machine has more than 1 network interface.",
  ).nullish(),
  "publicIPAddressConfiguration":
    VirtualMachinePublicIPAddressConfigurationInput.describe(
      "The publicIPAddressConfiguration.",
    ).nullish(),
  "privateIPAddressVersion": z.string().describe(
    "Available from Api-Version 2017-03-30 onwards, it represents whether the specific ipconfiguration is IPv4 or IPv6. Default is taken as IPv4.  Possible values are: 'IPv4' and 'IPv6'. Known values: IPv4, IPv6.",
  ).nullish(),
  "applicationSecurityGroups": z.array(SubResourceInput).describe(
    "Specifies an array of references to application security group.",
  ).nullish(),
  "applicationGatewayBackendAddressPools": z.array(SubResourceInput).describe(
    "Specifies an array of references to backend address pools of application gateways. A virtual machine can reference backend address pools of multiple application gateways. Multiple virtual machines cannot use the same application gateway.",
  ).nullish(),
  "loadBalancerBackendAddressPools": z.array(SubResourceInput).describe(
    "Specifies an array of references to backend address pools of load balancers. A virtual machine can reference backend address pools of one public and one internal load balancer. [Multiple virtual machines cannot use the same basic sku load balancer].",
  ).nullish(),
});

const VirtualMachineNetworkInterfaceIPConfigurationInput = z.object({
  "name": z.string().describe("The IP configuration name."),
  "properties": VirtualMachineNetworkInterfaceIPConfigurationPropertiesInput
    .describe(
      "Describes a virtual machine network interface IP configuration properties.",
    ).nullish(),
});

const VirtualMachineNetworkInterfaceConfigurationPropertiesInput = z.object({
  "primary": z.boolean().describe(
    "Specifies the primary network interface in case the virtual machine has more than 1 network interface.",
  ).nullish(),
  "deleteOption": z.string().describe(
    "Specify what happens to the network interface when the VM is deleted Known values: Delete, Detach.",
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
  "enableIPForwarding": z.boolean().describe(
    "Whether IP forwarding enabled on this NIC.",
  ).nullish(),
  "networkSecurityGroup": SubResourceInput.describe(
    "The network security group.",
  ).nullish(),
  "dnsSettings": VirtualMachineNetworkInterfaceDnsSettingsConfigurationInput
    .describe("The dns settings to be applied on the network interfaces.")
    .nullish(),
  "ipConfigurations": z.array(
    VirtualMachineNetworkInterfaceIPConfigurationInput,
  ).describe("Specifies the IP configurations of the network interface."),
  "dscpConfiguration": SubResourceInput.describe(
    "The DSCP configuration for the network interface.",
  ).nullish(),
  "auxiliaryMode": z.string().describe(
    "Specifies whether the Auxiliary mode is enabled for the Network Interface resource. Known values: None, AcceleratedConnections, Floating.",
  ).nullish(),
  "auxiliarySku": z.string().describe(
    "Specifies whether the Auxiliary sku is enabled for the Network Interface resource. Known values: None, A1, A2, A4, A8.",
  ).nullish(),
});

const VirtualMachineNetworkInterfaceConfigurationInput = z.object({
  "name": z.string().describe("The network interface configuration name."),
  "properties": VirtualMachineNetworkInterfaceConfigurationPropertiesInput
    .describe("Describes a virtual machine network profile's IP configuration.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Resource tags applied to the networkInterface address created by this NetworkInterfaceConfiguration",
  ).nullish(),
});

const NetworkProfileInput = z.object({
  "networkInterfaces": z.array(NetworkInterfaceReferenceInput).describe(
    "Specifies the list of resource Ids for the network interfaces associated with the virtual machine.",
  ).nullish(),
  "networkApiVersion": z.string().describe(
    "specifies the Microsoft.Network API version used when creating networking resources in the Network Interface Configurations Known values: 2020-11-01, 2022-11-01.",
  ).nullish(),
  "networkInterfaceConfigurations": z.array(
    VirtualMachineNetworkInterfaceConfigurationInput,
  ).describe(
    "Specifies the networking configurations that will be used to create the virtual machine networking resources.",
  ).nullish(),
});

const VmSizePropertiesInput = z.object({
  "vCpusAvailable": z.number().int().describe(
    "Specifies the number of vCPUs available for the VM. When this property is not specified in the request body the default behavior is to set it to the value of vCPUs available for that VM size exposed in api response of [List all available virtual machine sizes in a region](https://docs.microsoft.com/en-us/rest/api/compute/resource-skus/list).",
  ).nullish(),
  "vCpusPerCore": z.number().int().describe(
    "Specifies the vCPU to physical core ratio. When this property is not specified in the request body the default behavior is set to the value of vCPUsPerCore for the VM Size exposed in api response of [List all available virtual machine sizes in a region](https://docs.microsoft.com/en-us/rest/api/compute/resource-skus/list). **Setting this property to 1 also means that hyper-threading is disabled.**",
  ).nullish(),
});

const HardwareProfileInput = z.object({
  "vmSize": z.string().describe(
    "Specifies the size of the virtual machine. The enum data type is currently deprecated and will be removed by December 23rd 2023. The recommended way to get the list of available sizes is using these APIs: [List all available virtual machine sizes in an availability set](https://docs.microsoft.com/rest/api/compute/availabilitysets/listavailablesizes), [List all available virtual machine sizes in a region]( https://docs.microsoft.com/rest/api/compute/resourceskus/list), [List all available virtual machine sizes for resizing](https://docs.microsoft.com/rest/api/compute/virtualmachines/listavailablesizes). For more information about virtual machine sizes, see [Sizes for virtual machines](https://docs.microsoft.com/azure/virtual-machines/sizes). The available VM sizes depend on region and availability set.",
  ).nullish(),
  "vmSizeProperties": VmSizePropertiesInput.describe(
    "Specifies the properties for customizing the size of the virtual machine. Minimum api-version: 2021-07-01. This feature is still in preview mode and is not supported for VirtualMachineScaleSet. Please follow the instructions in [VM Customization](https://aka.ms/vmcustomization) for more details.",
  ).nullish(),
});

const UefiSettingsInput = z.object({
  "secureBootEnabled": z.boolean().describe(
    "Specifies whether secure boot should be enabled on the virtual machine. Minimum compute api-version: 2020-12-01.",
  ).nullish(),
  "vTpmEnabled": z.boolean().describe(
    "Specifies whether vTPM should be enabled on the virtual machine. Minimum compute api-version: 2020-12-01.",
  ).nullish(),
});

const EncryptionIdentityInput = z.object({
  "userAssignedIdentityResourceId": z.string().describe(
    "Specifies ARM Resource ID of one of the user identities associated with the VM.",
  ).nullish(),
});

const HostEndpointSettingsInput = z.object({
  "mode": z.string().describe(
    "Specifies the execution mode. In Audit mode, the system acts as if it is enforcing the access control policy, including emitting access denial entries in the logs but it does not actually deny any requests to host endpoints. In Enforce mode, the system will enforce the access control and it is the recommended mode of operation. Known values: Audit, Enforce, Disabled.",
  ).nullish(),
  "inVMAccessControlProfileReferenceId": z.string().describe(
    "Specifies the InVMAccessControlProfileVersion resource id in the format of /subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/inVMAccessControlProfiles/{profile}/versions/{version}",
  ).nullish(),
});

const ProxyAgentSettingsInput = z.object({
  "enabled": z.boolean().describe(
    "Specifies whether ProxyAgent feature should be enabled on the virtual machine or virtual machine scale set.",
  ).nullish(),
  "mode": z.string().describe(
    "Specifies the mode that ProxyAgent will execute on. Warning: this property has been deprecated, please specify 'mode' under particular hostendpoint setting. Known values: Audit, Enforce.",
  ).nullish(),
  "keyIncarnationId": z.number().int().describe(
    "Increase the value of this property allows users to reset the key used for securing communication channel between guest and host.",
  ).nullish(),
  "wireServer": HostEndpointSettingsInput.describe(
    "Specifies the Wire Server endpoint settings while creating the virtual machine or virtual machine scale set. Minimum api-version: 2024-03-01.",
  ).nullish(),
  "imds": HostEndpointSettingsInput.describe(
    "Specifies the IMDS endpoint settings while creating the virtual machine or virtual machine scale set. Minimum api-version: 2024-03-01.",
  ).nullish(),
  "addProxyAgentExtension": z.boolean().describe(
    "Specify whether to implicitly install the ProxyAgent Extension. This option is currently applicable only for Linux Os.",
  ).nullish(),
});

const SecurityProfileInput = z.object({
  "uefiSettings": UefiSettingsInput.describe(
    "Specifies the security settings like secure boot and vTPM used while creating the virtual machine. Minimum compute api-version: 2020-12-01.",
  ).nullish(),
  "encryptionAtHost": z.boolean().describe(
    "This property can be used by user in the request to enable or disable the Host Encryption for the virtual machine or virtual machine scale set. This will enable the encryption for all the disks including Resource/Temp disk at host itself. The default behavior is: The Encryption at host will be disabled unless this property is set to true for the resource.",
  ).nullish(),
  "securityType": z.string().describe(
    "Specifies the SecurityType of the virtual machine. It has to be set to any specified value to enable UefiSettings. The default behavior is: UefiSettings will not be enabled unless this property is set. Known values: TrustedLaunch, ConfidentialVM.",
  ).nullish(),
  "encryptionIdentity": EncryptionIdentityInput.describe(
    "Specifies the Managed Identity used by ADE to get access token for keyvault operations.",
  ).nullish(),
  "proxyAgentSettings": ProxyAgentSettingsInput.describe(
    "Specifies ProxyAgent settings while creating the virtual machine. Minimum compute api-version: 2023-09-01.",
  ).nullish(),
});

const BootDiagnosticsInput = z.object({
  "enabled": z.boolean().describe(
    "Whether boot diagnostics should be enabled on the Virtual Machine.",
  ).nullish(),
  "storageUri": z.string().describe(
    "Uri of the storage account to use for placing the console output and screenshot. If storageUri is not specified while enabling boot diagnostics, managed storage will be used.",
  ).nullish(),
});

const DiagnosticsProfileInput = z.object({
  "bootDiagnostics": BootDiagnosticsInput.describe(
    "Boot Diagnostics is a debugging feature which allows you to view Console Output and Screenshot to diagnose VM status. **NOTE**: If storageUri is being specified then ensure that the storage account is in the same region and subscription as the VM. You can easily view the output of your console log. Azure also enables you to see a screenshot of the VM from the hypervisor.",
  ).nullish(),
});

const TerminateNotificationProfileInput = z.object({
  "notBeforeTimeout": z.string().describe(
    "Configurable length of time a Virtual Machine being deleted will have to potentially approve the Terminate Scheduled Event before the event is auto approved (timed out). The configuration must be specified in ISO 8601 format, the default value is 5 minutes (PT5M)",
  ).nullish(),
  "enable": z.boolean().describe(
    "Specifies whether the Terminate Scheduled event is enabled or disabled.",
  ).nullish(),
});

const OSImageNotificationProfileInput = z.object({
  "notBeforeTimeout": z.string().describe(
    "Length of time a Virtual Machine being reimaged or having its OS upgraded will have to potentially approve the OS Image Scheduled Event before the event is auto approved (timed out). The configuration is specified in ISO 8601 format, and the value must be 15 minutes (PT15M)",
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
    "Specifies the capacity reservation group resource id that should be used for allocating the virtual machine provided enough capacity has been reserved. Please refer to https://aka.ms/CapacityReservation for more details.",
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
    "Specifies the GalleryApplicationVersion resource id on the form of /subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/applications/{application}/versions/{version}",
  ),
  "configurationReference": z.string().describe(
    "Optional, Specifies the uri to an azure blob that will replace the default configuration for the package if provided",
  ).nullish(),
  "treatFailureAsDeploymentFailure": z.boolean().describe(
    "Optional, If true, any failure for any operation in the VmApplication will fail the deployment",
  ).nullish(),
  "enableAutomaticUpgrade": z.boolean().describe(
    "If set to true, when a new Gallery Application version is available in PIR/SIG, it will be automatically updated for the VM/VMSS",
  ).nullish(),
});

const ApplicationProfileInput = z.object({
  "galleryApplications": z.array(VMGalleryApplicationInput).describe(
    "Specifies the gallery applications that should be made available to the VM",
  ).nullish(),
});

const BulkActionVMPropertiesInput = z.object({
  "scheduledEventsPolicy": ScheduledEventsPolicyInput.describe(
    "Specifies Redeploy, Reboot and ScheduledEventsAdditionalPublishingTargets Scheduled Event related configurations for the virtual machine.",
  ).nullish(),
  "storageProfile": StorageProfileInput.describe(
    "Specifies the storage settings for the virtual machine disks.",
  ).nullish(),
  "additionalCapabilities": AdditionalCapabilitiesInput.describe(
    "Specifies additional capabilities enabled or disabled on the virtual machine.",
  ).nullish(),
  "osProfile": OSProfileInput.describe(
    "Specifies the operating system settings used while creating the virtual machine. Some of the settings cannot be changed once VM is provisioned.",
  ).nullish(),
  "networkProfile": NetworkProfileInput.describe(
    "Specifies the network interfaces of the virtual machine.",
  ).nullish(),
  "hardwareProfile": HardwareProfileInput.describe(
    "Specifies the hardware profile for the virtual machine.",
  ).nullish(),
  "securityProfile": SecurityProfileInput.describe(
    "Specifies the Security related profile settings for the virtual machine.",
  ).nullish(),
  "diagnosticsProfile": DiagnosticsProfileInput.describe(
    "Specifies the boot diagnostic settings state. Minimum compute api-version: 2015-06-15.",
  ).nullish(),
  "licenseType": z.string().describe(
    "Specifies that the image or disk that is being used was licensed on-premises. <br><br> Possible values for Windows Server operating system are: <br><br> Windows_Client <br><br> Windows_Server <br><br> Possible values for Linux Server operating system are: <br><br> RHEL_BYOS (for RHEL) <br><br> SLES_BYOS (for SUSE) <br><br> For more information, see [Azure Hybrid Use Benefit for Windows Server](https://docs.microsoft.com/azure/virtual-machines/windows/hybrid-use-benefit-licensing) <br><br> [Azure Hybrid Use Benefit for Linux Server](https://docs.microsoft.com/azure/virtual-machines/linux/azure-hybrid-benefit-linux) <br><br> Minimum api-version: 2015-06-15",
  ).nullish(),
  "extensionsTimeBudget": z.string().describe(
    "Specifies the time alloted for all extensions to start. The time duration should be between 15 minutes and 120 minutes (inclusive) and should be specified in ISO 8601 format. The default value is 90 minutes (PT1H30M). Minimum compute api-version: 2020-06-01.",
  ).nullish(),
  "scheduledEventsProfile": ScheduledEventsProfileInput.describe(
    "Specifies Scheduled Event related configurations.",
  ).nullish(),
  "userData": z.string().describe(
    "UserData for the VM, which must be base-64 encoded. Customer should not pass any secrets in here. Minimum compute api-version: 2021-03-01.",
  ).nullish(),
  "capacityReservation": CapacityReservationProfileInput.describe(
    "Specifies information about the capacity reservation that is used to allocate virtual machine. Minimum compute api-version: 2021-04-01.",
  ).nullish(),
  "applicationProfile": ApplicationProfileInput.describe(
    "Specifies the gallery applications that should be made available to the VM.",
  ).nullish(),
});

const BulkActionVmExtensionPropertiesInput = z.object({
  "forceUpdateTag": z.string().describe(
    "How the extension handler should be forced to update even if the extension configuration has not changed.",
  ).nullish(),
  "publisher": z.string().describe(
    "The name of the extension handler publisher.",
  ).nullish(),
  "type": z.string().describe(
    "Specifies the type of the extension; an example is 'CustomScriptExtension'.",
  ).nullish(),
  "typeHandlerVersion": z.string().describe(
    "Specifies the version of the script handler.",
  ).nullish(),
  "autoUpgradeMinorVersion": z.boolean().describe(
    "Indicates whether the extension should use a newer minor version if one is available at deployment time. Once deployed, however, the extension will not upgrade minor versions unless redeployed, even with this property set to true.",
  ).nullish(),
  "enableAutomaticUpgrade": z.boolean().describe(
    "Indicates whether the extension should be automatically upgraded by the platform if there is a newer version of the extension available.",
  ).nullish(),
  "settings": z.record(z.string(), z.unknown().nullable()).describe(
    "JSON formatted public settings for the extension.",
  ).nullish(),
  "protectedSettings": z.record(z.string(), z.unknown().nullable()).describe(
    "The extension can contain either protectedSettings or protectedSettingsFromKeyVault or no protected settings at all.",
  ).nullish(),
  "suppressFailures": z.boolean().describe(
    "Indicates whether failures stemming from the extension will be suppressed (Operational failures such as not connecting to the VM will not be suppressed regardless of this value). The default is false.",
  ).nullish(),
  "protectedSettingsFromKeyVault": KeyVaultSecretReferenceInput.describe(
    "The extensions protected settings that are passed by reference, and consumed from key vault",
  ).nullish(),
  "provisionAfterExtensions": z.array(z.string()).describe(
    "Collection of extension names after which this extension needs to be provisioned.",
  ).nullish(),
});

const BulkActionVMExtensionInput = z.object({
  "name": z.string().describe("The name of the virtual machine extension."),
  "properties": BulkActionVmExtensionPropertiesInput.describe(
    "Properties of the virtual machine extension.",
  ),
});

const BulkVMConfigurationInput = z.object({
  "name": z.string().describe(
    "Identifier for created virtual machine. If not passed, it will be created from resource prefix.",
  ).nullish(),
  "computeApiVersion": z.string().describe(
    "Specifies the Microsoft.Compute API version to use when creating underlying Virtual Machines.",
  ).nullish(),
  "resourceGroupName": z.string().describe(
    "Resource group name for the virtual machine.",
  ).nullish(),
  "zones": z.array(z.string()).describe("The availability zones.").nullish(),
  "plan": PlanInput.describe(
    "The marketplace image plan used for the virtual machine.",
  ).nullish(),
  "identity": VirtualMachineIdentityInput.describe(
    "The identity of the virtual machine, if configured.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extended location of the Virtual Machine.",
  ).nullish(),
  "placement": PlacementInput.describe(
    "Placement constraints for virtual machine hardware placement.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Resource tags to apply to the virtual machines created by this bulk action.",
  ).nullish(),
  "properties": BulkActionVMPropertiesInput.describe(
    "Specifies the properties of the virtual machine to be created.",
  ).nullish(),
  "vmExtensions": z.array(BulkActionVMExtensionInput).describe(
    "Virtual Machine Extensions Array to be applied to the Virtual Machines.",
  ).nullish(),
});

const ResourceProvisionPayloadInput = z.object({
  "virtualMachineBaseProfile": BulkVMConfigurationInput.describe(
    "Virtual machine profile object that contains VM properties that are common across all VMs in this batch  (if you want to create 100 VMs in this request, and they all have same vmSize, then include vmSize in baseProfile)",
  ).nullish(),
  "virtualMachineOverrides": z.array(BulkVMConfigurationInput).describe(
    "Virtual machine profile array that contains VM properties that needs to be overridden for each VM in the batch (if you want to create 100 VMs, they all need a distinct computerName property, you pass computerNames for each VM in batch in this array), service will merge baseProfile with VM specific overrides and create a merged VMProfile.",
  ).nullish(),
  "resourceCount": z.number().int().describe("Number of VMs to be created"),
  "resourcePrefix": z.string().describe(
    'if resourceOverrides doesn\'t contain "name", service will create name based of prefix and ResourceCount e.g. resourceprefix-0,resourceprefix-1..',
  ).nullish(),
});

const RetryPolicyInput = z.object({
  "retryCount": z.number().int().describe("Retry count for user request")
    .nullish(),
  "retryWindowInMinutes": z.number().int().describe(
    "Retry window in minutes for user request",
  ).nullish(),
  "onFailureAction": z.string().describe(
    "Action to take on failure Known values: Unknown, Start, Deallocate, Hibernate, Create, Delete.",
  ).nullish(),
});

const ExecutionParametersInput = z.object({
  "optimizationPreference": z.string().describe(
    "Details that could optimize the user's request Known values: Cost, Availability, CostAvailabilityBalanced.",
  ).nullish(),
  "retryPolicy": RetryPolicyInput.describe("Retry policy the user can pass")
    .nullish(),
});

const VmSizeProfileInput = z.object({
  "name": z.string().describe("The name of the VM size, eg Standard_D2ads_v5"),
  "rank": z.number().int().describe(
    "The rank of this VM size in the priority order",
  ).nullish(),
});

const PriorityProfileInput = z.object({
  "type": z.string().describe(
    "The priority type for VM allocation Known values: Regular, Spot.",
  ).nullish(),
  "allocationStrategy": z.string().describe(
    "The allocation strategy for VM size selection Known values: LowestPrice, Prioritized, CapacityOptimized.",
  ).nullish(),
});

const ZonePreferenceInput = z.object({
  "zone": z.string().describe("The zone identifier"),
  "rank": z.number().int().describe(
    "The rank of this zone in the priority order",
  ).nullish(),
});

const ZoneAllocationPolicyInput = z.object({
  "distributionStrategy": z.string().describe(
    "The distribution strategy for zone allocation Known values: BestEffortSingleZone, Prioritized, BestEffortBalanced, StrictBalanced.",
  ),
  "zonePreferences": z.array(ZonePreferenceInput).describe(
    "The zone preferences for allocation priority",
  ).nullish(),
});

const FlexPropertiesInput = z.object({
  "vmSizeProfiles": z.array(VmSizeProfileInput).describe(
    "The list of VM size profiles to use for flex creation",
  ),
  "osType": z.string().describe(
    "The operating system type for the VMs Known values: Windows, Linux.",
  ),
  "priorityProfile": PriorityProfileInput.describe(
    "The priority profile for VM allocation",
  ),
  "zoneAllocationPolicy": ZoneAllocationPolicyInput.describe(
    "The zone allocation policy for distributing VMs across availability zones",
  ).nullish(),
});

const ResourceProvisionFlexPayloadInput = z.object({
  "virtualMachineBaseProfile": BulkVMConfigurationInput.describe(
    "JSON object that contains VM properties that are common across all VMs in this batch",
  ).nullish(),
  "virtualMachineOverrides": z.array(BulkVMConfigurationInput).describe(
    "JSON array that contains VM properties that should be overridden for each VM in the batch",
  ).nullish(),
  "resourceCount": z.number().int().describe("Number of VMs to be created"),
  "resourcePrefix": z.string().describe(
    "If resourceOverrides doesn't contain name, service will create name based on prefix and resourceCount",
  ).nullish(),
  "flexProperties": FlexPropertiesInput.describe(
    "The flex properties for flexible VM creation",
  ),
});

const ResourcesInput = z.object({
  "ids": z.array(z.string()).describe("The resource ids used for the request"),
});

const ScheduleInput = z.object({
  "deadline": z.string().describe("The deadline for the operation").nullish(),
  "deadLine": z.string().describe("The deadline for the operation").nullish(),
  "timezone": z.string().describe("The timezone for the operation").nullish(),
  "timeZone": z.string().describe("The timezone for the operation").nullish(),
  "deadlineType": z.string().describe(
    "The deadlinetype of the operation, this can either be InitiateAt or CompleteBy Known values: Unknown, InitiateAt, CompleteBy.",
  ),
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
});

/** Swamp extension model for Microsoft.ComputeSchedule operations. Registered at `@swamp/azure/computeschedule/provider`. */
export const model = {
  type: "@swamp/azure/computeschedule/provider",
  version: "2027.01.01.1",
  upgrades: [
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
    result: {
      description:
        "Response body of a method, stored as provider-<method>; each run is a new version",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    "listOccurrenceByVms": {
      description: "List OccurrenceExtensionResource resources by parent",
      arguments: z.object({
        "resourceUri": z.string().describe("Path parameter resourceUri."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listOccurrenceByVms"],
          OPS["listOccurrenceByVms"],
          "listOccurrenceByVms",
          args,
          false,
        ),
    },
    "listByVms": {
      description: "List ScheduledActionResources resources by parent",
      arguments: z.object({
        "resourceUri": z.string().describe("Path parameter resourceUri."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listByVms"],
          OPS["listByVms"],
          "listByVms",
          args,
          false,
        ),
    },
    "virtualMachinesCancelOperations": {
      description:
        "VirtualMachinesCancelOperations: Cancel a previously submitted (start/deallocate/hibernate) request",
      arguments: z.object({
        "locationparameter": z.string().describe(
          "Path parameter locationparameter.",
        ),
        "operationIds": z.array(z.string()).describe(
          "The list of operation ids to cancel operations on",
        ).nullish(),
        "correlationid": z.string().describe("CorrelationId item").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["virtualMachinesCancelOperations"],
          OPS["virtualMachinesCancelOperations"],
          "virtualMachinesCancelOperations",
          args,
          false,
        ),
    },
    "virtualMachinesExecuteCreate": {
      description:
        "[PRIVATE PREVIEW]: VirtualMachinesExecuteCreate: Execute create operation for a batch of virtual machines, this operation is triggered as soon as Computeschedule receives it.",
      arguments: z.object({
        "locationparameter": z.string().describe(
          "Path parameter locationparameter.",
        ),
        "resourceConfigParameters": ResourceProvisionPayloadInput.describe(
          "resource creation payload",
        ).nullish(),
        "executionParameters": ExecutionParametersInput.describe(
          "The execution parameters for the request",
        ).nullish(),
        "correlationid": z.string().describe("CorrelationId item").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["virtualMachinesExecuteCreate"],
          OPS["virtualMachinesExecuteCreate"],
          "virtualMachinesExecuteCreate",
          args,
          false,
        ),
    },
    "virtualMachinesExecuteCreateFlex": {
      description:
        "VirtualMachinesExecuteCreateFlex: Execute create operation for a batch of virtual machines with flex properties, this operation is triggered as soon as Computeschedule receives it.",
      arguments: z.object({
        "locationparameter": z.string().describe(
          "Path parameter locationparameter.",
        ),
        "resourceConfigParameters": ResourceProvisionFlexPayloadInput.describe(
          "Resource creation payload with flex properties",
        ).nullish(),
        "executionParameters": ExecutionParametersInput.describe(
          "The execution parameters for the request",
        ).nullish(),
        "correlationid": z.string().describe("Correlationid item").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["virtualMachinesExecuteCreateFlex"],
          OPS["virtualMachinesExecuteCreateFlex"],
          "virtualMachinesExecuteCreateFlex",
          args,
          false,
        ),
    },
    "virtualMachinesExecuteDeallocate": {
      description:
        "VirtualMachinesExecuteDeallocate: Execute deallocate operation for a batch of virtual machines, this operation is triggered as soon as Computeschedule receives it.",
      arguments: z.object({
        "locationparameter": z.string().describe(
          "Path parameter locationparameter.",
        ),
        "executionParameters": ExecutionParametersInput.describe(
          "The execution parameters for the request",
        ).nullish(),
        "resources": ResourcesInput.describe("The resources for the request")
          .nullish(),
        "correlationid": z.string().describe("CorrelationId item").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["virtualMachinesExecuteDeallocate"],
          OPS["virtualMachinesExecuteDeallocate"],
          "virtualMachinesExecuteDeallocate",
          args,
          false,
        ),
    },
    "virtualMachinesExecuteDelete": {
      description:
        "[PRIVATE PREVIEW]: VirtualMachinesExecuteDelete: Execute delete operation for a batch of virtual machines, this operation is triggered as soon as Computeschedule receives it.",
      arguments: z.object({
        "locationparameter": z.string().describe(
          "Path parameter locationparameter.",
        ),
        "executionParameters": ExecutionParametersInput.describe(
          "The execution parameters for the request",
        ).nullish(),
        "resources": ResourcesInput.describe("The resources for the request")
          .nullish(),
        "correlationid": z.string().describe("CorrelationId item").nullish(),
        "forceDeletion": z.boolean().describe("Forced delete resource item")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["virtualMachinesExecuteDelete"],
          OPS["virtualMachinesExecuteDelete"],
          "virtualMachinesExecuteDelete",
          args,
          false,
        ),
    },
    "virtualMachinesExecuteHibernate": {
      description:
        "VirtualMachinesExecuteHibernate: Execute hibernate operation for a batch of virtual machines, this operation is triggered as soon as Computeschedule receives it.",
      arguments: z.object({
        "locationparameter": z.string().describe(
          "Path parameter locationparameter.",
        ),
        "executionParameters": ExecutionParametersInput.describe(
          "The execution parameters for the request",
        ).nullish(),
        "resources": ResourcesInput.describe("The resources for the request")
          .nullish(),
        "correlationid": z.string().describe("CorrelationId item").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["virtualMachinesExecuteHibernate"],
          OPS["virtualMachinesExecuteHibernate"],
          "virtualMachinesExecuteHibernate",
          args,
          false,
        ),
    },
    "virtualMachinesExecuteStart": {
      description:
        "VirtualMachinesExecuteStart: Execute start operation for a batch of virtual machines, this operation is triggered as soon as Computeschedule receives it.",
      arguments: z.object({
        "locationparameter": z.string().describe(
          "Path parameter locationparameter.",
        ),
        "executionParameters": ExecutionParametersInput.describe(
          "The execution parameters for the request",
        ).nullish(),
        "resources": ResourcesInput.describe("The resources for the request")
          .nullish(),
        "correlationid": z.string().describe("CorrelationId item").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["virtualMachinesExecuteStart"],
          OPS["virtualMachinesExecuteStart"],
          "virtualMachinesExecuteStart",
          args,
          false,
        ),
    },
    "virtualMachinesGetOperationErrors": {
      description:
        "VirtualMachinesGetOperationErrors: Get error details on operation errors (like transient errors encountered, additional logs) if they exist.",
      arguments: z.object({
        "locationparameter": z.string().describe(
          "Path parameter locationparameter.",
        ),
        "operationIds": z.array(z.string()).describe(
          "The list of operation ids to query errors of",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["virtualMachinesGetOperationErrors"],
          OPS["virtualMachinesGetOperationErrors"],
          "virtualMachinesGetOperationErrors",
          args,
          false,
        ),
    },
    "virtualMachinesSubmitDeallocate": {
      description:
        "VirtualMachinesSubmitDeallocate: Schedule deallocate operation for a batch of virtual machines at datetime in future.",
      arguments: z.object({
        "locationparameter": z.string().describe(
          "Path parameter locationparameter.",
        ),
        "schedule": ScheduleInput.describe("The schedule for the request")
          .nullish(),
        "executionParameters": ExecutionParametersInput.describe(
          "The execution parameters for the request",
        ).nullish(),
        "resources": ResourcesInput.describe("The resources for the request")
          .nullish(),
        "correlationid": z.string().describe("CorrelationId item").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["virtualMachinesSubmitDeallocate"],
          OPS["virtualMachinesSubmitDeallocate"],
          "virtualMachinesSubmitDeallocate",
          args,
          false,
        ),
    },
    "virtualMachinesSubmitHibernate": {
      description:
        "VirtualMachinesSubmitHibernate: Schedule hibernate operation for a batch of virtual machines at datetime in future.",
      arguments: z.object({
        "locationparameter": z.string().describe(
          "Path parameter locationparameter.",
        ),
        "schedule": ScheduleInput.describe("The schedule for the request")
          .nullish(),
        "executionParameters": ExecutionParametersInput.describe(
          "The execution parameters for the request",
        ).nullish(),
        "resources": ResourcesInput.describe("The resources for the request")
          .nullish(),
        "correlationid": z.string().describe("CorrelationId item").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["virtualMachinesSubmitHibernate"],
          OPS["virtualMachinesSubmitHibernate"],
          "virtualMachinesSubmitHibernate",
          args,
          false,
        ),
    },
    "virtualMachinesSubmitStart": {
      description:
        "VirtualMachinesSubmitStart: Schedule start operation for a batch of virtual machines at datetime in future.",
      arguments: z.object({
        "locationparameter": z.string().describe(
          "Path parameter locationparameter.",
        ),
        "schedule": ScheduleInput.describe("The schedule for the request")
          .nullish(),
        "executionParameters": ExecutionParametersInput.describe(
          "The execution parameters for the request",
        ).nullish(),
        "resources": ResourcesInput.describe("The resources for the request")
          .nullish(),
        "correlationid": z.string().describe("CorrelationId item").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["virtualMachinesSubmitStart"],
          OPS["virtualMachinesSubmitStart"],
          "virtualMachinesSubmitStart",
          args,
          false,
        ),
    },
  },
};
