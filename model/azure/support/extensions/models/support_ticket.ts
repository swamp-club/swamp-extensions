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

// Auto-generated extension model for @swamp/azure/support/support-ticket
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Support/supportTickets.
 *
 * Object that represents SupportTicketDetails resource.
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.Support/supportTickets/{supportTicketName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-06-01-preview",
      "2024-04-01",
      "2023-06-01-preview",
      "2022-09-01-preview",
      "2020-04-01",
      "2019-05-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Support/supportTickets/{supportTicketName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-06-01-preview",
      "2024-04-01",
      "2023-06-01-preview",
      "2022-09-01-preview",
      "2020-04-01",
      "2019-05-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Support/supportTickets/{supportTicketName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-06-01-preview",
      "2024-04-01",
      "2023-06-01-preview",
      "2022-09-01-preview",
      "2020-04-01",
      "2019-05-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Support/supportTickets",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-06-01-preview",
      "2024-04-01",
      "2023-06-01-preview",
      "2022-09-01-preview",
      "2020-04-01",
      "2019-05-01-preview",
    ],
  },
  "checkNameAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Support/supportTickets/{supportTicketName}/checkNameAvailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "nameArg",
        "wire": "name",
      },
      {
        "arg": "type",
        "wire": "type",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-06-01-preview",
      "2024-04-01",
      "2023-06-01-preview",
      "2022-09-01-preview",
      "2020-04-01",
      "2019-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Support",
    "resourceType": "supportTickets",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Support/supportTickets/{supportTicketName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "supportTicketName": "name",
    },
    "knownApiVersions": [
      "2025-06-01-preview",
      "2024-04-01",
      "2023-06-01-preview",
      "2022-09-01-preview",
      "2020-04-01",
      "2019-05-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-04-01",
        null,
      ],
      [
        "properties",
        "2020-04-01",
        null,
      ],
      [
        "properties.supportTicketId",
        "2020-04-01",
        null,
      ],
      [
        "properties.description",
        "2020-04-01",
        null,
      ],
      [
        "properties.problemClassificationId",
        "2020-04-01",
        null,
      ],
      [
        "properties.severity",
        "2020-04-01",
        null,
      ],
      [
        "properties.enrollmentId",
        "2024-04-01",
        null,
      ],
      [
        "properties.require24X7Response",
        "2020-04-01",
        null,
      ],
      [
        "properties.advancedDiagnosticConsent",
        "2024-04-01",
        null,
      ],
      [
        "properties.problemScopingQuestions",
        "2024-04-01",
        null,
      ],
      [
        "properties.supportPlanId",
        "2024-04-01",
        null,
      ],
      [
        "properties.contactDetails",
        "2020-04-01",
        null,
      ],
      [
        "properties.contactDetails.firstName",
        "2020-04-01",
        null,
      ],
      [
        "properties.contactDetails.lastName",
        "2020-04-01",
        null,
      ],
      [
        "properties.contactDetails.preferredContactMethod",
        "2020-04-01",
        null,
      ],
      [
        "properties.contactDetails.primaryEmailAddress",
        "2020-04-01",
        null,
      ],
      [
        "properties.contactDetails.additionalEmailAddresses",
        "2020-04-01",
        null,
      ],
      [
        "properties.contactDetails.phoneNumber",
        "2020-04-01",
        null,
      ],
      [
        "properties.contactDetails.preferredTimeZone",
        "2020-04-01",
        null,
      ],
      [
        "properties.contactDetails.country",
        "2020-04-01",
        null,
      ],
      [
        "properties.contactDetails.preferredSupportLanguage",
        "2020-04-01",
        null,
      ],
      [
        "properties.serviceLevelAgreement",
        "2020-04-01",
        null,
      ],
      [
        "properties.supportEngineer",
        "2020-04-01",
        null,
      ],
      [
        "properties.title",
        "2020-04-01",
        null,
      ],
      [
        "properties.problemStartTime",
        "2020-04-01",
        null,
      ],
      [
        "properties.serviceId",
        "2020-04-01",
        null,
      ],
      [
        "properties.fileWorkspaceName",
        "2024-04-01",
        null,
      ],
      [
        "properties.technicalTicketDetails",
        "2020-04-01",
        null,
      ],
      [
        "properties.technicalTicketDetails.resourceId",
        "2020-04-01",
        null,
      ],
      [
        "properties.quotaTicketDetails",
        "2020-04-01",
        null,
      ],
      [
        "properties.quotaTicketDetails.quotaChangeRequestSubType",
        "2020-04-01",
        null,
      ],
      [
        "properties.quotaTicketDetails.quotaChangeRequestVersion",
        "2020-04-01",
        null,
      ],
      [
        "properties.quotaTicketDetails.quotaChangeRequests",
        "2020-04-01",
        null,
      ],
      [
        "properties.quotaTicketDetails.quotaChangeRequests[].region",
        "2020-04-01",
        null,
      ],
      [
        "properties.quotaTicketDetails.quotaChangeRequests[].payload",
        "2020-04-01",
        null,
      ],
      [
        "properties.secondaryConsent",
        "2024-04-01",
        null,
      ],
      [
        "properties.secondaryConsent[].userConsent",
        "2024-04-01",
        null,
      ],
      [
        "properties.secondaryConsent[].type",
        "2024-04-01",
        null,
      ],
      [
        "properties.directConnectEscalation",
        "2025-06-01-preview",
        null,
      ],
      [
        "properties.directConnectEscalation.azureEEStatus",
        "2024-04-01",
        null,
      ],
      [
        "properties.directConnectEscalation.allowedSeverities",
        "2024-04-01",
        null,
      ],
      [
        "properties.directConnectEscalation.reasonForEscalation",
        "2024-04-01",
        null,
      ],
      [
        "properties.communityForumPost",
        "2025-06-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ContactProfileInput = z.object({
  "firstName": z.string().describe("First name."),
  "lastName": z.string().describe("Last name."),
  "preferredContactMethod": z.string().describe(
    "Preferred contact method. Known values: email, phone.",
  ),
  "primaryEmailAddress": z.string().describe("Primary email address."),
  "additionalEmailAddresses": z.array(z.string()).describe(
    "Additional email addresses listed will be copied on any correspondence about the support ticket.",
  ).nullish(),
  "phoneNumber": z.string().describe(
    "Phone number. This is required if preferred contact method is phone. It is also required when submitting 'critical' or 'highestcriticalimpact' severity cases.",
  ).nullish(),
  "preferredTimeZone": z.string().describe(
    "Time zone of the user. This is the name of the time zone from [Microsoft Time Zone Index Values](https://support.microsoft.com/help/973627/microsoft-time-zone-index-values).",
  ),
  "country": z.string().describe(
    "Country of the user. This is the ISO 3166-1 alpha-3 code.",
  ),
  "preferredSupportLanguage": z.string().describe(
    "Preferred language of support from Azure. Support languages vary based on the severity you choose for your support ticket. Learn more at [Azure Severity and responsiveness](https://azure.microsoft.com/support/plans/response). Use the standard language-country code. Valid values are 'en-us' for English, 'zh-hans' for Chinese, 'es-es' for Spanish, 'fr-fr' for French, 'ja-jp' for Japanese, 'ko-kr' for Korean, 'ru-ru' for Russian, 'pt-br' for Portuguese, 'it-it' for Italian, 'zh-tw' for Chinese and 'de-de' for German.",
  ),
});

