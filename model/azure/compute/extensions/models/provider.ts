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

// Auto-generated extension model for @swamp/azure/compute/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Compute operations with no resource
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
    "path": "/{resourceUri}/providers/Microsoft.Compute/associatedOccurrences",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
    ],
    "pathArgs": {
      "resourceUri": "resourceUri",
    },
  },
  "listByVms": {
    "verb": "GET",
    "path":
      "/{resourceUri}/providers/Microsoft.Compute/associatedScheduledActions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
    ],
    "pathArgs": {
      "resourceUri": "resourceUri",
    },
  },
  "tenantLevelGallerySharingAccept": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Compute/locations/{location}/tenantLevelSharedGallerySubscriptions/{sharedGallerySubscriptionId}/sharedGalleries/{sharedGalleryName}/accept",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-04-01",
      "2026-03-03",
      "2026-03-01",
      "2025-12-03",
    ],
    "pathArgs": {
      "location": "location",
      "sharedGallerySubscriptionId": "sharedGallerySubscriptionId",
      "sharedGalleryName": "sharedGalleryName",
    },
  },
  "tenantLevelGallerySharingReject": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Compute/locations/{location}/tenantLevelSharedGallerySubscriptions/{sharedGallerySubscriptionId}/sharedGalleries/{sharedGalleryName}/reject",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-04-01",
      "2026-03-03",
      "2026-03-01",
      "2025-12-03",
    ],
    "pathArgs": {
      "location": "location",
      "sharedGallerySubscriptionId": "sharedGallerySubscriptionId",
      "sharedGalleryName": "sharedGalleryName",
    },
  },
  "listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/bulkCreate",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-16",
      "2026-10-06-preview",
      "2026-09-06-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "bulkCreateCustomListBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/bulkCreateCustom",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-16",
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "diagnosticsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/diagnostics",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2021-06-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "diskInspectionGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/diagnostics/diskInspection",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2021-06-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "register": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/diagnostics/diskInspection/registerStorageConfiguration",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "storageAccountId",
        "wire": "storageAccountId",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-02-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2021-06-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "diskInspectionCreate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/diagnostics/diskInspection/run",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceId",
        "wire": "resourceId",
      },
      {
        "arg": "manifest",
        "wire": "manifest",
      },
      {
        "arg": "uploadSasUri",
        "wire": "uploadSasUri",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-02-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2021-06-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "validate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/diagnostics/diskInspection/validateStorageConfiguration",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2021-06-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "spotPlacementRecommenderGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/diagnostics/spotPlacementRecommender",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "post": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/diagnostics/spotPlacementRecommender/generate",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "desiredLocations",
        "wire": "desiredLocations",
      },
      {
        "arg": "desiredSizes",
        "wire": "desiredSizes",
      },
      {
        "arg": "desiredCount",
        "wire": "desiredCount",
      },
      {
        "arg": "availabilityZones",
        "wire": "availabilityZones",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "virtualMachineImagesEdgeZoneListPublishers": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/edgeZones/{edgeZone}/publishers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
    ],
    "pathArgs": {
      "location": "location",
      "edgeZone": "edgeZone",
    },
  },
  "listOffers": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/edgeZones/{edgeZone}/publishers/{publisherName}/artifacttypes/vmimage/offers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
    ],
    "pathArgs": {
      "location": "location",
      "edgeZone": "edgeZone",
      "publisherName": "publisherName",
    },
  },
  "listSkus": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/edgeZones/{edgeZone}/publishers/{publisherName}/artifacttypes/vmimage/offers/{offer}/skus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
    ],
    "pathArgs": {
      "location": "location",
      "edgeZone": "edgeZone",
      "publisherName": "publisherName",
      "offer": "offer",
    },
  },
  "virtualMachineImagesEdgeZoneList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/edgeZones/{edgeZone}/publishers/{publisherName}/artifacttypes/vmimage/offers/{offer}/skus/{skus}/versions",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
    ],
    "pathArgs": {
      "location": "location",
      "edgeZone": "edgeZone",
      "publisherName": "publisherName",
      "offer": "offer",
      "skus": "skus",
    },
  },
  "listByEdgeZone": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/edgeZones/{edgeZone}/vmimages",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
    ],
    "pathArgs": {
      "location": "location",
      "edgeZone": "edgeZone",
    },
  },
  "launchBulkInstancesOperationListBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/launchBulkInstancesOperations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-06-preview",
      "2026-07-06-preview",
      "2026-04-06-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "exportRequestRateByInterval": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/logAnalytics/apiAccess/getRequestRateByInterval",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "blobContainerSasUri",
        "wire": "blobContainerSasUri",
      },
      {
        "arg": "fromTime",
        "wire": "fromTime",
      },
      {
        "arg": "toTime",
        "wire": "toTime",
      },
      {
        "arg": "groupByThrottlePolicy",
        "wire": "groupByThrottlePolicy",
      },
      {
        "arg": "groupByOperationName",
        "wire": "groupByOperationName",
      },
      {
        "arg": "groupByResourceName",
        "wire": "groupByResourceName",
      },
      {
        "arg": "groupByClientApplicationId",
        "wire": "groupByClientApplicationId",
      },
      {
        "arg": "groupByUserAgent",
        "wire": "groupByUserAgent",
      },
      {
        "arg": "intervalLength",
        "wire": "intervalLength",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "exportThrottledRequests": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/logAnalytics/apiAccess/getThrottledRequests",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "blobContainerSasUri",
        "wire": "blobContainerSasUri",
      },
      {
        "arg": "fromTime",
        "wire": "fromTime",
      },
      {
        "arg": "toTime",
        "wire": "toTime",
      },
      {
        "arg": "groupByThrottlePolicy",
        "wire": "groupByThrottlePolicy",
      },
      {
        "arg": "groupByOperationName",
        "wire": "groupByOperationName",
      },
      {
        "arg": "groupByResourceName",
        "wire": "groupByResourceName",
      },
      {
        "arg": "groupByClientApplicationId",
        "wire": "groupByClientApplicationId",
      },
      {
        "arg": "groupByUserAgent",
        "wire": "groupByUserAgent",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "computePlacementScoresGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/placementScores/regular",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-05",
      "2026-10-05-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "computePlacementScoresPost": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/placementScores/regular/generate",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "desiredLocations",
        "wire": "desiredLocations",
      },
      {
        "arg": "desiredSizes",
        "wire": "desiredSizes",
      },
      {
        "arg": "desiredCount",
        "wire": "desiredCount",
      },
      {
        "arg": "availabilityZones",
        "wire": "availabilityZones",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-05",
      "2026-10-05-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "spotPlacementScoresGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/placementScores/spot",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-05",
      "2026-10-05-preview",
      "2026-09-05-preview",
      "2026-05-05-preview",
      "2025-06-05",
      "2025-02-01-preview",
      "2024-06-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "spotPlacementScoresPost": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/placementScores/spot/generate",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "desiredLocations",
        "wire": "desiredLocations",
      },
      {
        "arg": "desiredSizes",
        "wire": "desiredSizes",
      },
      {
        "arg": "desiredCount",
        "wire": "desiredCount",
      },
      {
        "arg": "availabilityZones",
        "wire": "availabilityZones",
      },
      {
        "arg": "priority",
        "wire": "priority",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-05",
      "2026-10-05-preview",
      "2026-09-05-preview",
      "2026-05-05-preview",
      "2025-06-05",
      "2025-02-01-preview",
      "2024-06-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "listPublishers": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/publishers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "listTypes": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/publishers/{publisherName}/artifacttypes/vmextension/types",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
    ],
    "pathArgs": {
      "location": "location",
      "publisherName": "publisherName",
    },
  },
  "virtualMachineImagesListOffers": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/publishers/{publisherName}/artifacttypes/vmimage/offers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
    ],
    "pathArgs": {
      "location": "location",
      "publisherName": "publisherName",
    },
  },
  "virtualMachineImagesListSkus": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/publishers/{publisherName}/artifacttypes/vmimage/offers/{offer}/skus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
    ],
    "pathArgs": {
      "location": "location",
      "publisherName": "publisherName",
      "offer": "offer",
    },
  },
  "virtualMachineImagesList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/publishers/{publisherName}/artifacttypes/vmimage/offers/{offer}/skus/{skus}/versions",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
    ],
    "pathArgs": {
      "location": "location",
      "publisherName": "publisherName",
      "offer": "offer",
      "skus": "skus",
    },
  },
  "listWithProperties": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/publishers/{publisherName}/artifacttypes/vmimage/offers/{offer}/skus/{skus}/versions?$expand=Properties",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
    ],
    "pathArgs": {
      "location": "location",
      "publisherName": "publisherName",
      "offer": "offer",
      "skus": "skus",
    },
  },
  "virtualMachineRunCommandsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/runCommands",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "sharedGalleriesList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/sharedGalleries",
    "lro": false,
    "query": [
      {
        "arg": "sharedTo",
        "wire": "sharedTo",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-03",
      "2026-03-01",
      "2025-12-03",
      "2025-11-01",
      "2025-04-01",
      "2025-03-03",
      "2024-11-01",
      "2024-03-03",
      "2023-07-03",
      "2022-08-03",
      "2022-03-03",
      "2022-01-03",
      "2021-07-01",
      "2020-09-30",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "gallerySharingAccept": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/sharedGallerySubscriptions/{sharedGallerySubscriptionId}/sharedGalleries/{sharedGalleryName}/accept",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-04-01",
      "2026-03-03",
      "2026-03-01",
      "2025-12-03",
    ],
    "pathArgs": {
      "location": "location",
      "sharedGallerySubscriptionId": "sharedGallerySubscriptionId",
      "sharedGalleryName": "sharedGalleryName",
    },
  },
  "gallerySharingReject": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/sharedGallerySubscriptions/{sharedGallerySubscriptionId}/sharedGalleries/{sharedGalleryName}/reject",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-04-01",
      "2026-03-03",
      "2026-03-01",
      "2025-12-03",
    ],
    "pathArgs": {
      "location": "location",
      "sharedGallerySubscriptionId": "sharedGallerySubscriptionId",
      "sharedGalleryName": "sharedGalleryName",
    },
  },
  "skuMixPlacementScoresGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/skuMixPlacementScores/recommendations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-05-preview",
      "2026-09-05-preview",
      "2026-05-05-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "skuMixPlacementScoresPost": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/skuMixPlacementScores/recommendations/generate",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "zones",
        "wire": "zones",
      },
      {
        "arg": "capacityProfile",
        "wire": "capacityProfile",
      },
      {
        "arg": "instanceDescription",
        "wire": "instanceDescription",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-05-preview",
      "2026-09-05-preview",
      "2026-05-05-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "usageList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/usages",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "listByLocation": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/virtualMachines",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "virtualMachineScaleSetsListByLocation": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/virtualMachineScaleSets",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "attributeBasedVMSizeRecommenderPost": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/vmSizeRecommendations/vmAttributeBased/generate",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "regularPriorityProfile",
        "wire": "regularPriorityProfile",
      },
      {
        "arg": "spotPriorityProfile",
        "wire": "spotPriorityProfile",
      },
      {
        "arg": "recommendationProperties",
        "wire": "recommendationProperties",
      },
      {
        "arg": "resourceProperties",
        "wire": "resourceProperties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "virtualMachineSizesList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/vmSizes",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "resourceSkusList": {
    "verb": "GET",
    "path": "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/skus",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "includeExtendedLocations",
        "wire": "includeExtendedLocations",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2021-07-01",
      "2019-04-01",
      "2017-09-01",
      "2017-03-30",
    ],
  },
  "bulkAcknowledgeOperationErrors": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/locations/{location}/acknowledgeBulkOperationErrors",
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
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "location": "location",
    },
  },
  "bulkListOperationErrors": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/locations/{location}/listBulkOperationErrors",
    "lro": false,
    "query": [
      {
        "arg": "lookbackInMinutes",
        "wire": "lookbackInMinutes",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "location": "location",
    },
  },
  "bulkCancel": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/locations/{location}/virtualMachinesBulkCancel",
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
      "2026-10-16",
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
      "2026-06-06",
      "2026-04-06-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "location": "location",
    },
  },
  "bulkCreate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/locations/{location}/virtualMachinesBulkCreate",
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
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-06-preview",
      "2026-07-06-preview",
      "2026-04-06-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "location": "location",
    },
  },
  "bulkDeallocate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/locations/{location}/virtualMachinesBulkDeallocate",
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
        "arg": "resourcesWithContext",
        "wire": "resourcesWithContext",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-16",
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
      "2026-06-06",
      "2026-04-06-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "location": "location",
    },
  },
  "bulkDelete": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/locations/{location}/virtualMachinesBulkDelete",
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
        "arg": "resourcesWithContext",
        "wire": "resourcesWithContext",
      },
      {
        "arg": "forceDeletion",
        "wire": "forceDeletion",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-16",
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
      "2026-06-06",
      "2026-04-06-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "location": "location",
    },
  },
  "bulkHibernate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/locations/{location}/virtualMachinesBulkHibernate",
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
        "arg": "resourcesWithContext",
        "wire": "resourcesWithContext",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-16",
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
      "2026-06-06",
      "2026-04-06-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "location": "location",
    },
  },
  "bulkReimage": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/locations/{location}/virtualMachinesBulkReimage",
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
        "arg": "resourcesWithContext",
        "wire": "resourcesWithContext",
      },
      {
        "arg": "reimageParameters",
        "wire": "reimageParameters",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
      "2026-04-06-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "location": "location",
    },
  },
  "bulkStart": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/locations/{location}/virtualMachinesBulkStart",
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
        "arg": "resourcesWithContext",
        "wire": "resourcesWithContext",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-16",
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
      "2026-06-06",
      "2026-04-06-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "location": "location",
    },
  },
  "bulkVdiFlexCreate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/locations/{location}/virtualMachinesBulkVdiFlexCreate",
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
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-06-preview",
      "2026-07-06-preview",
      "2026-04-06-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "location": "location",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "listOccurrenceByVms": {
    "provider": "Microsoft.Compute",
    "resourceType": "associatedOccurrences",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
    ],
    "fieldVersions": [],
  },
  "listByVms": {
    "provider": "Microsoft.Compute",
    "resourceType": "associatedScheduledActions",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
    ],
    "fieldVersions": [],
  },
  "tenantLevelGallerySharingAccept": {
    "provider": "Microsoft.Compute",
    "resourceType":
      "locations/tenantLevelSharedGallerySubscriptions/sharedGalleries/accept",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2026-03-03",
      "2026-03-01",
      "2025-12-03",
    ],
    "fieldVersions": [],
  },
  "tenantLevelGallerySharingReject": {
    "provider": "Microsoft.Compute",
    "resourceType":
      "locations/tenantLevelSharedGallerySubscriptions/sharedGalleries/reject",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2026-03-03",
      "2026-03-01",
      "2025-12-03",
    ],
    "fieldVersions": [],
  },
  "listBySubscription": {
    "provider": "Microsoft.Compute",
    "resourceType": "locations/bulkCreate",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-10-16",
      "2026-10-06-preview",
      "2026-09-06-preview",
    ],
    "fieldVersions": [],
  },
  "bulkCreateCustomListBySubscription": {
    "provider": "Microsoft.Compute",
    "resourceType": "locations/bulkCreateCustom",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-10-16",
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
    ],
    "fieldVersions": [],
  },
  "diagnosticsList": {
    "provider": "Microsoft.Compute",
    "resourceType": "locations/diagnostics",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-02-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2021-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "diskInspectionGet": {
    "provider": "Microsoft.Compute",
    "resourceType": "locations/diagnostics/diskInspection",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-02-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2021-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "register": {
    "provider": "Microsoft.Compute",
    "resourceType":
      "locations/diagnostics/diskInspection/registerStorageConfiguration",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-02-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2021-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "diskInspectionCreate": {
    "provider": "Microsoft.Compute",
    "resourceType": "locations/diagnostics/diskInspection/run",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-02-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2021-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "validate": {
    "provider": "Microsoft.Compute",
    "resourceType":
      "locations/diagnostics/diskInspection/validateStorageConfiguration",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-02-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2021-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "spotPlacementRecommenderGet": {
    "provider": "Microsoft.Compute",
    "resourceType": "locations/diagnostics/spotPlacementRecommender",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-02-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
    ],
    "fieldVersions": [],
  },
  "post": {
    "provider": "Microsoft.Compute",
    "resourceType": "locations/diagnostics/spotPlacementRecommender/generate",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-02-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
    ],
    "fieldVersions": [],
  },
  "virtualMachineImagesEdgeZoneListPublishers": {
    "provider": "Microsoft.Compute",
    "resourceType": "locations/edgeZones/publishers",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
    ],
    "fieldVersions": [],
  },
  "listOffers": {
    "provider": "Microsoft.Compute",
    "resourceType":
      "locations/edgeZones/publishers/artifacttypes/vmimage/offers",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
    ],
    "fieldVersions": [],
  },
  "listSkus": {
    "provider": "Microsoft.Compute",
    "resourceType":
      "locations/edgeZones/publishers/artifacttypes/vmimage/offers/skus",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
    ],
    "fieldVersions": [],
  },
  "virtualMachineImagesEdgeZoneList": {
    "provider": "Microsoft.Compute",
    "resourceType":
      "locations/edgeZones/publishers/artifacttypes/vmimage/offers/skus/versions",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
    ],
    "fieldVersions": [],
  },
  "listByEdgeZone": {
    "provider": "Microsoft.Compute",
    "resourceType": "locations/edgeZones/vmimages",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
    ],
    "fieldVersions": [],
  },
  "launchBulkInstancesOperationListBySubscription": {
    "provider": "Microsoft.Compute",
    "resourceType": "locations/launchBulkInstancesOperations",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-08-06-preview",
      "2026-07-06-preview",
      "2026-04-06-preview",
    ],
    "fieldVersions": [],
  },
  "exportRequestRateByInterval": {
    "provider": "Microsoft.Compute",
    "resourceType": "locations/logAnalytics/apiAccess/getRequestRateByInterval",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
    ],
    "fieldVersions": [],
  },
  "exportThrottledRequests": {
    "provider": "Microsoft.Compute",
    "resourceType": "locations/logAnalytics/apiAccess/getThrottledRequests",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
    ],
    "fieldVersions": [],
  },
  "computePlacementScoresGet": {
    "provider": "Microsoft.Compute",
    "resourceType": "locations/placementScores/regular",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-12-05",
      "2026-10-05-preview",
    ],
    "fieldVersions": [],
  },
  "computePlacementScoresPost": {
    "provider": "Microsoft.Compute",
    "resourceType": "locations/placementScores/regular/generate",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-12-05",
      "2026-10-05-preview",
    ],
    "fieldVersions": [],
  },
  "spotPlacementScoresGet": {
    "provider": "Microsoft.Compute",
    "resourceType": "locations/placementScores/spot",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-12-05",
      "2026-10-05-preview",
      "2026-09-05-preview",
      "2026-05-05-preview",
      "2025-06-05",
      "2025-02-01-preview",
      "2024-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "spotPlacementScoresPost": {
    "provider": "Microsoft.Compute",
    "resourceType": "locations/placementScores/spot/generate",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-12-05",
      "2026-10-05-preview",
      "2026-09-05-preview",
      "2026-05-05-preview",
      "2025-06-05",
      "2025-02-01-preview",
      "2024-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "listPublishers": {
    "provider": "Microsoft.Compute",
    "resourceType": "locations/publishers",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
    ],
    "fieldVersions": [],
  },
  "listTypes": {
    "provider": "Microsoft.Compute",
    "resourceType": "locations/publishers/artifacttypes/vmextension/types",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
    ],
    "fieldVersions": [],
  },
  "virtualMachineImagesListOffers": {
    "provider": "Microsoft.Compute",
    "resourceType": "locations/publishers/artifacttypes/vmimage/offers",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
    ],
    "fieldVersions": [],
  },
  "virtualMachineImagesListSkus": {
    "provider": "Microsoft.Compute",
    "resourceType": "locations/publishers/artifacttypes/vmimage/offers/skus",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
    ],
    "fieldVersions": [],
  },
  "virtualMachineImagesList": {
    "provider": "Microsoft.Compute",
    "resourceType":
      "locations/publishers/artifacttypes/vmimage/offers/skus/versions",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
    ],
    "fieldVersions": [],
  },
  "listWithProperties": {
    "provider": "Microsoft.Compute",
    "resourceType":
      "locations/publishers/artifacttypes/vmimage/offers/skus/versions",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
    ],
    "fieldVersions": [],
  },
  "virtualMachineRunCommandsList": {
    "provider": "Microsoft.Compute",
    "resourceType": "locations/runCommands",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
    ],
    "fieldVersions": [],
  },
  "sharedGalleriesList": {
    "provider": "Microsoft.Compute",
    "resourceType": "locations/sharedGalleries",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2026-03-03",
      "2026-03-01",
      "2025-12-03",
      "2025-11-01",
      "2025-04-01",
      "2025-03-03",
      "2024-11-01",
      "2024-03-03",
      "2023-07-03",
      "2022-08-03",
      "2022-03-03",
      "2022-01-03",
      "2021-07-01",
      "2020-09-30",
    ],
    "fieldVersions": [],
  },
  "gallerySharingAccept": {
    "provider": "Microsoft.Compute",
    "resourceType":
      "locations/sharedGallerySubscriptions/sharedGalleries/accept",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2026-03-03",
      "2026-03-01",
      "2025-12-03",
    ],
    "fieldVersions": [],
  },
  "gallerySharingReject": {
    "provider": "Microsoft.Compute",
    "resourceType":
      "locations/sharedGallerySubscriptions/sharedGalleries/reject",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2026-03-03",
      "2026-03-01",
      "2025-12-03",
    ],
    "fieldVersions": [],
  },
  "skuMixPlacementScoresGet": {
    "provider": "Microsoft.Compute",
    "resourceType": "locations/skuMixPlacementScores/recommendations",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-10-05-preview",
      "2026-09-05-preview",
      "2026-05-05-preview",
    ],
    "fieldVersions": [],
  },
  "skuMixPlacementScoresPost": {
    "provider": "Microsoft.Compute",
    "resourceType": "locations/skuMixPlacementScores/recommendations/generate",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-10-05-preview",
      "2026-09-05-preview",
      "2026-05-05-preview",
    ],
    "fieldVersions": [],
  },
  "usageList": {
    "provider": "Microsoft.Compute",
    "resourceType": "locations/usages",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
    ],
    "fieldVersions": [],
  },
  "listByLocation": {
    "provider": "Microsoft.Compute",
    "resourceType": "locations/virtualMachines",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
    ],
    "fieldVersions": [],
  },
  "virtualMachineScaleSetsListByLocation": {
    "provider": "Microsoft.Compute",
    "resourceType": "locations/virtualMachineScaleSets",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
    ],
    "fieldVersions": [],
  },
  "attributeBasedVMSizeRecommenderPost": {
    "provider": "Microsoft.Compute",
    "resourceType": "locations/vmSizeRecommendations/vmAttributeBased/generate",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-02-01-preview",
    ],
    "fieldVersions": [],
  },
  "virtualMachineSizesList": {
    "provider": "Microsoft.Compute",
    "resourceType": "locations/vmSizes",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
    ],
    "fieldVersions": [],
  },
  "resourceSkusList": {
    "provider": "Microsoft.Compute",
    "resourceType": "skus",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2021-07-01",
      "2019-04-01",
      "2017-09-01",
      "2017-03-30",
    ],
    "fieldVersions": [],
  },
  "bulkAcknowledgeOperationErrors": {
    "provider": "Microsoft.Compute",
    "resourceType": "locations/acknowledgeBulkOperationErrors",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
    ],
    "fieldVersions": [],
  },
  "bulkListOperationErrors": {
    "provider": "Microsoft.Compute",
    "resourceType": "locations/listBulkOperationErrors",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
    ],
    "fieldVersions": [],
  },
  "bulkCancel": {
    "provider": "Microsoft.Compute",
    "resourceType": "locations/virtualMachinesBulkCancel",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-10-16",
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
      "2026-06-06",
      "2026-04-06-preview",
    ],
    "fieldVersions": [],
  },
  "bulkCreate": {
    "provider": "Microsoft.Compute",
    "resourceType": "locations/virtualMachinesBulkCreate",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-08-06-preview",
      "2026-07-06-preview",
      "2026-04-06-preview",
    ],
    "fieldVersions": [],
  },
  "bulkDeallocate": {
    "provider": "Microsoft.Compute",
    "resourceType": "locations/virtualMachinesBulkDeallocate",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-10-16",
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
      "2026-06-06",
      "2026-04-06-preview",
    ],
    "fieldVersions": [],
  },
  "bulkDelete": {
    "provider": "Microsoft.Compute",
    "resourceType": "locations/virtualMachinesBulkDelete",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-10-16",
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
      "2026-06-06",
      "2026-04-06-preview",
    ],
    "fieldVersions": [],
  },
  "bulkHibernate": {
    "provider": "Microsoft.Compute",
    "resourceType": "locations/virtualMachinesBulkHibernate",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-10-16",
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
      "2026-06-06",
      "2026-04-06-preview",
    ],
    "fieldVersions": [],
  },
  "bulkReimage": {
    "provider": "Microsoft.Compute",
    "resourceType": "locations/virtualMachinesBulkReimage",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
      "2026-04-06-preview",
    ],
    "fieldVersions": [],
  },
  "bulkStart": {
    "provider": "Microsoft.Compute",
    "resourceType": "locations/virtualMachinesBulkStart",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-10-16",
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
      "2026-06-06",
      "2026-04-06-preview",
    ],
    "fieldVersions": [],
  },
  "bulkVdiFlexCreate": {
    "provider": "Microsoft.Compute",
    "resourceType": "locations/virtualMachinesBulkVdiFlexCreate",
    "instancePath": "/providers/Microsoft.Compute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-08-06-preview",
      "2026-07-06-preview",
      "2026-04-06-preview",
    ],
    "fieldVersions": [],
  },
};

