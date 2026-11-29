// The pieces the fleet map draws: the legend, the hub card and member cards.

import type { FederationMember } from "@swamp-club/app-sdk";
import { useNow } from "../../clock.tsx";
import {
  instanceCounts,
  liveOf,
  type MemberStatus,
  workerSplit,
} from "../../fleet/members.ts";
import { ago, authLabel, splitVersion, STATUS_COLOR } from "../../format.ts";

const CURRENT_WORKER = "var(--swamp-success)";
const OLDER_WORKER = "var(--swamp-warning)";
/** More squares than this collapse into a count. */
const MAX_SQUARES = 24;

const STATUS_LABEL: Record<MemberStatus, string> = {
  online: "Online",
  stale: "Stale",
  offline: "Offline",
  removed: "Removed",
};

function plural(n: number, one: string): string {
  return `${n} ${one}${n === 1 ? "" : "s"}`;
}

export function Legend() {
  const dot = (color: string, label: string) => (
    <span key={label} className="inline-flex items-center gap-1.5">
      <i
        aria-hidden
        className="inline-block h-2 w-2 rounded-full"
        style={{ background: color }}
      />
      {label}
    </span>
  );
  // filled squares: workers that run steps (hollow is kept for launchers)
  const square = (color: string, label: string) => (
    <span key={label} className="inline-flex items-center gap-1.5">
      <i aria-hidden className="sh-worker" style={{ background: color }} />
      {label}
    </span>
  );
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
      {dot(STATUS_COLOR.online, "online")}
      {dot(STATUS_COLOR.stale, "stale")}
      {dot(STATUS_COLOR.offline, "offline")}
      <span aria-hidden className="h-3 w-px bg-border" />
      <span className="inline-flex items-center gap-1.5">
        <i aria-hidden className="sh-checkin-key" />
        check-in
      </span>
      <span aria-hidden className="h-3 w-px bg-border" />
      {square(CURRENT_WORKER, "worker on its serve's version")}
      {square(OLDER_WORKER, "worker on another version")}
    </div>
  );
}

/** The build, and its sha as a muted chip when there is one. */
export function Version(
  { version, behind = false }: { version: string; behind?: boolean },
) {
  const { build, sha } = splitVersion(version);
  return (
    <span
      title={version}
      className="inline-flex items-center gap-1.5 font-mono text-[11px] tabular-nums"
      style={{
        color: behind ? "var(--swamp-warning)" : "var(--swamp-text-2)",
      }}
    >
      {build}
      {sha && (
        <span className="rounded bg-[color:var(--swamp-surface-inset)] px-1 text-[10px] text-[color:var(--swamp-text-3)]">
          {sha}
        </span>
      )}
    </span>
  );
}

function WorkerSquares({ member }: { member: FederationMember }) {
  const { current, older } = workerSplit(member);
  const total = current + older;
  if (total === 0) {
    return (
      <span className="text-[11px] text-muted-foreground">
        no workers enrolled
      </span>
    );
  }
  // only what is shown is made: the counts are the member's own claim
  const shown = [
    ...Array<string>(Math.min(older, MAX_SQUARES)).fill(OLDER_WORKER),
    ...Array<string>(Math.min(current, MAX_SQUARES)).fill(CURRENT_WORKER),
  ].slice(0, MAX_SQUARES);
  return (
    <div
      className="flex flex-wrap items-center gap-1"
      role="img"
      aria-label={`${current} workers on its version, ${older} on another version`}
    >
      {shown.map((color, i) => (
        <i
          key={i}
          aria-hidden
          className="sh-worker"
          style={{ background: color }}
        />
      ))}
      <span className="ml-1.5 text-[11px] text-muted-foreground tabular-nums">
        {total > shown.length && `+${total - shown.length} · `}
        {plural(total, "worker")}
      </span>
    </div>
  );
}

export interface MemberCardProps {
  member: FederationMember;
  hubVersion: string | null;
  selected: boolean;
  onSelect: (name: string) => void;
  onHover: (name: string | null) => void;
}

