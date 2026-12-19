import { assert, assertEquals } from "@std/assert";
import {
  identity,
  operationKey,
  operationNames,
  planNames,
  renderNames,
  replacementErrors,
  sameResource,
} from "./modelNames.ts";

const P =
  "/subscriptions/{subscriptionId}/providers/Microsoft.Widget/widgets/{widgetName}";

Deno.test("identity collapses parameter names and path case, not the type's case", () => {
  assertEquals(
    identity("Microsoft.Widget/widgets", P),
    identity(
      "Microsoft.Widget/widgets",
      P.replace("{widgetName}", "{name}").toLowerCase(),
    ),
  );
  assertEquals(
    identity("Microsoft.Widget/widgets", P) ===
      identity("Microsoft.Widget/Widgets", P),
    false,
  );
});

Deno.test("recorded names win, new ones are added, and missing ones are retired", () => {
  const a = identity("Microsoft.Widget/widgets", P);
  const b = identity(
    "Microsoft.Widget/gadgets",
    P.replace("widgets", "gadgets"),
  );
  const gone = identity("Microsoft.Widget/olds", P.replace("widgets", "olds"));
  const record = {
    [a]: { type: "@swamp/azure/widget/widget", file: "widget.ts" },
    [gone]: { type: "@swamp/azure/widget/old", file: "old.ts" },
  };
  const plan = planNames([
    // The rules now say something else, or leave it out: the record wins.
    {
      identity: a,
      proposed: {
        type: "@swamp/azure/widget/widget-at-subscription",
        file: "w.ts",
      },
    },
    { identity: a, proposed: null },
    {
      identity: b,
      proposed: { type: "@swamp/azure/widget/gadget", file: "gadget.ts" },
    },
  ], record);
  assertEquals(plan.names, [record[a], record[a], {
    type: "@swamp/azure/widget/gadget",
    file: "gadget.ts",
  }]);
  assertEquals(plan.retired, [gone]);
  assertEquals(plan.errors, []);
  assertEquals(Object.keys(plan.record).sort(), [a, b, gone].sort());
});

Deno.test("a new model cannot take a published name", () => {
  const a = identity("Microsoft.Widget/widgets", P);
  // A different resource (gadgets) whose rules-derived name is widget's.
  const b = identity("Microsoft.Widget/gadgets", P);
  const plan = planNames(
    [{
      identity: b,
      proposed: { type: "@swamp/azure/widget/widget", file: "widget.ts" },
    }],
    { [a]: { type: "@swamp/azure/widget/widget", file: "widget.ts" } },
  );
  assertEquals(plan.names, [null]);
  assertEquals(plan.errors.length, 1);
});

Deno.test("the record renders sorted, one entry per line", () => {
  const out = renderNames({
    "b x": { type: "@swamp/azure/n/b", file: "b.ts" },
    "a x": { type: "@swamp/azure/n/a", file: "a.ts" },
  });
  assertEquals(
    out,
    `{\n  "a x": {"type":"@swamp/azure/n/a","file":"a.ts"},\n  "b x": {"type":"@swamp/azure/n/b","file":"b.ts"}\n}\n`,
  );
});

Deno.test("another spelling of a published resource carries its name on", () => {
  const path =
    "/subscriptions/{s}/resourceGroups/{rg}/providers/Microsoft.Devices/IotHubs/{name}";
  const published = identity("Microsoft.Devices/IotHubs", path);
  const respelled = identity("Microsoft.Devices/iotHubs", path);
  const plan = planNames(
    [{
      identity: respelled,
      proposed: { type: "@swamp/azure/devices/iot-hub", file: "iot_hub.ts" },
    }],
    {
      [published]: { type: "@swamp/azure/devices/iot-hub", file: "iot_hub.ts" },
    },
  );
  assertEquals(plan.errors, []);
  assertEquals(plan.names[0]?.type, "@swamp/azure/devices/iot-hub");
  assertEquals(plan.retired, [], "its name lives on, so it is not retired");
  // Plural and hyphen spellings count too; a different type does not.
  assertEquals(
    sameResource(
      identity("Microsoft.App/containerApps/labelHistory", "/x/{a}"),
      identity("Microsoft.App/containerApps/labelHistories", "/x/{a}"),
    ),
    true,
  );
  assertEquals(
    sameResource(
      identity("Microsoft.ApiManagement/service/api-version-sets", "/x/{a}"),
      identity("Microsoft.ApiManagement/service/apiVersionSets", "/x/{a}"),
    ),
    true,
  );
  assertEquals(
    sameResource(
      identity("Microsoft.A/things", "/x/{a}"),
      identity("Microsoft.A/others", "/x/{a}"),
    ),
    false,
  );
});

