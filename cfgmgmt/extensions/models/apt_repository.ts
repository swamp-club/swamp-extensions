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
import {
  execSudo,
  getConnection,
  shellEscape,
  writeFileAs,
} from "./_lib/ssh.ts";
import type { SshConn } from "./_lib/ssh.ts";
import { execChecked } from "./_lib/checks.ts";

const GlobalArgsSchema = z.object({
  name: z.string().regex(
    /^[A-Za-z0-9_][A-Za-z0-9._-]*$/,
    "name must be a file name: letters, digits, '.', '_', '-', not starting with '.' or '-'",
  ).describe(
    "Repository identifier used for the .list/.sources filename (e.g. docker, nodesource)",
  ),
  ensure: z.enum(["present", "absent"]).default("present").describe(
    "Whether the repository should be present or absent",
  ),
  uris: z.array(z.string()).optional().describe(
    "Repository URIs (e.g. ['https://download.docker.com/linux/ubuntu']). For DEB822 format.",
  ),
  suites: z.array(z.string()).optional().describe(
    "Repository suites (e.g. ['noble']). For DEB822 format.",
  ),
  components: z.array(z.string()).optional().describe(
    "Repository components (e.g. ['stable']). For DEB822 format.",
  ),
  architectures: z.array(z.string()).optional().describe(
    "Architectures to enable (e.g. ['amd64']). For DEB822 format.",
  ),
  signedBy: z.string().optional().describe(
    "Path to the GPG keyring file on the remote node (e.g. /usr/share/keyrings/docker.gpg)",
  ),
  gpgKeyUrl: z.string().optional().describe(
    "URL to download the GPG key from. Will be dearmored and saved to signedBy path.",
  ),
  sourceLine: z.string().optional().describe(
    "Legacy one-line format: 'deb [options] uri suite component...' — written to /etc/apt/sources.list.d/<name>.list. Mutually exclusive with uris/suites/components.",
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
  name: z.string().describe("Repository name"),
  status: z.enum(["compliant", "non_compliant", "applied", "failed"]).describe(
    "Compliance status",
  ),
  current: z.object({
    repoFileExists: z.boolean().describe("Whether the repo source file exists"),
    gpgKeyExists: z.boolean().describe("Whether the GPG key file exists"),
    gpgKeyMode: z.string().nullable().optional().describe(
      "The GPG key file's permissions in octal, or null when they could not be read",
    ),
    gpgKeyDirMode: z.string().nullable().optional().describe(
      "The permissions of the GPG key's directory in octal, or null when they could not be read",
    ),
    gpgKeyPathBlockedBy: z.string().nullable().optional().describe(
      "A directory above the GPG key's own that apt cannot enter, with its mode; this model does not change it",
    ),
    repoContent: z.string().nullable().describe("Current repo file content"),
  }).describe("Current repository state"),
  changes: z.array(z.string()).describe("List of changes detected or applied"),
  error: z.string().nullable().describe("Error message if status is failed"),
  timestamp: z.string().describe("ISO 8601 timestamp"),
});

type Current = z.infer<typeof StateSchema>["current"];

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

function emptyCurrent() {
  return {
    repoFileExists: false,
    gpgKeyExists: false,
    gpgKeyMode: null,
    gpgKeyDirMode: null,
    gpgKeyPathBlockedBy: null,
    repoContent: null,
  };
}

/**
 * apt verifies signatures as the unprivileged `_apt` user, so a key it cannot
 * read rejects the repository. The mode is set, never left to root's umask.
 */
const KEY_MODE = "0644";

/** The directory holding the key, or "" for a bare file name. */
function keyDirOf(signedBy: string): string {
  return signedBy.substring(0, signedBy.lastIndexOf("/"));
}

const OCTAL_MODE = /^[0-7]{3,4}$/;

function repoFilePath(g: GlobalArgs) {
  if (g.sourceLine) {
    return `/etc/apt/sources.list.d/${g.name}.list`;
  }
  return `/etc/apt/sources.list.d/${g.name}.sources`;
}

function buildDeb822Content(g: GlobalArgs) {
  const lines = ["Types: deb"];
  if (g.uris) lines.push(`URIs: ${g.uris.join(" ")}`);
  if (g.suites) lines.push(`Suites: ${g.suites.join(" ")}`);
  if (g.components) lines.push(`Components: ${g.components.join(" ")}`);
  if (g.architectures) {
    lines.push(`Architectures: ${g.architectures.join(" ")}`);
  }
  if (g.signedBy) lines.push(`Signed-By: ${g.signedBy}`);
  return lines.join("\n") + "\n";
}

function desiredContent(g: GlobalArgs) {
  if (g.sourceLine) return g.sourceLine.trim() + "\n";
  return buildDeb822Content(g);
}

async function gather(client: SshConn, g: GlobalArgs) {
  const so = sudoOpts(g);
  const path = repoFilePath(g);

  const repoResult = await execSudo(
    client,
    `cat ${shellEscape(path)} 2>/dev/null`,
    so,
  );
  const repoFileExists = repoResult.exitCode === 0;
  const repoContent = repoFileExists ? repoResult.stdout : null;

  let gpgKeyExists = false;
  let gpgKeyMode: string | null = null;
  let gpgKeyDirMode: string | null = null;
  let gpgKeyPathBlockedBy: string | null = null;
  if (g.signedBy) {
    const key = shellEscape(g.signedBy);
    const dir = keyDirOf(g.signedBy);
    // Line 1, N: no key. Otherwise its octal mode, or anything else when GNU
    // stat is not there to print one: the key exists and its mode is unknown.
    // Line 2: the key directory's mode, the same way (? when it is missing).
    // -L: a symlinked key or directory is judged by what apt opens.
    const keyResult = await execSudo(
      client,
      `if test -f ${key}; then stat -L -c %a ${key} 2>/dev/null || echo '?'; else echo N; fi` +
        (dir
          ? `; stat -L -c %a ${shellEscape(dir)} 2>/dev/null || echo '?'`
          : "") +
        // Then, for a key this model downloads, every directory above its
        // own up to / as "<mode> <path>": apt must be able to enter them too.
        // apt walks the path as written and then every link it follows, so
        // the walk starts three times: from the directory as written, from
        // where it resolves, and from where the key file itself resolves
        // (which reads the key's real directory too, unless it is the one
        // already checked above). Only absolute paths are walked, so an
        // empty or relative readlink result never loops.
        (g.gpgKeyUrl && dir.startsWith("/")
          ? `; r=$(readlink -f ${
            shellEscape(dir)
          } 2>/dev/null); k=$(readlink -f ${
            shellEscape(g.signedBy)
          } 2>/dev/null); [ "$(dirname "$k" 2>/dev/null)" = "$r" ] && k=$r; for d in ${
            shellEscape(dir)
          } "$r" "$k"; do while d=$(dirname "$d"); [ "\${d#/}" != "$d" ] && [ "$d" != / ]; do printf '%s %s\\n' "$(stat -L -c %a "$d" 2>/dev/null || echo '?')" "$d"; done; done`
          : ""),
      so,
    );
    const [out = "", dirOut = "", ...above] = keyResult.stdout.trim().split(
      "\n",
    ).map((l) => l.trim());
    gpgKeyExists = out !== "" && out !== "N";
    gpgKeyMode = OCTAL_MODE.test(out) ? out : null;
    gpgKeyDirMode = OCTAL_MODE.test(dirOut) ? dirOut : null;
    // An unreadable mode is not taken as closed.
    for (const line of above) {
      const [mode = "", ...path] = line.split(" ");
      if (OCTAL_MODE.test(mode) && (parseInt(mode, 8) & 0o001) === 0) {
        gpgKeyPathBlockedBy = `${path.join(" ")} (mode ${mode})`;
        break;
      }
    }
  }

  return {
    repoFileExists,
    gpgKeyExists,
    gpgKeyMode,
    gpgKeyDirMode,
    gpgKeyPathBlockedBy,
    repoContent,
  };
}

function detectChanges(g: GlobalArgs, current: Current) {
  const changes = [];

  if (g.ensure === "present") {
    if (g.gpgKeyUrl && g.signedBy && !current.gpgKeyExists) {
      changes.push("download GPG key");
    }
    // Only a key this model downloads: one named by signedBy alone belongs to
    // whoever put it there. An unknown mode is left alone.
    if (
      g.gpgKeyUrl && g.signedBy && current.gpgKeyExists &&
      current.gpgKeyMode != null &&
      (parseInt(current.gpgKeyMode, 8) & 0o004) === 0
    ) {
      changes.push("fix GPG key permissions");
    }
    // _apt must also be able to enter the key's directory. Only its own
    // directory is looked at, never the ones above it.
    if (
      g.gpgKeyUrl && g.signedBy && current.gpgKeyDirMode != null &&
      (parseInt(current.gpgKeyDirMode, 8) & 0o001) === 0
    ) {
      changes.push("fix GPG key directory permissions");
    }
    if (g.gpgKeyUrl && g.signedBy && current.gpgKeyPathBlockedBy) {
      changes.push(
        `apt cannot reach the GPG key: ${current.gpgKeyPathBlockedBy} is closed to other users`,
      );
    }
    if (!current.repoFileExists) {
      changes.push("create repository file");
    } else {
      const desired = desiredContent(g);
      if (current.repoContent !== desired) {
        changes.push("update repository file");
      }
    }
  } else {
    if (current.repoFileExists) {
      changes.push("remove repository file");
    }
    if (g.signedBy && current.gpgKeyExists) {
      changes.push("remove GPG key");
    }
  }

  return changes;
}

/**
 * Manages an apt source (DEB822 `.sources` or one-line `.list`) and its
 * signing key over SSH: `check` reports drift and `apply` writes or removes the
 * source file and downloads or removes the key.
 */
export const model = {
  type: "@swamp/cfgmgmt/apt_repository",
  version: "2026.12.28.3",
  upgrades: [
    {
      toVersion: "2026.11.01.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.15.1",
      description: "No schema changes",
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
      description:
        "No input changes; state reports gpgKeyMode and gpgKeyDirMode, a key from gpgKeyUrl is written 0644, and a key or key directory apt cannot read is repaired",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.20.2",
      description:
        "No input changes; state reports gpgKeyPathBlockedBy, and a key under a directory apt cannot enter is reported by check and refused by apply",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.29.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.11.1",
      description: "No schema changes",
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
      description: "No schema changes",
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
      description:
        "Check if the apt repository is configured as desired (dry-run)",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: Context) => {
        const g = context.globalArgs;
        context.logger.info(
          "Checking apt repository {name} on {host} (ensure {ensure})",
          { name: g.name, ensure: g.ensure, host: g.nodeHost },
        );
        try {
          const client = await connect(g);
          const current = await gather(client, g);
          const changes = detectChanges(g, current);
          const handle = await context.writeResource("state", g.nodeHost, {
            name: g.name,
            status: changes.length === 0 ? "compliant" : "non_compliant",
            current,
            changes,
            error: null,
            timestamp: new Date().toISOString(),
          });
          context.logger.info(
            "apt repository {name} on {host} is {status}: {changes}",
            {
              name: g.name,
              host: g.nodeHost,
              status: changes.length === 0 ? "compliant" : "non_compliant",
              changes,
            },
          );
          return { dataHandles: [handle] };
        } catch (err) {
          context.logger.error(
            "apt repository {name} check failed on {host}: {error}",
            { name: g.name, host: g.nodeHost, error: errorMessage(err) },
          );
          await context.writeResource("state", g.nodeHost, {
            name: g.name,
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
      description: "Configure or remove an apt repository on the remote node",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: Context) => {
        const g = context.globalArgs;
        context.logger.info(
          "Applying apt repository {name} on {host} (ensure {ensure})",
          { name: g.name, ensure: g.ensure, host: g.nodeHost },
        );
        try {
          const client = await connect(g);
          const current = await gather(client, g);
          const changes = detectChanges(g, current);

          if (changes.length === 0) {
            const handle = await context.writeResource("state", g.nodeHost, {
              name: g.name,
              status: "compliant",
              current,
              changes: [],
              error: null,
              timestamp: new Date().toISOString(),
            });
            context.logger.info(
              "apt repository {name} on {host} is already compliant",
              { name: g.name, host: g.nodeHost },
            );
            return { dataHandles: [handle] };
          }

          const so = sudoOpts(g);

          if (g.ensure === "present") {
            // Directories above the key's own (such as /root) are not this
            // model's to open, so nothing is changed for a key apt cannot reach.
            if (g.gpgKeyUrl && current.gpgKeyPathBlockedBy) {
              throw new Error(
                `apt cannot reach ${g.signedBy}: ${current.gpgKeyPathBlockedBy} is closed to other users, ` +
                  `and this model changes only the key and its own directory. Put the key (signedBy) ` +
                  `where apt can reach it, or open that directory; nothing was changed`,
              );
            }
            // Download GPG key if needed
            if (changes.includes("download GPG key")) {
              const keyDir = keyDirOf(g.signedBy!);
              if (keyDir) {
                await execChecked(
                  client,
                  // umask 022: every directory created is 0755, not only
                  // the last one as with mkdir -m.
                  `(umask 022 && mkdir -p ${shellEscape(keyDir)})`,
                  so,
                  "mkdir",
                );
              }

              // Try curl, fallback to wget. Dearmor if needed.
              const curlCheck = await execSudo(
                client,
                "command -v curl",
                so,
              );
              const fetchCmd = curlCheck.exitCode === 0
                ? `curl -fsSL ${shellEscape(g.gpgKeyUrl!)}`
                : `wget -qO- ${shellEscape(g.gpgKeyUrl!)}`;

              // Download to a temp file first: in `fetch | gpg` the pipeline's
              // exit code is gpg's, which hides a failed download.
              const tmpKey = shellEscape(
                `/tmp/.swamp-gpgkey-${crypto.randomUUID()}`,
              );
              try {
                await execChecked(
                  client,
                  `${fetchCmd} > ${tmpKey}`,
                  so,
                  "GPG key download",
                );
                const dearmor = await execSudo(
                  client,
                  `gpg --dearmor -o ${shellEscape(g.signedBy!)} < ${tmpKey}`,
                  so,
                );
                if (dearmor.exitCode !== 0) {
                  // Try without dearmor (key may already be binary)
                  await execChecked(
                    client,
                    `cp ${tmpKey} ${shellEscape(g.signedBy!)}`,
                    so,
                    "GPG key install",
                  );
                }
              } finally {
                await execSudo(client, `rm -f ${tmpKey}`, so);
              }
            }
            if (changes.includes("fix GPG key directory permissions")) {
              // Only the traverse bit apt needs: nothing in it becomes listable.
              await execChecked(
                client,
                `chmod o+x ${shellEscape(keyDirOf(g.signedBy!))}`,
                so,
                "chmod GPG key directory",
              );
            }
            if (
              changes.includes("download GPG key") ||
              changes.includes("fix GPG key permissions")
            ) {
              await execChecked(
                client,
                `chmod ${KEY_MODE} ${shellEscape(g.signedBy!)}`,
                so,
                "chmod GPG key",
              );
            }

            // Write repo file
            const path = repoFilePath(g);
            const content = desiredContent(g);
            await writeFileAs(client, path, content, so);
          } else {
            // Remove repo file and GPG key
            const path = repoFilePath(g);
            if (current.repoFileExists) {
              await execChecked(
                client,
                `rm -f ${shellEscape(path)}`,
                so,
                "rm repository file",
              );
            }
            if (g.signedBy && current.gpgKeyExists) {
              await execChecked(
                client,
                `rm -f ${shellEscape(g.signedBy)}`,
                so,
                "rm GPG key",
              );
            }
          }

          const updated = await gather(client, g);
          const handle = await context.writeResource("state", g.nodeHost, {
            name: g.name,
            status: "applied",
            current: updated,
            changes,
            error: null,
            timestamp: new Date().toISOString(),
          });
          context.logger.info(
            "Applied {changes} to apt repository {name} on {host}",
            { name: g.name, host: g.nodeHost, changes },
          );
          return { dataHandles: [handle] };
        } catch (err) {
          context.logger.error(
            "apt repository {name} apply failed on {host}: {error}",
            { name: g.name, host: g.nodeHost, error: errorMessage(err) },
          );
          await context.writeResource("state", g.nodeHost, {
            name: g.name,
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
