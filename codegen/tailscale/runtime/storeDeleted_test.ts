import { assertEquals } from "@std/assert";
import { type DeleteContext, storeDeleted } from "./tailscale.ts";

type Stored = Record<
  string,
  { spec?: string; data: Record<string, unknown> }
>;

async function writes(
  stored: Stored,
  options: { suffix?: string; queryData?: DeleteContext["queryData"] } = {},
) {
  const written: { name: string; data: unknown; marked: boolean }[] = [];
  await storeDeleted(
    {
      modelId: "m",
      dataOutputOverrides: options.suffix
        ? [{ specName: "state", resolvedVarySuffix: options.suffix }]
        : undefined,
      queryData: "queryData" in options
        ? options.queryData
        : () =>
          Promise.resolve(
            Object.entries(stored).map(([name, { spec, data }]) => ({
              name,
              specName: spec ?? "state",
              lifecycle: "active",
              attributes: data,
            })),
          ),
      writeResource: (_spec, name, data, opts) => {
        written.push({ name, data, marked: opts?.lifecycle === "deleted" });
        return Promise.resolve({ name });
      },
    },
    "ci",
    ["id"],
    { id: "k1", status: "deleted" },
  );
  return written;
}

const STORED: Stored = {
  ci: { data: { id: "k1" } },
  "item-k1": { data: { id: "k1" } },
  "item-k2": { data: { id: "k2" } },
  "secret-ci": { spec: "secret", data: { key: "vault-reference" } },
  "secret-other": { spec: "secret", data: { key: "vault-reference" } },
  "result-ci-list_devices": { spec: "result", data: { devices: [] } },
};

Deno.test("storeDeleted marks the resource's records, secret and results only", async () => {
  const state = { id: "k1", status: "deleted" };
  assertEquals(await writes(STORED), [
    { name: "ci", data: state, marked: true },
    { name: "item-k1", data: state, marked: true },
    { name: "secret-ci", data: {}, marked: true },
    { name: "result-ci-list_devices", data: { devices: [] }, marked: true },
  ]);
});

Deno.test("storeDeleted leaves it to swamp when the records cannot be read", async () => {
  const all = [{
    name: "ci",
    data: { id: "k1", status: "deleted" },
    marked: false,
  }];
  assertEquals(await writes(STORED, { queryData: undefined }), all);
  assertEquals(
    await writes(STORED, { queryData: () => Promise.reject(new Error("x")) }),
    all,
  );
  assertEquals(
    await writes({ "item-k1-us": STORED["item-k1"] }, { suffix: "eu" }),
    all,
    "a record of another variation cannot be written from this one",
  );
});

Deno.test("storeDeleted takes a workflow's vary suffix off the names", async () => {
  assertEquals(
    (await writes({
      "ci-eu": STORED.ci,
      "item-k1-eu": STORED["item-k1"],
    }, { suffix: "eu" })).map((w) => [w.name, w.marked]),
    [["ci", true], ["item-k1", true]],
  );
});