const ResourceSizeInput = z.object({
  "sku": z.string().describe("The resource's CRP virtual machine SKU size.")
    .nullish(),
});

const ResourceSizeInput2 = z.object({
  "sku": z.string().describe("The resource's CRP virtual machine SKU size.")
    .nullish(),
});

const SkuMixPlacementSpotPriorityProfileInput = z.object({
  "maxPricePerVm": z.number().describe(
    "Maximum price per VM the customer is willing to pay. Default: -1 (no price restriction).",
  ).nullish(),
});

const SkuMixPlacementZonePreferenceInput = z.object({
  "zone": z.string().describe('Logical zone (e.g. "1", "2", "3").'),
  "rank": z.number().int().describe(
    "Rank of the zone. Lower values = higher priority (0 is highest).",
  ).nullish(),
  "targetMaxCapacity": z.number().int().describe(
    "Best-effort limit to avoid allocating more than this count within the zone. Used with the Prioritized strategy.",
  ).nullish(),
});

const SkuMixPlacementZoneAllocationPolicyInput = z.object({
  "distributionStrategy": z.string().describe(
    "Distribution strategy for allocating capacity across zones. Known values: BestEffortBalanced, Prioritized, BestEffortSingleZone.",
  ).nullish(),
  "zonePreferences": z.array(SkuMixPlacementZonePreferenceInput).describe(
    "Per-zone allocation preferences. Used with the Prioritized strategy.",
  ).nullish(),
});

