// Copyright (C) 2026 Adam Jacob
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

import { z } from "zod";
import {
  nodeHostKeyPolicy,
  nodeHostKeyPolicyInput,
  nodeHostKeys,
  nodeHostKeysInput,
} from "./_lib/host_keys.ts";
import {
  nodeIdentityContent,
  nodeIdentityContentInput,
} from "./_lib/identity.ts";
import { errorMessage, type ModelContext } from "./_lib/context.ts";
import { exec, execSudo, getConnection, shellEscape } from "./_lib/ssh.ts";
import { execChecked } from "./_lib/checks.ts";
import type { SshConn } from "./_lib/ssh.ts";

const GlobalArgsSchema = z.object({
  port: z.number().int().min(1).max(65535).describe("Port number"),
  protocol: z.enum(["tcp", "udp"]).default("tcp").describe(
    "Protocol (tcp or udp)",
  ),
  action: z.enum(["allow", "deny", "reject"]).describe(
    "Firewall action for the rule",
  ),
  direction: z.enum(["in", "out"]).default("in").describe(
    "Traffic direction",
  ),
  source: z.string().regex(/^[0-9a-fA-F.:\/]+$/, "Must be valid CIDR notation")
    .optional().describe("Source CIDR (e.g. 10.0.0.0/8)"),
  destination: z.string().regex(
    /^[0-9a-fA-F.:\/]+$/,
    "Must be valid CIDR notation",
  ).optional().describe(
    "Destination address or CIDR; the rule matches only with this destination",
  ),
  comment: z.string().max(255).regex(
    /^[A-Za-z0-9._:@\/+=,-]+(?: [A-Za-z0-9._:@\/+=,-]+)*$/,
    "Letters, digits, single spaces and . _ : @ / + = , - only",
  ).optional().describe(
    "Rule comment on ufw and iptables; firewalld has no comments and rejects it",
  ),
  ensure: z.enum(["present", "absent"]).default("present").describe(
    "Whether the rule should be present or absent",
  ),
  allowWidening: z.boolean().default(false).describe(
    "Add an allow rule open to every address (no address, or any /0, on the remote side: source inbound, destination outbound) even though a deny or reject rule covers the same port",
  ),
  allowRemovingOwnAccess: z.boolean().default(false).describe(
    "Remove an inbound allow rule even when it admits this run's own SSH session",
  ),
  nodeHost: z.string().describe("Hostname or IP of the remote node"),
  nodeUser: z.string().default("root").describe("SSH username"),
  nodePort: z.number().default(22).describe("SSH port"),
  nodeIdentityFile: z.string().optional().describe("Path to SSH private key"),
  nodeIdentityContent,
  nodeHostKeys,
  nodeHostKeyPolicy,
  become: z.boolean().default(false).describe(
    "Enable sudo privilege escalation",
  ),
  becomeUser: z.string().default("root").describe("User to become via sudo"),
  becomePassword: z.string().optional().meta({ sensitive: true }).describe(
    "Password for sudo -S",
  ),
});

type GlobalArgs = z.infer<typeof GlobalArgsSchema>;
type Context = ModelContext<GlobalArgs>;

function sudoOpts(g: GlobalArgs) {
  return {
    become: g.become,
    becomeUser: g.becomeUser,
    becomePassword: g.becomePassword,
  };
}

const StateSchema = z.object({
  port: z.number().describe("Port number"),
  protocol: z.string().describe("Protocol"),
  action: z.string().describe("Firewall action"),
  ensure: z.string().describe("Desired state"),
  status: z.enum(["compliant", "non_compliant", "applied", "failed"]).describe(
    "Compliance status",
  ),
  current: z.object({
    backend: z.string().nullable().describe(
      "Detected firewall backend (ufw, firewalld, iptables)",
    ),
    ruleExists: z.boolean().describe("Whether the rule currently exists"),
    ruleDetails: z.string().nullable().describe("Details of the matched rule"),
    denyRules: z.array(z.string()).optional().describe(
      "Deny and reject rules on the same port, protocol and direction (single-port rules only)",
    ),
    shadowedBy: z.string().nullable().optional().describe(
      "For an allow rule that exists: a deny or reject rule evaluated before it that covers its traffic, so the allow has no effect",
    ),
    narrowerRule: z.string().nullable().describe(
      "A rule limited to a destination that the wanted rule would widen",
    ),
  }).describe("Current firewall state"),
  changes: z.array(z.string()).describe("List of changes detected or applied"),
  preCheck: z.string().nullable().optional().describe(
    "The backend check apply ran on the rule before the live change, or why none ran",
  ),
  error: z.string().nullable().describe("Error message if status is failed"),
  timestamp: z.string().describe("ISO 8601 timestamp"),
});

type Current = z.infer<typeof StateSchema>["current"];

/** An IPv4 or IPv6 network: its address as a number and its prefix length. */
interface Network {
  family: 4 | 6;
  bits: bigint;
  prefix: number;
}

function parseIPv4(s: string): bigint | null {
  const parts = s.split(".");
  if (parts.length !== 4) return null;
  let bits = 0n;
  for (const p of parts) {
    // No leading zeros: some parsers read 010 as octal 8.
    if (!/^(0|[1-9]\d{0,2})$/.test(p) || Number(p) > 255) return null;
    bits = (bits << 8n) | BigInt(p);
  }
  return bits;
}

function parseIPv6(s: string): bigint | null {
  const halves = s.split("::");
  if (halves.length > 2) return null;
  // A dotted IPv4 tail (::ffff:10.0.0.1) fills the last two groups, and only
  // at the very end of the address.
  const groups = (half: string, last: boolean): string[] | null => {
    if (half === "") return [];
    const out: string[] = [];
    const parts = half.split(":");
    for (const [i, p] of parts.entries()) {
      if (last && i === parts.length - 1 && p.includes(".")) {
        const v4 = parseIPv4(p);
        if (v4 === null) return null;
        out.push((v4 >> 16n).toString(16), (v4 & 0xffffn).toString(16));
      } else if (/^[0-9a-fA-F]{1,4}$/.test(p)) {
        out.push(p);
      } else {
        return null;
      }
    }
    return out;
  };
  const left = groups(halves[0], halves.length === 1);
  const right = halves.length === 2 ? groups(halves[1], true) : [];
  if (left === null || right === null) return null;
  const given = left.length + right.length;
  if (halves.length === 2 ? given > 7 : given !== 8) return null;
  const all = [...left, ...Array(8 - given).fill("0"), ...right];
  return all.reduce((acc, g) => (acc << 16n) | BigInt(`0x${g}`), 0n);
}

