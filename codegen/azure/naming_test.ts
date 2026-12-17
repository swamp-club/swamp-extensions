import { assertEquals } from "@std/assert";
import {
  modelFileName,
  namespaceSlug,
  resourceSlug,
  singular,
} from "./naming.ts";

Deno.test("namespaceSlug: Microsoft.* drops the prefix; others keep both parts", () => {
  assertEquals(namespaceSlug("Microsoft.Compute"), "compute");
  assertEquals(namespaceSlug("Microsoft.DBforPostgreSQL"), "dbforpostgresql");
  assertEquals(
    namespaceSlug("PaloAltoNetworks.Cloudngfw"),
    "paloaltonetworks-cloudngfw",
  );
});

Deno.test("resourceSlug joins singular kebab-case segments", () => {
  assertEquals(resourceSlug(["virtualMachines"]), "virtual-machine");
  assertEquals(
    resourceSlug(["virtualMachines", "extensions"]),
    "virtual-machine-extension",
  );
  assertEquals(
    resourceSlug(["virtualNetworks", "subnets"]),
    "virtual-network-subnet",
  );
  assertEquals(resourceSlug(["policies"]), "policy");
  assertEquals(resourceSlug(["addresses"]), "address");
});

Deno.test("resourceSlug drops a parent's prefix of two or more words", () => {
  assertEquals(
    resourceSlug([
      "regulatoryComplianceStandards",
      "regulatoryComplianceControls",
      "regulatoryComplianceAssessments",
    ]),
    "regulatory-compliance-standard-control-assessment",
  );
  assertEquals(
    resourceSlug([
      "locations",
      "longTermRetentionServers",
      "longTermRetentionDatabases",
      "longTermRetentionBackups",
    ]),
    "location-long-term-retention-server-database-backup",
  );
});

Deno.test("resourceSlug keeps one-word prefixes and repeated segments", () => {
  assertEquals(
    resourceSlug(["managedEnvironments", "managedCertificates"]),
    "managed-environment-managed-certificate",
  );
  assertEquals(
    resourceSlug(["managedEnvironments", "certificates"]),
    "managed-environment-certificate",
  );
  assertEquals(
    resourceSlug([
      "vaults",
      "replicationFabrics",
      "replicationProtectionContainers",
    ]),
    "vault-replication-fabric-replication-protection-container",
  );
  assertEquals(
    resourceSlug([
      "providerRegistrations",
      "resourcetypeRegistrations",
      "resourcetypeRegistrations",
    ]),
    "provider-registration-resourcetype-registration-resourcetype-registration",
  );
});

Deno.test("modelFileName", () => {
  assertEquals(
    modelFileName("virtual-machine-extension"),
    "virtual_machine_extension.ts",
  );
});

Deno.test("singular handles the plural forms found in ARM type names", () => {
  const cases: [string, string][] = [
    ["virtual-machines", "virtual-machine"],
    ["policies", "policy"],
    ["addresses", "address"],
    ["ip-addresses", "ip-address"],
    ["context-caches", "context-cache"],
    ["matches", "match"],
    ["aliases", "alias"],
    ["analyses", "analysis"],
    ["statuses", "status"],
    ["deployment-status", "deployment-status"],
    ["metadata", "metadata"],
    ["hybrid-identity-metadata", "hybrid-identity-metadata"],
    ["skus", "sku"],
    ["gpus", "gpu"],
    ["wikis", "wiki"],
    ["redis", "redis"],
    ["databases", "database"],
    ["access", "access"],
    ["series", "series"],
  ];
  for (const [plural, expected] of cases) {
    assertEquals(singular(plural), expected, plural);
  }
});

Deno.test("namespaceSlug joins further dots with hyphens (Azure Stack Hub admin APIs)", () => {
  assertEquals(namespaceSlug("Microsoft.Compute.Admin"), "compute-admin");
  assertEquals(
    namespaceSlug("Microsoft.Subscriptions.Admin"),
    "subscriptions-admin",
  );
});
