// One member's details in a panel beside the fleet, so the map stays in view.

import { type ReactNode, useEffect } from "react";
import type { FederationMember } from "@swamp-club/app-sdk";
import { Button } from "@swamp-club/ui";
import {
  instanceCounts,
  type InstanceState,
  instanceState,
  liveOf,
  NOT_REPORTED,
  runtimeOf,
  teamLabel,
  workerSplit,
} from "../fleet/members.ts";
import { ago, middle, STATUS_COLOR, when, yesNo } from "../format.ts";
import { useNow } from "../clock.tsx";
import { recordKey, useHistory, useMember } from "../hooks.ts";
import { Version } from "./map/Cards.tsx";
import { History } from "./History.tsx";
import { Loading, Refusal } from "./States.tsx";

/** A value: plain text, or monospace for ids, hashes and versions. */
type Fact = [label: string, value: ReactNode, mono?: boolean];

function Facts({ items }: { items: Fact[] }) {
  return (
    <dl className="grid grid-cols-[minmax(7.5rem,max-content)_1fr] gap-x-4 gap-y-1.5 text-[13px]">
      {items.map(([label, value, mono], i) => [
        <dt key={`${i}-k`} className="text-muted-foreground">{label}</dt>,
        <dd
          key={`${i}-v`}
          className={mono
            ? "min-w-0 font-mono text-xs leading-5 break-all"
            : "min-w-0"}
        >
          {value}
        </dd>,
      ])}
    </dl>
  );
}

function Section(
  { title, aside, children }: {
    title: string;
    aside?: ReactNode;
    children: ReactNode;
  },
) {
  return (
    <section className="flex flex-col gap-2.5 border-t border-border pt-4">
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="sh-eyebrow">{title}</h3>
        {aside && <span className="text-xs text-muted-foreground">{aside}
        </span>}
      </div>
      {children}
    </section>
  );
}

function Stat(
  { label, value, tone, note }: {
    label: string;
    value: string;
    tone?: string;
    /** A muted line under the value. */
    note?: string;
  },
) {
  return (
    <div className="flex flex-col gap-0.5 rounded-lg bg-[color:var(--swamp-surface-inset)] px-3 py-2">
      <span className="sh-eyebrow text-[10px]">{label}</span>
      <span
        className="text-sm font-semibold tabular-nums"
        style={tone ? { color: tone } : undefined}
      >
        {value}
      </span>
      {note && <span className="text-[11px] text-muted-foreground">{note}
      </span>}
    </div>
  );
}

/** "1 live · 1 stale · 1 offline", leaving out what is zero. */
function instanceSummary(
  counts: { live: number; stale: number; offline: number },
): string {
  const parts = [`${counts.live} live`];
  if (counts.stale > 0) parts.push(`${counts.stale} stale`);
  if (counts.offline > 0) parts.push(`${counts.offline} offline`);
  return parts.length === 1 ? String(counts.live) : parts.join(" · ");
}

function workersSummary(m: FederationMember): string {
  const { current, older } = workerSplit(m);
  if (current + older === 0) return "none enrolled";
  return older === 0
    ? `${current}, all on its version`
    : `${current} on its version, ${older} on another`;
}