/** A dotted IPv4 netmask's prefix length, or null when it is not contiguous. */
function netmaskPrefix(mask: string): number | null {
  const bits = parseIPv4(mask);
  if (bits === null) return null;
  const ones = bits.toString(2).padStart(32, "0");
  if (!/^1*0*$/.test(ones)) return null;
  const zero = ones.indexOf("0");
  return zero === -1 ? 32 : zero;
}

/**
 * Parses an address or network in the forms the three backends accept: an
 * IPv4 address, IPv4/0-32, IPv4/dotted netmask, an IPv6 address, IPv6/0-128.
 */
export function parseNetwork(s: string): Network | null {
  const [address, prefix, ...rest] = s.split("/");
  if (rest.length > 0) return null;
  const v4 = parseIPv4(address);
  const family = v4 !== null ? 4 : 6;
  const bits = v4 ?? parseIPv6(address);
  if (bits === null) return null;
  const max = family === 4 ? 32 : 128;
  if (prefix === undefined) return { family, bits, prefix: max };
  if (/^(0|[1-9]\d{0,2})$/.test(prefix) && Number(prefix) <= max) {
    return { family, bits, prefix: Number(prefix) };
  }
  if (family === 4) {
    const fromMask = netmaskPrefix(prefix);
    if (fromMask !== null) return { family, bits, prefix: fromMask };
  }
  return null;
}

/** Refuses a source or destination no backend would accept, before connecting. */
function validateAddresses(g: GlobalArgs): void {
  for (const field of ["source", "destination"] as const) {
    const value = g[field];
    if (value !== undefined && parseNetwork(value) === null) {
      throw new Error(
        `${field} ${value} is not an IPv4 or IPv6 address or network`,
      );
    }
  }
}

/** Whether `network` contains `address`; an IPv4-mapped IPv6 address counts as IPv4. */
export function networkContains(network: string, address: string): boolean {
  const net = parseNetwork(network);
  const addr = parseNetwork(address);
  if (!net || !addr) return false;
  const a = unmapped(addr);
  const n = unmapped(net);
  if (n.family !== a.family) return false;
  const width = BigInt(n.family === 4 ? 32 : 128);
  const shift = width - BigInt(n.prefix);
  return (n.bits >> shift) === (a.bits >> shift);
}

/**
 * An IPv4-mapped IPv6 address or network (inside ::ffff:0:0/96) as IPv4, so
 * ::ffff:10.0.0.1 and ::ffff:a00:0/104 compare with 10.0.0.1 and 10.0.0.0/8.
 */
function unmapped(n: Network): Network {
  if (n.family !== 6 || n.prefix < 96 || (n.bits >> 32n) !== 0xffffn) return n;
  return { family: 4, bits: n.bits & 0xffffffffn, prefix: n.prefix - 96 };
}

/** The address on the far side of the traffic: source inbound, destination outbound. */
function remoteOf(g: Pick<GlobalArgs, "direction" | "source" | "destination">) {
  return g.direction === "in" ? g.source : g.destination;
}

/** An address that admits everyone: none at all, or a /0 in either family. */
export function isWholeAddressSpace(address: string | null | undefined) {
  if (address === undefined || address === null) return true;
  const net = parseNetwork(address);
  return net !== null && unmapped(net).prefix === 0;
}

/**
 * Whether network `outer` contains all of network `inner`. No address is
 * every address in both families; an explicit network, /0 included, covers
 * only its own family.
 */
function covers(outer: string | null, inner: string | null): boolean {
  if (outer === null) return true;
  if (inner === null) return false;
  const o = parseNetwork(outer!);
  const i = parseNetwork(inner!);
  if (!o || !i) return false;
  const a = unmapped(o);
  const b = unmapped(i);
  if (a.family !== b.family || a.prefix > b.prefix) return false;
  const shift = BigInt((a.family === 4 ? 32 : 128) - a.prefix);
  return (a.bits >> shift) === (b.bits >> shift);
}

/** A deny or reject rule found in a backend listing, with its addresses. */
interface DenyRule {
  line: string;
  /**
   * Whether the rule has no conditions beyond protocol, port, addresses and
   * target (no `!` negation, interface or state match), so it is known to
   * drop all the traffic its addresses describe.
   */
  plain: boolean;
  /** Position in evaluation order; firewalld evaluates every deny first. */
  index: number;
  source: string | null;
  destination: string | null;
}

/**
 * Deny and reject rules on the wanted port, protocol and direction, in the
 * single-port forms this model writes. Port ranges, multiport rules and
 * firewalld services are not recognised.
 */
