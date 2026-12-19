import { useMemo } from "react";
import {
  Badge,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
} from "@swamp-club/ui";
import type { InstanceRow } from "../data/source.ts";
import { shortId } from "../format.ts";
import { findComponent } from "../sbom/fleet.ts";

export function FindView(
  { rows, query, onQuery, onOpen }: {
    rows: readonly InstanceRow[];
    query: string;
    onQuery: (q: string) => void;
    onOpen: (key: string) => void;
  },
) {
  const groups = useMemo(() => findComponent(rows, query), [rows, query]);
  const instances = new Set(
    groups.flatMap((g) => g.hits.map((h) => h.row.key)),
  );
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <Input
          autoFocus
          aria-label="Find a component by name or purl prefix"
          placeholder="A name (zod, @std/path, deno) or a purl prefix (pkg:npm/zod@4)"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
        />
        {query.trim() !== "" && (
          <span className="text-xs text-muted-foreground">
            {groups.length} version{groups.length === 1 ? "" : "s"} across{" "}
            {instances.size} instance{instances.size === 1 ? "" : "s"}
          </span>
        )}
      </div>
      {groups.map((g) => (
        <Card key={`${g.name}@${g.version ?? ""}`}>
          <CardHeader>
            <CardTitle className="flex flex-wrap items-center gap-2 text-sm">
              <span>{g.name}</span>
              <Badge variant="secondary" className="font-mono">
                {g.version ?? "no version"}
              </Badge>
              <span className="text-xs font-normal text-muted-foreground">
                on {g.hits.length} instance{g.hits.length === 1 ? "" : "s"}
              </span>
              {g.purl && (
                <span className="font-mono text-xs font-normal text-muted-foreground break-all">
                  {g.purl}
                </span>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="flex flex-col gap-1 text-sm">
              {g.hits.map((h) => (
                <li key={h.row.key} className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    className="font-medium underline-offset-2 hover:underline"
                    onClick={() =>
                      onOpen(h.row.key)}
                  >
                    {h.row.memberName}
                    <span className="ml-1 font-mono text-xs text-muted-foreground">
                      {shortId(h.row.instanceId)}
                    </span>
                  </button>
                  <span className="text-muted-foreground">
                    via {h.component.introducedBy.length === 0
                      ? "—"
                      : h.component.introducedBy.join(", ")}
                  </span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
