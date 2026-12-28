// What the exe.dev provider generates, and what it deliberately does not.
// Every command in the schema must be claimed by a model or listed in
// SKIPPED_COMMANDS; every flag of a claimed command must be accounted for.
// See codegen/designs/exe-dev.md.

/** What a model does with one command. */
export interface CommandUse {
  /**
   * Flags that become arguments, generated from the schema so that a new one
   * needs no change here. `args` puts them on the model, or on the method.
   */
  generated?: boolean;
  /** Flags the runtime code writes itself; each must exist */
  used?: string[];
  /** Flags left out, with the reason */
  ignored?: Record<string, string>;
  /** Response fields the runtime code reads; each must exist */
  reads?: string[];
}

const TEAM_INTEGRATION = "Planned; needs a team plan to test";

export const MODELS = {
  vm: {
    "new": {
      generated: true,
      ignored: { sandbox: "alias of --standalone" },
      reads: ["vm_name", "error"],
    },
    "ls": {
      used: ["l"],
      ignored: { group: "changes how the CLI prints the list" },
      reads: ["vms"],
    },
    "cp": {
      generated: true,
      ignored: { sandbox: "alias of --standalone" },
    },
    "rm": { reads: ["deleted", "errors"] },
    "resize": {
      used: ["cpu", "memory", "disk"],
      reads: ["restart_required", "disk_resize_pending_approval"],
    },
    "egress": {},
    "comment": {},
    "tag": { used: ["d"] },
    "pause": {},
    "resume": { reads: ["cold_booted"] },
    "restart": {},
    "rename": {},
    "stat": { generated: true },
    "ssh": {},
    "shelley install": { reads: ["error"] },
  },
  share: {
    "share show": {
      ignored: { qr: "prints a QR code" },
      reads: [
        "status",
        "port",
        "users",
        "links",
        "teams",
        "team_access",
        "team_ssh",
        "team_shelley",
      ],
    },
    "share port": {},
    "share set-public": {},
    "share set-private": {},
    "share add": {
      used: ["message", "root"],
      ignored: { qr: "prints a QR code" },
    },
    "share remove": { used: ["root"] },
    "share add-link": {
      ignored: { qr: "prints a QR code" },
      reads: ["token", "url"],
    },
    "share remove-link": {},
    "share receive-email": { used: ["reply-policy"] },
  },
  integration: {
    "integrations add": {
      generated: true,
      used: ["name", "attach"],
      ignored: {
        default: "the same as type reflection, attached to auto:all",
        for: "limits every attachment at once; the attach method does each",
        team: TEAM_INTEGRATION,
      },
    },
    "integrations edit": {
      generated: true,
      ignored: {
        "clear-header": "the same as --no-auth for headers",
        team: TEAM_INTEGRATION,
        "webhook-url": "given in secretOptions, as add does not list it",
      },
    },
    "integrations show": { ignored: { team: TEAM_INTEGRATION } },
    "integrations list": {
      ignored: {
        available: "lists what could be added",
        usage: "Planned; usage by VM",
      },
    },
    "integrations attach": {
      used: ["for", "until"],
      ignored: { team: TEAM_INTEGRATION },
    },
    "integrations detach": { ignored: { team: TEAM_INTEGRATION } },
    "integrations rename": { ignored: { team: TEAM_INTEGRATION } },
    "integrations remove": { ignored: { team: TEAM_INTEGRATION } },
  },
  "ssh-key": {
    "ssh-key add": { generated: true },
    "ssh-key list": {},
    "ssh-key rename": {},
    "ssh-key remove": {},
  },
  "api-key": {
    "ssh-key generate-api-key": {
      generated: true,
      used: ["label"],
      reads: ["token"],
    },
    "ssh-key list": {},
    "ssh-key rename": {},
    "ssh-key remove": {},
  },
  domain: {
    "domain add": {
      used: ["wildcard"],
      reads: ["error", "expected", "delegation_name", "delegation_target"],
    },
    "domain ls": { used: ["a"] },
    "domain rm": {},
  },
  backup: {
    "backup new": {},
    "backup list": {},
    "backup status": {},
    "backup restore": {},
    "backup vacuum": {},
  },
} satisfies Record<string, Record<string, CommandUse>>;

/**
 * Commands that models use although the SDK does not have them, and where they
 * were read instead. One that appears in the SDK is an error, so that it moves
 * under the same checks as the rest.
 */
const BACKUP_HELP = "`--help` and exe.dev/docs/vm-backups, 2026-12-28";
export const DOCUMENTED_COMMANDS: Record<string, string> = {
  "backup new": BACKUP_HELP,
  "backup list": BACKUP_HELP,
  "backup status": BACKUP_HELP,
  "backup restore": BACKUP_HELP,
  "backup vacuum": BACKUP_HELP,
};

/**
 * Global argument names that differ from the flag's camelCase form. They apply
 * to flags that take several values.
 */
export const ARG_NAMES: Record<string, string> = {
  tag: "tags",
  integration: "integrations",
  vm: "vms",
  header: "headers",
  "host-key": "hostKeys",
};

/** Flags written from a KEY/value record. */
export const ENV_FLAGS = ["env"];

/**
 * Text for flags whose own help is about typing them on a command line. A key
 * may name one command, as in "ssh-key add --tag".
 */
