// Runs extract.ts on testdata/widget (a minimal ARM TypeSpec project) the way
// the Azure pipeline does, and checks the IR it writes.

import { assert, assertEquals } from "@std/assert";
import type { IrModel, IrProject } from "../ir.ts";

const here = new URL(".", import.meta.url).pathname;

async function extract(entry: string): Promise<IrProject> {
  const out = await Deno.makeTempFile({ suffix: ".json" });
  try {
    const res = await new Deno.Command(Deno.execPath(), {
      args: [
        "run",
        "--allow-read",
        "--allow-write",
        "--allow-env",
        "--allow-sys",
        `${here}extract.ts`,
        entry,
        out,
      ],
      cwd: here,
    }).output();
    assert(res.success, new TextDecoder().decode(res.stderr));
    return JSON.parse(await Deno.readTextFile(out)) as IrProject;
  } finally {
    await Deno.remove(out);
  }
}

Deno.test("extract: resources, operations and per-version availability", async () => {
  const ir = await extract(`${here}testdata/widget/main.tsp`);
  assertEquals(ir.compileError, undefined);
  assertEquals(ir.namespaceVersions, ["2025-01-01", "2026-01-01"]);
  assertEquals(ir.resources.length, 1);
  const r = ir.resources[0];
  assertEquals(r.provider, "Microsoft.Widget");
  assertEquals(r.types, ["widgets"]);
  assertEquals(
    r.instancePath,
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Widget/widgets/{widgetName}",
  );
  assertEquals(
    r.operations.map((o) => [o.name, o.kind, o.verb, o.lro, o.versions]),
    [
      ["get", "read", "GET", false, ["2025-01-01", "2026-01-01"]],
      ["createOrUpdate", "createOrUpdate", "PUT", true, [
        "2025-01-01",
        "2026-01-01",
      ]],
      ["delete", "delete", "DELETE", false, ["2025-01-01", "2026-01-01"]],
      ["listByResourceGroup", "list", "GET", false, [
        "2025-01-01",
        "2026-01-01",
      ]],
      ["start", "action", "POST", true, ["2026-01-01"]],
      ["restart", "action", "POST", false, ["2025-01-01", "2026-01-01"]],
    ],
  );
  const start = r.operations.find((o) => o.name === "start")!;
  assert(start.body?.model, "start takes a model body");
});

Deno.test("extract: visibility, secrets, versions and open enums on properties", async () => {
  const ir = await extract(`${here}testdata/widget/main.tsp`);
  const widget = ir.types[ir.resources[0].model] as IrModel;
  const propsRef = widget.props.find((p) => p.name === "properties")!.type;
  const props = ir.types[propsRef] as IrModel;
  const byName = Object.fromEntries(props.props.map((p) => [p.name, p]));
  assertEquals(byName.adminPassword.secret, true);
  assertEquals(byName.adminPassword.visibility, ["Create"]);
  assertEquals(byName.provisioningState.visibility, ["Read"]);
  assertEquals(byName.shiny.added, "2026-01-01");
  assertEquals(ir.types[byName.colour.type], {
    kind: "enum",
    values: ["Red", "Blue"],
    open: true,
  });
  // The name path parameter is read-only on the resource body.
  assertEquals(widget.props.find((p) => p.name === "name")!.visibility, [
    "Read",
  ]);
});

