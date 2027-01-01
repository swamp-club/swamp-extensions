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

// Auto-generated extension model for @swamp/azure/managedservices/registration-definition
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ManagedServices/registrationDefinitions.
 *
 * Gets the registration definition details.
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
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/{scope}/providers/Microsoft.ManagedServices/registrationDefinitions/{registrationDefinitionId}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-10-01",
      "2022-01-01-preview",
      "2020-02-01-preview",
      "2019-09-01",
      "2019-06-01",
      "2019-04-01-preview",
      "2018-06-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.ManagedServices/registrationDefinitions/{registrationDefinitionId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-10-01",
      "2022-01-01-preview",
      "2020-02-01-preview",
      "2019-09-01",
      "2019-06-01",
      "2019-04-01-preview",
      "2018-06-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/{scope}/providers/Microsoft.ManagedServices/registrationDefinitions/{registrationDefinitionId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2022-10-01",
      "2022-01-01-preview",
      "2020-02-01-preview",
      "2019-09-01",
      "2019-06-01",
      "2019-04-01-preview",
      "2018-06-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.ManagedServices/registrationDefinitions",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-10-01",
      "2022-01-01-preview",
      "2020-02-01-preview",
      "2019-09-01",
      "2019-06-01",
      "2019-04-01-preview",
      "2018-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ManagedServices",
    "resourceType": "registrationDefinitions",
    "instancePath":
      "/{scope}/providers/Microsoft.ManagedServices/registrationDefinitions/{registrationDefinitionId}",
    "pathParams": {
      "scope": "scope",
      "registrationDefinitionId": "name",
    },
    "knownApiVersions": [
      "2022-10-01",
      "2022-01-01-preview",
      "2020-02-01-preview",
      "2019-09-01",
      "2019-06-01",
      "2019-04-01-preview",
      "2018-06-01-preview",
    ],
    "fieldVersions": [
      [
        "properties",
        "2019-06-01",
        null,
      ],
      [
        "properties.description",
        "2019-06-01",
        null,
      ],
      [
        "properties.authorizations",
        "2019-06-01",
        null,
      ],
      [
        "properties.authorizations[].principalId",
        "2019-06-01",
        null,
      ],
      [
        "properties.authorizations[].principalIdDisplayName",
        "2019-06-01",
        null,
      ],
      [
        "properties.authorizations[].roleDefinitionId",
        "2019-06-01",
        null,
      ],
      [
        "properties.authorizations[].delegatedRoleDefinitionIds",
        "2019-06-01",
        null,
      ],
      [
        "properties.eligibleAuthorizations",
        "2022-10-01",
        null,
      ],
      [
        "properties.eligibleAuthorizations[].principalId",
        "2022-10-01",
        null,
      ],
      [
        "properties.eligibleAuthorizations[].principalIdDisplayName",
        "2022-10-01",
        null,
      ],
      [
        "properties.eligibleAuthorizations[].roleDefinitionId",
        "2022-10-01",
        null,
      ],
      [
        "properties.eligibleAuthorizations[].justInTimeAccessPolicy",
        "2022-10-01",
        null,
      ],
      [
        "properties.eligibleAuthorizations[].justInTimeAccessPolicy.multiFactorAuthProvider",
        "2022-10-01",
        null,
      ],
      [
        "properties.eligibleAuthorizations[].justInTimeAccessPolicy.maximumActivationDuration",
        "2022-10-01",
        null,
      ],
      [
        "properties.eligibleAuthorizations[].justInTimeAccessPolicy.managedByTenantApprovers",
        "2022-10-01",
        null,
      ],
      [
        "properties.eligibleAuthorizations[].justInTimeAccessPolicy.managedByTenantApprovers[].principalId",
        "2022-10-01",
        null,
      ],
      [
        "properties.eligibleAuthorizations[].justInTimeAccessPolicy.managedByTenantApprovers[].principalIdDisplayName",
        "2022-10-01",
        null,
      ],
      [
        "properties.registrationDefinitionName",
        "2019-06-01",
        null,
      ],
      [
        "properties.managedByTenantId",
        "2019-06-01",
        null,
      ],
      [
        "plan",
        "2019-06-01",
        null,
      ],
      [
        "plan.name",
        "2019-06-01",
        null,
      ],
      [
        "plan.publisher",
        "2019-06-01",
        null,
      ],
      [
        "plan.product",
        "2019-06-01",
        null,
      ],
      [
        "plan.version",
        "2019-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AuthorizationInput = z.object({
  "principalId": z.string().describe(
    "The identifier of the Azure Active Directory principal.",
  ),
  "principalIdDisplayName": z.string().describe(
    "The display name of the Azure Active Directory principal.",
  ).nullish(),
  "roleDefinitionId": z.string().describe(
    "The identifier of the Azure built-in role that defines the permissions that the Azure Active Directory principal will have on the projected scope.",
  ),
  "delegatedRoleDefinitionIds": z.array(z.string()).describe(
    "The delegatedRoleDefinitionIds field is required when the roleDefinitionId refers to the User Access Administrator Role. It is the list of role definition ids which define all the permissions that the user in the authorization can assign to other principals.",
  ).nullish(),
});