const SkuMixPlacementCapacityProfileInput = z.object({
  "capacity": z.number().int().describe(
    "The capacity to run the workload. For VMs: [1..10,000]. For vCPUs: [1..100,000].",
  ),
  "capacityType": z.string().describe(
    "The unit type for the capacity value. Known values: VM, VCpu.",
  ),
  "priority": z.string().describe(
    "The priority of the VMs to allocate. Known values: Regular, Spot.",
  ),
  "spotPriorityProfile": SkuMixPlacementSpotPriorityProfileInput.describe(
    "Contains spot-specific configuration.",
  ).nullish(),
  "allocationStrategy": z.string().describe(
    "The allocation strategy for determining the optimal SKU split. Known values: LowestPrice, Prioritized, EvictionOptimized.",
  ).nullish(),
  "osType": z.string().describe(
    "The OS type. Required when allocationStrategy is LowestPrice because pricing varies by OS. Known values: Windows, Linux.",
  ).nullish(),
  "zoneAllocationPolicy": SkuMixPlacementZoneAllocationPolicyInput.describe(
    "Zone allocation policy. Default: BestEffortBalanced.",
  ).nullish(),
});

const SkuMixPlacementVMSizeInput = z.object({
  "name": z.string().describe("SKU name (e.g. Standard_D2s_v3)."),
  "rank": z.number().int().describe(
    "Rank of the VM size. Lower = higher priority (starting at 0). Only valid with Prioritized strategy.",
  ).nullish(),
});

