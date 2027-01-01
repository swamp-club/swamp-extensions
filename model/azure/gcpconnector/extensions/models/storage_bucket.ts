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

// Auto-generated extension model for @swamp/azure/gcpconnector/storage-bucket
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.GcpConnector/storageBuckets.
 *
 * A Microsoft.GcpConnector resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.GcpConnector/storageBuckets/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.GcpConnector/storageBuckets/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.GcpConnector/storageBuckets/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.GcpConnector/storageBuckets/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2027-01-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.GcpConnector/storageBuckets",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.GcpConnector/storageBuckets",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.GcpConnector",
    "resourceType": "storageBuckets",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.GcpConnector/storageBuckets/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "name",
    },
    "knownApiVersions": [
      "2027-01-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const BucketAccessControlInput = z.object({
  "bucket": z.string().describe("The name of the bucket.").nullish(),
  "domain": z.string().describe(
    "The domain associated with the entity, if any.",
  ).nullish(),
  "email": z.string().describe(
    "The email address associated with the entity, if any.",
  ).nullish(),
  "entity": z.string().describe(
    "The entity holding the permission, in one of the following forms: \n- user-userId \n- user-email \n- group-groupId \n- group-email \n- domain-domain \n- project-team-projectId \n- allUsers \n- allAuthenticatedUsers Examples: \n- The user liz@example.com would be user-liz@example.com. \n- The group example@googlegroups.com would be group-example@googlegroups.com. \n- To refer to all members of the Google Apps for Business domain example.com, the entity would be domain-example.com.",
  ).nullish(),
  "entityId": z.string().describe("The ID for the entity, if any.").nullish(),
  "etag": z.string().describe(
    "HTTP 1.1 Entity tag for the access-control entry.",
  ).nullish(),
  "id": z.string().describe("The ID of the access-control entry.").nullish(),
  "kind": z.string().describe(
    "The kind of item this is. For bucket access control entries, this is always storage#bucketAccessControl.",
  ).nullish(),
  "projectTeam": z.object({
    "projectNumber": z.string().describe("The project number.").nullish(),
    "team": z.string().describe("The team.").nullish(),
  }).describe("The project team associated with the entity, if any.").nullish(),
  "role": z.string().describe("The access permission for the entity.")
    .nullish(),
  "selfLink": z.string().describe("The link to this access-control entry.")
    .nullish(),
});

const ObjectAccessControlInput = z.object({
  "bucket": z.string().describe("The name of the bucket.").nullish(),
  "domain": z.string().describe(
    "The domain associated with the entity, if any.",
  ).nullish(),
  "email": z.string().describe(
    "The email address associated with the entity, if any.",
  ).nullish(),
  "entity": z.string().describe(
    "The entity holding the permission, in one of the following forms: \n- user-userId \n- user-email \n- group-groupId \n- group-email \n- domain-domain \n- project-team-projectId \n- allUsers \n- allAuthenticatedUsers Examples: \n- The user liz@example.com would be user-liz@example.com. \n- The group example@googlegroups.com would be group-example@googlegroups.com. \n- To refer to all members of the Google Apps for Business domain example.com, the entity would be domain-example.com.",
  ).nullish(),
  "entityId": z.string().describe("The ID for the entity, if any.").nullish(),
  "etag": z.string().describe(
    "HTTP 1.1 Entity tag for the access-control entry.",
  ).nullish(),
  "generation": z.string().describe(
    "The content generation of the object, if applied to an object.",
  ).nullish(),
  "id": z.string().describe("The ID of the access-control entry.").nullish(),
  "kind": z.string().describe(
    "The kind of item this is. For object access control entries, this is always storage#objectAccessControl.",
  ).nullish(),
  "object": z.string().describe(
    "The name of the object, if applied to an object.",
  ).nullish(),
  "projectTeam": z.object({
    "projectNumber": z.string().describe("The project number.").nullish(),
    "team": z.string().describe("The team.").nullish(),
  }).describe("The project team associated with the entity, if any.").nullish(),
  "role": z.string().describe("The access permission for the entity.")
    .nullish(),
  "selfLink": z.string().describe("The link to this access-control entry.")
    .nullish(),
});

