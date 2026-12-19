import { useEffect, useMemo, useState } from "react";
import { useSwamp } from "@swamp-club/app-sdk/react";
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Badge,
  Button,
  Card,
  CardContent,
  Tabs,
  TabsList,
  TabsTrigger,
} from "@swamp-club/ui";
import { ago, parseRoute, routePath, type View } from "./format.ts";
import { useFleet } from "./hooks.ts";
import { InstanceDetail } from "./views/InstanceDetail.tsx";
import { InstancesTable } from "./views/Instances.tsx";
import { FindView } from "./views/Find.tsx";
import { ExportView } from "./views/Export.tsx";

function useNow(): number {
  const { visible } = useSwamp();
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!visible) return;
    const id = setInterval(() => setNow(Date.now()), 5_000);
    return () => clearInterval(id);
  }, [visible]);
  return now;
}

export function App() {
  const { app, connected, path, navigate } = useSwamp();
  const now = useNow();
  const fleet = useFleet();
  const [query, setQuery] = useState("");
  const route = parseRoute(path);
  const rows = useMemo(() => fleet.data?.rows ?? [], [fleet.data]);
  const sharing = rows.filter((r) => r.state === "sharing").length;
  const open = route.instance === null
    ? null
    : rows.find((r) => r.key === route.instance) ?? null;
  const show = (view: View) => navigate(routePath({ view, instance: null }));
  const openRow = (key: string) =>
    navigate(routePath({ view: "instances", instance: key }));

  return (
    <main className="flex w-full flex-col gap-4 p-4">
      <header className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-col">
          <h1 className="text-lg font-bold tracking-tight">{app.title}</h1>
          <span className="text-xs text-muted-foreground">
            What each serve instance runs, as it shares it with this hub
            {fleet.data && ` · ${sharing} of ${rows.length} instances sharing`}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <Tabs
            value={route.view}
            onValueChange={(v) => show(v as View)}
          >
            <TabsList>
              <TabsTrigger value="instances">Instances</TabsTrigger>
              <TabsTrigger value="find">Find a component</TabsTrigger>
              <TabsTrigger value="export">Export</TabsTrigger>
            </TabsList>
          </Tabs>
          {fleet.data && (
            <span className="text-xs text-muted-foreground">
              updated {ago(new Date(fleet.data.fetchedAt).toISOString(), now)}
            </span>
          )}
          <Button size="sm" variant="ghost" onClick={fleet.reload}>
            Refresh
          </Button>
          <Badge variant="outline">
            {connected ? "Connected" : "Reconnecting"}
          </Badge>
        </div>
      </header>

      {fleet.error && (
        <Alert variant="destructive">
          <AlertTitle>Could not read the fleet ({fleet.error.code})</AlertTitle>
          <AlertDescription>
            {fleet.error.message}. Viewers need read on access:swamp/federation
            and data read on swamp/serve-share.
          </AlertDescription>
        </Alert>
      )}
      {fleet.data?.limited && (
        <Alert>
          <AlertTitle>Some shares are not shown</AlertTitle>
          <AlertDescription>
            The hub holds more shares than one query returns.
          </AlertDescription>
        </Alert>
      )}
      {!fleet.data && !fleet.error && (
        <p className="text-sm text-muted-foreground">Loading instances…</p>
      )}
      {fleet.data && rows.length === 0 && (
        <p className="text-sm text-muted-foreground">
          No members have joined this hub yet.
        </p>
      )}

      {fleet.data && rows.length > 0 && (
        open !== null
          ? (
            <InstanceDetail
              key={open.key}
              row={open}
              now={now}
              onBack={() => show("instances")}
            />
          )
          : route.view === "find"
          ? (
            <FindView
              rows={rows}
              query={query}
              onQuery={setQuery}
              onOpen={openRow}
            />
          )
          : route.view === "export"
          ? <ExportView rows={rows} />
          : (
            <Card>
              <CardContent>
                <InstancesTable rows={rows} now={now} onOpen={openRow} />
              </CardContent>
            </Card>
          )
      )}
    </main>
  );
}
