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

// Auto-generated extension model for @swamp/aws/connect/rule
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for Connect Rule (AWS::Connect::Rule).
 *
 * Wraps the CloudFormation resource type as a swamp model so create,
 * get, update, delete, sync, and list can be driven through `swamp model`.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  createResource,
  deleteResource,
  isResourceNotFoundError,
  listResources,
  readResource,
  storeDeleted,
  updateResource,
} from "./_lib/aws.ts";
import type { AwsCredentials } from "./_lib/aws.ts";

const EventBridgeActionSchema = z.object({
  Name: z.string().regex(new RegExp("^[a-zA-Z0-9._-]{1,100}$")).describe(
    "The name.",
  ),
});

const ReferenceSchema = z.object({
  Value: z.string().regex(new RegExp("^(/|https:)")).describe(
    "A valid value for the reference. For example, for a URL reference, a formatted URL that is displayed to an agent in the Contact Control Panel (CCP).",
  ),
  Type: z.enum(["URL", "ATTACHMENT", "NUMBER", "STRING", "DATE", "EMAIL"])
    .describe(
      "The type of the reference. DATE must be of type Epoch timestamp. *Allowed values*: URL | ATTACHMENT | NUMBER | STRING | DATE | EMAIL",
    ),
});

const TaskActionSchema = z.object({
  Name: z.string().min(1).max(512).describe(
    "The name. Supports variable injection. For more information, see [JSONPath reference](https://docs.aws.amazon.com/connect/latest/adminguide/contact-lens-variable-injection.html) in the *Administrators Guide*.",
  ),
  Description: z.string().min(0).max(4096).describe(
    "The description. Supports variable injection. For more information, see [JSONPath reference](https://docs.aws.amazon.com/connect/latest/adminguide/contact-lens-variable-injection.html) in the *Administrators Guide*.",
  ).optional(),
  ContactFlowArn: z.string().regex(
    new RegExp(
      "^$|arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance/[-a-zA-Z0-9]*/contact-flow/[-a-zA-Z0-9]*$",
    ),
  ).describe("The Amazon Resource Name (ARN) of the flow."),
  References: z.record(z.string(), ReferenceSchema).describe(
    "Information about the reference when the referenceType is URL. Otherwise, null. URL is the only accepted type. (Supports variable injection in the Value field.)",
  ).optional(),
});

const NotificationRecipientTypeSchema = z.object({
  UserTags: z.record(z.string(), z.string()).describe(
    'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }. CON users with the specified tags will be notified.',
  ).optional(),
  UserArns: z.array(
    z.string().regex(
      new RegExp(
        "^$|arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance/[-a-zA-Z0-9]*/agent/[-a-zA-Z0-9]*$|^\\$\\..+$",
      ),
    ),
  ).describe("The Amazon Resource Name (ARN) of the user account.").optional(),
});

const SendNotificationActionSchema = z.object({
  DeliveryMethod: z.enum(["EMAIL"]).describe(
    "Notification delivery method. *Allowed value*: EMAIL",
  ),
  Subject: z.string().min(1).max(200).describe(
    "The subject of the email if the delivery method is EMAIL. Supports variable injection. For more information, see [JSONPath reference](https://docs.aws.amazon.com/connect/latest/adminguide/contact-lens-variable-injection.html) in the *Administrators Guide*.",
  ).optional(),
  Content: z.string().min(1).max(1024).describe(
    "Notification content. Supports variable injection. For more information, see [JSONPath reference](https://docs.aws.amazon.com/connect/latest/adminguide/contact-lens-variable-injection.html) in the *Administrators Guide*.",
  ),
  ContentType: z.enum(["PLAIN_TEXT"]).describe(
    "Content type format. *Allowed value*: PLAIN_TEXT",
  ),
  Recipient: NotificationRecipientTypeSchema.describe(
    "Notification recipient.",
  ),
  Exclusion: NotificationRecipientTypeSchema.optional(),
});

