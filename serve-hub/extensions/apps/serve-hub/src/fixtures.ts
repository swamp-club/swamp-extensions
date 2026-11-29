// Members as a hub sends them, for tests.

import type {
  FederationMember,
  FederationMemberFingerprint,
} from "@swamp-club/app-sdk";

export const HUB_VERSION = "20261126.232111.0-sha.88d06532";

/**
 * The three ways a serve can be set up, as swamp derives them
 * (resolveDeploymentMode): a filesystem datastore is always local; an
 * extension datastore with a control plane is durable, limited when its only
 * vault is the file-based local_encryption.
 */
export const PROFILES = {
  local: {
    deploymentMode: "local",
    datastoreKind: "filesystem",
    datastoreFormat: "v2",
    vaultKinds: ["local_encryption"],
  },
  durable: {
    deploymentMode: "durable",
    datastoreKind: "@swamp/s3-datastore",
    datastoreFormat: "v3",
    vaultKinds: ["@swamp/aws-sm"],
  },
  limited: {
    deploymentMode: "durable (limited)",
    datastoreKind: "@swamp/s3-datastore",
    datastoreFormat: "v3",
    vaultKinds: ["local_encryption"],
  },
} as const;

export type Profile = keyof typeof PROFILES;

/** A profile's fingerprint fields, ready to spread into a fingerprint. */
export function profile(
  name: Profile,
): Pick<
  FederationMemberFingerprint,
  "deploymentMode" | "datastoreKind" | "datastoreFormat" | "vaultKinds"
> {
  const p = PROFILES[name];
  return { ...p, vaultKinds: [...p.vaultKinds] };
}

export const OLD_VERSION = "20261120.101010.0-sha.aaaaaaaa";

export function fingerprint(
  over: Partial<FederationMemberFingerprint> = {},
): FederationMemberFingerprint {
  return {
    swampVersion: HUB_VERSION,
    platform: "linux",
    arch: "x86_64",
    serveYamlVersion: 2,
    ...profile("durable"),
    authMode: "token",
    tls: true,
    remoteOnly: false,
    loopbackOnly: false,
    federationRole: "member",
    extensions: [{ name: "@swamp/aws-ec2", version: "2026.11.01.1" }],
    settingsHash: "a".repeat(64),
    workers: { total: 2, byVersion: { [HUB_VERSION]: 2 }, byLabelKey: {} },
    team: null,
    startedAt: "2026-11-26T10:00:00.000Z",
    ready: true,
    ...over,
  };
}

const uuid = (n: number) =>
  `00000000-0000-4000-8000-${n.toString(16).padStart(12, "0")}`;

export function member(
  name: string,
  over: Partial<FederationMember> = {},
): FederationMember {
  return {
    memberId: uuid(name.length),
    name,
    role: "member",
    status: "online",
    fingerprint: fingerprint(),
    instances: [{
      instanceId: uuid(1),
      swampVersion: HUB_VERSION,
      firstSeen: "2026-11-26T10:00:00.000Z",
    }],
    joinedAt: "2026-11-26T10:00:00.000Z",
    live: {
      lastSeenAt: "2026-11-26T12:00:00.000Z",
      instances: [{
        instanceId: uuid(1),
        lastSeenAt: "2026-11-26T12:00:00.000Z",
        runtime: {
          team: { role: "leader", nodes: 3 },
          startedAt: "2026-11-26T10:00:00.000Z",
          ready: true,
        },
      }],
    },
    ...over,
  };
}

/** A member as a hub before Unit 4.1 sends it: no live view at all. */
export function olderHubMember(name: string): FederationMember {
  const { live: _live, ...rest } = member(name);
  return rest as FederationMember;
}

export { uuid };
