// The preview's sample is what demos and docs screenshot, so it may only show
// setups swamp can produce. These are swamp's own rules
// (resolveDeploymentMode in src/domain/serve/deployment_mode.ts).

import { describe, expect, test } from "bun:test";
import type { FederationMember } from "@swamp-club/app-sdk";
import { bigFleet, SAMPLE_FLEET } from "./sample.ts";

type Mode = FederationMember["fingerprint"]["deploymentMode"];

function expectedMode(m: FederationMember): Mode {
  const fp = m.fingerprint;
  if (fp.datastoreKind === "filesystem") return "local";
  const remoteVault = fp.vaultKinds.some((v) => v !== "local_encryption");
  if (fp.vaultKinds.length === 0 || remoteVault) return "durable";
  return "durable (limited)";
}

describe("sample data", () => {
  for (
    const [label, fleet] of [
      ["the sample fleet", SAMPLE_FLEET],
      ["a big fleet", bigFleet(150)],
    ] as const
  ) {
    test(`${label} only shows setups swamp can produce`, () => {
      for (const m of fleet) {
        expect({ name: m.name, mode: m.fingerprint.deploymentMode })
          .toEqual({ name: m.name, mode: expectedMode(m) });
        // a filesystem datastore is the v2 format; extension ones here are v3
        if (m.fingerprint.datastoreKind === "filesystem") {
          expect(m.fingerprint.datastoreFormat).toBe("v2");
        }
      }
    });
  }
});
