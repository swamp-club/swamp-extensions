// Copyright (C) 2026 Elder Swamp Club, Inc.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program.  If not, see <https://www.gnu.org/licenses/>.

// Auto-generated shared helper for exe.dev extension models.
// Do not edit manually. Re-generate with: deno task generate:exe-dev

import {
  type ExeDevArgs,
  ExeDevError,
  GONE,
  type MethodContext,
  type MethodResult,
  run,
  runSettled,
  vmName,
} from "./exe_dev.ts";

type Domain = Record<string, unknown>;

/** A DNS record that must exist before exe.dev accepts the domain. */
interface DnsRecord {
  type: "CNAME";
  name: string;
  value: string;
}

const vmOf = (context: MethodContext) => vmName(context.globalArgs.vm, "vm");

const normalise = (name: string) => name.toLowerCase().replace(/\.$/, "");

/** Checks a domain and puts it in the form exe.dev lists it in. */
export function domainName(value: unknown): string {
  if (typeof value !== "string" || value === "") {
    throw new Error(
      "No domain named: set the domain global argument, or pass domain",
    );
  }
  const name = normalise(value);
  const label = "[a-z0-9_](?:[a-z0-9_-]*[a-z0-9_])?";
  if (!new RegExp(`^(?:\\*\\.)?(?:${label}\\.)+${label}$`).test(name)) {
    throw new Error(
      `Invalid domain "${value}": use a host name such as app.example.com or ` +
        "*.app.example.com, without https://. Write other alphabets in " +
        "their xn-- form",
    );
  }
  return name;
}

const target = (context: MethodContext, args: { domain?: string }) =>
  domainName(args.domain ?? context.globalArgs.domain);

/** Data instance names cannot hold the `*` of a wildcard domain. */
export const recordName = (domain: string) =>
  domain.replace(/^\*\./, "_wildcard.");

/** Ends in no real top-level domain, so it never meets another domain. */
const dnsRecordName = (domain: string) => `${recordName(domain)}.dns`;

function domainsIn(response: Record<string, unknown>): Domain[] {
  if (!Array.isArray(response.domains)) {
    throw new Error("exe.dev domain ls returned no list of domains");
  }
  // Not checked like a name from the user: one that swamp would refuse must
  // not get in the way of the others.
  return (response.domains as (Domain | null)[]).flatMap((item) =>
    typeof item?.domain === "string"
      ? [{ ...item, domain: normalise(item.domain) }]
      : []
  );
}

/** The domain on that VM, or null; null too when the VM itself is gone. */
async function find(
  g: ExeDevArgs,
  vm: string,
  domain: string,
): Promise<Domain | null> {
  let response: Record<string, unknown>;
  try {
    response = await run(g, { path: "domain ls", args: [vm] });
  } catch (error) {
    if (
      error instanceof ExeDevError && error.status === 422 &&
      /vm .*not found/i.test(error.message)
    ) return null;
    throw error;
  }
  const found = domainsIn(response).find((item) => item.domain === domain);
  return found ? { ...found, vm_name: vm } : null;
}

async function store(
  context: MethodContext,
  domain: Domain,
): Promise<MethodResult> {
  const handle = await context.writeResource(
    "state",
    recordName(String(domain.domain)),
    { status: "active", ...domain },
  );
  return { dataHandles: [handle] };
}

async function storeGone(
  context: MethodContext,
  vm: string,
  domain: string,
  live: Domain | null,
): Promise<MethodResult> {
  const handle = await context.writeResource("state", recordName(domain), {
    ...live,
    vm_name: vm,
    domain,
    status: live ? "deleted" : "not_found",
    deletedAt: new Date().toISOString(),
  }, GONE);
  const dataHandles = [handle];
  const dns = await context.readResource(dnsRecordName(domain));
  if (dns) {
    dataHandles.push(
      await context.writeResource("dns", dnsRecordName(domain), dns, GONE),
    );
  }
  return { dataHandles };
}

/** The DNS records a refusal asks for. */
function wantedRecords(domain: string, response: Domain): DnsRecord[] {
  const pairs = [
    [domain, response.expected],
    [response.delegation_name, response.delegation_target],
  ];
  return pairs.flatMap(([name, value]) =>
    typeof name === "string" && typeof value === "string" && name && value
      ? [{ type: "CNAME" as const, name, value }]
      : []
  );
}

/**
 * Registers the domain. exe.dev checks its DNS first, and answers 200 with an
 * error when a record is missing. Nothing is registered then, so the records
 * it asks for are stored, for a person or a DNS model to add.
 */
export async function createDomain(
  context: MethodContext,
): Promise<MethodResult> {
  const g = context.globalArgs;
  const vm = vmOf(context);
  const domain = domainName(g.domain);
  if (await find(g, vm, domain)) {
    throw new Error(
      `"${domain}" is already on VM "${vm}"; run sync to track it`,
    );
  }
  const { response, found } = await runSettled(
    g,
    {
      path: "domain add",
      flags: g.wildcard ? ["--wildcard"] : [],
      args: [vm, domain],
    },
    () => find(g, vm, domain),
  );
  if (typeof response?.error === "string") {
    const records = wantedRecords(domain, response);
    if (!records.length) {
      throw new Error(`exe.dev did not add "${domain}": ${response.error}`);
    }
    await context.writeResource("dns", dnsRecordName(domain), {
      vm_name: vm,
      domain,
      records,
    });
    const list = records.map((r) => `${r.name} ${r.type} ${r.value}`);
    throw new Error(
      `exe.dev did not add "${domain}": ${response.error}. Add this to your ` +
        `DNS, then run create again: ${list.join("; ")}`,
    );
  }
  // It is registered from here on, so a failed read must not lose it.
  let live = found;
  try {
    live ??= await find(g, vm, domain);
  } catch { /* use what the response said */ }
  return await store(context, { ...response, ...live, vm_name: vm, domain });
}

export async function getDomain(
  context: MethodContext,
  args: { domain?: string },
): Promise<MethodResult> {
  const vm = vmOf(context);
  const domain = target(context, args);
  const live = await find(context.globalArgs, vm, domain);
  if (!live) throw new Error(`"${domain}" is not on VM "${vm}"`);
  return await store(context, live);
}

/** Like get, but records a missing domain instead of failing. */
export async function syncDomain(
  context: MethodContext,
): Promise<MethodResult> {
  const vm = vmOf(context);
  const domain = domainName(context.globalArgs.domain);
  const live = await find(context.globalArgs, vm, domain);
  return live
    ? await store(context, live)
    : await storeGone(context, vm, domain, null);
}

/** Stores the domains of every VM. */
export async function listDomains(
  context: MethodContext,
): Promise<MethodResult> {
  const response = await run(context.globalArgs, {
    path: "domain ls",
    flags: ["-a"],
  });
  const dataHandles: unknown[] = [];
  for (const domain of domainsIn(response)) {
    dataHandles.push(...(await store(context, domain)).dataHandles);
  }
  return { dataHandles };
}

export async function deleteDomain(
  context: MethodContext,
  args: { domain?: string },
): Promise<MethodResult> {
  const g = context.globalArgs;
  const vm = vmOf(context);
  const domain = target(context, args);
  const live = await find(g, vm, domain);
  if (live) {
    await runSettled(
      g,
      { path: "domain rm", args: [vm, domain] },
      async () => await find(g, vm, domain) ? null : true,
    );
  }
  return await storeGone(context, vm, domain, live);
}