const GcpBucketPropertiesInput = z.object({
  "acl": z.array(BucketAccessControlInput).describe(
    "Access controls on the bucket.",
  ).nullish(),
  "autoclass": z.object({
    "enabled": z.boolean().describe(
      "Whether or not Autoclass is enabled on this bucket",
    ).nullish(),
    "terminalStorageClass": z.string().describe(
      "The storage class that objects in the bucket eventually transition to if they are not read for a certain length of time. Valid values are NEARLINE and ARCHIVE.",
    ).nullish(),
    "terminalStorageClassUpdateTime": z.string().describe(
      'A date and time in RFC 3339 format representing the time of the most recent update to \\"terminalStorageClass\\"',
    ).nullish(),
    "toggleTime": z.string().describe(
      'A date and time in RFC 3339 format representing the instant at which \\"enabled\\" was last toggled.',
    ).nullish(),
  }).describe("The bucket's Autoclass configuration.").nullish(),
  "billing": z.object({
    "requesterPays": z.boolean().describe(
      "When set to true, Requester Pays is enabled for this bucket.",
    ).nullish(),
  }).describe("The bucket's billing configuration.").nullish(),
  "cors": z.array(z.object({
    "maxAgeSeconds": z.number().int().describe(
      "The value, in seconds, to return in the  Access-Control-Max-Age header used in preflight responses.",
    ).nullish(),
    "method": z.array(z.string()).describe(
      "The list of HTTP methods on which to include CORS response headers, (GET, OPTIONS, POST, etc) Note: '*' is permitted in the list of methods, and means 'any method'.",
    ).nullish(),
    "origin": z.array(z.string()).describe(
      "The list of Origins eligible to receive CORS response headers. Note: '*' is permitted in the list of origins, and means 'any Origin'.",
    ).nullish(),
    "responseHeader": z.array(z.string()).describe(
      "The list of HTTP headers other than the simple response headers to give permission for the user-agent to share across domains.",
    ).nullish(),
  })).describe(
    "The bucket's Cross-Origin Resource Sharing (CORS) configuration.",
  ).nullish(),
  "customPlacementConfig": z.object({
    "dataLocations": z.array(z.string()).describe(
      "The list of regional locations in which data is placed.",
    ).nullish(),
  }).describe(
    "The bucket's custom placement configuration for Custom Dual Regions.",
  ).nullish(),
  "defaultEventBasedHold": z.boolean().describe(
    "The default value for event-based hold on newly created objects in this bucket. Event-based hold is a way to retain objects indefinitely until an event occurs, signified by the hold's release. After being released, such objects will be subject to bucket-level retention (if any). One sample use case of this flag is for banks to hold loan documents for at least 3 years after loan is paid in full. Here, bucket-level retention is 3 years and the event is loan being paid in full. In this example, these objects will be held intact for any number of years until the event has occurred (event-based hold on the object is released) and then 3 more years after that. That means retention duration of the objects begins from the moment event-based hold transitioned from true to false. Objects under event-based hold cannot be deleted, overwritten or archived until the hold is removed.",
  ).nullish(),
  "defaultObjectAcl": z.array(ObjectAccessControlInput).describe(
    "Default access controls to apply to new objects when no ACL is provided.",
  ).nullish(),
  "encryption": z.object({
    "defaultKmsKeyName": z.string().describe(
      "A Cloud KMS key that will be used to encrypt objects inserted into this bucket, if no encryption method is specified.",
    ).nullish(),
  }).describe("Encryption configuration for a bucket.").nullish(),
  "etag": z.string().describe("HTTP 1.1 Entity tag for the bucket.").nullish(),
  "hierarchicalNamespace": z.object({
    "enabled": z.boolean().describe(
      "When set to true, hierarchical namespace is enabled for this bucket.",
    ).nullish(),
  }).describe("The bucket's hierarchical namespace configuration.").nullish(),
  "iamConfiguration": z.object({
    "bucketPolicyOnly": z.object({
      "enabled": z.boolean().describe(
        "If set, access is controlled only by bucket-level or above IAM policies.",
      ).nullish(),
      "lockedTime": z.string().describe(
        "The deadline for changing iamConfiguration.bucketPolicyOnly.enabled from true to false in RFC 3339 format. iamConfiguration.bucketPolicyOnly.enabled may be changed from true to false until the locked time, after which the field is immutable.",
      ).nullish(),
    }).describe(
      "The bucket's uniform bucket-level access configuration. The feature was formerly known as Bucket Policy Only. For backward compatibility, this field will be populated with identical information as the uniformBucketLevelAccess field. We recommend using the uniformBucketLevelAccess field to enable and disable the feature.",
    ).nullish(),
    "publicAccessPrevention": z.string().describe(
      "The bucket's Public Access Prevention configuration. Currently, 'inherited' and 'enforced' are supported.",
    ).nullish(),
    "uniformBucketLevelAccess": z.object({
      "enabled": z.boolean().describe(
        "If set, access is controlled only by bucket-level or above IAM policies.",
      ).nullish(),
      "lockedTime": z.string().describe(
        "The deadline for changing iamConfiguration.uniformBucketLevelAccess.enabled from true to false in RFC 3339  format. iamConfiguration.uniformBucketLevelAccess.enabled may be changed from true to false until the locked time, after which the field is immutable.",
      ).nullish(),
    }).describe("The bucket's uniform bucket-level access configuration.")
      .nullish(),
  }).describe("The bucket's IAM configuration.").nullish(),
  "id": z.string().describe(
    "The ID of the bucket. For buckets, the id and name properties are the same.",
  ).nullish(),
  "generation": z.string().describe(
    "The content generation of this object. Used for object versioning..",
  ).nullish(),
  "kind": z.string().describe(
    "The kind of item this is. For buckets, this is always storage#bucket.",
  ).nullish(),
  "labels": z.record(z.string(), z.string().nullable()).describe(
    "User-provided labels, in key/value pairs.",
  ).nullish(),
  "lifecycle": z.object({
    "rule": z.array(z.object({
      "action": z.object({
        "storageClass": z.string().describe(
          "Target storage class. Required iff the type of the action is SetStorageClass.",
        ).nullish(),
        "type": z.string().describe(
          "Type of the action. Currently, only Delete, SetStorageClass, and AbortIncompleteMultipartUpload are supported.",
        ).nullish(),
      }).describe("The action to take.").nullish(),
      "condition": z.object({
        "age": z.number().int().describe(
          "Age of an object (in days). This condition is satisfied when an object reaches the specified age.",
        ).nullish(),
        "createdBefore": z.string().describe(
          'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when an object is created before midnight of the specified date in UTC.',
        ).nullish(),
        "customTimeBefore": z.string().describe(
          'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when the custom time on an object is before this date in UTC.',
        ).nullish(),
        "daysSinceCustomTime": z.number().int().describe(
          "Number of days elapsed since the user-specified timestamp set on an object. The condition is satisfied if the days elapsed is at least this number. If no custom timestamp is specified on an object, the condition does not apply.",
        ).nullish(),
        "daysSinceNoncurrentTime": z.number().int().describe(
          "Number of days elapsed since the noncurrent timestamp of an object. The condition is satisfied if the days elapsed is at least this number. This condition is relevant only for versioned objects. The value of the field must be a nonnegative integer. If it's zero, the object version will become eligible for Lifecycle action as soon as it becomes noncurrent.",
        ).nullish(),
        "isLive": z.boolean().describe(
          "Relevant only for versioned objects. If the value is true, this condition matches live objects; if the value is false, it matches archived objects.",
        ).nullish(),
        "matchesPattern": z.string().describe(
          'A regular expression that satisfies the RE2 syntax. This condition is satisfied when the name of the object matches the RE2 pattern. Note: This feature is currently in the "Early Access" launch stage and is only available to a whitelisted set of users; that means that this feature may be changed in backward-incompatible ways and that it is not guaranteed to be released.',
        ).nullish(),
        "matchesPrefix": z.array(z.string()).describe(
          "List of object name prefixes. This condition will be satisfied when at least one of the prefixes exactly matches the beginning of the object name.",
        ).nullish(),
        "matchesStorageClass": z.array(z.string()).describe(
          "Objects having any of the storage classes specified by this condition will be matched. Values include MULTI_REGIONAL, REGIONAL, NEARLINE, COLDLINE, ARCHIVE, STANDARD, and DURABLE_REDUCED_AVAILABILITY.",
        ).nullish(),
        "matchesSuffix": z.array(z.string()).describe(
          "List of object name suffixes. This condition will be satisfied when at least one of the suffixes exactly matches the end of the object name.",
        ).nullish(),
        "noncurrentTimeBefore": z.string().describe(
          'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when the noncurrent time on an object is before this date in UTC. This condition is relevant only for versioned objects.',
        ).nullish(),
        "numNewerVersions": z.number().int().describe(
          "Relevant only for versioned objects. If the value is N, this condition is satisfied when there are at least N versions (including the live version) newer than this version of the object.",
        ).nullish(),
      }).describe("The condition(s) under which the action will be taken.")
        .nullish(),
    })).describe(
      "A lifecycle management rule, which is made of an action to take and the condition(s) under which the action will be taken.",
    ).nullish(),
  }).describe(
    "The bucket's lifecycle configuration. See lifecycle management for more information.",
  ).nullish(),
  "location": z.string().describe(
    "The location of the bucket. Object data for objects in the bucket resides in physical storage within this region. Defaults to US. See the developer's guide for the authoritative list.",
  ).nullish(),
  "locationType": z.string().describe("The type of the bucket location.")
    .nullish(),
  "logging": z.object({
    "logBucket": z.string().describe(
      "The destination bucket where the current bucket's logs should be placed.",
    ).nullish(),
    "logObjectPrefix": z.string().describe("A prefix for log object names.")
      .nullish(),
  }).describe(
    "The bucket's logging configuration, which defines the destination bucket and optional name prefix for the current bucket's logs.",
  ).nullish(),
  "metageneration": z.string().describe(
    "The metadata generation of this bucket.",
  ).nullish(),
  "name": z.string().describe("The name of the bucket.").nullish(),
  "objectRetention": z.object({
    "mode": z.string().describe(
      "The bucket's object retention mode. Can be Enabled.",
    ).nullish(),
  }).describe("The bucket's object retention config.").nullish(),
  "owner": z.object({
    "entity": z.string().describe(
      "The entity, in the form project-owner-projectId.",
    ).nullish(),
    "entityId": z.string().describe("The ID for the entity.").nullish(),
  }).describe(
    "The owner of the bucket. This is always the project team's owner group.",
  ).nullish(),
  "projectNumber": z.string().describe(
    "The project number of the project the bucket belongs to.",
  ).nullish(),
  "retentionPolicy": z.object({
    "effectiveTime": z.string().describe(
      "Server-determined value that indicates the time from which policy was enforced and effective. This value is in RFC 3339 format.",
    ).nullish(),
    "isLocked": z.boolean().describe(
      "Once locked, an object retention policy cannot be modified.",
    ).nullish(),
    "retentionPeriod": z.string().describe(
      "The duration in seconds that objects need to be retained. Retention duration must be greater than zero and less than 100 years. Note that enforcement of retention periods less than a day is not guaranteed. Such periods should only be used for testing purposes.",
    ).nullish(),
  }).describe(
    "The bucket's retention policy. The retention policy enforces a minimum retention time for all objects contained in the bucket, based on their creation time. Any attempt to overwrite or delete objects younger than the retention period will result in a PERMISSION_DENIED error. An unlocked retention policy can be modified or removed from the bucket via a storage.buckets.update operation. A locked retention policy cannot be removed or shortened in duration for the lifetime of the bucket. Attempting to remove or decrease period of a locked retention policy will result in a PERMISSION_DENIED error.",
  ).nullish(),
  "rpo": z.string().describe(
    "The Recovery Point Objective (RPO) of this bucket. Set to ASYNC_TURBO to turn on Turbo Replication on a bucket.",
  ).nullish(),
  "satisfiesPZS": z.boolean().describe("Reserved for future use.").nullish(),
  "selfLink": z.string().describe("The URI of this bucket.").nullish(),
  "softDeletePolicy": z.object({
    "effectiveTime": z.string().describe(
      "Server-determined value that indicates the time from which the policy, or one with a greater retention, was effective. This value is in RFC 3339 format.",
    ).nullish(),
    "retentionDurationSeconds": z.string().describe(
      "The duration in seconds that soft-deleted objects in the bucket will be retained and cannot be permanently deleted.",
    ).nullish(),
  }).describe(
    "The bucket's soft delete policy, which defines the period of time that soft-deleted objects will be retained, and cannot be permanently deleted.",
  ).nullish(),
  "storageClass": z.string().describe(
    "The bucket's default storage class, used whenever no storageClass is specified for a newly-created object. This defines how objects in the bucket are stored and determines the SLA and the cost of storage. Values include MULTI_REGIONAL, REGIONAL, STANDARD, NEARLINE, COLDLINE, ARCHIVE, and DURABLE_REDUCED_AVAILABILITY. If this value is not specified when the bucket is created, it will default to STANDARD. For more information, see storage classes.",
  ).nullish(),
  "timeCreated": z.string().describe(
    "The creation time of the bucket in RFC 3339 format.",
  ).nullish(),
  "updated": z.string().describe(
    "The modification time of the bucket in RFC 3339 format.",
  ).nullish(),
  "versioning": z.object({
    "enabled": z.boolean().describe(
      "While set to true, versioning is fully enabled for this bucket.",
    ).nullish(),
  }).describe("The bucket's versioning configuration.").nullish(),
  "website": z.object({
    "mainPageSuffix": z.string().describe(
      "If the requested object path is missing, the service will ensure the path has a trailing '/', append this suffix, and attempt to retrieve the resulting object. This allows the creation of index.html objects to represent directory pages.",
    ).nullish(),
    "notFoundPage": z.string().describe(
      "If the requested object path is missing, and any mainPageSuffix object is missing, if applicable, the service will return the named object from this bucket as the content for a 404 Not Found result.",
    ).nullish(),
  }).describe(
    "The bucket's website configuration, controlling how the service behaves when accessing bucket contents as a web site. See the Static Website Examples for more information.",
  ).nullish(),
});

