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