function findDenies(
  backend: string,
  listing: string,
  g: GlobalArgs,
): DenyRule[] {
  const out: DenyRule[] = [];
  for (const [index, raw] of listing.split("\n").entries()) {
    const line = raw.trim();
    if (backend === "ufw") {
      const m = line.match(
        /^(?:(\S+)\s+)?(\d+\/\w+)(?:\s+\(v6\))?\s+(DENY|REJECT)(?:\s+(IN|OUT|FWD))?\s+(\S+)/,
      );
      if (!m || m[2] !== `${g.port}/${g.protocol}`) continue;
      if ((m[4] === "OUT" ? "out" : "in") !== g.direction) continue;
      const address = (a: string | undefined) =>
        a === undefined || a === "Anywhere" ? null : a;
      out.push({
        line,
        plain: true,
        index,
        source: address(m[5]),
        destination: address(m[1]),
      });
    } else if (backend === "firewalld") {
      const port = line.match(/\bport port="([^"]*)" protocol="([^"]*)"/);
      if (!port || port[1] !== String(g.port) || port[2] !== g.protocol) {
        continue;
      }
      if (!/\s(drop|reject)(?:\s|$)/.test(line)) continue;
      out.push({
        line,
        // Only an address, a port and the action: no other condition.
        plain:
          !/\b(not|interface|ipset|mark|icmp|forward-port|limit|log|audit)\b/
            .test(line.replace(/"[^"]*"/g, '""')),
        index: -1,
        source: line.match(/\bsource address="([^"]*)"/)?.[1] ?? null,
        destination: firewalldDestination(line),
      });
    } else if (backend === "iptables") {
      if (!/^-A\s/.test(line)) continue;
      const opt = iptablesOptions(line);
      const proto = opt("-p");
      if (proto !== g.protocol && proto !== PROTOCOL_NUMBER[g.protocol]) {
        continue;
      }
      if (opt("--dport") !== String(g.port)) continue;
      const target = opt("-j");
      if (target !== "DROP" && target !== "REJECT") continue;
      out.push({
        line,
        plain: iptablesPlain(line),
        index,
        source: opt("-s"),
        destination: opt("-d"),
      });
    }
  }
  return out;
}

/** iptables options a deny may carry and still drop all traffic to its port. */
const PLAIN_IPTABLES = new Set([
  "-A",
  "-p",
  "-m",
  "--dport",
  "-s",
  "-d",
  "-j",
  // iptables -S always prints REJECT with the reply it sends.
  "--reject-with",
]);

/**
 * Whether an `iptables -S` rule has only protocol, port, address and target
 * options: no `!`, no `-i`/`-o`, no state or conntrack match.
 */
function iptablesPlain(line: string): boolean {
  const tokens = line.replace(IPTABLES_COMMENT, "").trim().split(/\s+/);
  for (let i = 0; i < tokens.length; i += 2) {
    if (!PLAIN_IPTABLES.has(tokens[i])) return false;
    if (tokens[i] === "-m" && !["tcp", "udp"].includes(tokens[i + 1])) {
      return false;
    }
  }
  return true;
}

/**
 * The first deny that is evaluated before the allow at `allowIndex` and
 * covers all its traffic: its far-side address contains the allow's, and its
 * near side is unrestricted or the same.
 */
function shadowingDeny(
  denies: DenyRule[],
  allowIndex: number,
  g: GlobalArgs,
): string | null {
  const near = (r: { source?: string | null; destination?: string | null }) =>
    (g.direction === "in" ? r.destination : r.source) ?? null;
  const far = (r: { source?: string | null; destination?: string | null }) =>
    (g.direction === "in" ? r.source : r.destination) ?? null;
  for (const d of denies) {
    if (!d.plain || d.index >= allowIndex) continue;
    if (!covers(far(d), far(g))) continue;
    if (near(d) !== null && near(d) !== near(g)) continue;
    return d.line;
  }
  return null;
}

/**
 * Refuses an allow open to every address on a port a deny or reject covers:
 * on a backend that evaluates the new rule first, or once the deny is gone,
 * it opens the port to everyone.
 */
function refuseWidening(g: GlobalArgs, current: Current): void {
  if (
    g.ensure !== "present" || g.action !== "allow" || g.allowWidening ||
    !isWholeAddressSpace(remoteOf(g)) || !current.denyRules?.length
  ) {
    return;
  }
  throw new Error(
    `refusing to allow ${g.port}/${g.protocol} ${
      g.direction === "in" ? "from" : "to"
    } every address: it would override ${current.denyRules.join("; ")}. ` +
      `Set allowWidening to add it anyway`,
  );
}

/** Says so when the allow rule has no effect because a deny comes first. */
function warnShadowed(context: Context, g: GlobalArgs, current: Current) {
  if (!current.shadowedBy) return;
  context.logger.warn(
    "Firewall rule {port}/{protocol} ({action}) on {host} has no effect: {deny} is evaluated first",
    {
      port: g.port,
      protocol: g.protocol,
      action: g.action,
      host: g.nodeHost,
      deny: current.shadowedBy,
    },
  );
}

function connect(g: GlobalArgs) {
  return getConnection({
    host: g.nodeHost,
    port: g.nodePort,
    username: g.nodeUser,
    privateKeyPath: g.nodeIdentityFile,
    privateKeyContent: g.nodeIdentityContent,
    hostKeys: g.nodeHostKeys,
    hostKeyPolicy: g.nodeHostKeyPolicy,
  });
}

async function detectBackend(client: SshConn, g: GlobalArgs) {
  const so = sudoOpts(g);
  const ufw = await execSudo(
    client,
    `ufw status 2>/dev/null | head -1`,
    so,
  );
  if (ufw.exitCode === 0 && /\bStatus: active\b/.test(ufw.stdout)) {
    return "ufw";
  }

  const firewalld = await execSudo(
    client,
    `firewall-cmd --state 2>/dev/null`,
    so,
  );
  if (firewalld.exitCode === 0 && firewalld.stdout.trim() === "running") {
    return "firewalld";
  }

  const iptables = await execSudo(
    client,
    `command -v iptables 2>/dev/null`,
    so,
  );
  if (iptables.exitCode === 0) return "iptables";

  return null;
}

const NO_BACKEND = "No firewall backend found (ufw, firewalld, iptables)";

const UFW_ACTION = { allow: "ALLOW", deny: "DENY", reject: "REJECT" };
const FIREWALLD_ACTION = { allow: "accept", deny: "drop", reject: "reject" };
const IPTABLES_TARGET = { allow: "ACCEPT", deny: "DROP", reject: "REJECT" };
const PROTOCOL_NUMBER = { tcp: "6", udp: "17" };

/** ufw prints a single-host address without its prefix. */
function ufwAddress(cidr: string): string {
  return cidr.replace(cidr.includes(":") ? /\/128$/ : /\/32$/, "");
}

