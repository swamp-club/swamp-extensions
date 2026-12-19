import {
  Badge,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@swamp-club/ui";
import type { InstanceRow } from "../data/source.ts";
import { ago, opensRow, osLabel, runtimeLabel, shortId } from "../format.ts";

export function StateBadge({ row }: { row: InstanceRow }) {
  switch (row.state) {
    case "sharing": {
      if (row.sbom?.machine.inventoryIncomplete) {
        return <Badge variant="destructive">inventory incomplete</Badge>;
      }
      const c = row.sbom?.machine.completeness ?? null;
      return c === null || c === "complete"
        ? <Badge variant="secondary">complete</Badge>
        : <Badge variant="destructive">{c}</Badge>;
    }
    case "withdrawn":
      return <Badge variant="outline">not sharing (withdrawn)</Badge>;
    case "unreadable":
      return <Badge variant="destructive">unreadable</Badge>;
    default:
      return <Badge variant="outline">not sharing</Badge>;
  }
}

export function InstancesTable(
  { rows, now, onOpen }: {
    rows: readonly InstanceRow[];
    now: number;
    onOpen: (key: string) => void;
  },
) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Member</TableHead>
          <TableHead>Instance</TableHead>
          <TableHead>OS</TableHead>
          <TableHead>Arch</TableHead>
          <TableHead>Runtime</TableHead>
          <TableHead className="text-right">Components</TableHead>
          <TableHead>Inventory</TableHead>
          <TableHead>Updated</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => {
          const open = row.sbom !== null;
          const muted = !open || row.stale;
          return (
            <TableRow
              key={row.key}
              className={[
                open ? "cursor-pointer" : "",
                muted ? "text-muted-foreground" : "",
              ].join(" ")}
              onClick={open ? () => onOpen(row.key) : undefined}
              tabIndex={open ? 0 : undefined}
              onKeyDown={open
                ? (e) => {
                  if (opensRow(e.key)) {
                    e.preventDefault();
                    onOpen(row.key);
                  }
                }
                : undefined}
            >
              <TableCell className="font-medium">{row.memberName}</TableCell>
              <TableCell
                className="font-mono text-xs"
                title={row.instanceId ?? ""}
              >
                {shortId(row.instanceId)}
              </TableCell>
              <TableCell>
                {row.sbom ? osLabel(row.sbom.machine) : "—"}
              </TableCell>
              <TableCell>{row.sbom?.machine.arch ?? "—"}</TableCell>
              <TableCell>
                {runtimeLabel(row.sbom?.machine.runtime ?? null)}
              </TableCell>
              <TableCell className="text-right tabular-nums">
                {row.sbom?.components.length ?? "—"}
              </TableCell>
              <TableCell>
                <div className="flex flex-col items-start gap-1">
                  <StateBadge row={row} />
                  {row.state === "unreadable" && row.problem && (
                    <span className="text-xs text-muted-foreground">
                      {row.problem}
                    </span>
                  )}
                  {row.stale && (
                    <span className="text-xs text-muted-foreground">
                      {row.lastSeenAt === null
                        ? "not seen"
                        : `not seen since ${ago(row.lastSeenAt, now)}`}
                    </span>
                  )}
                </div>
              </TableCell>
              <TableCell>
                {row.state === "sharing" ? ago(row.receivedAt, now) : "—"}
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
