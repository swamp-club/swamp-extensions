import type { MemberStatus } from "./fleet/members.ts";
import { NOT_REPORTED } from "./fleet/members.ts";

/** Status colours from the bridge's tokens, so both themes stay readable. */
export const STATUS_COLOR: Record<MemberStatus, string> = {
  online: "var(--swamp-success)",
  stale: "var(--swamp-warning)",
  offline: "var(--swamp-danger)",
  removed: "var(--swamp-cancelled)",
};

export const STATUSES: readonly MemberStatus[] = [
  "online",
  "stale",
  "offline",
  "removed",
];

/** "42 s ago", "5 min ago", "3 h ago", "2 d ago"; null is not reported. */
export function ago(iso: string | null, now: number = Date.now()): string {
  if (iso === null) return NOT_REPORTED;
  const then = Date.parse(iso);
  if (Number.isNaN(then)) return iso;
  // round down: 2.4 minutes is "2 min ago", never "3"
  const s = Math.max(0, Math.floor((now - then) / 1000));
  if (s < 60) return `${s} s ago`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m} min ago`;
  const h = Math.floor(m / 60);
  if (h < 48) return `${h} h ago`;
  return `${Math.floor(h / 24)} d ago`;
}

export function when(iso: string | null): string {
  if (iso === null) return NOT_REPORTED;
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleString();
}

export function yesNo(value: boolean | null): string {
  if (value === null) return NOT_REPORTED;
  return value ? "yes" : "no";
}

export type View = "map" | "table";

/** Which view is showing, and which member's panel is open beside it. */
export interface Route {
  readonly view: View;
  readonly member: string | null;
}

/** "/" and "/table", with "/member/<name>" after either to open a panel. */
export function routePath(route: Route): string {
  const base = route.view === "table" ? "/table" : "";
  const member = route.member === null
    ? ""
    : `/member/${encodeURIComponent(route.member)}`;
  return `${base}${member}` || "/";
}

export function parseRoute(path: string): Route {
  const match = /^(\/table)?(?:\/member\/([^/]+))?\/?$/.exec(path);
  if (match === null) return { view: "map", member: null };
  const view: View = match[1] ? "table" : "map";
  if (match[2] === undefined) return { view, member: null };
  try {
    return { view, member: decodeURIComponent(match[2]) };
  } catch {
    return { view, member: null };
  }
}

/** "20261126.232111.0-sha.88d06532" → build "20261126.232111", sha "88d06532"; a local build may have no sha. */
export function splitVersion(version: string): {
  build: string;
  sha: string | null;
} {
  const match = /^(\d{8}\.\d{6})(?:\.\d+)?(?:-sha\.([0-9a-f]*))?$/i.exec(
    version,
  );
  if (match === null) return { build: version, sha: null };
  return { build: match[1], sha: match[2] ? match[2].slice(0, 8) : null };
}

/** Keeps both ends of a long id or hash: "296cceb3…1032613". */
export function middle(value: string, keep = 8): string {
  return value.length <= keep * 2 + 1
    ? value
    : `${value.slice(0, keep)}…${value.slice(-keep)}`;
}

/** "token auth", "oauth auth", but "no auth" rather than "none auth". */
export function authLabel(mode: string): string {
  return mode === "none" ? "no auth" : `${mode} auth`;
}