/**
 * Matches one line of `ufw status`, e.g. `80/tcp  ALLOW  10.0.0.0/8` or
 * `80/tcp (v6)  DENY OUT  Anywhere (v6)`, on whole tokens: the port/proto,
 * the action, the direction (`OUT`, else inbound) and the source
 * (`Anywhere` when no source is wanted). A destination shows before the port,
 * e.g. `10.0.0.5 80/tcp`: a line with one matches only when it is wanted, and a
 * ` # text` comment is compared only when one is wanted.
 */
function ufwLineMatches(line: string, g: GlobalArgs): boolean {
  const m = line.trim().match(
    /^(?:(\S+)\s+)?(\d+\/\w+)(\s+\(v6\))?\s+(ALLOW|DENY|REJECT|LIMIT)(?:\s+(IN|OUT|FWD))?\s+(\S+)/,
  );
  if (!m) return false;
  const [, destination, to, v6, action, dir, from] = m;
  // ufw lists a rule for every address as two lines, the IPv6 one marked
  // (v6): a /0 in one family names only that family's line.
  for (const address of [g.source, g.destination]) {
    const family = wholeSpaceFamily(address);
    if (family !== null && family !== (v6 ? 6 : 4)) return false;
  }
  const wanted = asListed(g.destination);
  if ((destination ?? null) !== (wanted ? ufwAddress(wanted) : null)) {
    return false;
  }
  if (to !== `${g.port}/${g.protocol}`) return false;
  if (action !== UFW_ACTION[g.action]) return false;
  if ((dir === "OUT" ? "out" : "in") !== g.direction) return false;
  const source = asListed(g.source);
  if (from !== (source ? ufwAddress(source) : "Anywhere")) return false;
  if (g.comment === undefined) return true;
  return line.trim().match(/\s#\s(.*)$/)?.[1].trim() === g.comment;
}

/** firewalld's rich rule for `g`, unquoted; addresses are regex-validated. */
function firewalldRichRule(g: GlobalArgs): string {
  const parts = ["rule"];
  const address = g.source ?? g.destination;
  if (address) {
    parts.push(`family="${address.includes(":") ? "ipv6" : "ipv4"}"`);
  }
  if (g.source) parts.push(`source address="${g.source}"`);
  if (g.destination) parts.push(`destination address="${g.destination}"`);
  parts.push(`port port="${g.port}" protocol="${g.protocol}"`);
  parts.push(FIREWALLD_ACTION[g.action]);
  return parts.join(" ");
}

function firewalldDestination(line: string): string | null {
  return line.match(/\bdestination address="([^"]*)"/)?.[1] ?? null;
}

/**
 * Matches one line of `firewall-cmd --list-rich-rules` on its quoted port,
 * protocol, source and destination values and its action keyword.
 */
function firewalldRuleMatches(line: string, g: GlobalArgs): boolean {
  const port = line.match(/\bport port="([^"]*)" protocol="([^"]*)"/);
  if (!port || port[1] !== String(g.port) || port[2] !== g.protocol) {
    return false;
  }
  const source = line.match(/\bsource address="([^"]*)"/);
  if ((source?.[1] ?? null) !== (g.source ?? null)) return false;
  // A negated or ipset destination is not an address this model can name.
  const unquoted = line.replace(/"[^"]*"/g, '""');
  if (/\bdestination\s+(?!address=)/.test(unquoted)) return false;
  if (firewalldDestination(line) !== (g.destination ?? null)) return false;
  const action = line.match(/\s(accept|drop|reject)(?:\s|$)/);
  return action?.[1] === FIREWALLD_ACTION[g.action];
}

/**
 * An address as ufw and iptables list it: a /0 network, which matches every
 * address, is stored as no address at all (`-s 0.0.0.0/0` is listed without
 * `-s`, and ufw shows `Anywhere`). Compared as written, a rule added with one
 * would never be found again and would be re-added on every run.
 */
function asListed(
  address: string | undefined,
  family?: 4 | 6,
): string | undefined {
  const whole = wholeSpaceFamily(address);
  return whole !== null && (family === undefined || whole === family)
    ? undefined
    : address;
}

/** The family of an explicit /0 network (0.0.0.0/0 is 4, ::/0 is 6), else null. */
function wholeSpaceFamily(address: string | undefined): 4 | 6 | null {
  if (address === undefined) return null;
  const net = parseNetwork(address);
  if (net === null) return null;
  const u = unmapped(net);
  return u.prefix === 0 ? u.family : null;
}

function withPrefix(cidr: string): string {
  if (cidr.includes("/")) return cidr;
  return `${cidr}/${cidr.includes(":") ? 128 : 32}`;
}

const IPTABLES_COMMENT = /\s--comment\s+(?:"((?:[^"\\]|\\.)*)"|(\S+))/;

/** The comment of one `iptables -S` rule, without its quoting. */
function iptablesComment(line: string): string | null {
  const m = line.match(IPTABLES_COMMENT);
  if (!m) return null;
  return m[1]?.replace(/\\(.)/g, "$1") ?? m[2];
}

/** Reads an option of one `iptables -S` rule; a comment is never read as one. */
function iptablesOptions(line: string) {
  const tokens = line.replace(IPTABLES_COMMENT, "").trim().split(/\s+/);
  return (name: string) => {
    const i = tokens.indexOf(name);
    return i >= 0 && i + 1 < tokens.length ? tokens[i + 1] : null;
  };
}

function iptablesDestination(line: string): string | null {
  return iptablesOptions(line)("-d");
}

/**
 * Matches one `iptables -S <chain>` rule, e.g.
 * `-A INPUT -s 10.0.0.0/8 -p tcp -m tcp --dport 80 -j ACCEPT`, on its option
 * values: protocol, destination port, source, destination and target. A
 * comment is compared only when one is wanted.
 */
