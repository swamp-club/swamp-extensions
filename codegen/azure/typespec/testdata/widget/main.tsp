// Minimal ARM TypeSpec project for extract_test.ts: one tracked resource with
// a secret, a read-only field, a field and an action added in a later version.
import "@typespec/http";
import "@typespec/rest";
import "@typespec/versioning";
import "@azure-tools/typespec-azure-core";
import "@azure-tools/typespec-azure-resource-manager";

using Http;
using Rest;
using Versioning;
using Azure.Core;
using Azure.ResourceManager;

@armProviderNamespace
@service(#{ title: "Widget" })
@versioned(Versions)
namespace Microsoft.Widget;

enum Versions {
  @armCommonTypesVersion(Azure.ResourceManager.CommonTypes.Versions.v5)
  v2025_01_01: "2025-01-01",

  @armCommonTypesVersion(Azure.ResourceManager.CommonTypes.Versions.v5)
  v2026_01_01: "2026-01-01",
}

interface Operations extends Azure.ResourceManager.Operations {}

model Widget is TrackedResource<WidgetProperties> {
  ...ResourceNameParameter<Widget>;
}

union Colour {
  string,
  Red: "Red",
  Blue: "Blue",
}

model WidgetProperties {
  colour?: Colour;

  @secret
  @visibility(Lifecycle.Create)
  adminPassword?: string;

  @visibility(Lifecycle.Read)
  provisioningState?: ResourceProvisioningState;

  @added(Versions.v2026_01_01)
  shiny?: boolean;

  trigger?: Trigger;

  // Replaced by rename (SQL's legacyCreateMode): on the wire this is `mode`
  // in every version.
  @removed(Versions.v2026_01_01)
  @renamedFrom(Versions.v2026_01_01, "mode")
  legacyMode?: string;

  @added(Versions.v2026_01_01)
  mode?: string;
}

@discriminator("kind")
model Trigger {
  kind: TriggerKinds;
}

model ScheduleTrigger extends Trigger {
  kind: "Schedule";
  cron?: string;
}

model DailyTrigger extends ScheduleTrigger {
  hour?: int32;
}

model EventTrigger extends Trigger {
  kind: "Event";
  source?: string;
  // Free-form JSON (`{}`), not an empty object.
  labels?: {};
}

union TriggerKinds {
  string,
  Webhook: "Webhook",
}

// A subtype whose discriminator is a member of an extensible union.
model WebhookTrigger extends Trigger {
  kind: TriggerKinds.Webhook;
  url?: string;
}

model StartParameters {
  force?: boolean;
}

@armResourceOperations
interface Widgets {
  get is ArmResourceRead<Widget>;
  createOrUpdate is ArmResourceCreateOrReplaceAsync<Widget>;
  delete is ArmResourceDeleteSync<Widget>;
  listByResourceGroup is ArmResourceListByParent<Widget>;

  @added(Versions.v2026_01_01)
  start is ArmResourceActionAsync<Widget, StartParameters, OkResponse>;

  restart is ArmResourceActionSync<Widget, void, OkResponse>;
}

// Provider-level operations, with no resource behind them (provider model).
interface NameAvailability {
  checkName is checkGlobalNameAvailability;
}

model Usage {
  name: string;
  currentValue: int32;
}

model UsageList is Azure.Core.Page<Usage>;

interface Usages {
  @added(Versions.v2026_01_01)
  @route("/subscriptions/{subscriptionId}/providers/Microsoft.Widget/locations/{location}/usages")
  @get
  list(
    ...ApiVersionParameter,
    ...SubscriptionIdParameter,
    @path location: string,
  ): ArmResponse<UsageList> | ErrorResponse;
}

model RedeemRequest {
  code: string;
}

// A provider-action template: its raw path spells the namespace as a
// placeholder (Microsoft.ThisWillBeReplaced) the ARM emitter replaces.
@added(Versions.v2026_01_01)
@autoRoute
op redeemCode is ArmProviderActionSync<
  Request = RedeemRequest,
  Response = Usage,
  Scope = SubscriptionActionScope
>;

// An operation below the widget no resource claims (a nested method, §17).
interface WidgetParts {
  @route("/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Widget/widgets/{widgetName}/parts/inspect")
  @post
  inspect(
    ...ApiVersionParameter,
    ...SubscriptionIdParameter,
    ...ResourceGroupParameter,
    @path widgetName: string,
  ): ArmResponse<Usage> | ErrorResponse;
}