const BucketPropertiesInput = z.object({
  "gcpProperties": GcpBucketPropertiesInput.describe("GCP Properties")
    .nullish(),
  "publicCloudConnectorsResourceId": z.string().describe(
    "Public Cloud Connectors Resource ID",
  ).nullish(),
  "gcpProjectNumber": z.string().describe("GCP Project Number").nullish(),
  "gcpProjectId": z.string().describe("GCP Project Id").nullish(),
  "resourceName": z.string().describe(
    "Fully qualified resource name of the GCP resource",
  ).nullish(),
  "publicCloudResourceName": z.string().describe("Public Cloud Resource Name")
    .nullish(),
  "gcpSourceSchema": z.string().describe("GCP Source Schema").nullish(),
  "gcpRegion": z.string().describe("GCP Region").nullish(),
  "gcpTags": z.record(z.string(), z.string().nullable()).describe("GCP Tags")
    .nullish(),
});

const BucketAccessControlCreate: z.ZodType = z.object({
  "bucket": z.string().nullish(),
  "domain": z.string().nullish(),
  "email": z.string().nullish(),
  "entity": z.string().nullish(),
  "entityId": z.string().nullish(),
  "etag": z.string().nullish(),
  "id": z.string().nullish(),
  "kind": z.string().nullish(),
  "projectTeam": z.object({
    "projectNumber": z.string().nullish(),
    "team": z.string().nullish(),
  }).nullish(),
  "role": z.string().nullish(),
  "selfLink": z.string().nullish(),
});

