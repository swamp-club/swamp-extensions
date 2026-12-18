import { assertEquals } from "@std/assert";
import {
  extensionSlug,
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

Deno.test("long model file names are cut and hashed, under the archive limit", () => {
  const slug =
    "provider-registration-resourcetype-registration-resourcetype-registration-resourcetype-registration-resourcetype-registration-endpoint";
  const name = modelFileName(slug);
  assertEquals(name.length <= 80, true);
  assertEquals(name, modelFileName(slug), "stable");
  assertEquals(name.endsWith(".ts"), true);
  const other = modelFileName(slug.replace("endpoint", "sku"));
  assertEquals(name === other, false, "unique");
  assertEquals(modelFileName("virtual-machine"), "virtual_machine.ts");
});

Deno.test("namespaces too big for one extension are split", () => {
  const n = "Microsoft.Network";
  assertEquals(extensionSlug(n, ["virtualNetworks"], "network"), "network");
  assertEquals(extensionSlug(n, ["dnsZones"], "dns"), "network-dns");
  assertEquals(
    extensionSlug(n, ["privateDnsZones"], "privatedns"),
    "network-dns",
  );
  assertEquals(
    extensionSlug(n, ["dnsResolvers"], "dnsresolver"),
    "network-dns-resolver",
  );
  assertEquals(
    extensionSlug(n, ["frontDoors"], "frontdoor"),
    "network-front-door",
  );
  assertEquals(
    extensionSlug(n, ["trafficmanagerprofiles"], "trafficmanager"),
    "network-traffic-manager",
  );
  assertEquals(
    extensionSlug("Microsoft.Web", ["sites", "config"], "web"),
    "web-site",
  );
  assertEquals(extensionSlug("Microsoft.Web", ["serverfarms"], "web"), "web");
  assertEquals(
    extensionSlug(
      n,
      ["networkManagers", "connectivityConfigurations"],
      "network",
    ),
    "network-manager",
  );
  assertEquals(
    extensionSlug("Microsoft.Sql", ["managedInstances", "databases"], "sql"),
    "sql-managed-instance",
  );
  assertEquals(extensionSlug("Microsoft.Sql", ["servers"], "sql"), "sql");
  assertEquals(
    extensionSlug("Microsoft.Compute", ["virtualMachines"], "compute"),
    "compute",
  );
});
