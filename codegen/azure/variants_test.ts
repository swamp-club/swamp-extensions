import { assertEquals } from "@std/assert";
import { assignVariants, scopeKind } from "./variants.ts";

const RG = "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}";
const SUB = "/subscriptions/{subscriptionId}";
const MG =
  "/providers/Microsoft.Management/managementGroups/{managementGroupId}";

const e = (key: string, instancePath: string, versions = 1) => ({
  key,
  instancePath,
  versions,
});

Deno.test("scopeKind tells the scopes apart", () => {
  assertEquals(
    scopeKind(`${RG}/providers/Microsoft.Web/sites/{name}`),
    "resourceGroup",
  );
  assertEquals(
    scopeKind(
      `${RG}/providers/{ns}/{parentPath}/{type}/{name}/providers/Microsoft.Authorization/locks/{lockName}`,
    ),
    "resource",
  );
  assertEquals(
    scopeKind(`${SUB}/providers/Microsoft.Resources/deployments/{d}`),
    "subscription",
  );
  assertEquals(
    scopeKind(`${MG}/providers/Microsoft.Resources/deployments/{d}`),
    "managementGroup",
  );
  assertEquals(
    scopeKind(`/providers/Microsoft.Resources/deployments/{d}`),
    "tenant",
  );
  assertEquals(
    scopeKind(`/{scope}/providers/Microsoft.Authorization/locks/{l}`),
    "extension",
  );
});

Deno.test("a type at several scopes: one model each, the resource group keeping the name", () => {
  const k = "Microsoft.Resources/deployments";
  assertEquals(
    assignVariants([
      e(k, `${SUB}/providers/Microsoft.Resources/deployments/{deploymentName}`),
      e(k, `${RG}/providers/Microsoft.Resources/deployments/{deploymentName}`),
      e(k, `${MG}/providers/Microsoft.Resources/deployments/{deploymentName}`),
      e(k, `/providers/Microsoft.Resources/deployments/{deploymentName}`),
    ]),
    ["-at-subscription", "", "-at-management-group", "-at-tenant"],
  );
});

Deno.test("an extension-scoped path covers every scope; the others are left out", () => {
  const k = "Microsoft.Authorization/locks";
  assertEquals(
    assignVariants([
      e(k, `${SUB}/providers/Microsoft.Authorization/locks/{lockName}`),
      e(k, `/{scope}/providers/Microsoft.Authorization/locks/{lockName}`),
      e(k, `${RG}/providers/Microsoft.Authorization/locks/{lockName}`),
    ]),
    [null, "", null],
  );
});

Deno.test("fixed names at one scope: the parameterised or default path keeps the name", () => {
  const k = "Microsoft.Web/sites/config";
  const site = `${RG}/providers/Microsoft.Web/sites/{name}`;
  assertEquals(
    assignVariants([
      e(k, `${site}/config/web`, 5),
      e(k, `${site}/config/egress`, 1),
      e(k, `${site}/config/authsettingsV2`, 1),
    ]),
    ["-web", "-egress", "-authsettings-v2"],
  );
  const d = "Microsoft.Migrate/assessmentProjects/assessmentOptions";
  const p =
    `${RG}/providers/Microsoft.Migrate/assessmentProjects/{projectName}`;
  assertEquals(
    assignVariants([
      e(d, `${p}/assessmentOptions/default`),
      e(d, `${p}/assessmentOptions/{assessmentOptionsName}`),
    ]),
    [null, ""],
  );
});

Deno.test("same scope, different parents: named by the first segment that differs", () => {
  const k = "Microsoft.GuestConfiguration/applications";
  assertEquals(
    assignVariants([
      e(
        k,
        `${RG}/providers/Microsoft.Compute/virtualMachines/{vm}/providers/Microsoft.GuestConfiguration/applications/{a}`,
      ),
      e(
        k,
        `${RG}/providers/Microsoft.HybridCompute/machines/{m}/providers/Microsoft.GuestConfiguration/applications/{a}`,
      ),
    ]),
    ["", "-by-machine"],
  );
});

Deno.test("one path, or the same path from two sources, needs no suffix", () => {
  const k = "Microsoft.Web/sites";
  const p = `${RG}/providers/Microsoft.Web/sites/{name}`;
  assertEquals(
    assignVariants([e(k, p), e(k, p.replace("{name}", "{siteName}"))]),
    ["", ""],
  );
});

Deno.test("different parents: the shortest path keeps the name, the others are -by-parent", () => {
  const k = "Microsoft.Billing/billingRoleAssignments";
  const acct =
    "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}";
  assertEquals(
    assignVariants([
      e(
        k,
        `${acct}/billingProfiles/{profile}/providers/Microsoft.Billing/billingRoleAssignments/{id}`,
      ),
      e(k, `${acct}/providers/Microsoft.Billing/billingRoleAssignments/{id}`),
      e(
        k,
        `${acct}/departments/{d}/providers/Microsoft.Billing/billingRoleAssignments/{id}`,
      ),
    ]),
    ["-by-billing-profile", "", "-by-department"],
  );
});

Deno.test("a generic path that only swaps a literal for a parameter is left out", () => {
  const k = "Microsoft.SecurityInsights/incidents";
  const tail =
    "workspaces/{w}/providers/Microsoft.SecurityInsights/incidents/{id}";
  assertEquals(
    assignVariants([
      e(k, `${RG}/providers/Microsoft.OperationalInsights/${tail}`),
      e(k, `${RG}/providers/{operationalInsightsResourceProvider}/${tail}`),
    ]),
    ["", null],
  );
});
