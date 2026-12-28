// A stateful stand-in for POST https://exe.dev/exec, for tests. It parses the
// command line with a shell-style lexer, as the server does, so a quoting
// mistake in the client shows up as a wrong or refused command.
//
// Run it by itself to drive the generated package with the swamp CLI:
//   deno run --allow-net exe-dev/fakeServer.ts 8787

const GIB = 1024 ** 3;

/** Splits a command line into words the way a POSIX shell does. */
export function lex(line: string): string[] {
  const words: string[] = [];
  let word: string | null = null;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === "'") {
      const end = line.indexOf("'", i + 1);
      if (end === -1) throw new Error("unbalanced quotes");
      word = (word ?? "") + line.slice(i + 1, end);
      i = end;
    } else if (ch === '"') {
      word ??= "";
      for (i++; line[i] !== '"'; i++) {
        if (i >= line.length) throw new Error("unbalanced quotes");
        if (line[i] === "\\" && /["\\$`]/.test(line[i + 1] ?? "")) i++;
        word += line[i];
      }
    } else if (ch === "\\") {
      word = (word ?? "") + (line[++i] ?? "");
    } else if (/\s/.test(ch)) {
      if (word !== null) words.push(word);
      word = null;
    } else if (/[;&|<>`$()]/.test(ch)) {
      throw new Error(`unquoted ${ch}`);
    } else {
      word = (word ?? "") + ch;
    }
  }
  if (word !== null) words.push(word);
  return words;
}

interface FakeVm {
  vm_name: string;
  status: string;
  tags: string[];
  comment: string;
  egress: string;
  cpus: number;
  memory: number;
  disk: number;
  /** Flags `new` was given */
  created: Record<string, string[]>;
  port: number;
  public: boolean;
  users: Map<string, "web" | "root">;
  links: string[];
  teamWeb: boolean;
  teamSsh: boolean;
  teamShelley: boolean;
  email: boolean;
}

interface FakeIntegration {
  type: string;
  flags: Record<string, string[]>;
  comment: string;
  /** Target to the time access lapses, or "" */
  attachments: Map<string, string>;
}

interface FakeKey {
  name: string;
  public_key: string;
  fingerprint: string;
  added_at: string;
  current: boolean;
  api_key_source?: string;
  api_key_hint?: string;
}

export interface FakeDomain {
  vm_name: string;
  domain: string;
  wildcard: boolean;
}

/** A backup, restore or vacuum */
export type FakeJob = Record<string, unknown>;

export interface FakeExeDev {
  url: string;
  domains: FakeDomain[];
  /** CNAME records of the world outside: name to value */
  dns: Map<string, string>;
  backups: FakeJob[];
  /** Restores by VM name, and vacuums by ID */
  jobs: Map<string, FakeJob>;
  /** How many looks at a job it takes to end, and how it ends */
  job: { looks: number; ends: FakeJob };
  token: string;
  vms: Map<string, FakeVm>;
  integrations: Map<string, FakeIntegration>;
  /** SSH keys and API keys; exe.dev lets two share a name */
  keys: FakeKey[];
  /** Every command line received, in order */
  lines: string[];
  /**
   * Called before a command runs. A Response answers in its place; "drop"
   * runs the command but answers 504, as when its response is lost.
   */
  intercept?: (
    words: string[],
    line: string,
  ) => Response | "drop" | undefined;
  /** Runs a command on a VM */
  shell: (vm: string, command: string) => {
    stdout?: string | Uint8Array;
    stderr?: string | Uint8Array;
    exit: number;
  };
  close: () => Promise<void>;
}

class CommandError extends Error {}

const SUBCOMMANDS = [
  "share",
  "shelley",
  "integrations",
  "ssh-key",
  "domain",
  "backup",
];

/** Commands that answer 200 with an empty body. */
const EMPTY = Symbol("empty");

const sizeOf = (text: string) => parseInt(text, 10) * GIB;

export function startFakeExeDev(
  options: { port?: number; token?: string } = {},
): FakeExeDev {
  const vms = new Map<string, FakeVm>();
  const token = options.token ?? "exe1.TESTTOKEN";
  let linkCount = 0;
  const integrations = new Map<string, FakeIntegration>();
  const keys: FakeKey[] = [];
  let keyCount = 0;

  const domains: FakeDomain[] = [];
  const dns = new Map<string, string>();
  const backups: FakeJob[] = [];
  const jobs = new Map<string, FakeJob>();
  let jobCount = 0;
  /** What a job shows now; it ends once looked at often enough */
  const look = (job: FakeJob) => {
    if (job.state === "started") job.state = "running";
    job.looks = Number(job.looks ?? 0) + 1;
    if (job.state === "running" && Number(job.looks) >= fake.job.looks) {
      Object.assign(job, { state: "done", ...fake.job.ends });
    }
    const { looks: _looks, vacuumed: _vacuumed, ...shown } = job;
    return shown;
  };

  const addKey = (
    key: Omit<FakeKey, "fingerprint" | "added_at" | "current">,
  ) => {
    const added = {
      ...key,
      fingerprint: `SHA256:print/${++keyCount}+x`,
      added_at: "2026-12-27T00:00:00Z",
      current: false,
    };
    keys.push(added);
    return added;
  };
  const needKey = (ref: string): FakeKey => {
    const found = keys.filter((k) => k.name === ref || k.fingerprint === ref);
    if (found.length > 1) throw new CommandError(`several keys match "${ref}"`);
    if (!found[0]) {
      throw new CommandError(`no matching SSH key found for "${ref}"`);
    }
    return found[0];
  };
  const needIntegration = (name: string): FakeIntegration => {
    const found = integrations.get(name);
    if (!found) throw new CommandError(`integration "${name}" not found`);
    return found;
  };
  const integrationRecord = (name: string) => {
    const { type, flags, comment, attachments } = needIntegration(name);
    const full = flags.target?.[0] ?? "";
    const [, user, password] = full.match(/\/\/([^/@:]*)(:[^/@]*)?@/) ?? [];
    const shown = password ? full.replace(`${password}@`, ":***@") : full;
    return {
      name,
      type,
      // Like the real service: the login is left out of target, but the other
      // fields repeat the user name, and only the password is masked.
      target: full.replace(/\/\/[^/@]*@/, "//"),
      ...(user === undefined ? {} : {
        authDisplay: shown,
        basicAuthDisplay: shown,
        basicAuthUsername: user,
      }),
      config: { target: shown },
      config_summary: `target=${shown}`,
      authHeaders: (flags.header ?? []).map((h) => `${h.split(":")[0]}:***`),
      attachments: [...attachments].map(([a, end]) => end ? `${a}@${end}` : a),
      isTeam: false,
      comment,
    };
  };
  const checkAttachment = (spec: string) => {
    if (spec.startsWith("vm:") && !vms.has(spec.slice(3))) {
      throw new CommandError(`vm "${spec.slice(3)}" not found`);
    }
  };

  const need = (name: string | undefined): FakeVm => {
    const vm = vms.get(name ?? "");
    if (!vm) throw new CommandError(`VM "${name}" not found`);
    return vm;
  };
  /** Newer commands word it this way. */
  const needLower = (name: string | undefined): FakeVm => {
    if (!vms.has(name ?? "")) throw new CommandError(`vm "${name}" not found`);
    return need(name);
  };
  const needBackupIntegration = (name: string | undefined) => {
    if (!integrations.has(name ?? "")) {
      throw new CommandError(
        `--integration: you have no integration named "${name}"`,
      );
    }
  };
  const linksOf = (vm: FakeVm) =>
    vm.links.map((token) => ({
      token,
      url: `https://${vm.vm_name}.exe.xyz?share=${token}`,
    }));
  const checkComment = (text: string) => {
    if (/[<>&"'`]/.test(text)) {
      throw new CommandError("comment must not contain HTML metacharacters");
    }
    return text;
  };
  const record = (vm: FakeVm, long: boolean) => ({
    vm_name: vm.vm_name,
    ssh_dest: `${vm.vm_name}.exe.xyz`,
    https_url: `https://${vm.vm_name}.exe.xyz`,
    status: vm.status,
    region: "lon",
    region_display: "London, UK",
    ...(vm.tags.length ? { tags: vm.tags } : {}),
    ...(vm.comment ? { comment: vm.comment } : {}),
    created_at: "2026-12-27T00:00:00Z",
    egress_policy: vm.egress,
    ...(long
      ? {
        allocated_cpus: vm.cpus,
        memory_capacity_bytes: vm.memory,
        disk_capacity_bytes: vm.disk,
        // Not in the SDK's types; seen on the real service.
        share_link_count: vm.links.length,
        share_links: linksOf(vm),
        sharing: { public_proxy: vm.public, share_links: linksOf(vm) },
      }
      : {}),
  });
  const shareRecord = (vm: FakeVm) => ({
    vm_name: vm.vm_name,
    status: vm.public ? "public" : "private",
    port: vm.port,
    url: `https://${vm.vm_name}.exe.xyz`,
    users: [...vm.users].map(([email, share_level]) => ({
      email,
      status: "active",
      invited_at: "",
      share_level,
    })),
    links: vm.links.map((token) => ({
      token,
      created_at: "",
      use_count: 0,
      last_used_at: null,
    })),
    teams: vm.teamWeb ? [{ team_id: "t1", team_name: "acme" }] : [],
    team_access: vm.teamSsh && vm.teamShelley,
    team_ssh: vm.teamSsh,
    team_shelley: vm.teamShelley,
  });

  function runCommand(words: string[]): unknown {
    const path = SUBCOMMANDS.includes(words[0])
      ? words.splice(0, 2).join(" ")
      : words.shift()!;
    const flags: Record<string, string[]> = {};
    const args: string[] = [];
    let literal = false;
    for (const word of words) {
      if (!literal && word === "--") literal = true;
      else if (!literal && word.startsWith("-")) {
        const [name, ...rest] = word.replace(/^--?/, "").split("=");
        (flags[name] ??= []).push(rest.length ? rest.join("=") : "true");
      } else args.push(word);
    }
    const one = (name: string) => flags[name]?.[0];
    switch (path) {
      case "ls": {
        const pattern = args[0] && new RegExp(
          `^${args[0].replaceAll("*", ".*")}$`,
        );
        return {
          vms: [...vms.values()]
            .filter((vm) => !pattern || pattern.test(vm.vm_name))
            .map((vm) => record(vm, !!flags.l)),
        };
      }
      case "new": {
        const name = one("name") ?? "auto-name";
        if (vms.has(name)) throw new CommandError(`name ${name} is taken`);
        const vm: FakeVm = {
          vm_name: name,
          status: "running",
          tags: flags.tag ?? [],
          comment: checkComment(one("comment") ?? ""),
          egress: one("egress") ?? "all",
          cpus: Number(one("cpu") ?? 2),
          memory: sizeOf(one("memory") ?? "4"),
          disk: sizeOf(one("disk") ?? "20"),
          created: flags,
          port: 8000,
          public: false,
          users: new Map(),
          links: [],
          teamWeb: false,
          teamSsh: false,
          teamShelley: false,
          email: false,
        };
        vms.set(name, vm);
        return { ...record(vm, false), ssh_port: 22, proxy_port: 8000 };
      }
      case "cp": {
        const source = need(args[0]);
        const copy: FakeVm = {
          ...source,
          vm_name: args[1],
          tags: one("copy-tags") === "false" ? [] : [...source.tags],
          egress: one("egress") ?? source.egress,
          created: flags,
          users: new Map(),
          links: [],
        };
        vms.set(copy.vm_name, copy);
        return { name: copy.vm_name, state: "starting", source: args[0] };
      }
      case "rm": {
        const deleted = args.filter((name) => vms.delete(name));
        const missing = args.filter((name) => !deleted.includes(name));
        return { deleted, failed: missing, not_found: missing };
      }
      case "resize": {
        const vm = need(args[0]);
        const old = { ...vm };
        if (one("cpu")) vm.cpus = Number(one("cpu"));
        if (one("memory")) vm.memory = sizeOf(one("memory")!);
        if (one("disk")) vm.disk = sizeOf(one("disk")!);
        return {
          vm_name: vm.vm_name,
          restart_required: old.memory !== vm.memory || old.disk !== vm.disk,
        };
      }
      case "egress": {
        const vm = need(args[0]);
        if (args[1]) vm.egress = args[1];
        return { vm_name: vm.vm_name, egress_policy: vm.egress };
      }
      case "comment": {
        const vm = need(args[0]);
        vm.comment = checkComment(args.slice(1).join(" "));
        return { vm_name: vm.vm_name, comment: vm.comment };
      }
      case "tag": {
        const vm = need(args[0]);
        const names = args.slice(1);
        vm.tags = flags.d
          ? vm.tags.filter((t) => !names.includes(t))
          : [...new Set([...vm.tags, ...names])];
        return { vm_name: vm.vm_name, tags: vm.tags };
      }
      case "pause":
      case "resume":
      case "restart": {
        const vm = need(args[0]);
        vm.status = path === "pause" ? "paused" : "running";
        return {
          vm_name: vm.vm_name,
          status: path === "restart" ? "restarted" : vm.status,
          ...(path === "resume" ? { cold_booted: "true" } : {}),
        };
      }
      case "rename": {
        const vm = need(args[0]);
        vms.delete(args[0]);
        vm.vm_name = args[1];
        vms.set(args[1], vm);
        return { status: "renamed", old_name: args[0], new_name: args[1] };
      }
      case "stat":
        return {
          name: need(args[0]).vm_name,
          status: "running",
          range: one("range") ?? "24h",
          points: null,
        };
      case "shelley install":
        return { vm_name: need(args[0]).vm_name, status: "installed" };
      case "share show":
        return shareRecord(need(args[0]));
      case "share port":
        need(args[0]).port = Number(args[1]);
        return { vm_name: args[0], port: Number(args[1]), status: "updated" };
      case "share set-public":
      case "share set-private":
        need(args[0]).public = path === "share set-public";
        return { vm_name: args[0], status: "updated" };
      case "share add": {
        const vm = need(args[0]);
        if (args[1] === "team") {
          if (flags.root) vm.teamSsh = vm.teamShelley = true;
          else vm.teamWeb = true;
        } else vm.users.set(args[1], flags.root ? "root" : "web");
        return { status: "success", vm_name: vm.vm_name };
      }
      case "share remove": {
        const vm = need(args[0]);
        if (args[1] === "team") {
          if (flags.root) vm.teamSsh = vm.teamShelley = false;
          else vm.teamWeb = false;
        } else if (flags.root) vm.users.set(args[1], "web");
        else if (!vm.users.delete(args[1])) {
          throw new CommandError(`not shared with ${args[1]}`);
        }
        return { status: "success", vm_name: vm.vm_name };
      }
      case "share add-link": {
        const vm = need(args[0]);
        const link = `LINKTOKEN${++linkCount}`;
        vm.links.push(link);
        return {
          status: "success",
          vm_name: vm.vm_name,
          token: link,
          url: `https://${vm.vm_name}.exe.xyz/?share=${link}`,
        };
      }
      case "share remove-link": {
        const vm = need(args[0]);
        if (!vm.links.includes(args[1])) {
          throw new CommandError(`no share link ${args[1]}`);
        }
        vm.links = vm.links.filter((l) => l !== args[1]);
        return { status: "success", vm_name: vm.vm_name, message: "removed" };
      }
      case "integrations list":
        return [...integrations.keys()].map(integrationRecord);
      case "integrations show":
        return integrationRecord(args[0]);
      case "integrations add": {
        const name = one("name")!;
        if (integrations.has(name)) {
          throw new CommandError(`name "${name}" is already in use`);
        }
        (flags.attach ?? []).forEach(checkAttachment);
        const attachments = new Map((flags.attach ?? []).map((a) => [a, ""]));
        integrations.set(name, {
          type: args[0],
          flags,
          comment: one("comment") ?? "",
          attachments,
        });
        return { name, type: args[0], team: false, attachments: [] };
      }
      case "integrations edit": {
        const integration = needIntegration(args[0]);
        Object.assign(integration.flags, flags);
        integration.comment = one("comment") ?? integration.comment;
        return EMPTY;
      }
      case "integrations attach": {
        const { attachments } = needIntegration(args[0]);
        const until = one("until") ?? (flags.for ? "2026-12-27T02:00:00Z" : "");
        checkAttachment(args[1]);
        if (attachments.get(args[1]) === "" && !until) {
          throw new CommandError(
            `${args[0]} is already attached via ${args[1]}`,
          );
        }
        attachments.set(args[1], until);
        return EMPTY;
      }
      case "integrations detach":
        if (!needIntegration(args[0]).attachments.delete(args[1])) {
          throw new CommandError(`${args[0]} is not attached via ${args[1]}`);
        }
        return EMPTY;
      case "integrations rename": {
        const integration = needIntegration(args[0]);
        integrations.delete(args[0]);
        integrations.set(args[1], integration);
        return EMPTY;
      }
      case "integrations remove":
        needIntegration(args[0]);
        integrations.delete(args[0]);
        return EMPTY;
      case "ssh-key list":
        return { ssh_keys: keys };
      case "ssh-key add": {
        const [kind, body, ...comment] = args[0].split(" ");
        const public_key = `${kind} ${body}`;
        if (keys.some((k) => k.public_key === public_key)) {
          throw new CommandError(
            "this SSH key is already associated with your account",
          );
        }
        addKey({ name: comment.join("-") || "key", public_key });
        return {
          status: "added",
          public_key,
          permissions: { cmds: ["ls"], tag: one("tag") },
        };
      }
      case "ssh-key generate-api-key": {
        const label = one("label")!;
        if (keys.some((k) => k.name === label)) {
          throw new CommandError(`a key named "${label}" already exists`);
        }
        const { fingerprint } = addKey({
          name: label,
          public_key: `ssh-ed25519 GENERATED${keyCount}`,
          api_key_source: "api-key",
          api_key_hint: "ABCD",
        });
        return {
          label,
          fingerprint,
          namespace: "v0@exe.dev",
          token: "exe1.NEWKEYTOKEN",
        };
      }
      case "ssh-key rename": {
        const key = needKey(args[0]);
        key.name = args[1];
        return { status: "renamed", old_name: args[0], new_name: args[1] };
      }
      case "ssh-key remove": {
        const key = needKey(args[0]);
        keys.splice(keys.indexOf(key), 1);
        return { status: "deleted", name: key.name };
      }
      case "domain ls": {
        if (flags.a) {
          return {
            domains: domains.map(({ vm_name, domain }) => ({
              vm_name,
              domain,
              pattern: domain.startsWith("*."),
            })),
          };
        }
        const { vm_name } = needLower(args[0]);
        return {
          vm_name,
          domains: domains.filter((d) => d.vm_name === vm_name)
            .map(({ domain, wildcard }) => ({
              domain,
              wildcard,
              pattern: domain.startsWith("*."),
            })),
        };
      }
      case "domain add": {
        const { vm_name } = needLower(args[0]);
        const domain = args[1];
        const refusal = { domain, vm_name };
        const taken = domains.find((d) => d.domain === domain);
        if (taken) {
          throw new CommandError(
            `domain "${domain}" is already registered on your VM ` +
              `${taken.vm_name}. Remove it first with: domain rm ` +
              `${taken.vm_name} ${domain}`,
          );
        }
        const expected = `${vm_name}.exe.xyz`;
        if (dns.get(domain) !== expected) {
          const error = `DNS for ${domain} does not point to ${expected}`;
          return { ...refusal, error, expected };
        }
        const base = domain.replace(/^[^.]+\./, "");
        const delegation_name = `_acme-challenge.${base}`;
        const delegation_target = `${base}.acme.exe.xyz`;
        if (
          (flags.wildcard || domain.startsWith("*.")) &&
          dns.get(delegation_name) !== delegation_target
        ) {
          const error = `ACME challenge delegation for *.${base} is not set up`;
          return { ...refusal, error, delegation_name, delegation_target };
        }
        domains.push({ vm_name, domain, wildcard: !!flags.wildcard });
        return {
          ...refusal,
          wildcard: !!flags.wildcard,
          ...(flags.wildcard ? { wildcard_base: base } : {}),
        };
      }
      case "domain rm": {
        const { vm_name } = needLower(args[0]);
        const at = domains.findIndex((d) =>
          d.vm_name === vm_name && d.domain === args[1]
        );
        if (at === -1) {
          throw new CommandError(
            `domain "${args[1]}" not found on ${vm_name}`,
          );
        }
        domains.splice(at, 1);
        return { vm_name, domain: args[1], removed: true };
      }
      case "backup list":
        return {
          backups: backups.filter((b) => flags.all || !b.vacuumed)
            .map(({ looks: _l, vacuumed: _v, ...shown }) => shown),
        };
      case "backup new": {
        const { vm_name } = needLower(args[0]);
        needBackupIntegration(one("integration"));
        if (
          backups.some((b) => b.vm_name === vm_name && b.state === "running")
        ) {
          throw new CommandError(
            `a backup of "${vm_name}" is already running`,
          );
        }
        const count = ++jobCount;
        const backup: FakeJob = {
          backup_id: `bk_${count}`,
          name: `${vm_name}-20261228-10${10 + count}`,
          vm_name,
          location: `s3://${one("bucket")}`,
          endpoint: "https://s3.example.com",
          region: "auto",
          state: "started",
          started_at: `2026-12-28T10:${10 + count}:00Z`,
          disk_bytes: 0,
        };
        backups.unshift(backup);
        const { ...shown } = backup;
        backup.state = "running";
        return shown;
      }
      case "backup status": {
        const job = jobs.get(args[0]) ??
          backups.find((b) => b.name === args[0] || b.backup_id === args[0]);
        if (!job) {
          throw new CommandError(
            `no backup, restore, or vacuum "${args[0]}"`,
          );
        }
        return look(job);
      }
      case "backup restore": {
        const backup = backups.find((b) => b.name === args[0]);
        if (!backup) throw new CommandError(`backup "${args[0]}" not found`);
        if (vms.has(args[1])) {
          throw new CommandError(`name "${args[1]}" is not available`);
        }
        vms.set(args[1], { ...need(String(backup.vm_name)), vm_name: args[1] });
        const job: FakeJob = {
          restore_id: `br_${++jobCount}`,
          backup: args[0],
          backup_id: backup.backup_id,
          vm_name: args[1],
          state: "running",
          started_at: "2026-12-28T11:00:00Z",
        };
        jobs.set(args[1], job);
        return { ...job };
      }
      case "backup vacuum": {
        needBackupIntegration(one("integration"));
        // Every backup but each VM's newest counts as old here.
        const seen = new Set<unknown>();
        for (const backup of backups) {
          if (seen.has(backup.vm_name) && !flags["dry-run"]) {
            backup.vacuumed = true;
          }
          seen.add(backup.vm_name);
        }
        const id = `bv_${++jobCount}`;
        const job: FakeJob = {
          vacuum_id: id,
          location: `s3://${one("bucket")}`,
          keep_days: Number(one("keep-days")),
          dry_run: !!flags["dry-run"],
          state: "running",
          backups_deleted: 0,
        };
        jobs.set(id, job);
        return { ...job };
      }
      case "share receive-email": {
        const vm = need(args[0]);
        if (args[1]) vm.email = args[1] === "on";
        return {
          vm_name: vm.vm_name,
          email_enabled: vm.email,
          reply_policy: one("reply-policy") ?? "owner",
        };
      }
    }
    throw new CommandError(`unknown command: ${path}`);
  }

  const fake: FakeExeDev = {
    url: "",
    token,
    vms,
    integrations,
    keys,
    domains,
    dns,
    backups,
    jobs,
    job: { looks: 2, ends: {} },
    lines: [],
    shell: (_vm, command) => ({ stdout: `ran: ${command}\n`, exit: 0 }),
    close: () => server.shutdown(),
  };
  const fail = (status: number, error: string) =>
    Response.json({ error, trace_id: "trace1" }, { status });

  const server = Deno.serve(
    { port: options.port ?? 0, hostname: "127.0.0.1", onListen: () => {} },
    async (req) => {
      const line = await req.text();
      if (new URL(req.url).pathname !== "/exec") return fail(404, "not found");
      if (req.headers.get("Authorization") !== `Bearer ${token}`) {
        return fail(401, "invalid token");
      }
      fake.lines.push(line);
      let words: string[];
      try {
        words = lex(line);
      } catch (error) {
        return fail(400, (error as Error).message);
      }
      const answer = fake.intercept?.(words, line);
      if (answer instanceof Response) return answer;
      try {
        if (words[0] === "ssh") {
          const args = words.slice(1).filter((w) => w !== "--");
          need(args[0]);
          const { stdout, stderr, exit } = fake.shell(args[0], args[1]);
          const b64 = (s: string | Uint8Array) => {
            const bytes = typeof s === "string"
              ? new TextEncoder().encode(s)
              : s;
            let text = "";
            for (const byte of bytes) text += String.fromCharCode(byte);
            return btoa(text);
          };
          const frames = [
            ...(stdout ? [{ stdout: b64(stdout) }] : []),
            ...(stderr ? [{ stderr: b64(stderr) }] : []),
            { exit_code: exit },
          ].map((f) => JSON.stringify(f));
          return new Response(frames.join("\n\n") + "\n", {
            headers: { "Content-Type": "application/x-ndjson" },
          });
        }
        const result = runCommand(words);
        return answer === "drop"
          ? fail(504, "timed out")
          : result === EMPTY
          ? new Response("")
          : Response.json(result);
      } catch (error) {
        if (!(error instanceof CommandError)) throw error;
        return fail(422, error.message);
      }
    },
  );
  fake.url = `http://127.0.0.1:${(server.addr as Deno.NetAddr).port}`;
  return fake;
}

if (import.meta.main) {
  const fake = startFakeExeDev({ port: Number(Deno.args[0] ?? 8787) });
  console.log(`fake exe.dev at ${fake.url}, token ${fake.token}`);
}