const SkuMixPlacementInstanceDescriptionInput = z.object({
  "vmSizes": z.array(SkuMixPlacementVMSizeInput).describe(
    "The list of VM sizes to consider for placement.",
  ),
});

const ResourceProvisionPayloadInput = z.object({
  "baseProfile": z.record(z.string(), z.unknown().nullable()).describe(
    "The virtual machine configuration as a JSON object applied to every virtual machine in the bulk create action.",
  ).nullish(),
  "resourceOverrides": z.array(z.record(z.string(), z.unknown().nullable()))
    .describe(
      "The per-virtual-machine configuration overrides for the bulk create action.",
    ).nullish(),
  "resourceCount": z.number().int().describe(
    "The number of virtual machines to create.",
  ),
  "resourcePrefix": z.string().describe(
    "The prefix used by Bulk Actions to generate virtual machine names when a per-virtual-machine override does not specify `name`.",
  ).nullish(),
});

const RetryPolicyInput = z.object({
  "retryCount": z.number().int().describe(
    "The maximum number of retry attempts.",
  ).nullish(),
  "retryWindowInMinutes": z.number().int().describe(
    "The period, in minutes, during which Bulk Actions can retry the operation.",
  ).nullish(),
  "onFailureAction": z.string().describe(
    "The operation that Bulk Actions attempts when the requested operation fails. Known values: Unknown, Start, Deallocate, Hibernate, Create, Delete, GetInstanceView.",
  ).nullish(),
});

const CapacityRecommendationParametersInput = z.object({
  "desiredLocations": z.array(z.string()).describe(
    "The list of desired Azure regions to be considered for the capacity recommendation",
  ).nullish(),
  "desiredSizes": z.array(z.string()).describe(
    "The list of desired VM sizes (SKUs) to be considered for the capacity recommendation",
  ).nullish(),
  "availabilityZones": z.boolean().describe(
    "Whether the capacity recommendation should be computed per availability zone",
  ).nullish(),
});

const ExecutionParametersInput = z.object({
  "optimizationPreference": z.string().describe(
    "The preference used to optimize execution of the bulk action. Known values: Cost, Availability, CostAvailabilityBalanced.",
  ).nullish(),
  "retryPolicy": RetryPolicyInput.describe(
    "The retry settings for the bulk action.",
  ).nullish(),
  "verifyVmAgentHealth": z.boolean().describe(
    "If true, Bulk Actions verifies the virtual machine guest agent health after a start operation. Setting this property to true for any other operation causes the request to fail.",
  ).nullish(),
  "capacityRecommendationParameters": CapacityRecommendationParametersInput
    .describe(
      "Capacity recommendation parameters for the request. When provided on an executeStart request, the service computes placement recommendations only if the VM fails to start due to an allocation failure; the recommendations for the desired sizes and locations are then surfaced in the operation's capacityRecommendation response.",
    ).nullish(),
  "additionalCreateParameters": z.record(z.string(), z.unknown().nullable())
    .describe("Additional configuration for Create.").nullish(),
});

const ResourcesInput = z.object({
  "ids": z.array(z.string()).describe(
    "The Azure resource IDs of the target virtual machines.",
  ),
});

const ResourceWithContextInput = z.object({
  "resourceId": z.string().describe("The resource ids used for the request"),
  "resourceContext": z.string().describe(
    "The operational context of the resourceId",
  ),
});

const ResourcesWithContextInput = z.object({
  "resources": z.array(ResourceWithContextInput).describe(
    "The resource ids used for the request",
  ),
});