const NotificationContentSchema = z.object({
  EnUS: z.string().min(0).max(3000).optional(),
  DeDE: z.string().min(0).max(3000).optional(),
  EsES: z.string().min(0).max(3000).optional(),
  FrFR: z.string().min(0).max(3000).optional(),
  IdID: z.string().min(0).max(3000).optional(),
  ItIT: z.string().min(0).max(3000).optional(),
  JaJP: z.string().min(0).max(3000).optional(),
  KoKR: z.string().min(0).max(3000).optional(),
  PtBR: z.string().min(0).max(3000).optional(),
  ZhCN: z.string().min(0).max(3000).optional(),
  ZhTW: z.string().min(0).max(3000).optional(),
});

const InAppNotificationRecipientTypeSchema = z.object({
  UserTags: z.record(z.string(), z.string()).optional(),
  UserArns: z.array(
    z.string().regex(
      new RegExp(
        "^$|arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance/[-a-zA-Z0-9]*/agent/[-a-zA-Z0-9]*$|^\\$\\..+$",
      ),
    ),
  ).optional(),
});

const SendInAppNotificationActionSchema = z.object({
  Content: NotificationContentSchema,
  Recipient: InAppNotificationRecipientTypeSchema,
  Exclusion: InAppNotificationRecipientTypeSchema.optional(),
  Priority: z.enum(["HIGH", "LOW"]).optional(),
});

const FieldValueSchema = z.object({
  StringValue: z.string().optional(),
  BooleanValue: z.boolean().optional(),
  DoubleValue: z.number().optional(),
  EmptyValue: z.record(z.string(), z.unknown()).optional(),
});

const FieldSchema = z.object({
  Id: z.string().min(1).max(500),
  Value: FieldValueSchema,
});

const CreateCaseActionSchema = z.object({
  Fields: z.array(FieldSchema),
  TemplateId: z.string().min(1).max(500),
});

const UpdateCaseActionSchema = z.object({
  Fields: z.array(FieldSchema),
});

const AutoEvaluationParticipantSelectionSchema = z.object({
  ParticipantType: z.enum(["AI_AGENT", "LEX_BOT"]).describe(
    "The type of automated participant to evaluate.",
  ),
  SelectionMode: z.enum(["ALL", "SPECIFIC"]).describe(
    "Whether to evaluate all participants of the given type (ALL) or only the participants listed in ParticipantIdentifiers (SPECIFIC).",
  ),
  ParticipantIdentifiers: z.array(
    z.string().min(1).max(500).regex(new RegExp("^[^:/]+$")),
  ).describe(
    "The identifiers of the participants to evaluate. Required for SPECIFIC and not allowed for ALL. Use the AI agent ID or the Lex bot alias ID, without a version qualifier.",
  ).optional(),
});

const SubmitAutoEvaluationActionSchema = z.object({
  EvaluationFormArn: z.string().regex(
    new RegExp(
      "^$|arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance/[-a-zA-Z0-9]*/evaluation-form/[-a-zA-Z0-9]*$",
    ),
  ),
  ParticipantSelection: AutoEvaluationParticipantSelectionSchema.optional(),
});

const SlaTargetFieldValueSchema = z.object({
  StringValue: z.string().optional(),
});

const AssignSlaActionSchema = z.object({
  SlaAssignmentType: z.enum(["CASES"]),
  CaseSlaConfiguration: z.object({
    Type: z.enum(["CaseField"]).describe("The type of SLA."),
    Name: z.string().min(1).max(500).describe("The name of the SLA."),
    FieldId: z.string().min(1).max(500).describe("The field Id for the SLA.")
      .optional(),
    TargetFieldValues: z.array(SlaTargetFieldValueSchema).describe(
      "The target field values for the SLA.",
    ).optional(),
    TargetSlaMinutes: z.number().min(1).max(1051200).describe(
      "The target SLA time in minutes.",
    ),
  }),
});

const TagSchema = z.object({
  Key: z.string().min(1).max(128).regex(new RegExp("^[a-zA-Z+-=._:/]+$"))
    .describe(
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _,., /, =, +, and -",
    ),
  Value: z.string().max(256).describe(
    "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _,., /, =, +, and -",
  ),
});