function iptablesRuleMatches(line: string, g: GlobalArgs): boolean {
  if (!/^\s*-A\s/.test(line)) return false;
  if (/\s!\s+-d\s/.test(line.replace(IPTABLES_COMMENT, ""))) return false;
  const opt = iptablesOptions(line);
  const proto = opt("-p");
  if (proto !== g.protocol && proto !== PROTOCOL_NUMBER[g.protocol]) {
    return false;
  }
  if (opt("--dport") !== String(g.port)) return false;
  if (opt("-j") !== IPTABLES_TARGET[g.action]) return false;
  const source = opt("-s");
  // iptables -S lists IPv4 rules only, so only an IPv4 /0 is "no address".
  const wantedSource = asListed(g.source, 4);
  if (
    (source === null ? null : withPrefix(source)) !==
      (wantedSource ? withPrefix(wantedSource) : null)
  ) {
    return false;
  }
  const destination = opt("-d");
  const wantedDestination = asListed(g.destination, 4);
  if (
    (destination === null ? null : withPrefix(destination)) !==
      (wantedDestination ? withPrefix(wantedDestination) : null)
  ) {
    return false;
  }
  return g.comment === undefined || iptablesComment(line) === g.comment;
}

/** Rules without addresses that allow traffic are firewalld plain ports. */
function firewalldUsesPort(g: GlobalArgs): boolean {
  return !g.source && !g.destination && g.action === "allow";
}

/**
 * Finds the wanted rule in a backend's rule listing. Without one, also finds a
 * rule that is the same apart from being limited to a destination the config
 * did not name: adding the wanted rule would widen what it covers.
 */
function findRule(
  listing: string,
  g: GlobalArgs,
  matches: (line: string, g: GlobalArgs) => boolean,
  destinationOf: (line: string) => string | null,
): Pick<Current, "ruleExists" | "ruleDetails" | "narrowerRule"> {
  let narrowerRule: string | null = null;
  for (const line of listing.split("\n")) {
    if (matches(line, g)) {
      return {
        ruleExists: true,
        ruleDetails: line.trim(),
        narrowerRule: null,
      };
    }
    if (g.destination || narrowerRule !== null) continue;
    const destination = destinationOf(line);
    if (
      destination !== null &&
      matches(line, { ...g, destination, comment: undefined })
    ) {
      narrowerRule = line.trim();
    }
  }
  return { ruleExists: false, ruleDetails: null, narrowerRule };
}

async function gather(client: SshConn, g: GlobalArgs): Promise<Current> {
  const so = sudoOpts(g);
  const backend = await detectBackend(client, g);
  if (!backend) throw new Error(NO_BACKEND);

  let ruleExists = false;
  let ruleDetails: string | null = null;
  let narrowerRule: string | null = null;
  let denies: DenyRule[] = [];
  // Where the wanted rule sits in evaluation order, for shadowing.
  let ruleIndex = Infinity;

  if (backend === "ufw") {
    const result = await execChecked(client, `ufw status`, so, "ufw status");
    for (const [i, line] of result.stdout.split("\n").entries()) {
      if (ufwLineMatches(line, g)) {
        ruleExists = true;
        ruleDetails = line.trim();
        ruleIndex = i;
        break;
      }
    }
    denies = findDenies(backend, result.stdout, g);
  } else if (backend === "firewalld") {
    if (g.direction !== "in") {
      throw new Error("the firewalld backend manages inbound rules only");
    }
    if (g.comment !== undefined) {
      throw new Error("the firewalld backend has no rule comment to manage");
    }
    if (firewalldUsesPort(g)) {
      const result = await execChecked(
        client,
        `firewall-cmd --list-ports`,
        so,
        "firewall-cmd --list-ports",
      );
      const pattern = `${g.port}/${g.protocol}`;
      if (result.stdout.split(/\s+/).includes(pattern)) {
        ruleExists = true;
        ruleDetails = pattern;
      }
    }
    const rich = await execChecked(
      client,
      `firewall-cmd --list-rich-rules`,
      so,
      "firewall-cmd --list-rich-rules",
    );
    if (!firewalldUsesPort(g)) {
      ({ ruleExists, ruleDetails, narrowerRule } = findRule(
        rich.stdout,
        g,
        firewalldRuleMatches,
        firewalldDestination,
      ));
    }
    // firewalld evaluates drop and reject rich rules before accept rich
    // rules and plain ports, so any covering deny comes first.
    denies = findDenies(backend, rich.stdout, g);
    ruleIndex = 0;
  } else if (backend === "iptables") {
    const chain = g.direction === "in" ? "INPUT" : "OUTPUT";
    const result = await execChecked(
      client,
      `iptables -S ${chain}`,
      so,
      `iptables -S ${chain}`,
    );
    ({ ruleExists, ruleDetails, narrowerRule } = findRule(
      result.stdout,
      g,
      iptablesRuleMatches,
      iptablesDestination,
    ));
    if (ruleDetails !== null) {
      ruleIndex = result.stdout.split("\n").findIndex((l) =>
        l.trim() === ruleDetails
      );
    }
    denies = findDenies(backend, result.stdout, g);
  }

  const shadowedBy = g.action === "allow" && ruleExists
    ? shadowingDeny(denies, ruleIndex, g)
    : null;
  return {
    backend,
    ruleExists,
    ruleDetails,
    narrowerRule,
    denyRules: denies.map((d) => d.line),
    shadowedBy,
  };
}

function detectChanges(g: GlobalArgs, current: Current) {
  const changes: string[] = [];
  if (
    g.ensure === "present" && !current.ruleExists && g.action === "allow" &&
    !g.allowWidening && isWholeAddressSpace(remoteOf(g)) &&
    current.denyRules?.length
  ) {
    changes.push(
      `refused: an allow from every address would override ${
        current.denyRules.join("; ")
      } (set allowWidening)`,
    );
    return changes;
  }
  if (g.ensure === "present" && !current.ruleExists) {
    changes.push(
      current.narrowerRule
        ? `rule for ${g.port}/${g.protocol} exists only for one destination: ${current.narrowerRule}`
        : `add ${g.action} rule for ${g.port}/${g.protocol}`,
    );
  }
  if (g.ensure === "absent" && current.ruleExists) {
    changes.push(`remove rule for ${g.port}/${g.protocol}`);
  }
  return changes;
}