const OSProfileProvisioningDataInput = z.object({
  "adminPassword": z.string().meta({ sensitive: true }).describe(
    "The password for the virtual machine administrator account. The password must be 8 to 123 characters long for Windows virtual machines or 6 to 72 characters long for Linux virtual machines. It must contain characters from at least three of these categories: lowercase letters, uppercase letters, digits, and special characters. The following values are not allowed: `abc@123`, `P@$$w0rd`, `P@ssw0rd`, `P@ssword123`, `Pa$$word`, `pass@word1`, `Password!`, `Password1`, `Password22`, and `iloveyou!`. This secret is accepted only in the request and is not returned in responses.",
  ).nullish(),
  "customData": z.string().describe(
    "Base64-encoded custom data provided to the virtual machine. The decoded data can contain up to 65,535 bytes. Do not include secrets or passwords.",
  ).nullish(),
});

const VirtualMachineReimageParametersInput = z.object({
  "tempDisk": z.boolean().describe(
    "Indicates whether to reimage the temporary disk. The default value is `false`. This option is supported only for virtual machines or virtual machine scale sets that use an ephemeral operating system disk.",
  ).nullish(),
  "exactVersion": z.string().describe(
    "The exact image version to use when reimaging the operating system disk. When omitted, the disk is reimaged to its current image version.",
  ).nullish(),
  "osProfile": OSProfileProvisioningDataInput.describe(
    "The operating system profile used when reimaging a non-ephemeral operating system disk.",
  ).nullish(),
});

const ReimageResourceOverrideInput = z.object({
  "resourceId": z.string().describe(
    "The Azure resource ID of the virtual machine to which the override applies.",
  ),
  "profile": VirtualMachineReimageParametersInput.describe(
    "The reimage configuration for this virtual machine.",
  ),
});

const ReimagePayloadInput = z.object({
  "baseProfile": VirtualMachineReimageParametersInput.describe(
    "The reimage configuration applied to every virtual machine unless a per-virtual-machine override is provided.",
  ).nullish(),
  "resourceOverrides": z.array(ReimageResourceOverrideInput).describe(
    "The reimage configuration overrides for individual virtual machines.",
  ).nullish(),
});

const VmSizeProfileInput = z.object({
  "name": z.string().describe(
    "The virtual machine SKU, for example `Standard_D2ads_v5`.",
  ),
  "rank": z.number().int().describe(
    "The customer-defined priority rank for this virtual machine size.",
  ),
});

const PriorityProfileInput = z.object({
  "type": z.string().describe(
    "The priority type for virtual machine allocation. Known values: Regular, Spot.",
  ).nullish(),
  "maxPricePerVM": z.number().describe(
    "The maximum hourly price, in US dollars, for each Spot virtual machine.",
  ).nullish(),
  "evictionPolicy": z.string().describe(
    "The action applied to a Spot virtual machine when Azure evicts it. Known values: Delete, Deallocate.",
  ).nullish(),
  "allocationStrategy": z.string().describe(
    "The strategy used to select a virtual machine size. Known values: LowestPrice, Prioritized, CapacityOptimized.",
  ).nullish(),
});

const ZonePreferenceInput = z.object({
  "zone": z.string().describe("The availability zone identifier."),
  "rank": z.number().int().describe(
    "The customer-defined priority rank for this availability zone.",
  ),
  "targetMaxCapacity": z.number().int().describe(
    "The maximum capacity to place in this zone. The sum across capped zones must not exceed the requested capacity, and when every zone preference is capped the sum must equal the requested capacity.",
  ).nullish(),
});

const ZoneAllocationPolicyInput = z.object({
  "distributionStrategy": z.string().describe(
    "The strategy used to distribute virtual machines across availability zones. Known values: BestEffortSingleZone, Prioritized, BestEffortBalanced, StrictBalanced.",
  ).nullish(),
  "zonePreferences": z.array(ZonePreferenceInput).describe(
    "The availability zones and their allocation priorities.",
  ).nullish(),
});

const FlexPropertiesInput = z.object({
  "vmSizeProfiles": z.array(VmSizeProfileInput).describe(
    "The virtual machine sizes that Bulk Actions can use, in customer-defined priority order.",
  ),
  "osType": z.string().describe(
    "The operating system type for the virtual machines. Known values: Windows, Linux.",
  ),
  "priorityProfile": PriorityProfileInput.describe(
    "The priority and allocation preferences for the virtual machines.",
  ),
  "zoneAllocationPolicy": ZoneAllocationPolicyInput.describe(
    "The preferences for distributing virtual machines across availability zones.",
  ).nullish(),
  "minCapacity": z.number().int().describe(
    "The minimum number of virtual machines that must be created. Bulk Actions rejects the request when it cannot allocate this number.",
  ).nullish(),
});