const PreEvaluationFilterSchema = z.object({
  ResourceType: z.enum(["CONTACT", "CONTACT_EVALUATION"]).describe(
    "The type of resource to filter on. Valid values: CONTACT - Filter on attributes of the contact, such as tags assigned to the contact. CONTACT_EVALUATION - Filter on attributes of the contact evaluation, such as tags assigned to the contact evaluation, for rules triggered on the OnContactEvaluationSubmit event source.",
  ),
  FilterType: z.enum(["TAG"]).describe(
    "The type of filter to apply. Valid values: TAG.",
  ),
  FilterKey: z.string().describe(
    "The key of the attribute to filter on. For tag filters, this is the tag key.",
  ),
  FilterValue: z.string().describe(
    "The value to match against. For tag filters, this is the tag value.",
  ),
  Operator: z.enum(["EQUALS"]).describe(
    "The comparison operator for the filter condition. Valid values: EQUALS.",
  ),
});

const EventBridgeActionStateSchema = z.object({
  Name: z.string(),
}).partial();

const TaskActionStateSchema = z.object({
  Name: z.string(),
  Description: z.string(),
  ContactFlowArn: z.string(),
  References: z.record(z.string(), z.unknown()),
}).partial();

const NotificationRecipientTypeStateSchema = z.object({
  UserTags: z.record(z.string(), z.unknown()),
  UserArns: z.array(z.string()),
}).partial();

const SendNotificationActionStateSchema = z.object({
  DeliveryMethod: z.string(),
  Subject: z.string(),
  Content: z.string(),
  ContentType: z.string(),
  Recipient: NotificationRecipientTypeStateSchema,
  Exclusion: NotificationRecipientTypeStateSchema,
}).partial();

const NotificationContentStateSchema = z.object({
  EnUS: z.string(),
  DeDE: z.string(),
  EsES: z.string(),
  FrFR: z.string(),
  IdID: z.string(),
  ItIT: z.string(),
  JaJP: z.string(),
  KoKR: z.string(),
  PtBR: z.string(),
  ZhCN: z.string(),
  ZhTW: z.string(),
}).partial();

const InAppNotificationRecipientTypeStateSchema = z.object({
  UserTags: z.record(z.string(), z.unknown()),
  UserArns: z.array(z.string()),
}).partial();

const SendInAppNotificationActionStateSchema = z.object({
  Content: NotificationContentStateSchema,
  Recipient: InAppNotificationRecipientTypeStateSchema,
  Exclusion: InAppNotificationRecipientTypeStateSchema,
  Priority: z.string(),
}).partial();

const FieldValueStateSchema = z.object({
  StringValue: z.string(),
  BooleanValue: z.boolean(),
  DoubleValue: z.number(),
  EmptyValue: z.record(z.string(), z.unknown()),
}).partial();

const FieldStateSchema = z.object({
  Id: z.string(),
  Value: FieldValueStateSchema,
}).partial();

const CreateCaseActionStateSchema = z.object({
  Fields: z.array(FieldStateSchema),
  TemplateId: z.string(),
}).partial();

const UpdateCaseActionStateSchema = z.object({
  Fields: z.array(FieldStateSchema),
}).partial();

const AutoEvaluationParticipantSelectionStateSchema = z.object({
  ParticipantType: z.string(),
  SelectionMode: z.string(),
  ParticipantIdentifiers: z.array(z.string()),
}).partial();

const SubmitAutoEvaluationActionStateSchema = z.object({
  EvaluationFormArn: z.string(),
  ParticipantSelection: AutoEvaluationParticipantSelectionStateSchema,
}).partial();

const SlaTargetFieldValueStateSchema = z.object({
  StringValue: z.string(),
}).partial();

const AssignSlaActionStateSchema = z.object({
  SlaAssignmentType: z.string(),
  CaseSlaConfiguration: z.object({
    Type: z.string(),
    Name: z.string(),
    FieldId: z.string(),
    TargetFieldValues: z.array(SlaTargetFieldValueStateSchema),
    TargetSlaMinutes: z.number(),
  }).partial(),
}).partial();

const TagStateSchema = z.object({
  Key: z.string(),
  Value: z.string(),
}).partial();

const PreEvaluationFilterStateSchema = z.object({
  ResourceType: z.string(),
  FilterType: z.string(),
  FilterKey: z.string(),
  FilterValue: z.string(),
  Operator: z.string(),
}).partial();