const ObjectAccessControlCreate: z.ZodType = z.object({
  "bucket": z.string().nullish(),
  "domain": z.string().nullish(),
  "email": z.string().nullish(),
  "entity": z.string().nullish(),
  "entityId": z.string().nullish(),
  "etag": z.string().nullish(),
  "generation": z.string().nullish(),
  "id": z.string().nullish(),
  "kind": z.string().nullish(),
  "object": z.string().nullish(),
  "projectTeam": z.object({
    "projectNumber": z.string().nullish(),
    "team": z.string().nullish(),
  }).nullish(),
  "role": z.string().nullish(),
  "selfLink": z.string().nullish(),
});

const GcpBucketPropertiesCreate: z.ZodType = z.object({
  "acl": z.array(BucketAccessControlCreate).nullish(),
  "autoclass": z.object({
    "enabled": z.boolean().nullish(),
    "terminalStorageClass": z.string().nullish(),
    "terminalStorageClassUpdateTime": z.string().nullish(),
    "toggleTime": z.string().nullish(),
  }).nullish(),
  "billing": z.object({
    "requesterPays": z.boolean().nullish(),
  }).nullish(),
  "cors": z.array(z.object({
    "maxAgeSeconds": z.number().int().nullish(),
    "method": z.array(z.string()).nullish(),
    "origin": z.array(z.string()).nullish(),
    "responseHeader": z.array(z.string()).nullish(),
  })).nullish(),
  "customPlacementConfig": z.object({
    "dataLocations": z.array(z.string()).nullish(),
  }).nullish(),
  "defaultEventBasedHold": z.boolean().nullish(),
  "defaultObjectAcl": z.array(ObjectAccessControlCreate).nullish(),
  "encryption": z.object({
    "defaultKmsKeyName": z.string().nullish(),
  }).nullish(),
  "etag": z.string().nullish(),
  "hierarchicalNamespace": z.object({
    "enabled": z.boolean().nullish(),
  }).nullish(),
  "iamConfiguration": z.object({
    "bucketPolicyOnly": z.object({
      "enabled": z.boolean().nullish(),
      "lockedTime": z.string().nullish(),
    }).nullish(),
    "publicAccessPrevention": z.string().nullish(),
    "uniformBucketLevelAccess": z.object({
      "enabled": z.boolean().nullish(),
      "lockedTime": z.string().nullish(),
    }).nullish(),
  }).nullish(),
  "id": z.string().nullish(),
  "generation": z.string().nullish(),
  "kind": z.string().nullish(),
  "labels": z.record(z.string(), z.string().nullable()).nullish(),
  "lifecycle": z.object({
    "rule": z.array(z.object({
      "action": z.object({
        "storageClass": z.string().nullish(),
        "type": z.string().nullish(),
      }).nullish(),
      "condition": z.object({
        "age": z.number().int().nullish(),
        "createdBefore": z.string().nullish(),
        "customTimeBefore": z.string().nullish(),
        "daysSinceCustomTime": z.number().int().nullish(),
        "daysSinceNoncurrentTime": z.number().int().nullish(),
        "isLive": z.boolean().nullish(),
        "matchesPattern": z.string().nullish(),
        "matchesPrefix": z.array(z.string()).nullish(),
        "matchesStorageClass": z.array(z.string()).nullish(),
        "matchesSuffix": z.array(z.string()).nullish(),
        "noncurrentTimeBefore": z.string().nullish(),
        "numNewerVersions": z.number().int().nullish(),
      }).nullish(),
    })).nullish(),
  }).nullish(),
  "location": z.string().nullish(),
  "locationType": z.string().nullish(),
  "logging": z.object({
    "logBucket": z.string().nullish(),
    "logObjectPrefix": z.string().nullish(),
  }).nullish(),
  "metageneration": z.string().nullish(),
  "name": z.string().nullish(),
  "objectRetention": z.object({
    "mode": z.string().nullish(),
  }).nullish(),
  "owner": z.object({
    "entity": z.string().nullish(),
    "entityId": z.string().nullish(),
  }).nullish(),
  "projectNumber": z.string().nullish(),
  "retentionPolicy": z.object({
    "effectiveTime": z.string().nullish(),
    "isLocked": z.boolean().nullish(),
    "retentionPeriod": z.string().nullish(),
  }).nullish(),
  "rpo": z.string().nullish(),
  "satisfiesPZS": z.boolean().nullish(),
  "selfLink": z.string().nullish(),
  "softDeletePolicy": z.object({
    "effectiveTime": z.string().nullish(),
    "retentionDurationSeconds": z.string().nullish(),
  }).nullish(),
  "storageClass": z.string().nullish(),
  "timeCreated": z.string().nullish(),
  "updated": z.string().nullish(),
  "versioning": z.object({
    "enabled": z.boolean().nullish(),
  }).nullish(),
  "website": z.object({
    "mainPageSuffix": z.string().nullish(),
    "notFoundPage": z.string().nullish(),
  }).nullish(),
});