const ResourceProvisionVdiPayloadInput = z.object({
  "baseProfile": z.record(z.string(), z.unknown().nullable()).describe(
    "The virtual machine configuration as a JSON object applied to every virtual machine in the bulk create action.",
  ).nullish(),
  "resourceOverrides": z.array(z.record(z.string(), z.unknown().nullable()))
    .describe(
      "The per-virtual-machine configuration overrides for the bulk create action.",
    ).nullish(),
  "resourceCount": z.number().int().describe(
    "The number of virtual machines to create.",
  ),
  "resourcePrefix": z.string().describe(
    "The prefix used by Bulk Actions to generate virtual machine names when a per-virtual-machine override does not specify `name`.",
  ).nullish(),
  "flexProperties": FlexPropertiesInput.describe(
    "The flexible allocation preferences for the virtual desktop infrastructure workload.",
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

/** Swamp extension model for Microsoft.Compute operations. Registered at `@swamp/azure/compute/provider`. */
export const model = {
  type: "@swamp/azure/compute/provider",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.21.2",
      description:
        "Methods added: tenantLevelGallerySharingAccept, tenantLevelGallerySharingReject, virtualMachineImagesEdgeZoneListPublishers, listOffers, listSkus, virtualMachineImagesEdgeZoneList, listByEdgeZone, listTypes, virtualMachineImagesListOffers, virtualMachineImagesListSkus, virtualMachineImagesList, listWithProperties, gallerySharingAccept, gallerySharingReject",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.3",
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
    secretResult: {
      description:
        "Response body of a method that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    "listOccurrenceByVms": {
      description:
        "Lists recurring bulk action occurrences associated with the specified VM.",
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
      description:
        "Lists recurring bulk actions associated with the specified VM.",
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
    "tenantLevelGallerySharingAccept": {
      description: "Accept sharing of a tenant-level shared gallery.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "sharedGallerySubscriptionId": z.string().describe(
          "Path parameter sharedGallerySubscriptionId.",
        ),
        "sharedGalleryName": z.string().describe(
          "Path parameter sharedGalleryName.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["tenantLevelGallerySharingAccept"],
          OPS["tenantLevelGallerySharingAccept"],
          "tenantLevelGallerySharingAccept",
          args,
          false,
        ),
    },
    "tenantLevelGallerySharingReject": {
      description: "Reject sharing of a tenant-level shared gallery.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "sharedGallerySubscriptionId": z.string().describe(
          "Path parameter sharedGallerySubscriptionId.",
        ),
        "sharedGalleryName": z.string().describe(
          "Path parameter sharedGalleryName.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["tenantLevelGallerySharingReject"],
          OPS["tenantLevelGallerySharingReject"],
          "tenantLevelGallerySharingReject",
          args,
          false,
        ),
    },
    "listBySubscription": {
      description: "List BulkCreate resources by subscriptionId.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listBySubscription"],
          OPS["listBySubscription"],
          "listBySubscription",
          args,
          false,
          "secretResult",
        ),
    },
    "bulkCreateCustomListBySubscription": {
      description: "List BulkCreateCustom resources by subscriptionId.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["bulkCreateCustomListBySubscription"],
          OPS["bulkCreateCustomListBySubscription"],
          "bulkCreateCustomListBySubscription",
          args,
          false,
          "secretResult",
        ),
    },
    "diagnosticsList": {
      description:
        "Lists all available Compute diagnostics for a subscription in a location.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["diagnosticsList"],
          OPS["diagnosticsList"],
          "diagnosticsList",
          args,
          false,
        ),
    },
    "diskInspectionGet": {
      description:
        "Gets a specific Compute diagnostic for a subscription in a location.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["diskInspectionGet"],
          OPS["diskInspectionGet"],
          "diskInspectionGet",
          args,
          false,
        ),
    },
    "register": {
      description:
        "Register a storageAccount for a subscription used for DiskInspection",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "storageAccountId": z.string().describe(
          'Fully qualified storage account Id. Example: "/subscriptions/{subId}/resourceGroups/{rgName}/providers/Microsoft.Storage/storageAccounts/{storageAccountName}"',
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["register"],
          OPS["register"],
          "register",
          args,
          false,
        ),
    },
    "diskInspectionCreate": {
      description: "Creates a request for executing disk Inspection.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "resourceId": z.string().describe("Qualified ID of the resource.")
          .nullish(),
        "manifest": z.string().describe(
          "Name of manifest in order to trigger Disk Inspection.",
        ).nullish(),
        "uploadSasUri": z.string().meta({ sensitive: true }).describe(
          "SAS uri to the blob where results will be uploaded.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["diskInspectionCreate"],
          OPS["diskInspectionCreate"],
          "diskInspectionCreate",
          args,
          false,
        ),
    },
    "validate": {
      description:
        "Validate if a storageAccount configuration exists for a subscription used for DiskInspection.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["validate"],
          OPS["validate"],
          "validate",
          args,
          false,
        ),
    },
    "spotPlacementRecommenderGet": {
      description:
        "[SOON TO BE DEPRECATED] Gets Spot Placement Recommender diagnostic metadata.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["spotPlacementRecommenderGet"],
          OPS["spotPlacementRecommenderGet"],
          "spotPlacementRecommenderGet",
          args,
          false,
        ),
    },
    "post": {
      description:
        "[SOON TO BE DEPRECATED] Generates placement scores for Spot VM skus.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "desiredLocations": z.array(z.string()).describe("The desired regions")
          .nullish(),
        "desiredSizes": z.array(ResourceSizeInput).describe(
          "The desired resource SKUs.",
        ).nullish(),
        "desiredCount": z.number().int().describe(
          "Desired instance count per region/zone based on the scope.",
        ).nullish(),
        "availabilityZones": z.boolean().describe(
          "Defines if the scope is zonal or regional.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RES["post"], OPS["post"], "post", args, false),
    },
    "virtualMachineImagesEdgeZoneListPublishers": {
      description:
        "Gets a list of virtual machine image publishers for the specified Azure location and edge zone.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "edgeZone": z.string().describe("Path parameter edgeZone."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["virtualMachineImagesEdgeZoneListPublishers"],
          OPS["virtualMachineImagesEdgeZoneListPublishers"],
          "virtualMachineImagesEdgeZoneListPublishers",
          args,
          false,
        ),
    },
    "listOffers": {
      description:
        "Gets a list of virtual machine image offers for the specified location, edge zone and publisher.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "edgeZone": z.string().describe("Path parameter edgeZone."),
        "publisherName": z.string().describe("Path parameter publisherName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listOffers"],
          OPS["listOffers"],
          "listOffers",
          args,
          false,
        ),
    },
    "listSkus": {
      description:
        "Gets a list of virtual machine image SKUs for the specified location, edge zone, publisher, and offer.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "edgeZone": z.string().describe("Path parameter edgeZone."),
        "publisherName": z.string().describe("Path parameter publisherName."),
        "offer": z.string().describe("Path parameter offer."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listSkus"],
          OPS["listSkus"],
          "listSkus",
          args,
          false,
        ),
    },
    "virtualMachineImagesEdgeZoneList": {
      description:
        "Gets a list of all virtual machine image versions for the specified location, edge zone, publisher, offer, and SKU.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "edgeZone": z.string().describe("Path parameter edgeZone."),
        "publisherName": z.string().describe("Path parameter publisherName."),
        "offer": z.string().describe("Path parameter offer."),
        "skus": z.string().describe("Path parameter skus."),
        "$expand": z.string().describe(
          "The expand expression to apply on the operation.",
        ).optional(),
        "$top": z.number().int().describe(
          "An integer value specifying the number of images to return that matches supplied values.",
        ).optional(),
        "$orderby": z.string().describe(
          "Specifies the order of the results returned. Formatted as an OData query.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["virtualMachineImagesEdgeZoneList"],
          OPS["virtualMachineImagesEdgeZoneList"],
          "virtualMachineImagesEdgeZoneList",
          args,
          false,
        ),
    },
    "listByEdgeZone": {
      description:
        "Gets a list of all virtual machine image versions for the specified edge zone",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "edgeZone": z.string().describe("Path parameter edgeZone."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listByEdgeZone"],
          OPS["listByEdgeZone"],
          "listByEdgeZone",
          args,
          false,
        ),
    },
    "launchBulkInstancesOperationListBySubscription": {
      description:
        "List LaunchBulkInstancesOperation resources by subscriptionId.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["launchBulkInstancesOperationListBySubscription"],
          OPS["launchBulkInstancesOperationListBySubscription"],
          "launchBulkInstancesOperationListBySubscription",
          args,
          false,
          "secretResult",
        ),
    },
    "exportRequestRateByInterval": {
      description:
        "Export logs that show Api requests made by this subscription in the given time window to show throttling activities.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "blobContainerSasUri": z.string().meta({ sensitive: true }).describe(
          "SAS Uri of the logging blob container to which LogAnalytics Api writes output logs to.",
        ).nullish(),
        "fromTime": z.string().describe("From time of the query").nullish(),
        "toTime": z.string().describe("To time of the query").nullish(),
        "groupByThrottlePolicy": z.boolean().describe(
          "Group query result by Throttle Policy applied.",
        ).nullish(),
        "groupByOperationName": z.boolean().describe(
          "Group query result by Operation Name.",
        ).nullish(),
        "groupByResourceName": z.boolean().describe(
          "Group query result by Resource Name.",
        ).nullish(),
        "groupByClientApplicationId": z.boolean().describe(
          "Group query result by Client Application ID.",
        ).nullish(),
        "groupByUserAgent": z.boolean().describe(
          "Group query result by User Agent.",
        ).nullish(),
        "intervalLength": z.enum([
          "ThreeMins",
          "FiveMins",
          "ThirtyMins",
          "SixtyMins",
        ]).describe(
          "Interval value in minutes used to create LogAnalytics call rate logs.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["exportRequestRateByInterval"],
          OPS["exportRequestRateByInterval"],
          "exportRequestRateByInterval",
          args,
          false,
        ),
    },
    "exportThrottledRequests": {
      description:
        "Export logs that show total throttled Api requests for this subscription in the given time window.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "blobContainerSasUri": z.string().meta({ sensitive: true }).describe(
          "SAS Uri of the logging blob container to which LogAnalytics Api writes output logs to.",
        ).nullish(),
        "fromTime": z.string().describe("From time of the query").nullish(),
        "toTime": z.string().describe("To time of the query").nullish(),
        "groupByThrottlePolicy": z.boolean().describe(
          "Group query result by Throttle Policy applied.",
        ).nullish(),
        "groupByOperationName": z.boolean().describe(
          "Group query result by Operation Name.",
        ).nullish(),
        "groupByResourceName": z.boolean().describe(
          "Group query result by Resource Name.",
        ).nullish(),
        "groupByClientApplicationId": z.boolean().describe(
          "Group query result by Client Application ID.",
        ).nullish(),
        "groupByUserAgent": z.boolean().describe(
          "Group query result by User Agent.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["exportThrottledRequests"],
          OPS["exportThrottledRequests"],
          "exportThrottledRequests",
          args,
          false,
        ),
    },
    "computePlacementScoresGet": {
      description: "Gets Compute Placement Scores metadata.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["computePlacementScoresGet"],
          OPS["computePlacementScoresGet"],
          "computePlacementScoresGet",
          args,
          false,
        ),
    },
    "computePlacementScoresPost": {
      description: "Generates placement scores for Compute VM skus.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "desiredLocations": z.array(z.string()).describe(
          "The desired regions. If not set, the location from the request URI is used as the desired location. Each location in this list must be a valid Azure region.",
        ).nullish(),
        "desiredSizes": z.array(ResourceSizeInput2).describe(
          "The desired virtual machine SKU sizes.",
        ).nullish(),
        "desiredCount": z.number().int().describe(
          "Desired instance count per region/zone based on the scope. If not set, defaults to 1.",
        ).nullish(),
        "availabilityZones": z.boolean().describe(
          "Defines if the scope is zonal or regional.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["computePlacementScoresPost"],
          OPS["computePlacementScoresPost"],
          "computePlacementScoresPost",
          args,
          false,
        ),
    },
    "spotPlacementScoresGet": {
      description: "Gets Spot Placement Scores metadata.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["spotPlacementScoresGet"],
          OPS["spotPlacementScoresGet"],
          "spotPlacementScoresGet",
          args,
          false,
        ),
    },
    "spotPlacementScoresPost": {
      description: "Generates placement scores for Spot VM skus.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "desiredLocations": z.array(z.string()).describe(
          "The desired regions. If not set, the location from the request URI is used as the desired location. Each location in this list must be a valid Azure region.",
        ).nullish(),
        "desiredSizes": z.array(ResourceSizeInput2).describe(
          "The desired virtual machine SKU sizes.",
        ).nullish(),
        "desiredCount": z.number().int().describe(
          "Desired instance count per region/zone based on the scope. If not set, defaults to 1.",
        ).nullish(),
        "availabilityZones": z.boolean().describe(
          "Defines if the scope is zonal or regional.",
        ).nullish(),
        "priority": z.string().describe(
          "The virtual machine priority to generate placement scores for: `Spot` scores Classic Spot capacity and `SpotPlus` scores Spot Plus capacity. The value is matched case-insensitively and leading or trailing whitespace is not trimmed. An explicit value is honored whether or not Spot Plus placement scores are enabled for the subscription. If omitted or null, `SpotPlus` is used when Spot Plus placement scores are enabled for the subscription; otherwise `Spot` is used. Any other value, including an empty or whitespace-only string or a non-string value, is rejected with HTTP status 400 and error code `ParameterValueInvalid`; the error message lists the allowed values. Known values: Spot, SpotPlus.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["spotPlacementScoresPost"],
          OPS["spotPlacementScoresPost"],
          "spotPlacementScoresPost",
          args,
          false,
        ),
    },
    "listPublishers": {
      description:
        "Gets a list of virtual machine image publishers for the specified Azure location.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listPublishers"],
          OPS["listPublishers"],
          "listPublishers",
          args,
          false,
        ),
    },
    "listTypes": {
      description: "Gets a list of virtual machine extension image types.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "publisherName": z.string().describe("Path parameter publisherName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listTypes"],
          OPS["listTypes"],
          "listTypes",
          args,
          false,
        ),
    },
    "virtualMachineImagesListOffers": {
      description:
        "Gets a list of virtual machine image offers for the specified location and publisher.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "publisherName": z.string().describe("Path parameter publisherName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["virtualMachineImagesListOffers"],
          OPS["virtualMachineImagesListOffers"],
          "virtualMachineImagesListOffers",
          args,
          false,
        ),
    },
    "virtualMachineImagesListSkus": {
      description:
        "Gets a list of virtual machine image SKUs for the specified location, publisher, and offer.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "publisherName": z.string().describe("Path parameter publisherName."),
        "offer": z.string().describe("Path parameter offer."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["virtualMachineImagesListSkus"],
          OPS["virtualMachineImagesListSkus"],
          "virtualMachineImagesListSkus",
          args,
          false,
        ),
    },
    "virtualMachineImagesList": {
      description:
        "Gets a list of all virtual machine image versions for the specified location, publisher, offer, and SKU.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "publisherName": z.string().describe("Path parameter publisherName."),
        "offer": z.string().describe("Path parameter offer."),
        "skus": z.string().describe("Path parameter skus."),
        "$expand": z.string().describe(
          "The expand expression to apply on the operation.",
        ).optional(),
        "$top": z.number().int().optional(),
        "$orderby": z.string().optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["virtualMachineImagesList"],
          OPS["virtualMachineImagesList"],
          "virtualMachineImagesList",
          args,
          false,
        ),
    },
    "listWithProperties": {
      description:
        "GET /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/publishers/{publisherName}/artifacttypes/vmimage/offers/{offer}/skus/{skus}/versions?$expand=Properties",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "publisherName": z.string().describe("Path parameter publisherName."),
        "offer": z.string().describe("Path parameter offer."),
        "skus": z.string().describe("Path parameter skus."),
        "$expand": z.string().describe(
          "The expand expression to apply on the operation.",
        ),
        "$top": z.number().int().optional(),
        "$orderby": z.string().optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listWithProperties"],
          OPS["listWithProperties"],
          "listWithProperties",
          args,
          false,
        ),
    },
    "virtualMachineRunCommandsList": {
      description:
        "Lists all available run commands for a subscription in a location.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["virtualMachineRunCommandsList"],
          OPS["virtualMachineRunCommandsList"],
          "virtualMachineRunCommandsList",
          args,
          false,
        ),
    },
    "sharedGalleriesList": {
      description: "List shared galleries by subscription id or tenant id.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "sharedTo": z.string().describe(
          "The query parameter to decide what shared galleries to fetch when doing listing operations. Known values: tenant.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["sharedGalleriesList"],
          OPS["sharedGalleriesList"],
          "sharedGalleriesList",
          args,
          false,
        ),
    },
    "gallerySharingAccept": {
      description: "Accept sharing of a subscription-level shared gallery.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "sharedGallerySubscriptionId": z.string().describe(
          "Path parameter sharedGallerySubscriptionId.",
        ),
        "sharedGalleryName": z.string().describe(
          "Path parameter sharedGalleryName.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["gallerySharingAccept"],
          OPS["gallerySharingAccept"],
          "gallerySharingAccept",
          args,
          false,
        ),
    },
    "gallerySharingReject": {
      description: "Reject sharing of a subscription-level shared gallery.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "sharedGallerySubscriptionId": z.string().describe(
          "Path parameter sharedGallerySubscriptionId.",
        ),
        "sharedGalleryName": z.string().describe(
          "Path parameter sharedGalleryName.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["gallerySharingReject"],
          OPS["gallerySharingReject"],
          "gallerySharingReject",
          args,
          false,
        ),
    },
    "skuMixPlacementScoresGet": {
      description: "Gets SkuMixPlacement scoring metadata.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["skuMixPlacementScoresGet"],
          OPS["skuMixPlacementScoresGet"],
          "skuMixPlacementScoresGet",
          args,
          false,
        ),
    },
    "skuMixPlacementScoresPost": {
      description: "Generates placement scores for VM SKU mix placement.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "zones": z.array(z.string()).describe(
          'Optional logical zones to consider (e.g. ["1","2","3"]). Omitted or empty implies regional deployment.',
        ).nullish(),
        "capacityProfile": SkuMixPlacementCapacityProfileInput.describe(
          "All capacity-related properties.",
        ).nullish(),
        "instanceDescription": SkuMixPlacementInstanceDescriptionInput.describe(
          "Describes how the service should choose candidate VM sizes.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["skuMixPlacementScoresPost"],
          OPS["skuMixPlacementScoresPost"],
          "skuMixPlacementScoresPost",
          args,
          false,
        ),
    },
    "usageList": {
      description:
        "Gets, for the specified location, the current compute resource usage information as well as the limits for compute resources under the subscription.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["usageList"],
          OPS["usageList"],
          "usageList",
          args,
          false,
        ),
    },
    "listByLocation": {
      description:
        "Gets all the virtual machines under the specified subscription for the specified location.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listByLocation"],
          OPS["listByLocation"],
          "listByLocation",
          args,
          false,
          "secretResult",
        ),
    },
    "virtualMachineScaleSetsListByLocation": {
      description:
        "Gets all the VM scale sets under the specified subscription for the specified location.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["virtualMachineScaleSetsListByLocation"],
          OPS["virtualMachineScaleSetsListByLocation"],
          "virtualMachineScaleSetsListByLocation",
          args,
          false,
          "secretResult",
        ),
    },
    "attributeBasedVMSizeRecommenderPost": {
      description: "Generates attribute based VM Size Recommendations.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "regularPriorityProfile": z.unknown().describe(
          "The regular priority VM profile.",
        ).nullish(),
        "spotPriorityProfile": z.unknown().describe(
          "The spot priority VM profile.",
        ).nullish(),
        "recommendationProperties": z.unknown().describe(
          "The recommendation properties.",
        ).nullish(),
        "resourceProperties": z.unknown().describe("The resource properties.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["attributeBasedVMSizeRecommenderPost"],
          OPS["attributeBasedVMSizeRecommenderPost"],
          "attributeBasedVMSizeRecommenderPost",
          args,
          false,
        ),
    },
    "virtualMachineSizesList": {
      description:
        "This API is deprecated. Use [Resources Skus](https://docs.microsoft.com/rest/api/compute/resourceskus/list)",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["virtualMachineSizesList"],
          OPS["virtualMachineSizesList"],
          "virtualMachineSizesList",
          args,
          false,
        ),
    },
    "resourceSkusList": {
      description:
        "Gets the list of Microsoft.Compute SKUs available for your Subscription.",
      arguments: z.object({
        "$filter": z.string().describe(
          "The filter to apply on the operation. Only **location** filter is supported currently.",
        ).optional(),
        "includeExtendedLocations": z.string().describe(
          "To Include Extended Locations information or not in the response.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["resourceSkusList"],
          OPS["resourceSkusList"],
          "resourceSkusList",
          args,
          false,
        ),
    },
    "bulkAcknowledgeOperationErrors": {
      description:
        "Acknowledge errors for specified operations in a resource group.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "location": z.string().describe("Path parameter location."),
        "operationIds": z.array(z.string()).describe(
          "The Bulk Action Operation Ids that identify operations for which errors should be acknowledged.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["bulkAcknowledgeOperationErrors"],
          OPS["bulkAcknowledgeOperationErrors"],
          "bulkAcknowledgeOperationErrors",
          args,
          false,
        ),
    },
    "bulkListOperationErrors": {
      description: "List recent errors for operations in a resource group.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "location": z.string().describe("Path parameter location."),
        "lookbackInMinutes": z.number().int().describe(
          "The number of minutes before the current time to include when listing bulk action errors.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["bulkListOperationErrors"],
          OPS["bulkListOperationErrors"],
          "bulkListOperationErrors",
          args,
          false,
        ),
    },
    "bulkCancel": {
      description:
        "Cancel one or more Bulk Actions operations by Bulk Action Operation Ids. Cancellation is best effort and work that has already completed is not reversed.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "location": z.string().describe("Path parameter location."),
        "operationIds": z.array(z.string()).describe(
          "The Bulk Action Operation Ids that identify the operations to cancel.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["bulkCancel"],
          OPS["bulkCancel"],
          "bulkCancel",
          args,
          false,
        ),
    },
    "bulkCreate": {
      description:
        "Create one or more virtual machines from a common configuration and optional per-virtual-machine overrides. Bulk Actions begins processing the request immediately and returns a Bulk Action Operation Id for each virtual machine. Use the returned IDs to get operation status updates.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "location": z.string().describe("Path parameter location."),
        "resourceConfigParameters": ResourceProvisionPayloadInput.describe(
          "The shared and per-virtual-machine creation configuration.",
        ).nullish(),
        "executionParameters": ExecutionParametersInput.describe(
          "The execution settings for the bulk action.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["bulkCreate"],
          OPS["bulkCreate"],
          "bulkCreate",
          args,
          false,
        ),
    },
    "bulkDeallocate": {
      description:
        "Deallocate one or more virtual machines. Bulk Actions begins processing the request immediately and returns a Bulk Action Operation Id for each virtual machine. Use the returned IDs to get operation status updates.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "location": z.string().describe("Path parameter location."),
        "executionParameters": ExecutionParametersInput.describe(
          "The execution settings for the bulk action.",
        ).nullish(),
        "resources": ResourcesInput.describe("The target virtual machines.")
          .nullish(),
        "resourcesWithContext": ResourcesWithContextInput.describe(
          "The resources for the request with resource context information. Cannot be provided together with `resources` - exactly one must be specified.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["bulkDeallocate"],
          OPS["bulkDeallocate"],
          "bulkDeallocate",
          args,
          false,
        ),
    },
    "bulkDelete": {
      description:
        "Delete one or more virtual machines. This operation is destructive. Bulk Actions begins processing the request immediately and returns a Bulk Action Operation Id for each virtual machine. Use the returned IDs to get operation status updates.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "location": z.string().describe("Path parameter location."),
        "executionParameters": ExecutionParametersInput.describe(
          "The execution settings for the bulk action.",
        ).nullish(),
        "resources": ResourcesInput.describe("The target virtual machines.")
          .nullish(),
        "resourcesWithContext": ResourcesWithContextInput.describe(
          "The resources for the request with resource context information. Cannot be provided together with `resources` - exactly one must be specified.",
        ).nullish(),
        "forceDeletion": z.boolean().describe(
          "Indicates whether Bulk Actions uses forced deletion for the target virtual machines.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["bulkDelete"],
          OPS["bulkDelete"],
          "bulkDelete",
          args,
          false,
        ),
    },
    "bulkHibernate": {
      description:
        "Hibernate one or more virtual machines that support hibernation. Bulk Actions begins processing the request immediately and returns a Bulk Action Operation Id for each virtual machine. Use the returned IDs to get operation status updates.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "location": z.string().describe("Path parameter location."),
        "executionParameters": ExecutionParametersInput.describe(
          "The execution settings for the bulk action.",
        ).nullish(),
        "resources": ResourcesInput.describe("The target virtual machines.")
          .nullish(),
        "resourcesWithContext": ResourcesWithContextInput.describe(
          "The resources for the request with resource context information. Cannot be provided together with `resources` - exactly one must be specified.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["bulkHibernate"],
          OPS["bulkHibernate"],
          "bulkHibernate",
          args,
          false,
        ),
    },
    "bulkReimage": {
      description: "This feature is currently in preview.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "location": z.string().describe("Path parameter location."),
        "executionParameters": ExecutionParametersInput.describe(
          "The execution settings for the bulk action.",
        ).nullish(),
        "resources": ResourcesInput.describe("The target virtual machines.")
          .nullish(),
        "resourcesWithContext": ResourcesWithContextInput.describe(
          "The resources for the request with resource context information. Cannot be provided together with `resources` - exactly one must be specified.",
        ).nullish(),
        "reimageParameters": ReimagePayloadInput.describe(
          "The shared and per-virtual-machine reimage configuration.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["bulkReimage"],
          OPS["bulkReimage"],
          "bulkReimage",
          args,
          false,
        ),
    },
    "bulkStart": {
      description:
        "Start one or more virtual machines. Bulk Actions begins processing the request immediately and returns a Bulk Action Operation Id for each virtual machine. Use the returned IDs to get operation status updates.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "location": z.string().describe("Path parameter location."),
        "executionParameters": ExecutionParametersInput.describe(
          "The execution settings for the bulk action.",
        ).nullish(),
        "resources": ResourcesInput.describe("The target virtual machines.")
          .nullish(),
        "resourcesWithContext": ResourcesWithContextInput.describe(
          "The resources for the request with resource context information. Cannot be provided together with `resources` - exactly one must be specified.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["bulkStart"],
          OPS["bulkStart"],
          "bulkStart",
          args,
          false,
        ),
    },
    "bulkVdiFlexCreate": {
      description:
        "Create one or more virtual machines for a virtual desktop infrastructure workload by using flexible SKU and availability zone preferences. Bulk Actions begins processing the request immediately and returns a Bulk Action Operation Id for each virtual machine. Use the returned IDs to get operation status updates.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "location": z.string().describe("Path parameter location."),
        "resourceConfigParameters": ResourceProvisionVdiPayloadInput.describe(
          "The creation configuration and flexible allocation preferences.",
        ).nullish(),
        "executionParameters": ExecutionParametersInput.describe(
          "The execution settings for the bulk action.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["bulkVdiFlexCreate"],
          OPS["bulkVdiFlexCreate"],
          "bulkVdiFlexCreate",
          args,
          false,
        ),
    },
  },
};
