import { useCallback, useMemo, useState } from "react";
import { useSwamp } from "@swamp-club/app-sdk/react";
import {
  Badge,
  Card,
  CardContent,
  Tabs,
  TabsList,
  TabsTrigger,
} from "@swamp-club/ui";
import {
  countByStatus,
  type FleetFilter,
  NO_FILTER,
  splitHub,
  tableRows,
  toRows,
} from "./fleet/members.ts";
import {
  ago,
  parseRoute,
  routePath,
  STATUS_COLOR,
  STATUSES,
  type View,
} from "./format.ts";
import { NowAt, NowProvider, useNow } from "./clock.tsx";
import { useFleet } from "./hooks.ts";
import { FleetMap } from "./views/FleetMap.tsx";
import { MemberPanel } from "./views/MemberPanel.tsx";
import { MemberTable } from "./views/MemberTable.tsx";
import { Loading, NoMembers, Refusal } from "./views/States.tsx";

export function App() {
  return (
    <NowProvider>
      <FleetApp />
    </NowProvider>
  );
}

function FleetApp() {
  const now = useNow();
  const { app, connected, path, navigate } = useSwamp();
  const fleet = useFleet();
  const [filter, setFilter] = useState<FleetFilter>(NO_FILTER);
  const route = parseRoute(path);
  const hubVersion = fleet.data?.hubVersion ?? null;
  // the hub may list its own record; it is shown, never counted as a member
  const rows = useMemo(
    () => toRows(splitHub(fleet.data?.members ?? []).members, hubVersion),
    [fleet.data, hubVersion],
  );
  const counts = countByStatus(rows);
  // ages are by the hub's clock, not the viewer's, and stop while
  // disconnected: an answer that cannot refresh must not seem to go stale
  const fetchedAt = fleet.data?.fetchedAt ?? null;
  const hubNow = (connected ? now : fetchedAt ?? now) +
    (fleet.data?.clockOffset ?? 0);

  const showView = (view: View) =>
    navigate(routePath({ view, member: route.member }));
  // clicking the open member again closes its panel
  const select = (name: string) =>
    navigate(routePath({
      view: route.view,
      member: route.member === name ? null : name,
    }));
  const close = useCallback(
    () => navigate(routePath({ view: route.view, member: null })),
    [navigate, route.view],
  );

  return (
    <main className="flex w-full flex-col gap-4 p-4">
      <header className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="flex flex-col">
            <h1 className="text-lg font-bold tracking-tight">{app.title}</h1>
            <span className="text-xs text-muted-foreground">
              Serve federation · the serves joined to this hub
            </span>
          </div>
          {fleet.data && (
            <div className="flex gap-3 text-xs text-muted-foreground">
              {STATUSES.filter((s) => counts[s] > 0).map((s) => (
                <span key={s} className="inline-flex items-center gap-1">
                  <i
                    aria-hidden
                    className="inline-block h-2 w-2 rounded-full"
                    style={{ background: STATUS_COLOR[s] }}
                  />
                  {counts[s]} {s}
                </span>
              ))}
            </div>
          )}
        </div>
        <div className="flex items-center gap-3">
          <Tabs value={route.view} onValueChange={(v) => showView(v as View)}>
            <TabsList>
              <TabsTrigger value="map">Fleet map</TabsTrigger>
              <TabsTrigger value="table">Table</TabsTrigger>
            </TabsList>
          </Tabs>
          {fetchedAt !== null && (
            <span className="text-xs text-muted-foreground">
              updated {ago(new Date(fetchedAt).toISOString(), now)}
            </span>
          )}
          <Badge variant="outline">
            {connected ? "Connected" : "Reconnecting"}
          </Badge>
        </div>
      </header>

      {fleet.error && <Refusal error={fleet.error} />}
      {!fleet.data && !fleet.error && <Loading what="members" />}
      {fleet.data && rows.length === 0 && <NoMembers />}
      {fleet.data && rows.length > 0 && (
        <NowAt now={hubNow}>
          <div
            className={route.member === null
              ? "grid grid-cols-1"
              : "grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(380px,32%)]"}
          >
            {route.view === "map"
              ? (
                <div className="min-w-0">
                  <FleetMap
                    members={fleet.data.members}
                    hubVersion={hubVersion}
                    selected={route.member}
                    onSelect={select}
                  />
                </div>
              )
              : (
                <Card className="min-w-0">
                  <CardContent>
                    <MemberTable
                      table={tableRows(
                        fleet.data.members,
                        hubVersion,
                        filter,
                        hubNow,
                      )}
                      filter={filter}
                      onFilter={setFilter}
                      hubVersion={hubVersion}
                      selected={route.member}
                      onSelect={select}
                    />
                  </CardContent>
                </Card>
              )}
            {route.member !== null && (
              // keyed by name: another member's panel never shows this one's data
              <MemberPanel
                key={route.member}
                name={route.member}
                tick={fleet.tick}
                onClose={close}
              />
            )}
          </div>
        </NowAt>
      )}
    </main>
  );
}