function Instances({ member }: { member: FederationMember }) {
  const now = useNow();
  const live = liveOf(member);
  const byId = new Map(live?.instances.map((i) => [i.instanceId, i]) ?? []);
  // the record's instances and the live view's together (a hub's own record
  // lists none, F15), live ones first; stale ones stay, marked, for a day
  const recorded = new Set(member.instances.map((i) => i.instanceId));
  const all = [
    ...member.instances,
    ...(live?.instances ?? [])
      .filter((i) => !recorded.has(i.instanceId))
      .map((i) => ({
        instanceId: i.instanceId,
        swampVersion: member.fingerprint.swampVersion,
        firstSeen: null,
      })),
  ];
  // each instance by its own state; without a live view (an older hub)
  // there is nothing to tell them apart by
  const stateOf = (id: string): InstanceState =>
    live === null ? "unknown" : instanceState(byId.get(id)?.lastSeenAt, now);
  const order: Record<InstanceState, number> = {
    online: 0,
    unknown: 1,
    stale: 2,
    offline: 3,
  };
  all.sort((a, b) =>
    order[stateOf(a.instanceId)] - order[stateOf(b.instanceId)]
  );
  return (
    <ul className="flex flex-col divide-y divide-border overflow-hidden rounded-lg border border-border">
      {all.map((inst) => {
        const seen = byId.get(inst.instanceId);
        const runtime = seen?.runtime ?? null;
        const ready = runtime?.ready === true;
        const state = stateOf(inst.instanceId);
        // stale and offline instances keep their row, dimmed and labelled
        const stale = state === "stale" || state === "offline";
        const dot = state === "online"
          ? "var(--swamp-success)"
          : state === "unknown"
          ? "var(--swamp-text-3)"
          : STATUS_COLOR[state];
        return (
          <li
            key={inst.instanceId}
            className={`flex flex-col gap-1 px-3 py-2.5 ${
              stale ? "opacity-55" : ""
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className="inline-flex items-center gap-2 font-mono text-xs"
                title={inst.instanceId}
              >
                <i
                  aria-hidden
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ background: dot }}
                />
                {middle(inst.instanceId, 6)}
                {stale && (
                  <span
                    className="sh-pill"
                    style={{
                      "--sh-tone": STATUS_COLOR[state],
                    } as React.CSSProperties}
                    title={state === "stale"
                      ? "no check-in for three check-in intervals"
                      : "no check-in for ten minutes: most likely the process before a restart"}
                  >
                    {state}
                  </span>
                )}
              </span>
              <span className="text-xs text-muted-foreground tabular-nums">
                {seen
                  ? `checked in ${ago(seen.lastSeenAt, now)}`
                  : NOT_REPORTED}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 pl-3.5 text-xs text-muted-foreground">
              <Version version={inst.swampVersion} />
              <span>
                {runtime ? teamLabel(runtime.team) : "nodes not reported"}
              </span>
              {!stale && (
                <>
                  <span>
                    {runtime ? `started ${ago(runtime.startedAt, now)}` : ""}
                  </span>
                  <span>
                    {runtime ? (ready ? "ready" : "not ready") : ""}
                  </span>
                </>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function Details({ member: m }: { member: FederationMember }) {
  const counts = instanceCounts(m, useNow());
  // the hub's own record: worded as the hub, not as a member of itself
  const isHub = m.role === "hub";
  const now = useNow();
  const fp = m.fingerprint;
  const runtime = runtimeOf(m);
  const seen = liveOf(m)?.lastSeenAt ?? null;
  const { current, older } = workerSplit(m);
  return (
    <>
      <div className="grid grid-cols-2 gap-2">
        <Stat label="Last check-in" value={ago(seen, now)} />
        {
          /* ready is only as fresh as the last check-in: with no live
            instance it is not known now, only what was last reported */
        }
        <Stat
          label="Serve ready"
          value={runtime === null
            ? NOT_REPORTED
            : counts.known && counts.live === 0
            ? "unknown"
            : yesNo(runtime.ready)}
          tone={runtime?.ready && (!counts.known || counts.live > 0)
            ? "var(--swamp-success)"
            : undefined}
          note={runtime !== null && counts.known && counts.live === 0
            ? `last reported ${yesNo(runtime.ready)}`
            : undefined}
        />
        <Stat label="Instances" value={instanceSummary(counts)} />
        <Stat
          label="Workers"
          value={current + older === 0 ? "none" : String(current + older)}
          tone={older > 0 ? "var(--swamp-warning)" : undefined}
        />
      </div>

      <Section title={isHub ? "Hub" : "Membership"}>
        <Facts
          items={[
            ["role", m.role],
            [isHub ? "hub since" : "joined", when(m.joinedAt)],
            ...(m.removedAt ? [["removed", when(m.removedAt)] as Fact] : []),
            ["workers", workersSummary(m)],
            [isHub ? "record id" : "member id", m.memberId, true],
          ]}
        />
      </Section>

      <Section
        title="Instances"
        aside={instanceSummary(counts) === String(counts.live)
          ? `${counts.live} live`
          : instanceSummary(counts)}
      >
        <Instances member={m} />
      </Section>

      {
        /* configuration and pool only: the runtime facts (serve nodes,
          started, ready) never write a record version, so the record's copies
          are stale by design; they show live, in the instance rows above */
      }
      <Section title="Fingerprint" aside="configuration, as last recorded">
        <Facts
          items={[
            ["swamp", <Version key="v" version={fp.swampVersion} />],
            ["platform", `${fp.platform} / ${fp.arch}`, true],
            ["deployment", fp.deploymentMode],
            ["serve.yaml", `version ${fp.serveYamlVersion}`],
            ["datastore", `${fp.datastoreKind} (${fp.datastoreFormat})`],
            ["vaults", fp.vaultKinds.join(", ") || "none"],
            ["auth", fp.authMode],
            ["TLS", yesNo(fp.tls)],
            ["remote only", yesNo(fp.remoteOnly)],
            ["loopback only", yesNo(fp.loopbackOnly)],
            ["federation role", fp.federationRole],
            [
              "settings hash",
              <span key="h" title={fp.settingsHash}>
                {middle(fp.settingsHash, 10)}
              </span>,
              true,
            ],
          ]}
        />
      </Section>

      <Section title="Extensions" aside={String(fp.extensions.length)}>
        {fp.extensions.length === 0
          ? <p className="text-sm text-muted-foreground">None installed</p>
          : (
            <ul className="flex flex-col gap-1">
              {fp.extensions.map((e, i) => (
                <li
                  key={i}
                  className="flex items-center justify-between gap-3 text-[13px]"
                >
                  <span className="truncate">{e.name}</span>
                  <span className="font-mono text-xs text-muted-foreground">
                    {e.version}
                  </span>
                </li>
              ))}
            </ul>
          )}
      </Section>

      {fp.workers.total > 0 && (
        <Section title="Workers" aside={String(fp.workers.total)}>
          <Facts
            items={[
              ...Object.entries(fp.workers.byVersion).map((
                [v, n],
              ) =>
                [`${n} on`, <Version key={v} version={v} />] as Fact
              ),
              ...Object.entries(fp.workers.byLabelKey).map((
                [k, n],
              ) => [`label ${k}`, String(n)] as Fact),
            ]}
          />
        </Section>
      )}
    </>
  );
}

export function MemberPanel(
  { name, tick, onClose }: {
    name: string;
    tick: number;
    onClose: () => void;
  },
) {
  const member = useMember(name, tick);
  const history = useHistory(
    member.data ? name : null,
    recordKey(member.data),
    tick,
  );
  const m = member.data;
  const tone = m ? STATUS_COLOR[m.status] : "var(--swamp-text-3)";

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    globalThis.addEventListener("keydown", onKey);
    return () => globalThis.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <aside
      aria-label={`${name} details`}
      className="sticky top-4 flex max-h-[calc(100vh-2rem)] flex-col overflow-hidden rounded-xl border border-border bg-card shadow-[0_24px_48px_-24px_rgba(0,0,0,0.5)]"
    >
      <header
        className="relative flex items-start justify-between gap-3 px-5 pt-5 pb-4"
        style={{
          background:
            `linear-gradient(180deg, color-mix(in srgb, ${tone} 12%, transparent), transparent)`,
        }}
      >
        <div className="flex min-w-0 flex-col gap-1.5">
          <span className="sh-eyebrow">
            {m?.role === "hub" ? "Hub serve" : "Member serve"}
          </span>
          <h2 className="truncate text-xl font-bold tracking-tight">{name}</h2>
          {m && (
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="sh-pill"
                style={{ "--sh-tone": tone } as React.CSSProperties}
              >
                {m.status === "online"
                  ? <i aria-hidden className="sh-live" />
                  : (
                    <i
                      aria-hidden
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ background: tone }}
                    />
                  )}
                {m.status}
              </span>
              <span className="text-xs text-muted-foreground">
                {m.fingerprint.deploymentMode}
              </span>
            </div>
          )}
        </div>
        <Button
          variant="ghost"
          size="sm"
          aria-label="Close details"
          onClick={onClose}
          className="-mt-1 -mr-2 text-muted-foreground"
        >
          ✕
        </Button>
      </header>
      <div className="flex flex-col gap-4 overflow-y-auto px-5 pb-5">
        {member.error && <Refusal error={member.error} />}
        {!m && member.loading && <Loading what="member" />}
        {m && <Details member={m} />}
        {m && (
          <Section title="History" aside="from the record's data versions">
            {history.error && <Refusal error={history.error} />}
            {!history.data && history.loading && <Loading what="history" />}
            {history.data && <History history={history.data} />}
          </Section>
        )}
      </div>
    </aside>
  );
}