const EligibleApproverInput = z.object({
  "principalId": z.string().describe(
    "The identifier of the Azure Active Directory principal.",
  ),
  "principalIdDisplayName": z.string().describe(
    "The display name of the Azure Active Directory principal.",
  ).nullish(),
});

const JustInTimeAccessPolicyInput = z.object({
  "multiFactorAuthProvider": z.string().describe(
    "The multi-factor authorization provider to be used for just-in-time access requests. Known values: Azure, None.",
  ),
  "maximumActivationDuration": z.string().describe(
    "The maximum access duration in ISO 8601 format for just-in-time access requests.",
  ).nullish(),
  "managedByTenantApprovers": z.array(EligibleApproverInput).describe(
    "The list of managedByTenant approvers for the eligible authorization.",
  ).nullish(),
});

const EligibleAuthorizationInput = z.object({
  "principalId": z.string().describe(
    "The identifier of the Azure Active Directory principal.",
  ),
  "principalIdDisplayName": z.string().describe(
    "The display name of the Azure Active Directory principal.",
  ).nullish(),
  "roleDefinitionId": z.string().describe(
    "The identifier of the Azure built-in role that defines the permissions that the Azure Active Directory principal will have on the projected scope.",
  ),
  "justInTimeAccessPolicy": JustInTimeAccessPolicyInput.describe(
    "The just-in-time access policy setting.",
  ).nullish(),
});

const RegistrationDefinitionPropertiesInput = z.object({
  "description": z.string().describe(
    "The description of the registration definition.",
  ).nullish(),
  "authorizations": z.array(AuthorizationInput).describe(
    "The collection of authorization objects describing the access Azure Active Directory principals in the managedBy tenant will receive on the delegated resource in the managed tenant.",
  ),
  "eligibleAuthorizations": z.array(EligibleAuthorizationInput).describe(
    "The collection of eligible authorization objects describing the just-in-time access Azure Active Directory principals in the managedBy tenant will receive on the delegated resource in the managed tenant.",
  ).nullish(),
  "registrationDefinitionName": z.string().describe(
    "The name of the registration definition.",
  ).nullish(),
  "managedByTenantId": z.string().describe(
    "The identifier of the managedBy tenant.",
  ),
});

const PlanInput = z.object({
  "name": z.string().describe("Azure Marketplace plan name."),
  "publisher": z.string().describe("Azure Marketplace publisher ID."),
  "product": z.string().describe("Azure Marketplace product code."),
  "version": z.string().describe("Azure Marketplace plan's version."),
});

const AuthorizationCreate: z.ZodType = z.object({
  "principalId": z.string().nullish(),
  "principalIdDisplayName": z.string().nullish(),
  "roleDefinitionId": z.string().nullish(),
  "delegatedRoleDefinitionIds": z.array(z.string()).nullish(),
});

const EligibleApproverCreate: z.ZodType = z.object({
  "principalId": z.string().nullish(),
  "principalIdDisplayName": z.string().nullish(),
});

const JustInTimeAccessPolicyCreate: z.ZodType = z.object({
  "multiFactorAuthProvider": z.string().nullish(),
  "maximumActivationDuration": z.string().nullish(),
  "managedByTenantApprovers": z.array(EligibleApproverCreate).nullish(),
});

const EligibleAuthorizationCreate: z.ZodType = z.object({
  "principalId": z.string().nullish(),
  "principalIdDisplayName": z.string().nullish(),
  "roleDefinitionId": z.string().nullish(),
  "justInTimeAccessPolicy": JustInTimeAccessPolicyCreate.nullish(),
});

const RegistrationDefinitionPropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "authorizations": z.array(AuthorizationCreate).nullish(),
  "eligibleAuthorizations": z.array(EligibleAuthorizationCreate).nullish(),
  "registrationDefinitionName": z.string().nullish(),
  "managedByTenantId": z.string().nullish(),
});

const PlanCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "publisher": z.string().nullish(),
  "product": z.string().nullish(),
  "version": z.string().nullish(),
});

const Authorization = z.looseObject({
  "principalId": z.string().describe(
    "The identifier of the Azure Active Directory principal.",
  ).nullish(),
  "principalIdDisplayName": z.string().describe(
    "The display name of the Azure Active Directory principal.",
  ).nullish(),
  "roleDefinitionId": z.string().describe(
    "The identifier of the Azure built-in role that defines the permissions that the Azure Active Directory principal will have on the projected scope.",
  ).nullish(),
  "delegatedRoleDefinitionIds": z.array(z.string()).describe(
    "The delegatedRoleDefinitionIds field is required when the roleDefinitionId refers to the User Access Administrator Role. It is the list of role definition ids which define all the permissions that the user in the authorization can assign to other principals.",
  ).nullish(),
});

