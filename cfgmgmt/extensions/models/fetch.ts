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
import { ownershipFormat, sameOwner } from "./_lib/names.ts";
import { errorMessage, type ModelContext } from "./_lib/context.ts";
import {
  execChecked,
  type HashTool,
  normalizeMode,
  remoteHash,
  statProbe,
} from "./_lib/checks.ts";
import { execSudo, getConnection, shellEscape } from "./_lib/ssh.ts";
import type { SshConn } from "./_lib/ssh.ts";

const GlobalArgsSchema = z.object({
  url: z.string().regex(
    /^(https?|ftp):\/\/\S+$/,
    "url must be an http, https or ftp URL",
  ).describe(
    "URL to download: https, or http and ftp when allowInsecureUrl is set",
  ),
  allowInsecureUrl: z.boolean().default(false).describe(
    "Allow an http or ftp URL, and redirects to one. Off by default: a plain download can be replaced in transit",
  ),
  path: z.string().describe(
    "Absolute path where the downloaded file should be placed on the remote node",
  ),
  checksum: z.string().optional().describe(
    "Expected checksum of the file (e.g. sha256:abc123...). The download is installed only when it matches. Set but empty, or a prefix with no digest, is an error",
  ),
  requireChecksum: z.boolean().default(false).describe(
    "Refuse to download without a checksum",
  ),
  checksumType: z.enum(["sha256", "sha1", "md5"]).default("sha256").describe(
    "Checksum algorithm to use (md5 is deprecated, prefer sha256)",
  ),
  owner: z.string().optional().describe("File owner"),
  group: z.string().optional().describe("File group"),
  mode: z.string().regex(/^[0-7]{3,4}$/, "Mode must be 3-4 octal digits")
    .optional().describe("File permissions in octal (e.g. 0755)"),
  connectTimeout: z.number().int().min(1).default(30).describe(
    "Seconds to wait for the server to accept the connection",
  ),
  timeout: z.number().int().min(1).default(600).describe(
    "Seconds the whole download may take",
  ),
  force: z.boolean().default(false).describe(
    "Re-download even if the file already exists and checksum matches",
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

interface Current {
  fileExists: boolean;
  checksum: string | null;
  owner: string | null;
  group: string | null;
  mode: string | null;
}

function sudoOpts(g: GlobalArgs) {
  return {
    become: g.become,
    becomeUser: g.becomeUser,
    becomePassword: g.becomePassword,
  };
}

const StateSchema = z.object({
  url: z.string().describe("Source URL"),
  path: z.string().describe("Destination path"),
  status: z.enum(["compliant", "non_compliant", "applied", "failed"]).describe(
    "Compliance status",
  ),
  current: z.object({
    fileExists: z.boolean().describe("Whether the file exists"),
    checksum: z.string().nullable().describe("Current file checksum"),
    owner: z.string().nullable().describe("Current file owner"),
    group: z.string().nullable().describe("Current file group"),
    mode: z.string().nullable().describe("Current file mode"),
  }).describe("Current file state on the remote node"),
  changes: z.array(z.string()).describe("List of changes detected or applied"),
  error: z.string().nullable().describe("Error message if status is failed"),
  timestamp: z.string().describe("ISO 8601 timestamp"),
});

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

function emptyCurrent(): Current {
  return {
    fileExists: false,
    checksum: null,
    owner: null,
    group: null,
    mode: null,
  };
}

function checksumCmd(type: GlobalArgs["checksumType"]): HashTool {
  switch (type) {
    case "sha256":
      return "sha256sum";
    case "sha1":
      return "sha1sum";
    case "md5":
      return "md5sum";
    default:
      return "sha256sum";
  }
}

async function gather(client: SshConn, g: GlobalArgs): Promise<Current> {
  const so = sudoOpts(g);
  const statResult = await execChecked(
    client,
    statProbe(g.path, `${ownershipFormat(g.owner, g.group)}|%a`),
    so,
    `stat ${g.path}`,
  );
  const line = statResult.stdout.trim();
  if (line === "NOTFOUND") {
    return emptyCurrent();
  }

  const parts = line.split("|");
  if (parts.length < 3) {
    throw new Error(`Unexpected stat output for ${g.path}: ${line}`);
  }
  const [owner, group, mode] = parts;
  const checksum = await remoteHash(
    client,
    g.path,
    so,
    checksumCmd(g.checksumType),
  );

  return {
    fileExists: true,
    checksum,
    owner,
    group,
    mode: normalizeMode(mode),
  };
}

const DIGEST_LENGTH = { sha256: 64, sha1: 40, md5: 32 };

/**
 * The expected digest with any `<algo>:` prefix (as in `sha256:abc...`)
 * stripped, or null when no checksum is set. A checksum that is set must be
 * a whole digest: an empty one, or a prefix with nothing after it, would
 * otherwise turn a verified install into an unverified one with no error. A
 * prefix naming a different algorithm than checksumType is an error rather
 * than a perpetual mismatch.
 */
function expectedChecksum(g: GlobalArgs): string | null {
  if (g.checksum === undefined) {
    if (g.requireChecksum) {
      throw new Error(
        "requireChecksum is set but no checksum was given; refusing an unverified download",
      );
    }
    return null;
  }
  const given = g.checksum.trim();
  const m = given.match(/^([A-Za-z0-9]+):(.*)$/);
  if (m && m[1].toLowerCase() !== g.checksumType) {
    throw new Error(
      `checksum prefix "${
        m[1]
      }:" does not match checksumType "${g.checksumType}"`,
    );
  }
  const digest = (m ? m[2] : given).trim().toLowerCase();
  const length = DIGEST_LENGTH[g.checksumType];
  if (!new RegExp(`^[0-9a-f]{${length}}$`).test(digest)) {
    throw new Error(
      `checksum must be a ${g.checksumType} digest of ${length} hex digits${
        digest === "" ? ", but it is empty" : ""
      }; leave checksum unset to download without verification`,
    );
  }
  return digest;
}

/** Refuses what no download should start with, before connecting. */
function validateRequest(g: GlobalArgs): void {
  if (!g.allowInsecureUrl && !/^https:\/\//i.test(g.url)) {
    throw new Error(
      `refusing ${
        g.url.split(":")[0]
      } URL: only https is allowed unless allowInsecureUrl is set`,
    );
  }
  expectedChecksum(g);
}

/**
 * The download command. curl holds redirects to the same schemes as the URL
 * (it follows them with -L) and gives up on a server that stops answering.
 *
 * wget has no way to keep a redirect on https (GNU --https-only applies only
 * to recursive downloads, and BusyBox wget lacks it), so it gets only the
 * flags every wget accepts: -T bounds a stalled read, and timeout(1) bounds
 * the whole download where the host has it (macOS and some busybox builds do
 * not). `wgetAllowed` decides whether wget may be used at all.
 */
export function downloadCommand(
  tool: "curl" | "wget",
  g: GlobalArgs,
  staged: string,
): string {
  const url = shellEscape(g.url);
  const out = shellEscape(staged);
  if (tool === "curl") {
    // Quoted: zsh, the default login shell on macOS, expands a bare =word.
    const protos = g.allowInsecureUrl ? "'=https,http,ftp'" : "'=https'";
    return `curl -fsSL --proto ${protos} --proto-redir ${protos} ` +
      `--connect-timeout ${g.connectTimeout} --max-time ${g.timeout} ` +
      `-o ${out} ${url}`;
  }
  const wget = `wget -q -T ${g.connectTimeout} -O ${out} ${url}`;
  return `if command -v timeout >/dev/null 2>&1; then timeout ${g.timeout} ${wget}; else ${wget}; fi`;
}

/**
 * Refuses a wget download that could arrive over plain http unverified: wget
 * cannot stop an https URL redirecting to http, so without curl a download is
 * allowed only with a checksum (which catches a replaced file whatever the
 * transport) or with allowInsecureUrl.
 */
export function wgetAllowed(g: GlobalArgs): void {
  if (g.allowInsecureUrl || expectedChecksum(g) !== null) return;
  throw new Error(
    "curl is not installed on the host, and wget cannot keep a redirect on " +
      "https; set checksum (or install curl) to download without " +
      "allowInsecureUrl",
  );
}

function detectChanges(g: GlobalArgs, current: Current) {
  const changes: string[] = [];
  const expected = expectedChecksum(g);

  if (g.force) {
    changes.push("download (forced)");
    return changes;
  }

  if (!current.fileExists) {
    changes.push("download file");
  } else if (expected && current.checksum !== expected) {
    changes.push(`checksum mismatch: ${current.checksum} != ${expected}`);
  }

  if (current.fileExists) {
    if (g.owner && !sameOwner(current.owner, g.owner)) {
      changes.push(`owner: ${current.owner} -> ${g.owner}`);
    }
    if (g.group && !sameOwner(current.group, g.group)) {
      changes.push(`group: ${current.group} -> ${g.group}`);
    }
    if (g.mode && normalizeMode(current.mode) !== normalizeMode(g.mode)) {
      changes.push(`mode: ${current.mode} -> ${g.mode}`);
    }
  }

  return changes;
}

/**
 * Downloads a URL to a path on a remote node over SSH (with curl or wget on the node), optionally verifying a checksum, and manages the file's owner, group and mode. `check` reports drift without changing anything; `apply` downloads and converges.
 */
export const model = {
  type: "@swamp/cfgmgmt/fetch",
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
        "A numeric owner or group is compared as an id; no stored attributes change",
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
        "Add optional nodeHostKeys, allowInsecureUrl and requireChecksum (default false), connectTimeout (30) and timeout (600); http and ftp URLs and empty or partial checksums are now refused",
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
        "Check if the file has been downloaded and matches expected state (dry-run)",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: Context) => {
        const g = context.globalArgs;
        context.logger.info("Checking download {path} on {host}", {
          path: g.path,
          host: g.nodeHost,
        });
        try {
          validateRequest(g);
          const client = await connect(g);
          const current = await gather(client, g);
          const changes = detectChanges(g, current);
          const handle = await context.writeResource("state", g.nodeHost, {
            url: g.url,
            path: g.path,
            status: changes.length === 0 ? "compliant" : "non_compliant",
            current,
            changes,
            error: null,
            timestamp: new Date().toISOString(),
          });
          context.logger.info("Download {path} on {host} is {status}", {
            path: g.path,
            host: g.nodeHost,
            status: changes.length === 0 ? "compliant" : "non_compliant",
          });
          return { dataHandles: [handle] };
        } catch (err) {
          context.logger.error(
            "Check of download {path} failed on {host}: {error}",
            {
              path: g.path,
              host: g.nodeHost,
              error: errorMessage(err),
            },
          );
          await context.writeResource("state", g.nodeHost, {
            url: g.url,
            path: g.path,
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
      description: "Download a file from a URL to the remote node",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: Context) => {
        const g = context.globalArgs;
        context.logger.info("Applying download {path} on {host}", {
          path: g.path,
          host: g.nodeHost,
        });
        try {
          validateRequest(g);
          const client = await connect(g);
          const current = await gather(client, g);
          const changes = detectChanges(g, current);

          if (changes.length === 0) {
            const handle = await context.writeResource("state", g.nodeHost, {
              url: g.url,
              path: g.path,
              status: "compliant",
              current,
              changes: [],
              error: null,
              timestamp: new Date().toISOString(),
            });
            context.logger.info("Download {path} on {host} is {status}", {
              path: g.path,
              host: g.nodeHost,
              status: "compliant",
            });
            return { dataHandles: [handle] };
          }

          const so = sudoOpts(g);
          const needsDownload = changes.some((c) =>
            c.includes("download") || c.includes("checksum mismatch")
          );

          if (needsDownload) {
            const dir = g.path.substring(0, g.path.lastIndexOf("/"));
            if (dir) {
              await execChecked(
                client,
                `mkdir -p ${shellEscape(dir)}`,
                so,
                "mkdir",
              );
            }

            // Download beside the destination and move it into place only
            // once verified: an interrupted or mismatched download never
            // replaces a good file, nor leaves a partial file that a later
            // run without a checksum would accept as compliant.
            // mktemp, not a fixed name: a symlink planted at a predictable
            // name would have the download (as root) written through it.
            const stagePrefix = `${g.path}.swamp-fetch.`;
            const staged = (await execChecked(
              client,
              `mktemp ${shellEscape(`${stagePrefix}XXXXXX`)}`,
              so,
              "mktemp",
            )).stdout.trim();
            if (!staged.startsWith(stagePrefix)) {
              throw new Error(`mktemp returned an unexpected path: ${staged}`);
            }
            const discardStaged = () =>
              execSudo(client, `rm -f ${shellEscape(staged)}`, so);

            // Try curl first, fall back to wget
            const curlCheck = await execSudo(
              client,
              "command -v curl",
              so,
            );
            const tool = curlCheck.exitCode === 0 ? "curl" : "wget";
            if (tool === "wget") {
              try {
                wgetAllowed(g);
              } catch (err) {
                await discardStaged();
                throw err;
              }
            }
            const downloadCmd = downloadCommand(tool, g, staged);

            const dlResult = await execSudo(
              client,
              downloadCmd,
              so,
            );
            if (dlResult.exitCode !== 0) {
              await discardStaged();
              throw new Error(
                // wget -q prints nothing; the exit code (124 from
                // timeout(1), 4 for a network failure) is all there is.
                `Download failed (exit ${dlResult.exitCode})${
                  (dlResult.stderr || dlResult.stdout).trim()
                    ? `: ${(dlResult.stderr || dlResult.stdout).trim()}`
                    : ""
                }`,
              );
            }

            // Verify checksum after download
            const expected = expectedChecksum(g);
            if (expected) {
              const actualChecksum = await remoteHash(
                client,
                staged,
                so,
                checksumCmd(g.checksumType),
              ).catch(async (err) => {
                await discardStaged();
                throw err;
              });
              if (actualChecksum !== expected) {
                await discardStaged();
                throw new Error(
                  `Checksum verification failed: expected ${expected}, got ${actualChecksum}`,
                );
              }
            }

            try {
              await execChecked(
                client,
                `mv -f ${shellEscape(staged)} ${shellEscape(g.path)}`,
                so,
                "mv",
              );
            } catch (err) {
              await discardStaged();
              throw err;
            }
          }

          // Set ownership and permissions
          if (g.owner || g.group) {
            const ownership = g.group
              ? `${g.owner || ""}:${g.group}`
              : g.owner!;
            await execChecked(
              client,
              `chown ${shellEscape(ownership)} ${shellEscape(g.path)}`,
              so,
              "chown",
            );
          }
          if (g.mode) {
            await execChecked(
              client,
              `chmod ${g.mode} ${shellEscape(g.path)}`,
              so,
              "chmod",
            );
          }

          const updated = await gather(client, g);
          const handle = await context.writeResource("state", g.nodeHost, {
            url: g.url,
            path: g.path,
            status: "applied",
            current: updated,
            changes,
            error: null,
            timestamp: new Date().toISOString(),
          });
          context.logger.info("Download {path} on {host} is {status}", {
            path: g.path,
            host: g.nodeHost,
            status: "applied",
          });
          return { dataHandles: [handle] };
        } catch (err) {
          context.logger.error(
            "Apply of download {path} failed on {host}: {error}",
            {
              path: g.path,
              host: g.nodeHost,
              error: errorMessage(err),
            },
          );
          await context.writeResource("state", g.nodeHost, {
            url: g.url,
            path: g.path,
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
