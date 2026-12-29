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
import {
  execSudo,
  getConnection,
  shellEscape,
  writeFileAs,
} from "./_lib/ssh.ts";
import type { SshConn } from "./_lib/ssh.ts";
import { errorMessage, type ModelContext } from "./_lib/context.ts";
import { execChecked, RecordedFailure } from "./_lib/checks.ts";

const GlobalArgsSchema = z.object({
  service: z.string()
    .max(255, "a unit name is at most 255 characters")
    .regex(
      /^[A-Za-z0-9:_@\\][A-Za-z0-9:_.@\\-]*$/,
      "a unit name uses letters, digits, ':', '_', '.', '@', '\\' or '-', and does not start with '.' or '-'",
    )
    .refine((v) => !v.includes(".."), "a unit name cannot contain '..'")
    .describe("Service name (e.g. nginx or nginx.service)"),
  ensure: z.enum(["running", "stopped", "absent"]).optional().describe(
    "Whether the service should be running or stopped, or absent: stopped, disabled, its unit file under /etc/systemd/system removed and systemd reloaded",
  ),
  enabled: z.boolean().optional().describe(
    "Whether the service should be enabled at boot",
  ),
  unitFile: z.string().optional().describe(
    "Full content of a systemd unit file to deploy",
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
type Current = z.infer<typeof StateSchema>["current"];

function sudoOpts(g: GlobalArgs) {
  return {
    become: g.become,
    becomeUser: g.becomeUser,
    becomePassword: g.becomePassword,
  };
}

const StateSchema = z.object({
  service: z.string().describe("Service name"),
  status: z.enum(["compliant", "non_compliant", "applied", "failed"]).describe(
    "Compliance status",
  ),
  current: z.object({
    loaded: z.boolean().describe("Whether the unit is loaded"),
    active: z.string().describe("Active state (e.g. active, inactive, failed)"),
    enabled: z.string().describe("Unit file state (e.g. enabled, disabled)"),
  }).describe("Current service state"),
  changes: z.array(z.string()).describe("List of changes detected or applied"),
  error: z.string().nullable().describe("Error message if status is failed"),
  timestamp: z.string().describe("ISO 8601 timestamp"),
});

const LogsSchema = z.object({
  service: z.string().describe("Service name"),
  output: z.string().describe("Journal log output"),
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

function unitFilePath(service: string) {
  return service.includes(".")
    ? `/etc/systemd/system/${service}`
    : `/etc/systemd/system/${service}.service`;
}

async function gather(
  client: SshConn,
  service: string,
  g: GlobalArgs,
): Promise<Current> {
  // A failed or empty systemctl show (sudo refused, systemd not running) must
  // not read as an inactive unit: ensure=absent would then remove the file of
  // a unit that is still running.
  const result = await execChecked(
    client,
    `systemctl show ${
      shellEscape(service)
    } --property=LoadState,ActiveState,UnitFileState --no-pager`,
    sudoOpts(g),
    "systemctl show",
  );
  const props = new Map<string, string>();
  for (const line of result.stdout.split("\n")) {
    const eq = line.indexOf("=");
    if (eq > 0) {
      props.set(line.slice(0, eq), line.slice(eq + 1).trim());
    }
  }
  if (!props.get("ActiveState")) {
    throw new Error(
      `systemctl show reported no ActiveState for ${service}: ${result.stdout.trim()}`,
    );
  }
  return {
    loaded: props.get("LoadState") === "loaded",
    active: props.get("ActiveState") || "unknown",
    enabled: props.get("UnitFileState") || "unknown",
  };
}

/**
 * ensure=absent removes the unit, so asking for it to be enabled or for a
 * unit file to be deployed at the same time contradicts itself.
 */
function validateArgs(g: GlobalArgs) {
  if (g.ensure !== "absent") return;
  if (g.enabled === true) {
    throw new Error("enabled cannot be true when ensure is absent");
  }
  if (g.unitFile !== undefined) {
    throw new Error("unitFile cannot be set when ensure is absent");
  }
}

/**
 * What ensure=absent still has to do. Only the unit file this model deploys
 * (under /etc/systemd/system) is removed: a unit shipped by a package under
 * /usr/lib/systemd/system is stopped and disabled but its file stays, and
 * drop-in directories are left to the models that manage them.
 */
async function detectAbsentChanges(
  client: SshConn,
  g: GlobalArgs,
  current: Current,
) {
  const changes: string[] = [];
  // Anything still running or changing state (activating in a restart loop,
  // reloading, deactivating) is stopped, which also cancels a pending restart.
  if (!["inactive", "failed"].includes(current.active)) {
    changes.push("stop service");
  }
  // Not "indirect": disabling an indirect unit disables the units its Also=
  // names, which are other units the definition does not manage.
  if (["enabled", "linked"].includes(current.enabled)) {
    changes.push("disable service");
  }
  if (["enabled-runtime", "linked-runtime"].includes(current.enabled)) {
    changes.push("disable service (runtime)");
  }
  // A mask (a symlink to /dev/null) is left in place: removing it would let
  // a packaged unit start again. A dangling symlink still counts as a file.
  const path = shellEscape(unitFilePath(g.service));
  const probe = await execChecked(
    client,
    `if [ -L ${path} ] && [ "$(readlink ${path})" = /dev/null ]; then echo M; ` +
      `elif [ -e ${path} ] || [ -L ${path} ]; then echo Y; else echo N; fi`,
    sudoOpts(g),
    "unit file probe",
  );
  if (probe.stdout.trim() === "Y") changes.push("remove unit file");
  // reset-failed exits non-zero for a unit that is not loaded, so it only
  // runs for a unit systemd still holds in the failed state.
  if (current.active === "failed") changes.push("reset failed state");
  return changes;
}

async function detectChanges(
  client: SshConn,
  g: GlobalArgs,
  current: Current,
) {
  if (g.ensure === "absent") return detectAbsentChanges(client, g, current);

  const changes: string[] = [];

  if (g.unitFile !== undefined) {
    const path = unitFilePath(g.service);
    const result = await execSudo(
      client,
      `cat ${shellEscape(path)} 2>/dev/null`,
      sudoOpts(g),
    );
    if (result.exitCode !== 0) {
      changes.push("create unit file");
    } else if (result.stdout !== g.unitFile) {
      changes.push("update unit file");
    }
  }

  if (g.enabled !== undefined) {
    const isEnabled = current.enabled === "enabled";
    if (g.enabled && !isEnabled) changes.push("enable service");
    if (!g.enabled && isEnabled) changes.push("disable service");
  }

  if (g.ensure !== undefined) {
    const isActive = current.active === "active";
    if (g.ensure === "running" && !isActive) changes.push("start service");
    if (g.ensure === "stopped" && isActive) changes.push("stop service");
  }

  return changes;
}

/**
 * Reads the unit's state after a method has acted. A failure here must not
 * replace the record of what was done, so it is returned as an error for the
 * caller to report alongside the changes, with an empty state.
 */
async function gatherAfter(
  client: SshConn,
  g: GlobalArgs,
): Promise<{ current: Current; error: string | null }> {
  try {
    return { current: await gather(client, g.service, g), error: null };
  } catch (err) {
    return {
      current: emptyCurrent(),
      error: `reading state afterwards: ${errorMessage(err)}`,
    };
  }
}

const SETTLE_SECONDS = 3;
const ACTIVATING_LIMIT_SECONDS = 30;
const SETTLE_MARK = "__swamp_settled__";

function showProps(text: string): Map<string, string> {
  const props = new Map<string, string>();
  for (const line of text.split("\n")) {
    const eq = line.indexOf("=");
    if (eq > 0) props.set(line.slice(0, eq), line.slice(eq + 1).trim());
  }
  return props;
}

/**
 * `systemctl start` and `restart` return once systemd has started the job, so
 * a simple service whose program cannot run, or that exits at once, is
 * reported as started and fails just after. This reads the unit, waits
 * a few seconds and reads it again (waiting longer while it is still
 * activating), all in one command on the host, and returns why the unit did
 * not stay up, or null. Only evidence of a failure counts: a oneshot unit that
 * finished with Result=success is not one.
 */
async function startFailure(
  client: SshConn,
  g: GlobalArgs,
  verb: "start" | "restart",
): Promise<string | null> {
  const unit = shellEscape(g.service);
  const show =
    `systemctl show ${unit} --property=ActiveState,SubState,Result,NRestarts --no-pager`;
  const value = (p: string) => `$(systemctl show ${unit} -p ${p} --value)`;
  const command = [
    show,
    `echo ${SETTLE_MARK}`,
    `sleep ${SETTLE_SECONDS}`,
    "i=0",
    `while [ "$i" -lt ${ACTIVATING_LIMIT_SECONDS} ]; do ` +
    `[ "${value("SubState")}" = auto-restart ] && break; ` +
    `case "${value("ActiveState")}" in activating|reloading) ` +
    `sleep 1; i=$((i+1)) ;; *) break ;; esac; done`,
    show,
  ].join("; ");
  const r = await execSudo(client, command, sudoOpts(g));
  const [first, last] = r.stdout.split(`${SETTLE_MARK}\n`);
  if (r.exitCode !== 0 || last === undefined) {
    return `reading ${g.service} after ${verb}: ${
      r.stderr.trim() || `exit ${r.exitCode}`
    }`;
  }
  const before = showProps(first);
  const after = showProps(last);
  const restarts = (m: Map<string, string>) =>
    /^\d+$/.test(m.get("NRestarts") ?? "") ? Number(m.get("NRestarts")) : null;
  const restartsBefore = restarts(before);
  const restartsAfter = restarts(after);
  const reasons: string[] = [];
  if ([before, after].some((m) => m.get("ActiveState") === "failed")) {
    reasons.push("it failed");
  }
  if ([before, after].some((m) => m.get("SubState") === "auto-restart")) {
    reasons.push("it is restarting in a loop");
  }
  if (
    restartsBefore !== null && restartsAfter !== null &&
    restartsAfter > restartsBefore
  ) {
    reasons.push(
      `systemd restarted it ${restartsAfter - restartsBefore} time(s)`,
    );
  }
  if (after.has("Result") && after.get("Result") !== "success") {
    reasons.push(`its last result was ${after.get("Result")}`);
  }
  if (reasons.length === 0) return null;
  const state = ["ActiveState", "SubState", "Result", "NRestarts"]
    .filter((p) => after.has(p))
    .map((p) => `${p}=${after.get(p)}`)
    .join(" ");
  return `${verb}: ${g.service} did not stay running after systemctl ${verb} succeeded: ${
    reasons.join(", ")
  } (${state})`;
}

/**
 * States `systemctl enable` can leave a unit in when it worked: `generated`
 * for a SysV script enabled through systemd-sysv-install, `indirect` for a
 * unit whose [Install] section only names others with Also=.
 */
const ENABLED_STATES = [
  "enabled",
  "enabled-runtime",
  "linked",
  "linked-runtime",
  "alias",
  "generated",
  "indirect",
];

/** Why a unit `systemctl enable` accepted is still not enabled, or null. */
function enableFailure(service: string, enabled: string): string | null {
  if (ENABLED_STATES.includes(enabled)) return null;
  if (enabled === "static") {
    return `enable: ${service} is static, it has no [Install] section, so systemctl enable cannot enable it`;
  }
  return `enable: ${service} is ${enabled} after systemctl enable, not enabled`;
}

function emptyCurrent(): Current {
  return { loaded: false, active: "unknown", enabled: "unknown" };
}

/**
 * Manages a systemd service over SSH: `check` reports drift, `apply`
 * deploys an optional unit file and converges the running and enabled state,
 * `restart` restarts the service unconditionally and `logs` records recent
 * journal output.
 */
export const model = {
  type: "@swamp/cfgmgmt/systemd",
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
        "Adds ensure absent; service must be a valid unit name; no stored attributes change",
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
    logs: {
      description: "Journal log output for the service",
      schema: LogsSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    check: {
      description: "Check if service matches desired state (dry-run)",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: Context) => {
        const g = context.globalArgs;
        context.logger.info("Checking service {service} on {host}", {
          service: g.service,
          host: g.nodeHost,
          ensure: g.ensure,
          enabled: g.enabled,
        });
        try {
          validateArgs(g);
          const client = await connect(g);
          const current = await gather(client, g.service, g);
          const changes = await detectChanges(client, g, current);

          const handle = await context.writeResource("state", g.nodeHost, {
            service: g.service,
            status: changes.length === 0 ? "compliant" : "non_compliant",
            current,
            changes,
            error: null,
            timestamp: new Date().toISOString(),
          });
          context.logger.info(
            "Service {service} on {host} is {status}: {changes}",
            {
              service: g.service,
              host: g.nodeHost,
              status: changes.length === 0 ? "compliant" : "non_compliant",
              changes,
            },
          );
          return { dataHandles: [handle] };
        } catch (err) {
          context.logger.error(
            "Service {service} check failed on {host}: {error}",
            { service: g.service, host: g.nodeHost, error: errorMessage(err) },
          );
          await context.writeResource("state", g.nodeHost, {
            service: g.service,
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
      description: "Apply desired service state to the remote node",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: Context) => {
        const g = context.globalArgs;
        context.logger.info("Applying service {service} on {host}", {
          service: g.service,
          host: g.nodeHost,
          ensure: g.ensure,
          enabled: g.enabled,
        });
        try {
          validateArgs(g);
          const client = await connect(g);
          const current = await gather(client, g.service, g);
          const changes = await detectChanges(client, g, current);

          if (changes.length === 0) {
            const handle = await context.writeResource("state", g.nodeHost, {
              service: g.service,
              status: "compliant",
              current,
              changes: [],
              error: null,
              timestamp: new Date().toISOString(),
            });
            context.logger.info(
              "Service {service} on {host} is already compliant",
              { service: g.service, host: g.nodeHost },
            );
            return { dataHandles: [handle] };
          }

          const errors: string[] = [];

          const so = sudoOpts(g);
          if (
            changes.includes("create unit file") ||
            changes.includes("update unit file")
          ) {
            const path = unitFilePath(g.service);
            // Non-null: these changes are only produced when g.unitFile is set.
            await writeFileAs(client, path, g.unitFile!, so);
            const reload = await execSudo(
              client,
              "systemctl daemon-reload",
              so,
            );
            if (reload.exitCode !== 0) {
              errors.push(`daemon-reload: ${reload.stderr}`);
            }
          }

          if (changes.includes("enable service")) {
            const r = await execSudo(
              client,
              `systemctl enable ${shellEscape(g.service)}`,
              so,
            );
            if (r.exitCode !== 0) errors.push(`enable: ${r.stderr}`);
          } else if (changes.includes("disable service")) {
            const r = await execSudo(
              client,
              `systemctl disable ${shellEscape(g.service)}`,
              so,
            );
            if (r.exitCode !== 0) errors.push(`disable: ${r.stderr}`);
          }

          if (changes.includes("start service")) {
            const r = await execSudo(
              client,
              `systemctl start ${shellEscape(g.service)}`,
              so,
            );
            if (r.exitCode !== 0) {
              errors.push(`start: ${r.stderr}`);
            } else {
              const failure = await startFailure(client, g, "start");
              if (failure) errors.push(failure);
            }
          } else if (changes.includes("stop service")) {
            const r = await execSudo(
              client,
              `systemctl stop ${shellEscape(g.service)}`,
              so,
            );
            if (r.exitCode !== 0) errors.push(`stop: ${r.stderr}`);
          }

          if (changes.includes("disable service (runtime)")) {
            const r = await execSudo(
              client,
              `systemctl disable --runtime ${shellEscape(g.service)}`,
              so,
            );
            if (r.exitCode !== 0) errors.push(`disable --runtime: ${r.stderr}`);
          }

          // ensure=absent: the unit is stopped and disabled above. Its file
          // goes only if that worked: removing the file of a unit that is
          // still running would leave it beyond systemd's control.
          if (g.ensure === "absent" && errors.length === 0) {
            if (changes.includes("remove unit file")) {
              const rm = await execSudo(
                client,
                `rm -f ${shellEscape(unitFilePath(g.service))}`,
                so,
              );
              if (rm.exitCode !== 0) {
                errors.push(`remove unit file: ${rm.stderr}`);
              } else {
                const reload = await execSudo(
                  client,
                  "systemctl daemon-reload",
                  so,
                );
                if (reload.exitCode !== 0) {
                  errors.push(`daemon-reload: ${reload.stderr}`);
                }
              }
            }
            // Asked after the stop, not before: a service that exits non-zero
            // on SIGTERM is failed only because of the stop above.
            const isFailed = await execSudo(
              client,
              `systemctl is-failed --quiet ${shellEscape(g.service)}`,
              so,
            );
            if (errors.length === 0 && isFailed.exitCode === 0) {
              if (!changes.includes("reset failed state")) {
                changes.push("reset failed state");
              }
              const r = await execSudo(
                client,
                `systemctl reset-failed ${shellEscape(g.service)}`,
                so,
              );
              if (r.exitCode !== 0) errors.push(`reset-failed: ${r.stderr}`);
            }
          }

          const after = await gatherAfter(client, g);
          if (after.error) errors.push(after.error);
          const updated = after.current;
          if (
            changes.includes("enable service") && !after.error &&
            !errors.some((e) => e.startsWith("enable:"))
          ) {
            const failure = enableFailure(g.service, updated.enabled);
            if (failure) errors.push(failure);
          }
          const failed = errors.length > 0;
          const handle = await context.writeResource("state", g.nodeHost, {
            service: g.service,
            status: failed ? "failed" : "applied",
            current: updated,
            changes,
            error: failed ? errors.join("; ") : null,
            timestamp: new Date().toISOString(),
          });
          if (failed) throw new RecordedFailure(errors.join("; "));
          context.logger.info(
            "Applied {changes} to service {service} on {host}",
            { service: g.service, host: g.nodeHost, changes },
          );
          return { dataHandles: [handle] };
        } catch (err) {
          context.logger.error(
            "Service {service} apply failed on {host}: {error}",
            { service: g.service, host: g.nodeHost, error: errorMessage(err) },
          );
          if (err instanceof RecordedFailure) throw err;
          await context.writeResource("state", g.nodeHost, {
            service: g.service,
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
    restart: {
      description: "Restart the service (imperative, always runs)",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: Context) => {
        const g = context.globalArgs;
        context.logger.info("Restarting service {service} on {host}", {
          service: g.service,
          host: g.nodeHost,
        });
        try {
          const client = await connect(g);
          const result = await execSudo(
            client,
            `systemctl restart ${shellEscape(g.service)}`,
            sudoOpts(g),
          );
          const restartFailed = result.exitCode !== 0;
          const stayed = restartFailed
            ? null
            : await startFailure(client, g, "restart");
          const after = await gatherAfter(client, g);
          const current = after.current;

          const detail = result.stderr.trim();
          const errorMsg = [
            ...(restartFailed
              ? [
                `systemctl restart failed with exit code ${result.exitCode}${
                  detail ? `: ${detail}` : ""
                }`,
              ]
              : []),
            ...(stayed ? [stayed] : []),
            ...(after.error ? [after.error] : []),
          ].join("; ");
          const failed = errorMsg !== "";
          const handle = await context.writeResource("state", g.nodeHost, {
            service: g.service,
            status: failed ? "failed" : "applied",
            current,
            changes: ["restart service"],
            error: failed ? errorMsg : null,
            timestamp: new Date().toISOString(),
          });
          if (failed) throw new RecordedFailure(errorMsg);
          context.logger.info("Restarted service {service} on {host}", {
            service: g.service,
            host: g.nodeHost,
          });
          return { dataHandles: [handle] };
        } catch (err) {
          context.logger.error(
            "Service {service} restart failed on {host}: {error}",
            { service: g.service, host: g.nodeHost, error: errorMessage(err) },
          );
          if (err instanceof RecordedFailure) throw err;
          await context.writeResource("state", g.nodeHost, {
            service: g.service,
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
    logs: {
      description: "Fetch recent journal logs for the service",
      arguments: z.object({
        lines: z.number().int().positive().default(100).describe(
          "Number of journal lines to fetch",
        ),
      }),
      execute: async (args: { lines: number }, context: Context) => {
        const g = context.globalArgs;
        context.logger.info(
          "Fetching {lines} journal lines for {service} on {host}",
          { service: g.service, host: g.nodeHost, lines: args.lines },
        );
        // The catch only logs: the logs resource has no error field, and
        // writing empty output on failure would make an SSH or journalctl
        // error look like "no logs". Failures propagate instead.
        try {
          const client = await connect(g);
          const result = await execChecked(
            client,
            `journalctl -u ${
              shellEscape(g.service)
            } --no-pager -n ${args.lines}`,
            sudoOpts(g),
            "journalctl",
          );

          const handle = await context.writeResource("logs", g.nodeHost, {
            service: g.service,
            output: result.stdout,
            timestamp: new Date().toISOString(),
          });
          context.logger.info("Fetched journal logs for {service} on {host}", {
            service: g.service,
            host: g.nodeHost,
          });
          return { dataHandles: [handle] };
        } catch (err) {
          context.logger.error(
            "Service {service} log fetch failed on {host}: {error}",
            { service: g.service, host: g.nodeHost, error: errorMessage(err) },
          );
          throw err;
        }
      },
    },
  },
  reports: [],
};