const ServiceLevelAgreementInput = z.object({});

const SupportEngineerInput = z.object({});

const TechnicalTicketDetailsInput = z.object({
  "resourceId": z.string().describe(
    "This is the resource Id of the Azure service resource (For example: A virtual machine resource or an HDInsight resource) for which the support ticket is created.",
  ).nullish(),
});

const QuotaChangeRequestInput = z.object({
  "region": z.string().describe(
    "Region for which the quota increase request is being made.",
  ).nullish(),
  "payload": z.string().describe("Payload of the quota increase request.")
    .nullish(),
});

const QuotaTicketDetailsInput = z.object({
  "quotaChangeRequestSubType": z.string().describe(
    "Required for certain quota types when there is a sub type, such as Batch, for which you are requesting a quota increase.",
  ).nullish(),
  "quotaChangeRequestVersion": z.string().describe(
    "Quota change request version.",
  ).nullish(),
  "quotaChangeRequests": z.array(QuotaChangeRequestInput).describe(
    "This property is required for providing the region and new quota limits.",
  ).nullish(),
});

const SecondaryConsentInput = z.object({
  "userConsent": z.string().describe(
    "User consent value provided Known values: Yes, No.",
  ).nullish(),
  "type": z.string().describe(
    "The service name for which the secondary consent is being provided. The value needs to be retrieved from the Problem Classification API response.",
  ).nullish(),
});

