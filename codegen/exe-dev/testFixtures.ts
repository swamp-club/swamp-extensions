// A small copy of the shape of exe.dev's SDK sources, for tests: enough
// commands and types to generate every model. Not the real SDK text.

import { parseSdk } from "./schemaParser.ts";
import type { ExeDevSchema } from "./types.ts";

export const COMMANDS_SOURCE = `
export interface LsOptions extends CallOptions {
  /** group VMs by none|tag */
  group?: "none" | "tag";
  /** show detailed information */
  l?: boolean;
}
export interface NewOptions extends ReadyOptions {
  /** number of CPUs */
  cpu?: number;
  /** egress policy */
  egress?: "integrations" | "all";
  /** environment variable in KEY=VALUE format (can be specified multiple times) */
  env?: string | readonly string[];
  /** VM name */
  name?: string;
  /** setup script; use /dev/stdin to pipe from stdin */
  "setup-script"?: string;
}
export interface StatOptions extends CallOptions {
  /** time range */
  range?: "24h" | "7d";
}
export class ExedevClient {
  readonly #transport: Transport;
  /**
   * List your VMs
   *
   * Usage: \`ls [-l] [name|pattern]\`
   *
   * Tag-scoped API keys may run this command.
   */
  async ls(name?: string, options?: LsOptions): Promise<VM[]> {
    return await this.#transport.call("ls", [name], options, { group: "string", l: "bool" }, true);
  }
  /** Create a new VM */
  async new(options?: NewOptions): Promise<VM> {
    const flags = options ?? {};
    return await this.#transport.call("new", [], flags, {
      comment: "string", cpu: "number", disk: "string", egress: "string", env: "repeated",
      integration: "repeated", memory: "string", name: "string", "registry-auth": "string",
      sandbox: "bool", "setup-script": "string", standalone: "bool", tag: "repeated",
    }, true);
  }
}
export class Account {
  readonly #transport: Transport;
  async integrationsAdd(type: string, options?: CallOptions) {
    return await this.#transport.call("integrations add", [type], options, {
      attach: "repeated", bearer: "string", comment: "string", default: "bool", for: "string",
      header: "repeated", name: "string", peer: "bool", target: "string", team: "bool",
    }, true);
  }
  async integrationsEdit(name: string, options?: CallOptions) {
    return await this.#transport.call("integrations edit", [name], options, {
      bearer: "string", "clear-header": "bool", comment: "string", header: "repeated", target: "string",
      team: "bool", "webhook-url": "string",
    }, true);
  }
  async sshKeyAdd(key: string, options?: CallOptions) {
    return await this.#transport.call("ssh-key add", [key], options, { ips: "string", tag: "string", vm: "nonempty" }, true);
  }
  async sshKeyGenerateApiKey(options?: CallOptions) {
    return await this.#transport.call("ssh-key generate-api-key", [], options, {
      cmds: "string", exp: "string", label: "string", vm: "string",
    }, true);
  }
}
export class VM {
  readonly #transport: Transport;
  async refresh() { return await this.#transport.call("ls", [this.name], undefined, {}, true); }
  async rm() { return await this.#transport.documents("rm", [this.name], undefined, {}); }
  async cp(options?: CallOptions) {
    return await this.#transport.call("cp", [this.name], options, { "copy-tags": "bool", egress: "string", sandbox: "bool" }, true);
  }
  async resize(options?: CallOptions) {
    return await this.#transport.call("resize", [this.name], options, { cpu: "number", disk: "string", memory: "string" }, true);
  }
  async stat(options?: StatOptions) {
    return await this.#transport.call("stat", [this.name], options, { range: "string" }, true);
  }
  async shelleyInstall() { return await this.#transport.call("shelley install", [this.name], undefined, {}, true); }
  async domainAdd(domain: string) {
    return await this.#transport.call("domain add", [this.name, domain], undefined, { wildcard: "bool" }, true);
  }
  async shareShow() { return await this.#transport.call("share show", [this.name], undefined, {}, true); }
  async shareReceiveEmail() {
    return await this.#transport.call("share receive-email", [this.name], undefined, { "reply-policy": "string" }, true);
  }
}
`;

export const TYPES_SOURCE = `
export type EgressPolicy = "integrations" | "all";
export interface VMRecord {
  vm_name: string;
  status: string;
  /** Absent when the VM has no tags. */
  tags?: string[];
  egress_policy?: EgressPolicy;
}
export interface VMListResponse { vms: VMRecord[]; }
export interface RmResponse { deleted: string[]; errors?: Record<string, string>; }
export interface ResizeResponse { vm_name: string; restart_required: boolean; pending?: true; }
export interface StatPoint { cpu: number; }
export interface StatResponse { name: string; points: StatPoint[] | null; }
export interface ShareLink { token: string; use_count: number; last_used_at: string | null; }
export interface ShareShowResponse { vm_name: string; status: "public" | "private"; links: ShareLink[]; }
export interface EmailStatus { vm_name: string; email_enabled: boolean; code?: string; }
export interface EmailChange extends EmailStatus { status: "success"; code?: number; }
export type ShareReceiveEmailResponse = EmailStatus | EmailChange;
export interface ShelleyInstallResponse { vm_name?: string; status?: string; error?: string; }
export interface GenerateAPIKeyResponse { label: string; token: string; namespace: string; fingerprint: string; expires_at?: string; }
export interface DomainAddResponse { vm_name: string; domain: string; wildcard?: boolean; error?: string; expected?: string; }
export interface CommandResults {
  "domain add": DomainAddResponse;
  ls: VMListResponse;
  resize: ResizeResponse;
  rm: RmResponse;
  "shelley install": ShelleyInstallResponse;
  "share receive-email": ShareReceiveEmailResponse;
  "share show": ShareShowResponse;
  stat: StatResponse;
  "ssh-key generate-api-key": GenerateAPIKeyResponse;
}
`;

export function fixtureSchema(): ExeDevSchema {
  return parseSdk(COMMANDS_SOURCE, TYPES_SOURCE, "fixture");
}