Deno.test("spellings that differ in the path as well as the type are one resource", () => {
  const base =
    "/subscriptions/{s}/resourceGroups/{rg}/providers/Microsoft.App/containerApps/{app}";
  assertEquals(
    sameResource(
      identity(
        "Microsoft.App/containerApps/labelHistory",
        `${base}/labelHistory/{l}`,
      ),
      identity(
        "Microsoft.App/containerApps/labelHistories",
        `${base}/labelHistories/{l}`,
      ),
    ),
    true,
  );
  assertEquals(
    sameResource(
      identity(
        "Microsoft.App/containerApps/labelHistory",
        `${base}/labelHistory/{l}`,
      ),
      identity("Microsoft.App/containerApps/labelHistory", `${base}/other/{l}`),
    ),
    false,
  );
});

Deno.test("operationNames: a repeated route is keyed by group and name, not order", () => {
  const R = "/subscriptions/{s}/providers/Microsoft.X/drills/{d}/start";
  const a = {
    kind: "action" as const,
    verb: "POST",
    path: R,
    group: "Drills",
    name: "start",
  };
  const b = {
    kind: "action" as const,
    verb: "POST",
    path: R,
    group: "DrillOps",
    name: "start",
  };
  const base = operationKey("action", "POST", R);
  // Recorded under the earlier, numbered keys.
  const legacy = { [base]: "start", [`${base}#2`]: "drillOpsStart" };
  const now = operationNames([a, b], legacy);
  assertEquals(now.names, ["start", "drillOpsStart"]);
  assertEquals(now.keys, [`${base} Drills.start`, `${base} DrillOps.start`]);
  const recorded: Record<string, string> = { ...legacy };
  now.keys.forEach((k, i) => recorded[k] = now.names[i]!);
  // Reordered: each keeps its name.
  assertEquals(operationNames([b, a], recorded).names, [
    "drillOpsStart",
    "start",
  ]);
  // The first gone: the second keeps its name, not the route's.
  assertEquals(operationNames([b], recorded).names, ["drillOpsStart"]);
  // Not yet re-recorded and the first gone: matched by name, not position.
  assertEquals(operationNames([b], legacy).names, ["drillOpsStart"]);
});

Deno.test("operationNames: a route declared again keeps its name on the first operation", () => {
  const R = "/subscriptions/{s}/providers/Microsoft.X/things/{t}/listKeys";
  const old = {
    kind: "action" as const,
    verb: "POST",
    path: R,
    group: "Things",
    name: "listKeys",
  };
  const added = {
    kind: "action" as const,
    verb: "POST",
    path: R,
    group: "Things",
    name: "listKeysV2",
  };
  const base = operationKey("action", "POST", R);
  // The new one first: the published name still goes to the old one.
  assertEquals(
    operationNames([added, old], { [base]: "listKeys" }).names,
    [undefined, "listKeys"],
  );
});

Deno.test("replacementErrors: a replacement must be a current published model", () => {
  const entry = (type: string, extra: Record<string, unknown> = {}) => ({
    type,
    file: "x.ts",
    ...extra,
  });
  const ok = {
    a: entry("@swamp/azure/x/old", { replacedBy: "@swamp/azure/x/new" }),
    b: entry("@swamp/azure/x/new"),
  };
  assertEquals(replacementErrors(ok), []);
  assertEquals(
    replacementErrors({
      a: entry("@swamp/azure/x/old", { replacedBy: "@swamp/azure/x/typo" }),
    }).length,
    1,
  );
  assertEquals(
    replacementErrors({
      ...ok,
      b: entry("@swamp/azure/x/new", { retired: true }),
    })[0].includes("retired"),
    true,
  );
  // And the record keeps the field when written back.
  assert(
    renderNames(ok).includes('"replacedBy":"@swamp/azure/x/new"'),
  );
});