const DirectConnectEscalationInput = z.object({
  "azureEEStatus": z.string().describe(
    "Status of Direct Connect Escalation. Known values: EscalationAvailable, EscalationInitiated, EscalationProcessed, EscalationUnsupported, EscalationUnavailable.",
  ).nullish(),
  "allowedSeverities": z.array(z.string()).describe(
    "An array containing the allowed severities for direct connect escalation.",
  ).nullish(),
  "reasonForEscalation": z.string().describe(
    "Reason for escalation / business impact.",
  ).nullish(),
});

const SupportTicketDetailsPropertiesInput = z.object({
  "supportTicketId": z.string().describe(
    "System generated support ticket Id that is unique.",
  ).nullish(),
  "description": z.string().describe(
    "Detailed description of the question or issue.",
  ),
  "problemClassificationId": z.string().describe(
    "Each Azure service has its own set of issue categories, also known as problem classification. This parameter is the unique Id for the type of problem you are experiencing.",
  ),
  "severity": z.string().describe(
    "A value that indicates the urgency of the case, which in turn determines the response time according to the service level agreement of the technical support plan you have with Azure. Note: 'Highest critical impact', also known as the 'Emergency - Severe impact' level in the Azure portal is reserved only for our Premium customers. Known values: minimal, moderate, critical, highestcriticalimpact.",
  ),
  "enrollmentId": z.string().describe(
    "Enrollment Id associated with the support ticket.",
  ).nullish(),
  "require24X7Response": z.boolean().describe(
    "Indicates if this requires a 24x7 response from Azure.",
  ).nullish(),
  "advancedDiagnosticConsent": z.string().describe(
    "Advanced diagnostic consent to be updated on the support ticket. Known values: Yes, No.",
  ),
  "problemScopingQuestions": z.string().describe(
    "Problem scoping questions associated with the support ticket.",
  ).nullish(),
  "supportPlanId": z.string().describe(
    "Support plan id associated with the support ticket.",
  ).nullish(),
  "contactDetails": ContactProfileInput.describe(
    "Contact information of the user requesting to create a support ticket.",
  ),
  "serviceLevelAgreement": ServiceLevelAgreementInput.describe(
    "Service Level Agreement information for this support ticket.",
  ).nullish(),
  "supportEngineer": SupportEngineerInput.describe(
    "Information about the support engineer working on this support ticket.",
  ).nullish(),
  "title": z.string().describe("Title of the support ticket."),
  "problemStartTime": z.string().describe(
    "Time in UTC (ISO 8601 format) when the problem started.",
  ).nullish(),
  "serviceId": z.string().describe(
    "This is the resource Id of the Azure service resource associated with the support ticket.",
  ),
  "fileWorkspaceName": z.string().describe("File workspace name.").nullish(),
  "technicalTicketDetails": TechnicalTicketDetailsInput.describe(
    "Additional ticket details associated with a technical support ticket request.",
  ).nullish(),
  "quotaTicketDetails": QuotaTicketDetailsInput.describe(
    "Additional ticket details associated with a quota support ticket request.",
  ).nullish(),
  "secondaryConsent": z.array(SecondaryConsentInput).describe(
    "This property indicates secondary consents for the support ticket",
  ).nullish(),
  "directConnectEscalation": DirectConnectEscalationInput.describe(
    "Direct Connect Escalation details for a support ticket.",
  ).nullish(),
  "communityForumPost": z.string().describe(
    "Contains a link to the post on the community forum.",
  ).nullish(),
});