const GlobalArgsSchema = z.object({
  name: z.string().describe(
    "Instance name for this resource (used as the unique identifier in the factory pattern)",
  ),
  accessKeyId: z.string().meta({ sensitive: true }).describe(
    "AWS access key ID; overrides AWS_ACCESS_KEY_ID environment variable. Wire with a vault.get(...) expression to source it from a vault.",
  ).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).describe(
    "AWS secret access key; overrides AWS_SECRET_ACCESS_KEY environment variable. Wire with a vault.get(...) expression to source it from a vault.",
  ).optional(),
  sessionToken: z.string().meta({ sensitive: true }).describe(
    "AWS session token for temporary credentials; overrides AWS_SESSION_TOKEN environment variable. Wire with a vault.get(...) expression to source it from a vault.",
  ).optional(),
  region: z.string().describe(
    "AWS region; overrides AWS_REGION / AWS_DEFAULT_REGION environment variables and ~/.aws/config profile region. Defaults to us-east-1.",
  ).optional(),
  Name: z.string().regex(new RegExp("^[a-zA-Z0-9._-]{1,200}$")).describe(
    "The name of the rule.",
  ).optional(),
  InstanceArn: z.string().regex(
    new RegExp(
      "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance/[-a-zA-Z0-9]*$",
    ),
  ).describe("The Amazon Resource Name (ARN) of the instance.").optional(),
  TriggerEventSource: z.object({
    EventSourceName: z.enum([
      "OnEmailAnalysisAvailable",
      "OnContactEvaluationSubmit",
      "OnPostCallAnalysisAvailable",
      "OnRealTimeCallAnalysisAvailable",
      "OnRealTimeChatAnalysisAvailable",
      "OnPostChatAnalysisAvailable",
      "OnZendeskTicketCreate",
      "OnZendeskTicketStatusUpdate",
      "OnSalesforceCaseCreate",
      "OnMetricDataUpdate",
      "OnCaseCreate",
      "OnCaseUpdate",
      "OnSlaBreach",
      "OnSchedulePublish",
      "OnScheduleUpdate",
      "OnScheduleTimeOffRequestActivity",
      "OnAIAgentLogAvailable",
    ]).describe("The name of the event source."),
    IntegrationAssociationArn: z.string().regex(
      new RegExp(
        "^$|arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance/[-a-zA-Z0-9]*/integration-association/[-a-zA-Z0-9]*$",
      ),
    ).describe(
      "The Amazon Resource Name (ARN) of the integration association. IntegrationAssociationArn is required if TriggerEventSource is one of the following values: OnZendeskTicketCreate | OnZendeskTicketStatusUpdate | OnSalesforceCaseCreate",
    ).optional(),
  }).describe("The event source to trigger the rule.").optional(),
  Function: z.string().describe("The conditions of the rule.").optional(),
  Actions: z.object({
    AssignContactCategoryActions: z.array(z.record(z.string(), z.unknown()))
      .describe(
        "Information about the contact category action. The syntax can be empty, for example, {}.",
      ).optional(),
    EventBridgeActions: z.array(EventBridgeActionSchema).describe(
      "Information about the EV action.",
    ).optional(),
    TaskActions: z.array(TaskActionSchema).describe(
      "Information about the task action. This field is required if TriggerEventSource is one of the following values: OnZendeskTicketCreate | OnZendeskTicketStatusUpdate | OnSalesforceCaseCreate",
    ).optional(),
    SendNotificationActions: z.array(SendNotificationActionSchema).describe(
      "Information about the send notification action.",
    ).optional(),
    SendInAppNotificationActions: z.array(SendInAppNotificationActionSchema)
      .optional(),
    CreateCaseActions: z.array(CreateCaseActionSchema).optional(),
    UpdateCaseActions: z.array(UpdateCaseActionSchema).optional(),
    EndAssociatedTasksActions: z.array(z.record(z.string(), z.unknown()))
      .optional(),
    SubmitAutoEvaluationActions: z.array(SubmitAutoEvaluationActionSchema)
      .optional(),
    AssignSlaActions: z.array(AssignSlaActionSchema).optional(),
  }).describe("A list of actions to be run when the rule is triggered.")
    .optional(),
  PublishStatus: z.enum(["DRAFT", "PUBLISHED"]).describe(
    "The publish status of the rule. *Allowed values*: DRAFT | PUBLISHED",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
  ).optional(),
  PreEvaluationFilters: z.object({
    AndConditions: z.array(PreEvaluationFilterSchema).describe(
      "A list of conditions that the rule evaluates together using AND logic. All conditions must be met for the event to be evaluated by the rule.",
    ).optional(),
  }).describe(
    "The pre-evaluation filters for the rule, that restrict the rule to be applied to only certain resources based on the resource's attributes, such as tags assigned to a contact. The pre-evaluation filters are applied even before rule conditions are evaluated and are used to enforce tag-based-access-control while applying rules.",
  ).optional(),
});