/** This run's SSH session as the host sees it, from `SSH_CONNECTION`. */
interface Session {
  client: string;
  server: string;
  port: number;
}

const SSH_PORT = 22;

async function readSession(client: SshConn): Promise<Session | null> {
  // Without sudo: sudo resets the environment, SSH_CONNECTION with it.
  const r = await exec(client, `printf '%s' "$SSH_CONNECTION"`);
  // A link-local address carries its zone (fe80::7%eth0), which is no part
  // of what a rule matches.
  const [from, , to, port] = r.stdout.trim().split(/\s+/).map((s) =>
    s.replace(/%.*$/, "")
  );
  if (
    r.exitCode !== 0 || !from || !to || !/^\d+$/.test(port ?? "") ||
    parseNetwork(from) === null || parseNetwork(to) === null
  ) {
    return null;
  }
  return { client: from, server: to, port: Number(port) };
}

/**
 * Refuses to remove an inbound tcp allow rule that admits this run's own SSH
 * session: removing it can cut the run off and lock the operator out. When the
 * session cannot be read, a rule on nodePort or on 22 is refused (behind port
 * forwarding the host's SSH port differs from nodePort). Other rules that
 * would still admit the session are not looked at.
 */
async function refuseRemovingOwnAccess(
  client: SshConn,
  g: GlobalArgs,
  current: Current,
): Promise<void> {
  if (
    g.ensure !== "absent" || g.action !== "allow" || g.direction !== "in" ||
    g.protocol !== "tcp" || g.allowRemovingOwnAccess
  ) {
    return;
  }
  const session = await readSession(client);
  // The iptables backend runs iptables only, so its IPv4 rules cannot affect
  // an IPv6 session (an IPv4-mapped one is IPv4 on the wire).
  if (current.backend === "iptables" && session) {
    const from = parseNetwork(session.client);
    if (from && unmapped(from).family === 6) return;
  }
  const admits = session
    ? g.port === session.port &&
      (!g.source || networkContains(g.source, session.client)) &&
      (!g.destination || networkContains(g.destination, session.server))
    : g.port === g.nodePort || g.port === SSH_PORT;
  if (!admits) return;
  const who = session
    ? `this run's SSH session from ${session.client} to ${session.server} port ${session.port}`
    : `SSH on port ${g.port}, and this run's own session could not be read`;
  throw new Error(
    `refusing to remove ${
      current.ruleDetails ?? "the rule"
    }: it admits ${who}, ` +
      `so removing it can cut this run off and lock the operator out. ` +
      `Set allowRemovingOwnAccess to remove it anyway`,
  );
}

/** The ufw command for `g`; `--dry-run` only reports what it would do. */
function ufwCommand(g: GlobalArgs, dryRun: boolean): string {
  const ufw = dryRun ? "ufw --dry-run" : "ufw";
  const del = g.ensure === "present" ? "" : "delete ";
  const out = g.direction === "out" ? " out" : "";
  // ufw finds no rule to delete when given a differing comment, and
  // still exits 0, so a delete never carries one.
  const comment = g.comment && g.ensure === "present"
    ? ` comment ${shellEscape(g.comment)}`
    : "";
  return g.source || g.destination
    ? `${ufw} ${del}${g.action}${out} from ${
      g.source ? shellEscape(g.source) : "any"
    } to ${
      g.destination ? shellEscape(g.destination) : "any"
    } port ${g.port} proto ${g.protocol}${comment}`
    : `${ufw} ${del}${g.action}${out} ${g.port}/${g.protocol}${comment}`;
}

/**
 * The iptables rule for `g` after its chain, in shell form and in
 * iptables-restore form (which reads double quotes, not single ones). A delete
 * needs the rule's comment even when the config does not name one, since
 * iptables -D matches the whole rule.
 */
function iptablesRule(g: GlobalArgs, current: Current) {
  let shell = `-p ${g.protocol} --dport ${g.port}`;
  let restore = shell;
  if (g.source) {
    shell += ` -s ${shellEscape(g.source)}`;
    restore += ` -s ${g.source}`;
  }
  if (g.destination) {
    shell += ` -d ${shellEscape(g.destination)}`;
    restore += ` -d ${g.destination}`;
  }
  const comment = g.comment ??
    (current.ruleDetails ? iptablesComment(current.ruleDetails) : null);
  if (comment !== null) {
    shell += ` -m comment --comment ${shellEscape(comment)}`;
    // The comment schema allows no quotes or backslashes.
    restore += ` -m comment --comment "${comment}"`;
  }
  shell += ` -j ${IPTABLES_TARGET[g.action]}`;
  restore += ` -j ${IPTABLES_TARGET[g.action]}`;
  return { shell, restore };
}

/** Exit status of a shell whose command was not found. */
const NOT_FOUND = 127;

function refuse(check: string, detail: string): never {
  throw new Error(
    `${check} rejected the rule, so nothing was changed${
      detail ? `: ${detail}` : ""
    }`,
  );
}

/**
 * Runs the backend's own check of the rule before the live change and refuses
 * when it fails. Returns what ran, or why nothing could, for the record.
 * firewalld is checked as part of its change, in `applyFirewalld`.
 */
