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
import { assertCreatableName, ListedNameSchema } from "./_lib/names.ts";
import { errorMessage, type ModelContext } from "./_lib/context.ts";
import { execSudo, getConnection, shellEscape } from "./_lib/ssh.ts";
import { execChecked, getentProbe, statProbe } from "./_lib/checks.ts";
import type { SshConn } from "./_lib/ssh.ts";

/** Highest usable id: uid_t is 32 bits and (uid_t)-1 means "no id". */
const MAX_SUBID = 4294967294;

const SubIdRangeSchema = z.object({
  start: z.number().int().min(0).describe("First subordinate id"),
  count: z.number().int().min(1).describe("Number of ids in the range"),
}).refine((r) => r.start + r.count - 1 <= MAX_SUBID, {
  message: `the range must end at or below ${MAX_SUBID}`,
});

type SubIdRange = z.infer<typeof SubIdRangeSchema>;
type SubIdKind = "subuid" | "subgid";

const GlobalArgsSchema = z.object({
  username: z.string().describe("Username to manage"),
  ensure: z.enum(["present", "absent"]).describe(
    "Whether user should be present or absent",
  ),
  uid: z.number().optional().describe("Desired UID"),
  gid: z.number().optional().describe("Desired primary GID"),
  groups: z.array(ListedNameSchema).optional().describe(
    "Supplementary groups",
  ),
  home: z.string().optional().describe("Home directory path"),
  shell: z.string().optional().describe("Login shell"),
  system: z.boolean().optional().describe("Create as system user"),
  managehome: z.boolean().default(false).describe(
    "Manage home directory (create with useradd -m, remove with userdel -r)",
  ),
  linger: z.boolean().optional().describe(
    "systemd linger (loginctl enable-linger): the user's systemd --user services start at boot without a login",
  ),
  subuid: SubIdRangeSchema.optional().describe(
    "The user's one subordinate UID range in /etc/subuid; any other range the user holds is removed",
  ),
  subgid: SubIdRangeSchema.optional().describe(
    "The user's one subordinate GID range in /etc/subgid; any other range the user holds is removed",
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
  username: z.string().describe("Username"),
  ensure: z.string().describe("Desired state (present or absent)"),
  status: z.enum(["compliant", "non_compliant", "applied", "failed"]).describe(
    "Compliance status",
  ),
  current: z.object({
    exists: z.boolean().describe("Whether the user currently exists"),
    uid: z.number().nullable().describe("Current UID"),
    gid: z.number().nullable().describe("Current primary GID"),
    groups: z.array(z.string()).describe("Current supplementary groups"),
    home: z.string().nullable().describe("Current home directory"),
    shell: z.string().nullable().describe("Current login shell"),
    linger: z.boolean().nullable().optional().describe(
      "Whether linger is enabled (null when linger is not managed)",
    ),
    subuid: z.array(z.object({ start: z.number(), count: z.number() }))
      .nullable().optional().describe(
        "The user's /etc/subuid ranges (null when subuid is not managed)",
      ),
    subgid: z.array(z.object({ start: z.number(), count: z.number() }))
      .nullable().optional().describe(
        "The user's /etc/subgid ranges (null when subgid is not managed)",
      ),
  }).describe("Current user state on the remote node"),
  changes: z.array(z.string()).describe("List of changes detected or applied"),
  error: z.string().nullable().describe("Error message if status is failed"),
  timestamp: z.string().describe("ISO 8601 timestamp"),
});

type Current = z.infer<typeof StateSchema>["current"];

/** Structured log fields naming what this run manages, and where. */
function logFields(g: GlobalArgs) {
  return { username: g.username, host: g.nodeHost };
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

async function gather(client: SshConn, username: string, g: GlobalArgs) {
  const so = sudoOpts(g);
  const pw = await execChecked(
    client,
    getentProbe("passwd", username),
    so,
    `getent passwd ${username}`,
  );
  const line = pw.stdout.trim();
  if (line === "NOTFOUND" || !line) return emptyCurrent();
  const parts = line.split(":");
  const uid = parseInt(parts[2], 10);
  const gid = parseInt(parts[3], 10);
  const home = parts[5];
  const shell = parts[6];

  const primaryGroup = await execSudo(
    client,
    `id -gn ${shellEscape(username)} 2>/dev/null`,
    so,
  );
  const primaryGroupName = primaryGroup.stdout.trim();

  const allGroups = await execSudo(
    client,
    `id -nG ${shellEscape(username)} 2>/dev/null`,
    so,
  );
  const groupList = allGroups.stdout.trim().split(/\s+/).filter((name) =>
    name && name !== primaryGroupName
  );

  // Linger, and the sub-id ranges for a user that should stay, are probed
  // only when declared, so definitions that leave them unset run no new
  // commands.
  const linger = g.linger === undefined
    ? null
    : await probeLinger(client, username, g);
  const present = g.ensure === "present";
  const subuid = present && g.subuid !== undefined
    ? await readSubIds(client, "subuid", username, uid, g)
    : null;
  const subgid = present && g.subgid !== undefined
    ? await readSubIds(client, "subgid", username, uid, g)
    : null;

  return {
    exists: true,
    uid,
    gid,
    groups: groupList.sort(),
    home,
    shell,
    linger,
    subuid,
    subgid,
  };
}

function lingerPath(username: string): string {
  return `/var/lib/systemd/linger/${username}`;
}

/** Whether systemd-logind has a linger file for the user. */
async function probeLinger(
  client: SshConn,
  username: string,
  g: GlobalArgs,
): Promise<boolean> {
  const path = lingerPath(username);
  const r = await execChecked(
    client,
    statProbe(path, "%F"),
    sudoOpts(g),
    `stat ${path}`,
  );
  const out = r.stdout.trim();
  if (out === "NOTFOUND") return false;
  // stat prints the file type on success; nothing at all means the probe did
  // not run as expected, which must not read as "linger enabled".
  if (!out) throw new Error(`stat ${path} printed nothing`);
  return true;
}

/**
 * The user's ranges in /etc/subuid or /etc/subgid, sorted by start. Lines are
 * keyed by user name or numeric UID; shadow-utils accepts both. A missing
 * file reads as no ranges; any other read failure fails the run.
 */
async function readSubIds(
  client: SshConn,
  kind: SubIdKind,
  username: string,
  uid: number,
  g: GlobalArgs,
): Promise<SubIdRange[]> {
  const path = `/etc/${kind}`;
  const r = await execChecked(
    client,
    `if [ -e ${path} ]; then cat ${path}; fi`,
    sudoOpts(g),
    `read ${path}`,
  );
  return parseSubIds(r.stdout, username, uid);
}

/** Parses owner:start:count lines, keeping the ones owned by the user. */
function parseSubIds(
  text: string,
  username: string,
  uid: number,
): SubIdRange[] {
  const ranges: SubIdRange[] = [];
  for (const raw of text.split("\n")) {
    const parts = raw.trim().split(":");
    if (parts.length !== 3) continue;
    const [owner, start, count] = parts;
    if (owner !== username && owner !== String(uid)) continue;
    if (!/^\d+$/.test(start) || !/^\d+$/.test(count)) continue;
    // A zero-count range holds no ids, and as FIRST-LAST it would be inverted.
    if (Number(count) === 0) continue;
    ranges.push({ start: Number(start), count: Number(count) });
  }
  return ranges.sort((a, b) => a.start - b.start);
}

function fmtRange(r: SubIdRange): string {
  return `${r.start}:${r.count}`;
}

/** The FIRST-LAST form usermod's --add-subuids and --del-subuids take. */
function usermodRange(r: SubIdRange): string {
  return `${r.start}-${r.start + r.count - 1}`;
}

function sameRange(a: SubIdRange, b: SubIdRange): boolean {
  return a.start === b.start && a.count === b.count;
}

/** True when the user holds exactly the declared range and nothing else. */
function subIdsMatch(have: SubIdRange[] | null | undefined, want: SubIdRange) {
  return have?.length === 1 && sameRange(have[0], want);
}

/** Drift in the fields managed after useradd/usermod: linger and sub-ids. */
function detectExtraChanges(g: GlobalArgs, current: Current): string[] {
  // In the order apply makes them: ranges first, then linger.
  const changes: string[] = [];
  for (const kind of ["subuid", "subgid"] as const) {
    const want = g[kind];
    if (want === undefined) continue;
    const have = current[kind] ?? [];
    if (!subIdsMatch(have, want)) {
      changes.push(
        `${kind}: [${have.map(fmtRange).join(",")}] -> [${fmtRange(want)}]`,
      );
    }
  }
  if (g.linger !== undefined && current.linger !== g.linger) {
    changes.push(`linger: ${current.linger ?? false} -> ${g.linger}`);
  }
  return changes;
}

function detectChanges(g: GlobalArgs, current: Current) {
  const changes: string[] = [];
  if (g.ensure === "present") {
    if (!current.exists) {
      changes.push("create user");
      for (const kind of ["subuid", "subgid"] as const) {
        const want = g[kind];
        if (want !== undefined) {
          changes.push(`${kind}: set ${fmtRange(want)}`);
        }
      }
      if (g.linger) changes.push("linger: enable");
    } else {
      if (g.uid !== undefined && current.uid !== g.uid) {
        changes.push(`uid: ${current.uid} -> ${g.uid}`);
      }
      if (g.gid !== undefined && current.gid !== g.gid) {
        changes.push(`gid: ${current.gid} -> ${g.gid}`);
      }
      if (g.home !== undefined && current.home !== g.home) {
        changes.push(`home: ${current.home} -> ${g.home}`);
      }
      if (g.shell !== undefined && current.shell !== g.shell) {
        changes.push(`shell: ${current.shell} -> ${g.shell}`);
      }
      if (g.groups !== undefined) {
        const desired = [...g.groups].sort();
        const have = [...current.groups].sort();
        if (JSON.stringify(desired) !== JSON.stringify(have)) {
          changes.push(
            `groups: [${have.join(",")}] -> [${desired.join(",")}]`,
          );
        }
      }
      changes.push(...detectExtraChanges(g, current));
    }
  } else if (current.exists) {
    // userdel removes the sub-id ranges but leaves the linger file, which a
    // later user of the same name would inherit.
    if (current.linger) changes.push("linger: true -> false");
    changes.push("remove user");
  }
  return changes;
}

function emptyCurrent(): Current {
  return {
    exists: false,
    uid: null,
    gid: null,
    groups: [],
    home: null,
    shell: null,
    linger: null,
    subuid: null,
    subgid: null,
  };
}

/** Deletes each distinct range from the user's /etc/subuid or /etc/subgid. */
async function delSubIds(
  client: SshConn,
  g: GlobalArgs,
  kind: SubIdKind,
  ranges: SubIdRange[],
) {
  const distinct = ranges.filter((r, i) =>
    ranges.findIndex((o) => sameRange(o, r)) === i
  );
  for (const r of distinct) {
    await execChecked(
      client,
      `usermod --del-${kind}s ${usermodRange(r)} ${shellEscape(g.username)}`,
      sudoOpts(g),
      `usermod --del-${kind}s`,
    );
  }
}

/**
 * Brings the sub-id ranges and then linger to the declared state, after
 * useradd/usermod so a new user exists (and against a fresh read, since
 * useradd may itself have allocated sub-id ranges).
 */
async function reconcileExtras(client: SshConn, g: GlobalArgs) {
  const so = sudoOpts(g);
  const now = await gather(client, g.username, g);
  for (const kind of ["subuid", "subgid"] as const) {
    const want = g[kind];
    if (want === undefined || now.uid === null) continue;
    const have = now[kind] ?? [];
    if (subIdsMatch(have, want)) continue;
    // Remove the other ranges, and the declared one only when it is held more
    // than once (usermod deletes every copy, so it is added back below). A
    // declared range held once is kept, so with no overlap a failed add
    // cannot leave the user with no range at all.
    const copies = have.filter((r) => sameRange(r, want)).length;
    await delSubIds(
      client,
      g,
      kind,
      have.filter((r) => !sameRange(r, want) || copies > 1),
    );
    let left = await readSubIds(client, kind, g.username, now.uid, g);
    if (!subIdsMatch(left, want)) {
      // Deleting a range that overlaps the declared one makes usermod split
      // or trim the declared one (589824:65536 less 600000:10 leaves
      // 589824:10176 and 600010:55350). Remove what is left over and add the
      // declared range back whole; until that add succeeds the user holds no
      // range, which a failed add leaves behind (the run then fails).
      await delSubIds(
        client,
        g,
        kind,
        left.filter((r) => !sameRange(r, want)),
      );
      left = await readSubIds(client, kind, g.username, now.uid, g);
    }
    if (!left.some((r) => sameRange(r, want))) {
      // usermod refuses --add-subuids when the file does not exist.
      const path = `/etc/${kind}`;
      await execChecked(
        client,
        `test -e ${path} || install -m 0644 /dev/null ${path}`,
        so,
        `create ${path}`,
      );
      await execChecked(
        client,
        `usermod --add-${kind}s ${usermodRange(want)} ${
          shellEscape(g.username)
        }`,
        so,
        `usermod --add-${kind}s`,
      );
      left = await readSubIds(client, kind, g.username, now.uid, g);
    }
    // Stop before linger: enabling it would start the user's processes and
    // leave the next apply unable to repair the ranges.
    if (!subIdsMatch(left, want)) {
      throw new Error(
        `user ${g.username} still differs after apply: ${kind}: [${
          left.map(fmtRange).join(",")
        }] -> [${fmtRange(want)}]`,
      );
    }
  }
  // Linger last: enabling it starts the user's systemd manager, and usermod
  // refuses --del-subuids/--del-subgids while the user has processes.
  if (g.linger !== undefined && now.linger !== g.linger) {
    const verb = g.linger ? "enable-linger" : "disable-linger";
    await execChecked(
      client,
      `loginctl ${verb} ${shellEscape(g.username)}`,
      so,
      `loginctl ${verb}`,
    );
  }
}

/**
 * Manages a local system user over SSH (uid, primary gid, supplementary groups,
 * home, shell, presence). `check` reports drift without changing anything;
 * `apply` runs useradd/usermod/userdel to converge.
 */
export const model = {
  type: "@swamp/cfgmgmt/user",
  version: "2026.12.28.3",
  upgrades: [
    {
      toVersion: "2026.11.01.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.15.1",
      description:
        "A new user is created only with a name Debian's and Fedora's useradd accept; no stored attributes change",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.15.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.15.3",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.15.4",
      description:
        "Add optional nodeHostKeys (pinned SSH host keys); existing attributes are unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.16.1",
      description:
        "Add optional nodeIdentityContent (SSH key from a vault) and nodeHostKeyPolicy; existing attributes are unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.17.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.20.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.20.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.29.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.11.1",
      description:
        "Add optional linger, subuid and subgid; existing attributes are unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.15.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.15.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.28.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.28.2",
      description:
        "Each groups entry must be one account name (no commas, shell syntax or control characters); no stored attributes change",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.28.3",
      description:
        "No attribute changes. A key given as nodeIdentityContent is held by an ssh-agent and never written to disk; without ssh-agent and ssh-add (OpenSSH 8 or newer) the call fails. Agent forwarding is off for these connections, even if ssh_config turns it on",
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
      description: "Check if user matches desired state (dry-run)",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: Context) => {
        const g = context.globalArgs;
        context.logger.info("Checking user {username} on {host}", logFields(g));
        try {
          const client = await connect(g);
          const current = await gather(client, g.username, g);
          const changes = detectChanges(g, current);
          if (changes.includes("create user")) {
            assertCreatableName(g.username, "user");
          }
          const status = changes.length === 0 ? "compliant" : "non_compliant";
          const handle = await context.writeResource("state", g.nodeHost, {
            username: g.username,
            ensure: g.ensure,
            status,
            current,
            changes,
            error: null,
            timestamp: new Date().toISOString(),
          });
          context.logger.info(
            "User {username} on {host} is {status} ({changeCount} changes)",
            {
              ...logFields(g),
              status: status,
              changeCount: changes.length,
            },
          );
          return { dataHandles: [handle] };
        } catch (err) {
          context.logger.error(
            "Checking user {username} on {host} failed: {error}",
            {
              ...logFields(g),
              error: errorMessage(err),
            },
          );
          await context.writeResource("state", g.nodeHost, {
            username: g.username,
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
      description: "Create, modify, or remove a system user",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: Context) => {
        const g = context.globalArgs;
        context.logger.info("Applying user {username} on {host}", logFields(g));
        try {
          const client = await connect(g);
          const current = await gather(client, g.username, g);
          const changes = detectChanges(g, current);
          if (changes.includes("create user")) {
            assertCreatableName(g.username, "user");
          }

          if (changes.length === 0) {
            const handle = await context.writeResource("state", g.nodeHost, {
              username: g.username,
              ensure: g.ensure,
              status: "compliant",
              current,
              changes: [],
              error: null,
              timestamp: new Date().toISOString(),
            });
            context.logger.info(
              "User {username} on {host} is {status} ({changeCount} changes)",
              {
                ...logFields(g),
                status: "compliant",
                changeCount: changes.length,
              },
            );
            return { dataHandles: [handle] };
          }

          const so = sudoOpts(g);

          if (g.ensure === "absent") {
            if (current.linger) {
              // loginctl resolves the name, so this must run before userdel.
              await execChecked(
                client,
                `loginctl disable-linger ${shellEscape(g.username)}`,
                so,
                "loginctl disable-linger",
              );
              // disable-linger returns before logind stops the user's
              // systemd manager, and userdel refuses a user with running
              // processes; systemctl stop waits for the manager to exit.
              await execChecked(
                client,
                `systemctl stop user@${current.uid}.service`,
                so,
                "systemctl stop user manager",
              );
            }
            const flags = g.managehome ? "-r" : "";
            const result = await execSudo(
              client,
              `userdel ${flags} ${shellEscape(g.username)}`,
              so,
            );
            if (result.exitCode !== 0) {
              throw new Error(`userdel failed: ${result.stderr}`);
            }
          } else if (!current.exists) {
            const args: string[] = [];
            if (g.uid !== undefined) args.push("-u", String(g.uid));
            if (g.gid !== undefined) args.push("-g", String(g.gid));
            if (g.groups !== undefined && g.groups.length > 0) {
              args.push("-G", shellEscape(g.groups.join(",")));
            }
            if (g.home !== undefined) args.push("-d", shellEscape(g.home));
            if (g.shell !== undefined) args.push("-s", shellEscape(g.shell));
            if (g.system) args.push("-r");
            if (g.managehome) args.push("-m");
            args.push(shellEscape(g.username));
            const result = await execSudo(
              client,
              `useradd ${args.join(" ")}`,
              so,
            );
            if (result.exitCode !== 0) {
              throw new Error(`useradd failed: ${result.stderr}`);
            }
          } else {
            const args: string[] = [];
            if (g.uid !== undefined && current.uid !== g.uid) {
              args.push("-u", String(g.uid));
            }
            if (g.gid !== undefined && current.gid !== g.gid) {
              args.push("-g", String(g.gid));
            }
            if (
              g.groups !== undefined &&
              JSON.stringify([...g.groups].sort()) !==
                JSON.stringify([...current.groups].sort())
            ) {
              args.push("-G", shellEscape(g.groups.join(",")));
            }
            if (g.home !== undefined && current.home !== g.home) {
              args.push("-d", shellEscape(g.home));
              if (g.managehome) args.push("-m");
            }
            if (g.shell !== undefined && current.shell !== g.shell) {
              args.push("-s", shellEscape(g.shell));
            }
            if (args.length > 0) {
              args.push(shellEscape(g.username));
              const result = await execSudo(
                client,
                `usermod ${args.join(" ")}`,
                so,
              );
              if (result.exitCode !== 0) {
                throw new Error(`usermod failed: ${result.stderr}`);
              }
            }
          }

          if (g.ensure === "present") await reconcileExtras(client, g);

          const updated = await gather(client, g.username, g);
          if (g.ensure === "present") {
            const left = detectExtraChanges(g, updated);
            if (left.length > 0) {
              throw new Error(
                `user ${g.username} still differs after apply: ${
                  left.join("; ")
                }`,
              );
            }
          }
          const handle = await context.writeResource("state", g.nodeHost, {
            username: g.username,
            ensure: g.ensure,
            status: "applied",
            current: updated,
            changes,
            error: null,
            timestamp: new Date().toISOString(),
          });
          context.logger.info(
            "User {username} on {host} is {status} ({changeCount} changes)",
            {
              ...logFields(g),
              status: "applied",
              changeCount: changes.length,
            },
          );
          return { dataHandles: [handle] };
        } catch (err) {
          context.logger.error(
            "Applying user {username} on {host} failed: {error}",
            {
              ...logFields(g),
              error: errorMessage(err),
            },
          );
          await context.writeResource("state", g.nodeHost, {
            username: g.username,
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