const StateSchema = z.object({
  Name: z.string().optional(),
  RuleArn: z.string(),
  InstanceArn: z.string().optional(),
  TriggerEventSource: z.object({
    EventSourceName: z.string(),
    IntegrationAssociationArn: z.string(),
  }).partial().optional(),
  Function: z.string().optional(),
  Actions: z.object({
    AssignContactCategoryActions: z.array(z.record(z.string(), z.unknown())),
    EventBridgeActions: z.array(EventBridgeActionStateSchema),
    TaskActions: z.array(TaskActionStateSchema),
    SendNotificationActions: z.array(SendNotificationActionStateSchema),
    SendInAppNotificationActions: z.array(
      SendInAppNotificationActionStateSchema,
    ),
    CreateCaseActions: z.array(CreateCaseActionStateSchema),
    UpdateCaseActions: z.array(UpdateCaseActionStateSchema),
    EndAssociatedTasksActions: z.array(z.record(z.string(), z.unknown())),
    SubmitAutoEvaluationActions: z.array(SubmitAutoEvaluationActionStateSchema),
    AssignSlaActions: z.array(AssignSlaActionStateSchema),
  }).partial().optional(),
  PublishStatus: z.string().optional(),
  Tags: z.array(TagStateSchema).optional(),
  PreEvaluationFilters: z.object({
    AndConditions: z.array(PreEvaluationFilterStateSchema),
  }).partial().optional(),
  RuleCapabilityTiers: z.array(z.string()).optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  Name: z.string().regex(new RegExp("^[a-zA-Z0-9._-]{1,200}$")).describe(
    "The name of the rule.",
  ).optional(),
  InstanceArn: z.string().regex(
    new RegExp(
      "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance/[-a-zA-Z0-9]*$",
    ),
  ).describe("The Amazon Resource Name (ARN) of the instance.").optional(),
  TriggerEventSource: z.object({
    EventSourceName: z.enum([
      "OnEmailAnalysisAvailable",
      "OnContactEvaluationSubmit",
      "OnPostCallAnalysisAvailable",
      "OnRealTimeCallAnalysisAvailable",
      "OnRealTimeChatAnalysisAvailable",
      "OnPostChatAnalysisAvailable",
      "OnZendeskTicketCreate",
      "OnZendeskTicketStatusUpdate",
      "OnSalesforceCaseCreate",
      "OnMetricDataUpdate",
      "OnCaseCreate",
      "OnCaseUpdate",
      "OnSlaBreach",
      "OnSchedulePublish",
      "OnScheduleUpdate",
      "OnScheduleTimeOffRequestActivity",
      "OnAIAgentLogAvailable",
    ]).describe("The name of the event source.").optional(),
    IntegrationAssociationArn: z.string().regex(
      new RegExp(
        "^$|arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance/[-a-zA-Z0-9]*/integration-association/[-a-zA-Z0-9]*$",
      ),
    ).describe(
      "The Amazon Resource Name (ARN) of the integration association. IntegrationAssociationArn is required if TriggerEventSource is one of the following values: OnZendeskTicketCreate | OnZendeskTicketStatusUpdate | OnSalesforceCaseCreate",
    ).optional(),
  }).describe("The event source to trigger the rule.").optional(),
  Function: z.string().describe("The conditions of the rule.").optional(),
  Actions: z.object({
    AssignContactCategoryActions: z.array(z.record(z.string(), z.unknown()))
      .describe(
        "Information about the contact category action. The syntax can be empty, for example, {}.",
      ).optional(),
    EventBridgeActions: z.array(EventBridgeActionSchema).describe(
      "Information about the EV action.",
    ).optional(),
    TaskActions: z.array(TaskActionSchema).describe(
      "Information about the task action. This field is required if TriggerEventSource is one of the following values: OnZendeskTicketCreate | OnZendeskTicketStatusUpdate | OnSalesforceCaseCreate",
    ).optional(),
    SendNotificationActions: z.array(SendNotificationActionSchema).describe(
      "Information about the send notification action.",
    ).optional(),
    SendInAppNotificationActions: z.array(SendInAppNotificationActionSchema)
      .optional(),
    CreateCaseActions: z.array(CreateCaseActionSchema).optional(),
    UpdateCaseActions: z.array(UpdateCaseActionSchema).optional(),
    EndAssociatedTasksActions: z.array(z.record(z.string(), z.unknown()))
      .optional(),
    SubmitAutoEvaluationActions: z.array(SubmitAutoEvaluationActionSchema)
      .optional(),
    AssignSlaActions: z.array(AssignSlaActionSchema).optional(),
  }).describe("A list of actions to be run when the rule is triggered.")
    .optional(),
  PublishStatus: z.enum(["DRAFT", "PUBLISHED"]).describe(
    "The publish status of the rule. *Allowed values*: DRAFT | PUBLISHED",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
  ).optional(),
  PreEvaluationFilters: z.object({
    AndConditions: z.array(PreEvaluationFilterSchema).describe(
      "A list of conditions that the rule evaluates together using AND logic. All conditions must be met for the event to be evaluated by the rule.",
    ).optional(),
  }).describe(
    "The pre-evaluation filters for the rule, that restrict the rule to be applied to only certain resources based on the resource's attributes, such as tags assigned to a contact. The pre-evaluation filters are applied even before rule conditions are evaluated and are used to enforce tag-based-access-control while applying rules.",
  ).optional(),
});