async function preCheck(
  client: SshConn,
  g: GlobalArgs,
  current: Current,
): Promise<string> {
  const so = sudoOpts(g);
  if (current.backend === "ufw") {
    const r = await execSudo(client, ufwCommand(g, true), so);
    if (r.exitCode !== 0) {
      refuse("ufw --dry-run", r.stderr.trim() || r.stdout.trim());
    }
    return "ufw --dry-run";
  }
  if (current.backend === "iptables") {
    const chain = g.direction === "in" ? "INPUT" : "OUTPUT";
    const rule = iptablesRule(g, current);
    if (g.ensure === "absent") {
      const r = await execSudo(
        client,
        `iptables -C ${chain} ${rule.shell}`,
        so,
      );
      if (r.exitCode === 1) {
        refuse("iptables -C", "the rule to remove was not found as written");
      }
      if (r.exitCode !== 0) refuse("iptables -C", r.stderr.trim());
      return "iptables -C";
    }
    const input = ["*filter", `-A ${chain} ${rule.restore}`, "COMMIT"]
      .map(shellEscape).join(" ");
    const r = await execSudo(
      client,
      `printf '%s\\n' ${input} | iptables-restore --test --noflush`,
      so,
    );
    if (r.exitCode === NOT_FOUND) {
      return "none: iptables-restore was not found, so the rule was applied unchecked";
    }
    if (r.exitCode !== 0) {
      refuse("iptables-restore --test", r.stderr.trim());
    }
    return "iptables-restore --test";
  }
  throw new Error(`no pre-check for backend ${current.backend}`);
}

/**
 * firewalld: the permanent write is its own syntax check and leaves the
 * running rules alone; `--check-config` then checks the whole permanent
 * configuration before `--reload` makes it live.
 *
 * The permanent config is queried first, because `gather` reads only the
 * running rules: a rule already saved but never reloaded needs no write, only
 * the reload. When the check fails, only a write this run made is undone, so a
 * rule that was there before is never removed (or added) by the undo, and
 * nothing is reloaded. Whether this firewalld has `--check-config` at all is
 * read from `--help`, never guessed from a failure's text.
 */
async function applyFirewalld(client: SshConn, g: GlobalArgs): Promise<string> {
  const so = sudoOpts(g);
  const rule = firewalldUsesPort(g)
    ? { kind: "port", value: `${g.port}/${g.protocol}` }
    : { kind: "rich-rule", value: shellEscape(firewalldRichRule(g)) };
  const op = (verb: "add" | "remove" | "query") =>
    `firewall-cmd --permanent --${verb}-${rule.kind}=${rule.value}`;
  const add = g.ensure === "present";

  // Exit 0: the rule is in the permanent config; 1: it is not.
  const query = await execSudo(client, op("query"), so);
  if (query.exitCode !== 0 && query.exitCode !== 1) {
    refuse(
      "firewall-cmd --permanent --query",
      query.stderr.trim() || query.stdout.trim() || `exit ${query.exitCode}`,
    );
  }
  // Read before any change: a probe that fails says nothing about the option,
  // so it refuses rather than dropping the check.
  const help = await execSudo(client, `firewall-cmd --help`, so);
  const usage = `${help.stdout}\n${help.stderr}`;
  if (help.exitCode !== 0 || usage.trim() === "") {
    throw new Error(
      `firewall-cmd --help failed (exit ${help.exitCode}), so whether this ` +
        `firewalld has --check-config is unknown; nothing was changed`,
    );
  }
  const hasCheckConfig = usage.includes("--check-config");

  const wrote = (query.exitCode === 0) !== add;
  if (wrote) {
    const write = await execSudo(client, op(add ? "add" : "remove"), so);
    if (write.exitCode !== 0) {
      refuse(
        "firewall-cmd --permanent",
        write.stderr.trim() || write.stdout.trim(),
      );
    }
  }

  const step = wrote
    ? "firewall-cmd --permanent"
    : "the permanent config already matched, so no write";
  if (!hasCheckConfig) {
    await execChecked(
      client,
      `firewall-cmd --reload`,
      so,
      "firewall-cmd --reload",
    );
    return `${step}; this firewalld has no --check-config`;
  }
  const check = await execSudo(client, `firewall-cmd --check-config`, so);
  if (check.exitCode !== 0) {
    const detail = check.stderr.trim() || check.stdout.trim();
    let outcome =
      "the permanent config was not changed and nothing was reloaded";
    if (wrote) {
      const undo = await execSudo(client, op(add ? "remove" : "add"), so);
      outcome = undo.exitCode === 0
        ? "the permanent change was undone and nothing was reloaded"
        : `undoing the permanent change also failed (${
          undo.stderr.trim() || `exit ${undo.exitCode}`
        }), so the permanent configuration needs repair; nothing was reloaded`;
    }
    throw new Error(
      `firewall-cmd --check-config failed${
        detail ? `: ${detail}` : ""
      }; ${outcome}`,
    );
  }
  await execChecked(
    client,
    `firewall-cmd --reload`,
    so,
    "firewall-cmd --reload",
  );
  return `${step}, then --check-config`;
}

function emptyCurrent(): Current {
  return {
    backend: null,
    ruleExists: false,
    ruleDetails: null,
    narrowerRule: null,
    denyRules: [],
    shadowedBy: null,
  };
}

/**
 * Manages a single port rule on the node's active firewall backend (ufw,
 * firewalld or iptables) over SSH. `check` reports drift; `apply` adds or
 * removes the rule.
 */