const BucketPropertiesCreate: z.ZodType = z.object({
  "gcpProperties": GcpBucketPropertiesCreate.nullish(),
  "publicCloudConnectorsResourceId": z.string().nullish(),
  "gcpProjectNumber": z.string().nullish(),
  "gcpProjectId": z.string().nullish(),
  "resourceName": z.string().nullish(),
  "publicCloudResourceName": z.string().nullish(),
  "gcpSourceSchema": z.string().nullish(),
  "gcpRegion": z.string().nullish(),
  "gcpTags": z.record(z.string(), z.string().nullable()).nullish(),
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

const BucketAccessControl = z.looseObject({
  "bucket": z.string().describe("The name of the bucket.").nullish(),
  "domain": z.string().describe(
    "The domain associated with the entity, if any.",
  ).nullish(),
  "email": z.string().describe(
    "The email address associated with the entity, if any.",
  ).nullish(),
  "entity": z.string().describe(
    "The entity holding the permission, in one of the following forms: \n- user-userId \n- user-email \n- group-groupId \n- group-email \n- domain-domain \n- project-team-projectId \n- allUsers \n- allAuthenticatedUsers Examples: \n- The user liz@example.com would be user-liz@example.com. \n- The group example@googlegroups.com would be group-example@googlegroups.com. \n- To refer to all members of the Google Apps for Business domain example.com, the entity would be domain-example.com.",
  ).nullish(),
  "entityId": z.string().describe("The ID for the entity, if any.").nullish(),
  "etag": z.string().describe(
    "HTTP 1.1 Entity tag for the access-control entry.",
  ).nullish(),
  "id": z.string().describe("The ID of the access-control entry.").nullish(),
  "kind": z.string().describe(
    "The kind of item this is. For bucket access control entries, this is always storage#bucketAccessControl.",
  ).nullish(),
  "projectTeam": z.looseObject({
    "projectNumber": z.string().describe("The project number.").nullish(),
    "team": z.string().describe("The team.").nullish(),
  }).describe("The project team associated with the entity, if any.").nullish(),
  "role": z.string().describe("The access permission for the entity.")
    .nullish(),
  "selfLink": z.string().describe("The link to this access-control entry.")
    .nullish(),
});

const ObjectAccessControl = z.looseObject({
  "bucket": z.string().describe("The name of the bucket.").nullish(),
  "domain": z.string().describe(
    "The domain associated with the entity, if any.",
  ).nullish(),
  "email": z.string().describe(
    "The email address associated with the entity, if any.",
  ).nullish(),
  "entity": z.string().describe(
    "The entity holding the permission, in one of the following forms: \n- user-userId \n- user-email \n- group-groupId \n- group-email \n- domain-domain \n- project-team-projectId \n- allUsers \n- allAuthenticatedUsers Examples: \n- The user liz@example.com would be user-liz@example.com. \n- The group example@googlegroups.com would be group-example@googlegroups.com. \n- To refer to all members of the Google Apps for Business domain example.com, the entity would be domain-example.com.",
  ).nullish(),
  "entityId": z.string().describe("The ID for the entity, if any.").nullish(),
  "etag": z.string().describe(
    "HTTP 1.1 Entity tag for the access-control entry.",
  ).nullish(),
  "generation": z.string().describe(
    "The content generation of the object, if applied to an object.",
  ).nullish(),
  "id": z.string().describe("The ID of the access-control entry.").nullish(),
  "kind": z.string().describe(
    "The kind of item this is. For object access control entries, this is always storage#objectAccessControl.",
  ).nullish(),
  "object": z.string().describe(
    "The name of the object, if applied to an object.",
  ).nullish(),
  "projectTeam": z.looseObject({
    "projectNumber": z.string().describe("The project number.").nullish(),
    "team": z.string().describe("The team.").nullish(),
  }).describe("The project team associated with the entity, if any.").nullish(),
  "role": z.string().describe("The access permission for the entity.")
    .nullish(),
  "selfLink": z.string().describe("The link to this access-control entry.")
    .nullish(),
});

const GcpBucketProperties = z.looseObject({
  "acl": z.array(BucketAccessControl).describe("Access controls on the bucket.")
    .nullish(),
  "autoclass": z.looseObject({
    "enabled": z.boolean().describe(
      "Whether or not Autoclass is enabled on this bucket",
    ).nullish(),
    "terminalStorageClass": z.string().describe(
      "The storage class that objects in the bucket eventually transition to if they are not read for a certain length of time. Valid values are NEARLINE and ARCHIVE.",
    ).nullish(),
    "terminalStorageClassUpdateTime": z.string().describe(
      'A date and time in RFC 3339 format representing the time of the most recent update to \\"terminalStorageClass\\"',
    ).nullish(),
    "toggleTime": z.string().describe(
      'A date and time in RFC 3339 format representing the instant at which \\"enabled\\" was last toggled.',
    ).nullish(),
  }).describe("The bucket's Autoclass configuration.").nullish(),
  "billing": z.looseObject({
    "requesterPays": z.boolean().describe(
      "When set to true, Requester Pays is enabled for this bucket.",
    ).nullish(),
  }).describe("The bucket's billing configuration.").nullish(),
  "cors": z.array(z.looseObject({
    "maxAgeSeconds": z.number().int().describe(
      "The value, in seconds, to return in the  Access-Control-Max-Age header used in preflight responses.",
    ).nullish(),
    "method": z.array(z.string()).describe(
      "The list of HTTP methods on which to include CORS response headers, (GET, OPTIONS, POST, etc) Note: '*' is permitted in the list of methods, and means 'any method'.",
    ).nullish(),
    "origin": z.array(z.string()).describe(
      "The list of Origins eligible to receive CORS response headers. Note: '*' is permitted in the list of origins, and means 'any Origin'.",
    ).nullish(),
    "responseHeader": z.array(z.string()).describe(
      "The list of HTTP headers other than the simple response headers to give permission for the user-agent to share across domains.",
    ).nullish(),
  })).describe(
    "The bucket's Cross-Origin Resource Sharing (CORS) configuration.",
  ).nullish(),
  "customPlacementConfig": z.looseObject({
    "dataLocations": z.array(z.string()).describe(
      "The list of regional locations in which data is placed.",
    ).nullish(),
  }).describe(
    "The bucket's custom placement configuration for Custom Dual Regions.",
  ).nullish(),
  "defaultEventBasedHold": z.boolean().describe(
    "The default value for event-based hold on newly created objects in this bucket. Event-based hold is a way to retain objects indefinitely until an event occurs, signified by the hold's release. After being released, such objects will be subject to bucket-level retention (if any). One sample use case of this flag is for banks to hold loan documents for at least 3 years after loan is paid in full. Here, bucket-level retention is 3 years and the event is loan being paid in full. In this example, these objects will be held intact for any number of years until the event has occurred (event-based hold on the object is released) and then 3 more years after that. That means retention duration of the objects begins from the moment event-based hold transitioned from true to false. Objects under event-based hold cannot be deleted, overwritten or archived until the hold is removed.",
  ).nullish(),
  "defaultObjectAcl": z.array(ObjectAccessControl).describe(
    "Default access controls to apply to new objects when no ACL is provided.",
  ).nullish(),
  "encryption": z.looseObject({
    "defaultKmsKeyName": z.string().describe(
      "A Cloud KMS key that will be used to encrypt objects inserted into this bucket, if no encryption method is specified.",
    ).nullish(),
  }).describe("Encryption configuration for a bucket.").nullish(),
  "etag": z.string().describe("HTTP 1.1 Entity tag for the bucket.").nullish(),
  "hierarchicalNamespace": z.looseObject({
    "enabled": z.boolean().describe(
      "When set to true, hierarchical namespace is enabled for this bucket.",
    ).nullish(),
  }).describe("The bucket's hierarchical namespace configuration.").nullish(),
  "iamConfiguration": z.looseObject({
    "bucketPolicyOnly": z.looseObject({
      "enabled": z.boolean().describe(
        "If set, access is controlled only by bucket-level or above IAM policies.",
      ).nullish(),
      "lockedTime": z.string().describe(
        "The deadline for changing iamConfiguration.bucketPolicyOnly.enabled from true to false in RFC 3339 format. iamConfiguration.bucketPolicyOnly.enabled may be changed from true to false until the locked time, after which the field is immutable.",
      ).nullish(),
    }).describe(
      "The bucket's uniform bucket-level access configuration. The feature was formerly known as Bucket Policy Only. For backward compatibility, this field will be populated with identical information as the uniformBucketLevelAccess field. We recommend using the uniformBucketLevelAccess field to enable and disable the feature.",
    ).nullish(),
    "publicAccessPrevention": z.string().describe(
      "The bucket's Public Access Prevention configuration. Currently, 'inherited' and 'enforced' are supported.",
    ).nullish(),
    "uniformBucketLevelAccess": z.looseObject({
      "enabled": z.boolean().describe(
        "If set, access is controlled only by bucket-level or above IAM policies.",
      ).nullish(),
      "lockedTime": z.string().describe(
        "The deadline for changing iamConfiguration.uniformBucketLevelAccess.enabled from true to false in RFC 3339  format. iamConfiguration.uniformBucketLevelAccess.enabled may be changed from true to false until the locked time, after which the field is immutable.",
      ).nullish(),
    }).describe("The bucket's uniform bucket-level access configuration.")
      .nullish(),
  }).describe("The bucket's IAM configuration.").nullish(),
  "id": z.string().describe(
    "The ID of the bucket. For buckets, the id and name properties are the same.",
  ).nullish(),
  "generation": z.string().describe(
    "The content generation of this object. Used for object versioning..",
  ).nullish(),
  "kind": z.string().describe(
    "The kind of item this is. For buckets, this is always storage#bucket.",
  ).nullish(),
  "labels": z.record(z.string(), z.string().nullable()).describe(
    "User-provided labels, in key/value pairs.",
  ).nullish(),
  "lifecycle": z.looseObject({
    "rule": z.array(z.looseObject({
      "action": z.looseObject({
        "storageClass": z.string().describe(
          "Target storage class. Required iff the type of the action is SetStorageClass.",
        ).nullish(),
        "type": z.string().describe(
          "Type of the action. Currently, only Delete, SetStorageClass, and AbortIncompleteMultipartUpload are supported.",
        ).nullish(),
      }).describe("The action to take.").nullish(),
      "condition": z.looseObject({
        "age": z.number().int().describe(
          "Age of an object (in days). This condition is satisfied when an object reaches the specified age.",
        ).nullish(),
        "createdBefore": z.string().describe(
          'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when an object is created before midnight of the specified date in UTC.',
        ).nullish(),
        "customTimeBefore": z.string().describe(
          'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when the custom time on an object is before this date in UTC.',
        ).nullish(),
        "daysSinceCustomTime": z.number().int().describe(
          "Number of days elapsed since the user-specified timestamp set on an object. The condition is satisfied if the days elapsed is at least this number. If no custom timestamp is specified on an object, the condition does not apply.",
        ).nullish(),
        "daysSinceNoncurrentTime": z.number().int().describe(
          "Number of days elapsed since the noncurrent timestamp of an object. The condition is satisfied if the days elapsed is at least this number. This condition is relevant only for versioned objects. The value of the field must be a nonnegative integer. If it's zero, the object version will become eligible for Lifecycle action as soon as it becomes noncurrent.",
        ).nullish(),
        "isLive": z.boolean().describe(
          "Relevant only for versioned objects. If the value is true, this condition matches live objects; if the value is false, it matches archived objects.",
        ).nullish(),
        "matchesPattern": z.string().describe(
          'A regular expression that satisfies the RE2 syntax. This condition is satisfied when the name of the object matches the RE2 pattern. Note: This feature is currently in the "Early Access" launch stage and is only available to a whitelisted set of users; that means that this feature may be changed in backward-incompatible ways and that it is not guaranteed to be released.',
        ).nullish(),
        "matchesPrefix": z.array(z.string()).describe(
          "List of object name prefixes. This condition will be satisfied when at least one of the prefixes exactly matches the beginning of the object name.",
        ).nullish(),
        "matchesStorageClass": z.array(z.string()).describe(
          "Objects having any of the storage classes specified by this condition will be matched. Values include MULTI_REGIONAL, REGIONAL, NEARLINE, COLDLINE, ARCHIVE, STANDARD, and DURABLE_REDUCED_AVAILABILITY.",
        ).nullish(),
        "matchesSuffix": z.array(z.string()).describe(
          "List of object name suffixes. This condition will be satisfied when at least one of the suffixes exactly matches the end of the object name.",
        ).nullish(),
        "noncurrentTimeBefore": z.string().describe(
          'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when the noncurrent time on an object is before this date in UTC. This condition is relevant only for versioned objects.',
        ).nullish(),
        "numNewerVersions": z.number().int().describe(
          "Relevant only for versioned objects. If the value is N, this condition is satisfied when there are at least N versions (including the live version) newer than this version of the object.",
        ).nullish(),
      }).describe("The condition(s) under which the action will be taken.")
        .nullish(),
    })).describe(
      "A lifecycle management rule, which is made of an action to take and the condition(s) under which the action will be taken.",
    ).nullish(),
  }).describe(
    "The bucket's lifecycle configuration. See lifecycle management for more information.",
  ).nullish(),
  "location": z.string().describe(
    "The location of the bucket. Object data for objects in the bucket resides in physical storage within this region. Defaults to US. See the developer's guide for the authoritative list.",
  ).nullish(),
  "locationType": z.string().describe("The type of the bucket location.")
    .nullish(),
  "logging": z.looseObject({
    "logBucket": z.string().describe(
      "The destination bucket where the current bucket's logs should be placed.",
    ).nullish(),
    "logObjectPrefix": z.string().describe("A prefix for log object names.")
      .nullish(),
  }).describe(
    "The bucket's logging configuration, which defines the destination bucket and optional name prefix for the current bucket's logs.",
  ).nullish(),
  "metageneration": z.string().describe(
    "The metadata generation of this bucket.",
  ).nullish(),
  "name": z.string().describe("The name of the bucket.").nullish(),
  "objectRetention": z.looseObject({
    "mode": z.string().describe(
      "The bucket's object retention mode. Can be Enabled.",
    ).nullish(),
  }).describe("The bucket's object retention config.").nullish(),
  "owner": z.looseObject({
    "entity": z.string().describe(
      "The entity, in the form project-owner-projectId.",
    ).nullish(),
    "entityId": z.string().describe("The ID for the entity.").nullish(),
  }).describe(
    "The owner of the bucket. This is always the project team's owner group.",
  ).nullish(),
  "projectNumber": z.string().describe(
    "The project number of the project the bucket belongs to.",
  ).nullish(),
  "retentionPolicy": z.looseObject({
    "effectiveTime": z.string().describe(
      "Server-determined value that indicates the time from which policy was enforced and effective. This value is in RFC 3339 format.",
    ).nullish(),
    "isLocked": z.boolean().describe(
      "Once locked, an object retention policy cannot be modified.",
    ).nullish(),
    "retentionPeriod": z.string().describe(
      "The duration in seconds that objects need to be retained. Retention duration must be greater than zero and less than 100 years. Note that enforcement of retention periods less than a day is not guaranteed. Such periods should only be used for testing purposes.",
    ).nullish(),
  }).describe(
    "The bucket's retention policy. The retention policy enforces a minimum retention time for all objects contained in the bucket, based on their creation time. Any attempt to overwrite or delete objects younger than the retention period will result in a PERMISSION_DENIED error. An unlocked retention policy can be modified or removed from the bucket via a storage.buckets.update operation. A locked retention policy cannot be removed or shortened in duration for the lifetime of the bucket. Attempting to remove or decrease period of a locked retention policy will result in a PERMISSION_DENIED error.",
  ).nullish(),
  "rpo": z.string().describe(
    "The Recovery Point Objective (RPO) of this bucket. Set to ASYNC_TURBO to turn on Turbo Replication on a bucket.",
  ).nullish(),
  "satisfiesPZS": z.boolean().describe("Reserved for future use.").nullish(),
  "selfLink": z.string().describe("The URI of this bucket.").nullish(),
  "softDeletePolicy": z.looseObject({
    "effectiveTime": z.string().describe(
      "Server-determined value that indicates the time from which the policy, or one with a greater retention, was effective. This value is in RFC 3339 format.",
    ).nullish(),
    "retentionDurationSeconds": z.string().describe(
      "The duration in seconds that soft-deleted objects in the bucket will be retained and cannot be permanently deleted.",
    ).nullish(),
  }).describe(
    "The bucket's soft delete policy, which defines the period of time that soft-deleted objects will be retained, and cannot be permanently deleted.",
  ).nullish(),
  "storageClass": z.string().describe(
    "The bucket's default storage class, used whenever no storageClass is specified for a newly-created object. This defines how objects in the bucket are stored and determines the SLA and the cost of storage. Values include MULTI_REGIONAL, REGIONAL, STANDARD, NEARLINE, COLDLINE, ARCHIVE, and DURABLE_REDUCED_AVAILABILITY. If this value is not specified when the bucket is created, it will default to STANDARD. For more information, see storage classes.",
  ).nullish(),
  "timeCreated": z.string().describe(
    "The creation time of the bucket in RFC 3339 format.",
  ).nullish(),
  "updated": z.string().describe(
    "The modification time of the bucket in RFC 3339 format.",
  ).nullish(),
  "versioning": z.looseObject({
    "enabled": z.boolean().describe(
      "While set to true, versioning is fully enabled for this bucket.",
    ).nullish(),
  }).describe("The bucket's versioning configuration.").nullish(),
  "website": z.looseObject({
    "mainPageSuffix": z.string().describe(
      "If the requested object path is missing, the service will ensure the path has a trailing '/', append this suffix, and attempt to retrieve the resulting object. This allows the creation of index.html objects to represent directory pages.",
    ).nullish(),
    "notFoundPage": z.string().describe(
      "If the requested object path is missing, and any mainPageSuffix object is missing, if applicable, the service will return the named object from this bucket as the content for a 404 Not Found result.",
    ).nullish(),
  }).describe(
    "The bucket's website configuration, controlling how the service behaves when accessing bucket contents as a web site. See the Static Website Examples for more information.",
  ).nullish(),
});

const BucketProperties = z.looseObject({
  "gcpProperties": GcpBucketProperties.describe("GCP Properties").nullish(),
  "publicCloudConnectorsResourceId": z.string().describe(
    "Public Cloud Connectors Resource ID",
  ).nullish(),
  "gcpProjectNumber": z.string().describe("GCP Project Number").nullish(),
  "gcpProjectId": z.string().describe("GCP Project Id").nullish(),
  "resourceName": z.string().describe(
    "Fully qualified resource name of the GCP resource",
  ).nullish(),
  "publicCloudResourceName": z.string().describe("Public Cloud Resource Name")
    .nullish(),
  "gcpSourceSchema": z.string().describe("GCP Source Schema").nullish(),
  "gcpRegion": z.string().describe("GCP Region").nullish(),
  "gcpTags": z.record(z.string(), z.string().nullable()).describe("GCP Tags")
    .nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
    z.string(),
  ]).describe("The status of the last operation.").nullish(),
});

const StorageBucket = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of StorageBucket").nullish(),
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
  "properties": BucketProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": BucketPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
    "Name of the storage-bucket (path parameter name).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": BucketPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.GcpConnector/storageBuckets. Registered at `@swamp/azure/gcpconnector/storage-bucket`. */
export const model = {
  type: "@swamp/azure/gcpconnector/storage-bucket",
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
        "Microsoft.GcpConnector/storageBuckets as last read from Azure",
      schema: StorageBucket,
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
      description: "A storage-bucket found by list, named from its ARM ID",
      schema: StorageBucket,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the storage-bucket, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a StorageBucket",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the storage-bucket is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a StorageBucket",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a StorageBucket",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List storage-bucket resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
  },
};