const UpdateContactProfileInput = z.object({
  "firstName": z.string().describe("First name.").nullish(),
  "lastName": z.string().describe("Last name.").nullish(),
  "preferredContactMethod": z.string().describe(
    "Preferred contact method. Known values: email, phone.",
  ).nullish(),
  "primaryEmailAddress": z.string().describe("Primary email address.")
    .nullish(),
  "additionalEmailAddresses": z.array(z.string()).describe(
    "Email addresses listed will be copied on any correspondence about the support ticket.",
  ).nullish(),
  "phoneNumber": z.string().describe(
    "Phone number. This is required if preferred contact method is phone. It is also required when submitting 'critical' or 'highestcriticalimpact' severity cases.",
  ).nullish(),
  "preferredTimeZone": z.string().describe(
    "Time zone of the user. This is the name of the time zone from [Microsoft Time Zone Index Values](https://support.microsoft.com/help/973627/microsoft-time-zone-index-values).",
  ).nullish(),
  "country": z.string().describe(
    "Country of the user. This is the ISO 3166-1 alpha-3 code.",
  ).nullish(),
  "preferredSupportLanguage": z.string().describe(
    "Preferred language of support from Azure. Support languages vary based on the severity you choose for your support ticket. Learn more at [Azure Severity and responsiveness](https://azure.microsoft.com/support/plans/response/). Use the standard language-country code. Valid values are 'en-us' for English, 'zh-hans' for Chinese, 'es-es' for Spanish, 'fr-fr' for French, 'ja-jp' for Japanese, 'ko-kr' for Korean, 'ru-ru' for Russian, 'pt-br' for Portuguese, 'it-it' for Italian, 'zh-tw' for Chinese and 'de-de' for German.",
  ).nullish(),
});

const ContactProfileCreate: z.ZodType = z.object({
  "firstName": z.string().nullish(),
  "lastName": z.string().nullish(),
  "preferredContactMethod": z.string().nullish(),
  "primaryEmailAddress": z.string().nullish(),
  "additionalEmailAddresses": z.array(z.string()).nullish(),
  "phoneNumber": z.string().nullish(),
  "preferredTimeZone": z.string().nullish(),
  "country": z.string().nullish(),
  "preferredSupportLanguage": z.string().nullish(),
});

const ServiceLevelAgreementCreate: z.ZodType = z.object({});

const SupportEngineerCreate: z.ZodType = z.object({});

const TechnicalTicketDetailsCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const QuotaChangeRequestCreate: z.ZodType = z.object({
  "region": z.string().nullish(),
  "payload": z.string().nullish(),
});

const QuotaTicketDetailsCreate: z.ZodType = z.object({
  "quotaChangeRequestSubType": z.string().nullish(),
  "quotaChangeRequestVersion": z.string().nullish(),
  "quotaChangeRequests": z.array(QuotaChangeRequestCreate).nullish(),
});

const SecondaryConsentCreate: z.ZodType = z.object({
  "userConsent": z.string().nullish(),
  "type": z.string().nullish(),
});

const DirectConnectEscalationCreate: z.ZodType = z.object({
  "azureEEStatus": z.string().nullish(),
  "allowedSeverities": z.array(z.string()).nullish(),
  "reasonForEscalation": z.string().nullish(),
});

const SupportTicketDetailsPropertiesCreate: z.ZodType = z.object({
  "supportTicketId": z.string().nullish(),
  "description": z.string().nullish(),
  "problemClassificationId": z.string().nullish(),
  "severity": z.string().nullish(),
  "enrollmentId": z.string().nullish(),
  "require24X7Response": z.boolean().nullish(),
  "advancedDiagnosticConsent": z.string().nullish(),
  "problemScopingQuestions": z.string().nullish(),
  "supportPlanId": z.string().nullish(),
  "contactDetails": ContactProfileCreate.nullish(),
  "serviceLevelAgreement": ServiceLevelAgreementCreate.nullish(),
  "supportEngineer": SupportEngineerCreate.nullish(),
  "title": z.string().nullish(),
  "problemStartTime": z.string().nullish(),
  "serviceId": z.string().nullish(),
  "fileWorkspaceName": z.string().nullish(),
  "technicalTicketDetails": TechnicalTicketDetailsCreate.nullish(),
  "quotaTicketDetails": QuotaTicketDetailsCreate.nullish(),
  "secondaryConsent": z.array(SecondaryConsentCreate).nullish(),
  "directConnectEscalation": DirectConnectEscalationCreate.nullish(),
  "communityForumPost": z.string().nullish(),
});

