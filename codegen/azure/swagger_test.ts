import { assertEquals } from "@std/assert";
import { join } from "@std/path";
import { normalizePath, SwaggerHistory } from "./swagger.ts";

const PATH =
  "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Widget/widgets/{widgetName}";

function spec(
  definitions: Record<string, unknown>,
  extraPaths: Record<string, unknown> = {},
) {
  return {
    swagger: "2.0",
    paths: {
      [PATH]: {
        get: { operationId: "Widgets_Get", parameters: [] },
        put: {
          operationId: "Widgets_CreateOrUpdate",
          parameters: [
            { $ref: "#/parameters/WidgetBody" },
          ],
        },
      },
      ...extraPaths,
    },
    parameters: {
      WidgetBody: {
        name: "body",
        in: "body",
        schema: { $ref: "#/definitions/Widget" },
      },
    },
    definitions,
  };
}

async function fixture(): Promise<string> {
  const dir = await Deno.makeTempDir();
  const stable = join(dir, "stable");
  const write = async (version: string, file: string, doc: unknown) => {
    await Deno.mkdir(join(stable, version), { recursive: true });
    await Deno.writeTextFile(join(stable, version, file), JSON.stringify(doc));
  };
  // 2020: basic widget; `id` read-only, `etag` read-only by mutability, parts
  // come from a shared file in the same folder.
  await write("2020-01-01", "common.json", {
    definitions: {
      Part: { properties: { size: { type: "integer" } } },
      Tracked: {
        properties: {
          id: { type: "string", readOnly: true },
          location: { type: "string" },
        },
      },
    },
  });
  await write(
    "2020-01-01",
    "widget.json",
    spec({
      Widget: {
        allOf: [{ $ref: "./common.json#/definitions/Tracked" }],
        properties: {
          etag: { type: "string", "x-ms-mutability": ["read"] },
          properties: {
            properties: {
              parts: {
                type: "array",
                items: { $ref: "./common.json#/definitions/Part" },
              },
            },
          },
        },
      },
    }),
  );
  // 2021: adds properties.shiny and a start action; one reference is broken.
  await write(
    "2021-01-01",
    "widget.json",
    spec(
      {
        Widget: {
          properties: {
            location: { type: "string" },
            properties: {
              properties: {
                shiny: { type: "boolean" },
                parts: {
                  type: "array",
                  items: { $ref: "./missing.json#/definitions/Part" },
                },
              },
            },
          },
        },
      },
      { [`${PATH}/start`]: { post: { operationId: "Widgets_Start" } } },
    ),
  );
  // A folder for a different API of the same service: no widget paths.
  await write("2022-06-01", "gadget.json", {
    swagger: "2.0",
    paths: {
      "/subscriptions/{s}/providers/Microsoft.Widget/gadgets/{g}": { get: {} },
    },
  });
  return stable;
}

Deno.test("opVersions decides presence by path and verb, not by folder", async () => {
  const stable = await fixture();
  try {
    const h = SwaggerHistory.load([stable]);
    assertEquals(h.opVersions("GET", PATH), ["2020-01-01", "2021-01-01"]);
    assertEquals(h.opVersions("POST", `${PATH}/start`), ["2021-01-01"]);
    // Parameter names don't matter: ARM paths are matched structurally.
    assertEquals(
      h.opVersions("get", PATH.replace("{widgetName}", "{name}")),
      ["2020-01-01", "2021-01-01"],
    );
  } finally {
    await Deno.remove(join(stable, ".."), { recursive: true });
  }
});

Deno.test("bodyPaths follows refs across files and skips read-only fields", async () => {
  const stable = await fixture();
  try {
    const h = SwaggerHistory.load([stable]);
    assertEquals(
      [...h.bodyPaths("2020-01-01", "PUT", PATH)!].sort(),
      ["location", "properties", "properties.parts", "properties.parts[].size"],
    );
    assertEquals(
      [...h.bodyPaths("2021-01-01", "PUT", PATH)!].sort(),
      ["location", "properties", "properties.parts", "properties.shiny"],
    );
    assertEquals(h.bodyPaths("2022-06-01", "PUT", PATH), null);
    assertEquals(h.unresolved.size, 1);
  } finally {
    await Deno.remove(join(stable, ".."), { recursive: true });
  }
});

Deno.test("normalizePath erases parameter names and case", () => {
  assertEquals(
    normalizePath("/subscriptions/{subscriptionId}/resourceGroups/{rg}/X"),
    "/subscriptions/{}/resourcegroups/{}/x",
  );
});