const EligibleApprover = z.looseObject({
  "principalId": z.string().describe(
    "The identifier of the Azure Active Directory principal.",
  ).nullish(),
  "principalIdDisplayName": z.string().describe(
    "The display name of the Azure Active Directory principal.",
  ).nullish(),
});

const JustInTimeAccessPolicy = z.looseObject({
  "multiFactorAuthProvider": z.string().describe(
    "The multi-factor authorization provider to be used for just-in-time access requests.",
  ).nullish(),
  "maximumActivationDuration": z.string().describe(
    "The maximum access duration in ISO 8601 format for just-in-time access requests.",
  ).nullish(),
  "managedByTenantApprovers": z.array(EligibleApprover).describe(
    "The list of managedByTenant approvers for the eligible authorization.",
  ).nullish(),
});

const EligibleAuthorization = z.looseObject({
  "principalId": z.string().describe(
    "The identifier of the Azure Active Directory principal.",
  ).nullish(),
  "principalIdDisplayName": z.string().describe(
    "The display name of the Azure Active Directory principal.",
  ).nullish(),
  "roleDefinitionId": z.string().describe(
    "The identifier of the Azure built-in role that defines the permissions that the Azure Active Directory principal will have on the projected scope.",
  ).nullish(),
  "justInTimeAccessPolicy": JustInTimeAccessPolicy.describe(
    "The just-in-time access policy setting.",
  ).nullish(),
});

const RegistrationDefinitionProperties = z.looseObject({
  "description": z.string().describe(
    "The description of the registration definition.",
  ).nullish(),
  "authorizations": z.array(Authorization).describe(
    "The collection of authorization objects describing the access Azure Active Directory principals in the managedBy tenant will receive on the delegated resource in the managed tenant.",
  ).nullish(),
  "eligibleAuthorizations": z.array(EligibleAuthorization).describe(
    "The collection of eligible authorization objects describing the just-in-time access Azure Active Directory principals in the managedBy tenant will receive on the delegated resource in the managed tenant.",
  ).nullish(),
  "registrationDefinitionName": z.string().describe(
    "The name of the registration definition.",
  ).nullish(),
  "managedByTenantId": z.string().describe(
    "The identifier of the managedBy tenant.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The current provisioning state of the registration definition.",
  ).nullish(),
  "manageeTenantId": z.string().describe(
    "The identifier of the managed tenant.",
  ).nullish(),
  "manageeTenantName": z.string().describe("The name of the managed tenant.")
    .nullish(),
  "managedByTenantName": z.string().describe(
    "The name of the managedBy tenant.",
  ).nullish(),
});

const Plan = z.looseObject({
  "name": z.string().describe("Azure Marketplace plan name.").nullish(),
  "publisher": z.string().describe("Azure Marketplace publisher ID.").nullish(),
  "product": z.string().describe("Azure Marketplace product code.").nullish(),
  "version": z.string().describe("Azure Marketplace plan's version.").nullish(),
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

const RegistrationDefinition = z.looseObject({
  "properties": RegistrationDefinitionProperties.describe(
    "The properties of a registration definition.",
  ).nullish(),
  "plan": Plan.describe(
    "The details for the Managed Services offer’s plan in Azure Marketplace.",
  ).nullish(),
  "id": z.string().describe(
    "The fully qualified path of the registration definition.",
  ).nullish(),
  "type": z.string().describe(
    "The type of the Azure resource (Microsoft.ManagedServices/registrationDefinitions).",
  ).nullish(),
  "name": z.string().describe("The name of the registration definition.")
    .nullish(),
  "systemData": SystemData.describe(
    "The metadata for the registration assignment resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": RegistrationDefinitionPropertiesCreate.nullish(),
  "plan": PlanCreate.nullish(),
});

const REQUIRED: string[] = [];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "scope": z.string().describe(
    "Resource ID this registration-definition applies to (path parameter scope).",
  ).optional(),
  "name": z.string().describe(
    "Name of the registration-definition (path parameter registrationDefinitionId).",
  ).optional(),
  "properties": RegistrationDefinitionPropertiesInput.describe(
    "The properties of a registration definition.",
  ).nullish(),
  "plan": PlanInput.describe(
    "The details for the Managed Services offer’s plan in Azure Marketplace.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ManagedServices/registrationDefinitions. Registered at `@swamp/azure/managedservices/registration-definition`. */
export const model = {
  type: "@swamp/azure/managedservices/registration-definition",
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
        "Microsoft.ManagedServices/registrationDefinitions as last read from Azure",
      schema: RegistrationDefinition,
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
        "A registration-definition found by list, named from its ARM ID",
      schema: RegistrationDefinition,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the registration-definition, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the registration definition details.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the registration-definition is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes the registration definition.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List registration-definition resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "The filter query parameter to filter managed services resources by.",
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
  },
};