const UpdateContactProfileUpdate: z.ZodType = z.object({
  "firstName": z.string().nullish(),
  "lastName": z.string().nullish(),
  "preferredContactMethod": z.string().nullish(),
  "primaryEmailAddress": z.string().nullish(),
  "additionalEmailAddresses": z.array(z.string()).nullish(),
  "phoneNumber": z.string().nullish(),
  "preferredTimeZone": z.string().nullish(),
  "country": z.string().nullish(),
  "preferredSupportLanguage": z.string().nullish(),
});

const SecondaryConsentUpdate: z.ZodType = z.object({
  "userConsent": z.string().nullish(),
  "type": z.string().nullish(),
});

const DirectConnectEscalationUpdate: z.ZodType = z.object({
  "azureEEStatus": z.string().nullish(),
  "allowedSeverities": z.array(z.string()).nullish(),
  "reasonForEscalation": z.string().nullish(),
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

const ContactProfile = z.looseObject({
  "firstName": z.string().describe("First name.").nullish(),
  "lastName": z.string().describe("Last name.").nullish(),
  "preferredContactMethod": z.string().describe("Preferred contact method.")
    .nullish(),
  "primaryEmailAddress": z.string().describe("Primary email address.")
    .nullish(),
  "additionalEmailAddresses": z.array(z.string()).describe(
    "Additional email addresses listed will be copied on any correspondence about the support ticket.",
  ).nullish(),
  "phoneNumber": z.string().describe(
    "Phone number. This is required if preferred contact method is phone. It is also required when submitting 'critical' or 'highestcriticalimpact' severity cases.",
  ).nullish(),
  "preferredTimeZone": z.string().describe(
    "Time zone of the user. This is the name of the time zone from [Microsoft Time Zone Index Values](https://support.microsoft.com/help/973627/microsoft-time-zone-index-values).",
  ).nullish(),
  "country": z.string().describe(
    "Country of the user. This is the ISO 3166-1 alpha-3 code.",
  ).nullish(),
  "preferredSupportLanguage": z.string().describe(
    "Preferred language of support from Azure. Support languages vary based on the severity you choose for your support ticket. Learn more at [Azure Severity and responsiveness](https://azure.microsoft.com/support/plans/response). Use the standard language-country code. Valid values are 'en-us' for English, 'zh-hans' for Chinese, 'es-es' for Spanish, 'fr-fr' for French, 'ja-jp' for Japanese, 'ko-kr' for Korean, 'ru-ru' for Russian, 'pt-br' for Portuguese, 'it-it' for Italian, 'zh-tw' for Chinese and 'de-de' for German.",
  ).nullish(),
});

const ServiceLevelAgreement = z.looseObject({
  "startTime": z.string().describe(
    "Time in UTC (ISO 8601 format) when the service level agreement starts.",
  ).nullish(),
  "expirationTime": z.string().describe(
    "Time in UTC (ISO 8601 format) when the service level agreement expires.",
  ).nullish(),
  "slaMinutes": z.number().int().describe("Service Level Agreement in minutes.")
    .nullish(),
});

const SupportEngineer = z.looseObject({
  "emailAddress": z.string().describe(
    "Email address of the Azure Support engineer assigned to the support ticket.",
  ).nullish(),
});

const TechnicalTicketDetails = z.looseObject({
  "resourceId": z.string().describe(
    "This is the resource Id of the Azure service resource (For example: A virtual machine resource or an HDInsight resource) for which the support ticket is created.",
  ).nullish(),
});

const QuotaChangeRequest = z.looseObject({
  "region": z.string().describe(
    "Region for which the quota increase request is being made.",
  ).nullish(),
  "payload": z.string().describe("Payload of the quota increase request.")
    .nullish(),
});

const QuotaTicketDetails = z.looseObject({
  "quotaChangeRequestSubType": z.string().describe(
    "Required for certain quota types when there is a sub type, such as Batch, for which you are requesting a quota increase.",
  ).nullish(),
  "quotaChangeRequestVersion": z.string().describe(
    "Quota change request version.",
  ).nullish(),
  "quotaChangeRequests": z.array(QuotaChangeRequest).describe(
    "This property is required for providing the region and new quota limits.",
  ).nullish(),
});

const SecondaryConsent = z.looseObject({
  "userConsent": z.string().describe("User consent value provided").nullish(),
  "type": z.string().describe(
    "The service name for which the secondary consent is being provided. The value needs to be retrieved from the Problem Classification API response.",
  ).nullish(),
});

const DirectConnectEscalation = z.looseObject({
  "azureEEStatus": z.string().describe("Status of Direct Connect Escalation.")
    .nullish(),
  "allowedSeverities": z.array(z.string()).describe(
    "An array containing the allowed severities for direct connect escalation.",
  ).nullish(),
  "reasonForEscalation": z.string().describe(
    "Reason for escalation / business impact.",
  ).nullish(),
});

const SupportTicketDetailsProperties = z.looseObject({
  "supportTicketId": z.string().describe(
    "System generated support ticket Id that is unique.",
  ).nullish(),
  "description": z.string().describe(
    "Detailed description of the question or issue.",
  ).nullish(),
  "problemClassificationId": z.string().describe(
    "Each Azure service has its own set of issue categories, also known as problem classification. This parameter is the unique Id for the type of problem you are experiencing.",
  ).nullish(),
  "problemClassificationDisplayName": z.string().describe(
    "Localized name of problem classification.",
  ).nullish(),
  "severity": z.string().describe(
    "A value that indicates the urgency of the case, which in turn determines the response time according to the service level agreement of the technical support plan you have with Azure. Note: 'Highest critical impact', also known as the 'Emergency - Severe impact' level in the Azure portal is reserved only for our Premium customers.",
  ).nullish(),
  "enrollmentId": z.string().describe(
    "Enrollment Id associated with the support ticket.",
  ).nullish(),
  "require24X7Response": z.boolean().describe(
    "Indicates if this requires a 24x7 response from Azure.",
  ).nullish(),
  "advancedDiagnosticConsent": z.string().describe(
    "Advanced diagnostic consent to be updated on the support ticket.",
  ).nullish(),
  "problemScopingQuestions": z.string().describe(
    "Problem scoping questions associated with the support ticket.",
  ).nullish(),
  "supportPlanId": z.string().describe(
    "Support plan id associated with the support ticket.",
  ).nullish(),
  "contactDetails": ContactProfile.describe(
    "Contact information of the user requesting to create a support ticket.",
  ).nullish(),
  "serviceLevelAgreement": ServiceLevelAgreement.describe(
    "Service Level Agreement information for this support ticket.",
  ).nullish(),
  "supportEngineer": SupportEngineer.describe(
    "Information about the support engineer working on this support ticket.",
  ).nullish(),
  "supportPlanType": z.string().describe(
    "Support plan type associated with the support ticket.",
  ).nullish(),
  "supportPlanDisplayName": z.string().describe(
    "Support plan type associated with the support ticket.",
  ).nullish(),
  "title": z.string().describe("Title of the support ticket.").nullish(),
  "problemStartTime": z.string().describe(
    "Time in UTC (ISO 8601 format) when the problem started.",
  ).nullish(),
  "serviceId": z.string().describe(
    "This is the resource Id of the Azure service resource associated with the support ticket.",
  ).nullish(),
  "serviceDisplayName": z.string().describe(
    "Localized name of the Azure service.",
  ).nullish(),
  "status": z.string().describe("Status of the support ticket.").nullish(),
  "createdDate": z.string().describe(
    "Time in UTC (ISO 8601 format) when the support ticket was created.",
  ).nullish(),
  "modifiedDate": z.string().describe(
    "Time in UTC (ISO 8601 format) when the support ticket was last modified.",
  ).nullish(),
  "fileWorkspaceName": z.string().describe("File workspace name.").nullish(),
  "isTemporaryTicket": z.string().describe(
    "This property indicates if support ticket is a temporary ticket.",
  ).nullish(),
  "technicalTicketDetails": TechnicalTicketDetails.describe(
    "Additional ticket details associated with a technical support ticket request.",
  ).nullish(),
  "quotaTicketDetails": QuotaTicketDetails.describe(
    "Additional ticket details associated with a quota support ticket request.",
  ).nullish(),
  "secondaryConsent": z.array(SecondaryConsent).describe(
    "This property indicates secondary consents for the support ticket",
  ).nullish(),
  "directConnectEscalation": DirectConnectEscalation.describe(
    "Direct Connect Escalation details for a support ticket.",
  ).nullish(),
  "communityForumPost": z.string().describe(
    "Contains a link to the post on the community forum.",
  ).nullish(),
});

const SupportTicketDetails = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Support ticket name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SupportTicketDetailsProperties.describe(
    "Properties of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SupportTicketDetailsPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "severity": z.string().nullish(),
  "status": z.string().nullish(),
  "contactDetails": UpdateContactProfileUpdate.nullish(),
  "advancedDiagnosticConsent": z.string().nullish(),
  "secondaryConsent": z.array(SecondaryConsentUpdate).nullish(),
  "directConnectEscalation": DirectConnectEscalationUpdate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "name": z.string().describe(
    "Name of the support-ticket (path parameter supportTicketName).",
  ).optional(),
  "properties": SupportTicketDetailsPropertiesInput.describe(
    "Properties of the resource.",
  ).nullish(),
  "severity": z.string().describe(
    "Severity level. Known values: minimal, moderate, critical, highestcriticalimpact.",
  ).nullish(),
  "status": z.string().describe(
    "Status to be updated on the ticket. Known values: open, closed.",
  ).nullish(),
  "contactDetails": UpdateContactProfileInput.describe(
    "Contact details to be updated on the support ticket.",
  ).nullish(),
  "advancedDiagnosticConsent": z.string().describe(
    "Advanced diagnostic consent to be updated on the support ticket. Known values: Yes, No.",
  ).nullish(),
  "secondaryConsent": z.array(SecondaryConsentInput).describe(
    "This property indicates secondary consents for the support ticket",
  ).nullish(),
  "directConnectEscalation": DirectConnectEscalationInput.describe(
    "Direct Connect Escalation details for a support ticket.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Support/supportTickets. Registered at `@swamp/azure/support/support-ticket`. */
export const model = {
  type: "@swamp/azure/support/support-ticket",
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
      description: "Microsoft.Support/supportTickets as last read from Azure",
      schema: SupportTicketDetails,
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
      description: "A support-ticket found by list, named from its ARM ID",
      schema: SupportTicketDetails,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the support-ticket, or converge it to the definition (PUT is idempotent).",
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
        "Get ticket details for an Azure subscription. Support ticket data is available for 18 months after ticket creation. If a ticket was created more than 18 months ago, a request for data might cause an error.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the support-ticket is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "This API allows you to update the severity level, ticket status, advanced diagnostic consent and your contact information in the support ticket.<br/><br/>Note: The severity levels cannot be changed if a support ticket is actively being worked upon by an Azure support engineer. In such a case, contact your support engineer to request severity update by adding a new communication using the Communications API.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    list: {
      description:
        "List support-ticket resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "The number of values to return in the collection. Default is 25 and max is 100.",
        ).optional(),
        "$filter": z.string().describe(
          "The filter to apply on the operation. We support 'odata v4.0' filter semantics. [Learn more](https://docs.microsoft.com/odata/concepts/queryoptions-overview). _Status_, _ServiceId_, and _ProblemClassificationId_ filters can only be used with Equals ('eq') operator. For _CreatedDate_ filter, the supported operators are Greater Than ('gt') and Greater Than or Equals ('ge'). When using both filters, combine them using the logical 'AND'.",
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
    "checkNameAvailability": {
      description:
        "Check the availability of a resource name. This API should be used to check the uniqueness of the name for adding a new communication to the support ticket.",
      arguments: z.object({
        "nameArg": z.string().describe("The resource name to validate.")
          .nullish(),
        "type": z.enum([
          "Microsoft.Support/supportTickets",
          "Microsoft.Support/communications",
        ]).describe("The type of resource.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["checkNameAvailability"],
          "checkNameAvailability",
          args,
          true,
        ),
    },
  },
};