export function MemberCard(
  { member, hubVersion, selected, onSelect, onHover }: MemberCardProps,
) {
  const now = useNow();
  const fp = member.fingerprint;
  const behind = hubVersion !== null && fp.swampVersion !== hubVersion;
  const seen = liveOf(member)?.lastSeenAt ?? null;
  const tone = STATUS_COLOR[member.status];
  // live only: a restart leaves the old instance in the record for a day
  const liveInstances = instanceCounts(member, now).live;
  const common = {
    type: "button" as const,
    onClick: () => onSelect(member.name),
    onMouseEnter: () => onHover(member.name),
    onMouseLeave: () => onHover(null),
    "aria-pressed": selected,
    "aria-label": `${member.name}, ${member.status}`,
    style: { "--sh-status": tone } as React.CSSProperties,
  };
  return (
    <button
      {...common}
      className="sh-card flex min-h-[150px] w-[300px] cursor-pointer flex-col gap-3 rounded-xl py-3.5 pr-4 pl-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--swamp-accent)]"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-0.5">
          <span className="flex min-w-0 items-center gap-2">
            <span className="truncate text-[15px] font-semibold tracking-tight">
              {member.name}
            </span>
            {fp.remoteOnly && (
              <span
                className="sh-tag shrink-0"
                title="user steps run only on workers"
              >
                remote only
              </span>
            )}
          </span>
          <span className="flex flex-wrap gap-x-1 text-[11px] text-muted-foreground">
            {[
              fp.deploymentMode,
              authLabel(fp.authMode),
              `TLS ${fp.tls ? "on" : "off"}`,
            ].map((fact, i) => (
              // each fact stays whole: lines break between facts, never inside
              <span key={fact} className="whitespace-nowrap">
                {i > 0 && "· "}
                {fact}
              </span>
            ))}
          </span>
        </div>
        {member.status === "online"
          ? (
            // healthy is the quiet default: the edge bar and a live dot say it
            <i
              aria-label="online"
              className="sh-live mt-1.5 shrink-0"
            />
          )
          : (
            <span
              className="sh-pill shrink-0"
              style={{ "--sh-tone": tone } as React.CSSProperties}
            >
              <i
                aria-hidden
                className="h-1.5 w-1.5 rounded-full"
                style={{ background: tone }}
              />
              {STATUS_LABEL[member.status]}
            </span>
          )}
      </div>

      <div className="flex flex-col gap-0.5">
        <div className="flex items-center justify-between gap-2">
          <Version version={fp.swampVersion} behind={behind} />
          <span className="text-[11px] whitespace-nowrap text-muted-foreground tabular-nums">
            {member.status === "online"
              ? `checked in ${ago(seen, now)}`
              : `last seen ${ago(seen, now)}`}
          </span>
        </div>
        {behind && (
          <span className="text-[11px] text-[color:var(--swamp-warning)]">
            not on the hub's version
          </span>
        )}
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-[color:var(--swamp-border)] pt-2.5">
        <WorkerSquares member={member} />
        <span className="shrink-0 text-[11px] text-muted-foreground tabular-nums">
          {liveInstances === 0
            ? "no live instance"
            : plural(liveInstances, "instance")}
        </span>
      </div>
    </button>
  );
}

export function HubCard(
  { hub, hubVersion, count, online, compact }: {
    hub: FederationMember | null;
    hubVersion: string | null;
    count: number;
    online: number;
    /** Zoomed far out: a face that stays legible when small. */
    compact: boolean;
  },
) {
  const mode = hub?.fingerprint.deploymentMode;
  if (compact) {
    return (
      <div className="sh-hub flex min-w-[420px] flex-col items-center gap-3 rounded-3xl px-12 py-8 text-center">
        <span className="text-5xl font-bold tracking-tight">
          {hub?.name ?? "hub"}
        </span>
        <span className="text-3xl text-muted-foreground tabular-nums">
          <span className="font-semibold text-foreground">{online}</span>
          {" / "}
          <span className="font-semibold text-foreground">{count}</span>
          {" online"}
        </span>
      </div>
    );
  }
  return (
    <div className="sh-hub flex min-w-[300px] flex-col items-center gap-1.5 rounded-2xl px-8 py-5 text-center">
      <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-[color:var(--swamp-accent)]">
        <i aria-hidden className="sh-live" />
        Hub serve{mode ? ` · ${mode}` : ""}
      </span>
      <span className="text-2xl font-bold tracking-tight">
        {hub?.name ?? "hub"}
      </span>
      {hubVersion !== null
        ? <Version version={hubVersion} />
        : (
          <span className="text-xs text-muted-foreground">
            version not reported
          </span>
        )}
      <span className="mt-1 text-sm text-muted-foreground tabular-nums">
        <span className="font-semibold text-foreground">{online}</span>
        {" of "}
        <span className="font-semibold text-foreground">{count}</span>
        {count === 1 ? " member online" : " members online"}
      </span>
    </div>
  );
}