export const model = {
  type: "@swamp/cfgmgmt/firewall",
  version: "2026.11.16.1",
  upgrades: [
    {
      toVersion: "2026.11.01.1",
      description:
        "Add optional destination and comment arguments; existing attributes are unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.15.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.15.2",
      description:
        "Add allowRemovingOwnAccess (default false); existing attributes are unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.15.3",
      description:
        "No schema changes; firewalld undoes only its own write, and iptables does not guard IPv6 sessions",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.15.4",
      description:
        "Add optional nodeHostKeys and allowWidening (default false); an allow from every address on a port a deny or reject covers is now refused unless allowWidening is set; state reports denyRules and shadowedBy; a /0 rule on ufw or iptables is found again instead of re-added",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.16.1",
      description:
        "Add optional nodeIdentityContent (SSH key from a vault) and nodeHostKeyPolicy; existing attributes are unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
  ],
  globalArguments: GlobalArgsSchema,
  inputsSchema: z.object({
    nodeHost: z.string().optional().describe(
      "Hostname or IP of the remote node",
    ),
    nodeUser: z.string().optional().describe("SSH username"),
    nodePort: z.number().optional().describe("SSH port"),
    nodeIdentityFile: z.string().optional().describe("Path to SSH private key"),
    nodeIdentityContent: nodeIdentityContentInput,
    nodeHostKeys: nodeHostKeysInput,
    nodeHostKeyPolicy: nodeHostKeyPolicyInput,
    become: z.boolean().optional().describe("Enable sudo privilege escalation"),
    becomeUser: z.string().optional().describe("User to become via sudo"),
    becomePassword: z.string().optional().meta({ sensitive: true }).describe(
      "Password for sudo -S",
    ),
  }),
  resources: {
    state: {
      description: "Result of check or apply operation",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    check: {
      description: "Check if firewall rule matches desired state (dry-run)",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: Context) => {
        const g = context.globalArgs;
        context.logger.info(
          "Checking firewall rule {port}/{protocol} ({action}) on {host}",
          {
            port: g.port,
            protocol: g.protocol,
            action: g.action,
            host: g.nodeHost,
          },
        );
        try {
          validateAddresses(g);
          const client = await connect(g);
          const current = await gather(client, g);
          warnShadowed(context, g, current);
          const changes = detectChanges(g, current);
          const status = changes.length === 0
            ? "compliant" as const
            : "non_compliant" as const;
          const handle = await context.writeResource("state", g.nodeHost, {
            port: g.port,
            protocol: g.protocol,
            action: g.action,
            ensure: g.ensure,
            status,
            current,
            changes,
            error: null,
            timestamp: new Date().toISOString(),
          });
          context.logger.info(
            "Firewall rule {port}/{protocol} ({action}) on {host} is {status}",
            {
              port: g.port,
              protocol: g.protocol,
              action: g.action,
              host: g.nodeHost,
              status,
            },
          );
          return { dataHandles: [handle] };
        } catch (err) {
          context.logger.error(
            "Check firewall rule {port}/{protocol} ({action}) failed on {host}: {error}",
            {
              port: g.port,
              protocol: g.protocol,
              action: g.action,
              host: g.nodeHost,
              error: errorMessage(err),
            },
          );
          await context.writeResource("state", g.nodeHost, {
            port: g.port,
            protocol: g.protocol,
            action: g.action,
            ensure: g.ensure,
            status: "failed",
            current: emptyCurrent(),
            changes: [],
            error: errorMessage(err),
            timestamp: new Date().toISOString(),
          });
          throw err;
        }
      },
    },
    apply: {
      description: "Add or remove a firewall rule",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: Context) => {
        const g = context.globalArgs;
        context.logger.info(
          "Applying firewall rule {port}/{protocol} ({action}) on {host}",
          {
            port: g.port,
            protocol: g.protocol,
            action: g.action,
            host: g.nodeHost,
          },
        );
        try {
          validateAddresses(g);
          const client = await connect(g);
          const current = await gather(client, g);
          const changes = detectChanges(g, current);

          if (changes.length === 0) {
            warnShadowed(context, g, current);
            const handle = await context.writeResource("state", g.nodeHost, {
              port: g.port,
              protocol: g.protocol,
              action: g.action,
              ensure: g.ensure,
              status: "compliant",
              current,
              changes: [],
              error: null,
              timestamp: new Date().toISOString(),
            });
            context.logger.info(
              "Firewall rule {port}/{protocol} ({action}) on {host} is {status}",
              {
                port: g.port,
                protocol: g.protocol,
                action: g.action,
                host: g.nodeHost,
                status: "compliant",
              },
            );
            return { dataHandles: [handle] };
          }

          refuseWidening(g, current);

          if (g.ensure === "present" && current.narrowerRule) {
            throw new Error(
              `refusing to add a rule broader than an existing one (${current.narrowerRule}): set destination to manage that rule, or remove it first`,
            );
          }

          await refuseRemovingOwnAccess(client, g, current);

          const so = sudoOpts(g);
          let checked: string;
          if (current.backend === "firewalld") {
            checked = await applyFirewalld(client, g);
          } else if (current.backend === "ufw") {
            checked = await preCheck(client, g, current);
            await execChecked(client, ufwCommand(g, false), so, "ufw");
          } else if (current.backend === "iptables") {
            checked = await preCheck(client, g, current);
            const chain = g.direction === "in" ? "INPUT" : "OUTPUT";
            const flag = g.ensure === "present" ? "-A" : "-D";
            await execChecked(
              client,
              `iptables ${flag} ${chain} ${iptablesRule(g, current).shell}`,
              so,
              "iptables",
            );
          } else {
            throw new Error(`unknown firewall backend ${current.backend}`);
          }

          const updated = await gather(client, g);
          warnShadowed(context, g, updated);
          const handle = await context.writeResource("state", g.nodeHost, {
            port: g.port,
            protocol: g.protocol,
            action: g.action,
            ensure: g.ensure,
            status: "applied",
            current: updated,
            changes,
            preCheck: checked,
            error: null,
            timestamp: new Date().toISOString(),
          });
          context.logger.info(
            "Firewall rule {port}/{protocol} ({action}) on {host} is {status}",
            {
              port: g.port,
              protocol: g.protocol,
              action: g.action,
              host: g.nodeHost,
              status: "applied",
            },
          );
          return { dataHandles: [handle] };
        } catch (err) {
          context.logger.error(
            "Apply firewall rule {port}/{protocol} ({action}) failed on {host}: {error}",
            {
              port: g.port,
              protocol: g.protocol,
              action: g.action,
              host: g.nodeHost,
              error: errorMessage(err),
            },
          );
          await context.writeResource("state", g.nodeHost, {
            port: g.port,
            protocol: g.protocol,
            action: g.action,
            ensure: g.ensure,
            status: "failed",
            current: emptyCurrent(),
            changes: [],
            error: errorMessage(err),
            timestamp: new Date().toISOString(),
          });
          throw err;
        }
      },
    },
  },
  reports: [],
};