const _credentialKeys = new Set([
  "accessKeyId",
  "secretAccessKey",
  "sessionToken",
  "region",
]);

function _buildCredentials(g: Record<string, unknown>): AwsCredentials {
  return {
    accessKeyId: g.accessKeyId as string | undefined,
    secretAccessKey: g.secretAccessKey as string | undefined,
    sessionToken: g.sessionToken as string | undefined,
    region: g.region as string | undefined,
  };
}

/** Swamp extension model for Connect Rule. Registered at `@swamp/aws/connect/rule`. */
export const model = {
  type: "@swamp/aws/connect/rule",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.04.01.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.04.03.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.04.03.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.04.23.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.04.23.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.05.27.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.05.29.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.06.06.1",
      description: "Added: accessKeyId, secretAccessKey, sessionToken, region",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.06.08.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.06.15.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.08.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.17.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.08.17.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.08.17.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.13.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.15.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.23.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.08.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.08.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.18.1",
      description: "Added: PreEvaluationFilters",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.09.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.17.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.28.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2027.01.01.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
  ],
  globalArguments: GlobalArgsSchema,
  inputsSchema: InputsSchema,
  resources: {
    state: {
      description: "Connect Rule resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a Connect Rule",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = [
          "Actions",
          "Function",
          "InstanceArn",
          "Name",
          "PublishStatus",
          "TriggerEventSource",
        ].filter((k) => g[k] === undefined);
        if (missing.length > 0) {
          throw new Error(
            "create requires global arguments: " + missing.join(", "),
          );
        }
        const credentials = _buildCredentials(g);
        const desiredState: Record<string, unknown> = {};
        for (const [key, value] of Object.entries(g)) {
          if (key === "name") continue;
          if (_credentialKeys.has(key)) continue;
          if (value !== undefined) desiredState[key] = value;
        }
        const result = await createResource(
          "AWS::Connect::Rule",
          desiredState,
          credentials,
        ) as StateData;
        const instanceName = (g.name?.toString() ?? "current").replace(
          /[\/\\]/g,
          "_",
        ).replace(/\.\./g, "_").replace(/\0/g, "");
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    get: {
      description: "Get a Connect Rule",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the Connect Rule",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::Connect::Rule",
          args.identifier,
          credentials,
        ) as StateData;
        const instanceName =
          (context.globalArgs.name?.toString() ?? args.identifier).replace(
            /[\/\\]/g,
            "_",
          ).replace(/\.\./g, "_").replace(/\0/g, "");
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    update: {
      description: "Update a Connect Rule",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const credentials = _buildCredentials(g);
        const instanceName = (g.name?.toString() ?? "current").replace(
          /[\/\\]/g,
          "_",
        ).replace(/\.\./g, "_").replace(/\0/g, "");
        const content = await context.dataRepository.getContent(
          context.modelType,
          context.modelId,
          instanceName,
        );
        if (!content) {
          throw new Error("No existing state found - run create or get first");
        }
        const existing = JSON.parse(new TextDecoder().decode(content));
        const identifier = existing.RuleArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        const currentState = await readResource(
          "AWS::Connect::Rule",
          identifier,
          credentials,
        ) as StateData;
        const desiredState: Record<string, unknown> = { ...currentState };
        for (const [key, value] of Object.entries(g)) {
          if (key === "name") continue;
          if (_credentialKeys.has(key)) continue;
          if (value !== undefined) desiredState[key] = value;
        }
        const result = await updateResource(
          "AWS::Connect::Rule",
          identifier,
          currentState,
          desiredState,
          ["TriggerEventSource", "InstanceArn"],
          credentials,
        );
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    delete: {
      description: "Delete a Connect Rule",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the Connect Rule",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::Connect::Rule",
          args.identifier,
          credentials,
        );
        const instanceName =
          (context.globalArgs.name?.toString() ?? args.identifier).replace(
            /[\/\\]/g,
            "_",
          ).replace(/\.\./g, "_").replace(/\0/g, "");
        return await storeDeleted(
          context,
          { "primary": ["RuleArn"] },
          instanceName,
          canonical,
          {
            identifier: args.identifier,
            existed,
            status: existed ? "deleted" : "not_found",
            deletedAt: new Date().toISOString(),
          },
        );
      },
    },
    sync: {
      description: "Sync Connect Rule state from AWS",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const credentials = _buildCredentials(g);
        const instanceName = (g.name?.toString() ?? "current").replace(
          /[\/\\]/g,
          "_",
        ).replace(/\.\./g, "_").replace(/\0/g, "");
        const content = await context.dataRepository.getContent(
          context.modelType,
          context.modelId,
          instanceName,
        );
        if (!content) {
          throw new Error("No existing state found - run create or get first");
        }
        const existing = JSON.parse(new TextDecoder().decode(content));
        const identifier = existing.RuleArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        try {
          const result = await readResource(
            "AWS::Connect::Rule",
            identifier,
            credentials,
          ) as StateData;
          const handle = await context.writeResource(
            "state",
            instanceName,
            result,
          );
          return { dataHandles: [handle] };
        } catch (error: unknown) {
          if (isResourceNotFoundError(error)) {
            const handle = await context.writeResource("state", instanceName, {
              identifier,
              status: "not_found",
              syncedAt: new Date().toISOString(),
            });
            return { dataHandles: [handle] };
          }
          throw error;
        }
      },
    },
    list: {
      description: "List Connect Rule resources",
      arguments: z.object({
        maxPages: z.number().describe(
          "Maximum number of pages to fetch (default: 10)",
        ).optional(),
        resourceModel: z.string().describe(
          "JSON resource model for parent-scoped listing (e.g. parent identifier)",
        ).optional(),
      }),
      execute: async (
        args: { maxPages?: number; resourceModel?: string },
        context: any,
      ) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { items, nextToken } = await listResources("AWS::Connect::Rule", {
          resourceModel: args.resourceModel,
          maxPages: args.maxPages,
          credentials,
        });
        const dataHandles = [];
        for (let i = 0; i < items.length; i++) {
          const item = items[i];
          const instanceName =
            (item.properties?.RuleArn?.toString() ?? item.identifier).replace(
              /[\/\\]/g,
              "_",
            ).replace(/\.\./g, "_").replace(/\0/g, "");
          const handle = await context.writeResource("state", instanceName, {
            ...item.properties,
            _identifier: item.identifier,
          });
          dataHandles.push(handle);
        }
        return {
          dataHandles,
          result: { count: items.length, nextPageToken: nextToken },
        };
      },
    },
  },
};