export const FLAG_DESCRIPTIONS: Record<string, string> = {
  env: "Environment variables. Supply secret values with vault.get(...) " +
    "expressions",
  cpu: "Number of CPUs (default 2)",
  integration: "Names of the integrations to attach",
  name: "VM name, needed by create",
  tag: "Tags on the VM",
  "registry-auth": "Credentials for a private container registry, as " +
    "USERNAME:PASSWORD, for the registry hosting image",
  "setup-script": "Script to run on first boot (max 10KiB)",
  bearer: "Bearer token that exe.dev adds to each request",
  header: "Headers that exe.dev adds to each request, as Name:value. " +
    "Supply secret values with vault.get(...) expressions",
  "host-key": "Host keys for type ssh-key: authorized_keys or known_hosts " +
    "lines, or * for any",
  "step-up-require-passkey": "Like stepUp, but approving requires your passkey",
  "integrations add --comment": "Comment stored with the integration",
  "ssh-key add --tag": "Limit the key to VMs with this tag",
  "ssh-key add --vm": "Limit the key to these VMs",
  "ssh-key add --ssh-user":
    "With vms, the Unix user to log in as (default: the VM's default user)",
  "ssh-key generate-api-key --cmds": "Commands the key may run, separated by " +
    "commas. Without it exe.dev chooses a default set",
  "ssh-key generate-api-key --tag": "Limit the key to VMs with this tag",
  "ssh-key generate-api-key --vm":
    "Make a key for this VM's HTTPS endpoints instead of exe.dev commands",
};

/** Flags holding credentials: marked sensitive in the schema. */
export const SENSITIVE_FLAGS = ["registry-auth", "bearer"];

/**
 * Flags whose value may hold a secret the user put there. They are kept out
 * of error messages, but not marked sensitive: swamp refuses literal values
 * for sensitive arguments, and most of these are not secret.
 */
export const REDACTED_FLAGS = [
  ...SENSITIVE_FLAGS,
  "env",
  "setup-script",
  "prompt",
  "header",
];

const NO_RESPONSE_TYPE =
  "Planned; the SDK publishes no response type, so it needs recorded responses";
const TEAM = "Planned; needs a team plan to record and test responses";
const BILLING = "Billing and payment, not infrastructure";
const PERSONAL = "Personal account feature, not infrastructure";

/** Commands with no model, and why. */
export const SKIPPED_COMMANDS: Record<string, string> = {
  "integrations catalog": NO_RESPONSE_TYPE,
  "integrations setup chatgpt": NO_RESPONSE_TYPE,
  "integrations setup execonnect": NO_RESPONSE_TYPE,
  "integrations setup github": NO_RESPONSE_TYPE,
  "integrations test": "API keys may not run it",
  "pool adopt": TEAM,
  "pool delete": TEAM,
  "pool detach": TEAM,
  "pool list": TEAM,
  "pool new": TEAM,
  "pool rename": TEAM,
  "pool resize": TEAM,
  "team": TEAM,
  "team add": TEAM,
  "team auth": TEAM,
  "team auth require-oidc": TEAM,
  "team auth set": TEAM,
  "team disable": TEAM,
  "team members": TEAM,
  "team remove": TEAM,
  "team rename": TEAM,
  "team role": TEAM,
  "team settings": TEAM,
  "team settings auto-join": TEAM,
  "team settings core-sharing": TEAM,
  "team settings llm-gateway": TEAM,
  "team settings public-sharing": TEAM,
  "team settings session-length": TEAM,
  "team settings standalone": TEAM,
  "team settings vm-placement": TEAM,
  "team settings vm-placement default": TEAM,
  "team settings vm-placement member-pool": TEAM,
  "team settings vm-placement pool": TEAM,
  "team settings vm-placement poolless": TEAM,
  "team settings vm-sharing": TEAM,
  "team transfer": TEAM,
  "team usage": TEAM,
  "team vm ls": TEAM,
  "team billing plan": BILLING,
  "team billing update": BILLING,
  "billing activate": BILLING,
  "billing capacity": BILLING,
  "billing credits": BILLING,
  "billing credits buy": BILLING,
  "billing credits transactions": BILLING,
  "billing credits usage": BILLING,
  "billing invoices": BILLING,
  "billing invoices list": BILLING,
  "billing invoices show": BILLING,
  "billing manage": BILLING,
  "billing payment": BILLING,
  "billing payment default": BILLING,
  "billing payment list": BILLING,
  "billing payment remove": BILLING,
  "billing plan": BILLING,
  "billing provider link": BILLING,
  "billing receipts": BILLING,
  "billing rewards": BILLING,
  "billing statement": BILLING,
  "billing update": BILLING,
  "billing usage": BILLING,
  "invite": PERSONAL,
  "invite activity": PERSONAL,
  "invite link": PERSONAL,
  "invite manage": PERSONAL,
  "invite request": PERSONAL,
  "invite rewards": PERSONAL,
  "invite set-reward": PERSONAL,
  "invite show": PERSONAL,
  "browser": "Creates a browser login link for a person",
  "doc": "Prints documentation",
  "grant-support-root": "Lets exe.dev staff into a VM: a person's decision",
  "set-region": "Account preference; no command reads it back on its own",
  "whoami": "Account identity, not a managed resource",
};
