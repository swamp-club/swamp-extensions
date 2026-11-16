import { assert, assertStringIncludes } from "@std/assert";
import { generateCloudflareReadme } from "./readmeGenerator.ts";

Deno.test("generateCloudflareReadme - no sensitive section without sensitive fields", () => {
  const readme = generateCloudflareReadme(
    "devices",
    "@swamp/cloudflare/devices",
    "integration",
    "@swamp/cloudflare/devices/integration",
  );
  assert(!readme.includes("## Sensitive values"));
});

Deno.test("generateCloudflareReadme - lists sensitive fields and what a PUT update leaves out", () => {
  const readme = generateCloudflareReadme(
    "logpush",
    "@swamp/cloudflare/logpush",
    "jobs",
    "@swamp/cloudflare/logpush/jobs",
    true,
    [{
      modelType: "@swamp/cloudflare/logpush/jobs",
      args: ["destination_conf"],
      state: ["destination_conf", "headers[].value"],
      stateNotVaulted: ["headers[].value"],
      stateObjects: [],
      updateNotFilled: ["destination_conf"],
      updateNowRequired: [],
      updateFilledWithSecret: [],
    }],
  );
  assertStringIncludes(readme, "## Sensitive values");
  assertStringIncludes(
    readme,
    "| `@swamp/cloudflare/logpush/jobs` | `destination_conf` | `destination_conf`, `headers[].value` |",
  );
  assertStringIncludes(readme, "fails on its\nnext save");
  assertStringIncludes(
    readme,
    "it never copies\n`destination_conf` from Cloudflare",
  );
  assertStringIncludes(readme, "(`headers[].value`) are marked");
  assertStringIncludes(readme, "Rotate any secret");
});

Deno.test("generateCloudflareReadme - escapes table cells for odd field names", () => {
  const readme = generateCloudflareReadme(
    "things",
    "@swamp/cloudflare/things",
    "things",
    "@swamp/cloudflare/things/things",
    true,
    [{
      modelType: "@swamp/cloudflare/things/things",
      args: ["a|b", "c`d"],
      state: [],
      stateNotVaulted: [],
      stateObjects: [],
      updateNotFilled: [],
      updateNowRequired: [],
      updateFilledWithSecret: [],
    }],
  );
  assertStringIncludes(readme, "`a\\|b`, `` c`d ``");
});

Deno.test("generateCloudflareReadme - fences a double backtick and skips the argument paragraph for state only", () => {
  const readme = generateCloudflareReadme(
    "things",
    "@swamp/cloudflare/things",
    "things",
    "@swamp/cloudflare/things/things",
    true,
    [{
      modelType: "@swamp/cloudflare/things/things",
      args: [],
      state: ["a``b"],
      stateNotVaulted: [],
      stateObjects: [],
      updateNotFilled: [],
      updateNowRequired: [],
      updateFilledWithSecret: [],
    }],
  );
  assertStringIncludes(readme, "``` a``b ```");
  assert(!readme.includes("Set a sensitive global argument"));
  assertStringIncludes(readme, "swamp writes sensitive stored values");
});

Deno.test("generateCloudflareReadme - names fields an update now requires and objects it copies whole", () => {
  const readme = generateCloudflareReadme(
    "logpush",
    "@swamp/cloudflare/logpush",
    "jobs",
    "@swamp/cloudflare/logpush/jobs",
    true,
    [{
      modelType: "@swamp/cloudflare/logpush/jobs",
      args: ["config.client_secret", "destination_conf"],
      state: ["headers[].value"],
      stateNotVaulted: ["headers[].value"],
      stateObjects: [],
      updateNotFilled: [],
      updateNowRequired: ["destination_conf"],
      updateFilledWithSecret: ["config"],
    }],
  );
  assertStringIncludes(readme, "no longer copies `destination_conf`");
  assertStringIncludes(readme, "`update requires global arguments`");
  assertStringIncludes(readme, "still copies `config` whole");
  // Every stored path is one swamp does not vault yet: no vault claim.
  assert(!readme.includes("swamp writes sensitive stored values"));
});