Deno.test("extract: a project that fails to compile is reported, not thrown", async () => {
  const dir = await Deno.makeTempDir({ dir: `${here}testdata` });
  try {
    await Deno.writeTextFile(
      `${dir}/main.tsp`,
      "model Broken { x: NoSuchType; }\n",
    );
    const ir = await extract(`${dir}/main.tsp`);
    assert(ir.compileError?.includes("NoSuchType"), ir.compileError);
    assertEquals(ir.resources, []);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("extract: polymorphic subtypes by discriminator value, and void bodies", async () => {
  const ir = await extract(`${here}testdata/widget/main.tsp`);
  const widget = ir.types[ir.resources[0].model] as IrModel;
  const propsRef = widget.props.find((p) => p.name === "properties")!.type;
  const props = ir.types[propsRef] as IrModel;
  const trigger = ir.types[
    props.props.find((p) => p.name === "trigger")!.type
  ] as IrModel;
  assertEquals(trigger.polymorphic, true);
  assertEquals(trigger.discriminator?.property, "kind");
  // Event, Schedule and Webhook (a union member); DailyTrigger inherits
  // Schedule's value, so it adds none.
  assertEquals(Object.keys(trigger.discriminator!.subtypes).sort(), [
    "Event",
    "Schedule",
    "Webhook",
  ]);
  const event = ir.types[trigger.discriminator!.subtypes.Event] as IrModel;
  const labels = event.props.find((p) => p.name === "labels")!;
  assertEquals(ir.types[labels.type], { kind: "scalar", scalar: "unknown" });
  const schedule = ir.types[
    trigger.discriminator!.subtypes.Schedule
  ] as IrModel;
  assertEquals(schedule.props.map((p) => p.name), ["kind", "cron"]);
  const restart = ir.resources[0].operations.find((o) => o.name === "restart")!;
  assertEquals(restart.body, undefined);
  const start = ir.resources[0].operations.find((o) => o.name === "start")!;
  assertEquals(start.body?.model, true);
});

Deno.test("extract: a field replaced by rename is one wire field in every version", async () => {
  const ir = await extract(`${here}testdata/widget/main.tsp`);
  const widget = ir.types[ir.resources[0].model] as IrModel;
  const propsRef = widget.props.find((p) => p.name === "properties")!.type;
  const props = (ir.types[propsRef] as IrModel).props;
  assertEquals(
    props.filter((p) => /mode/i.test(p.name)).map((p) => [
      p.name,
      p.added,
      p.removed,
    ]),
    [["mode", undefined, undefined]],
  );
});

Deno.test("extract: provider operations, with no resource behind them", async () => {
  const ir = await extract(`${here}testdata/widget/main.tsp`);
  assertEquals(ir.warnings, []);
  // The provider's own operations list is not one; the resource keeps its own.
  assertEquals(
    (ir.providerOperations ?? []).map((
      o,
    ) => [o.name, o.group, o.verb, o.path, o.versions]),
    [
      // A provider-action template: the namespace placeholder in its raw
      // route is replaced by the operation's own namespace.
      [
        "redeemCode",
        "Operations",
        "POST",
        "/subscriptions/{subscriptionId}/providers/Microsoft.Widget/redeemCode",
        ["2026-01-01"],
      ],
      [
        "checkName",
        "NameAvailability",
        "POST",
        "/subscriptions/{subscriptionId}/providers/Microsoft.Widget/checkNameAvailability",
        ["2025-01-01", "2026-01-01"],
      ],
      [
        "list",
        "Usages",
        "GET",
        "/subscriptions/{subscriptionId}/providers/Microsoft.Widget/locations/{location}/usages",
        ["2026-01-01"],
      ],
    ],
  );
  const [, check, usages] = ir.providerOperations!;
  // Typed as resource operations are: a body model and responses.
  assert(check.body?.model, "the name check takes a body model");
  assert(check.response && ir.types[check.response], "its response is typed");
  assertEquals(usages.body, undefined);
  assert(
    usages.response && ir.types[usages.response],
    "the usages list is typed",
  );
  assertEquals(ir.resources[0].operations.length, 6);
});

Deno.test("extract: operations below a resource that no resource claims", async () => {
  const ir = await extract(`${here}testdata/widget/main.tsp`);
  assertEquals(ir.warnings, []);
  assertEquals(
    (ir.nestedOperations ?? []).map((
      o,
    ) => [o.name, o.group, o.verb, o.path, o.versions]),
    [[
      "inspect",
      "WidgetParts",
      "POST",
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Widget/widgets/{widgetName}/parts/inspect",
      ["2025-01-01", "2026-01-01"],
    ]],
  );
  assert(ir.nestedOperations![0].response, "typed");
  // Not a provider operation, and the resource keeps its own.
  assert(!(ir.providerOperations ?? []).some((o) => o.name === "inspect"));
  assertEquals(ir.resources[0].operations.length, 6);
});
