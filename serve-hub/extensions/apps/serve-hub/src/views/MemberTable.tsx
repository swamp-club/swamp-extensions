import {
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@swamp-club/ui";
import {
  ANY,
  filterChoices,
  type FleetFilter,
  type MemberRow,
  type TableRows,
} from "../fleet/members.ts";
import { useNow } from "../clock.tsx";
import { ago, STATUSES, yesNo } from "../format.ts";
import { StatusBadge } from "./States.tsx";

function Pick(
  { label, value, options, onChange }: {
    label: string;
    value: string;
    options: readonly { value: string; label: string }[];
    onChange: (value: string) => void;
  },
) {
  return (
    <div className="flex flex-col gap-1">
      <Label className="text-xs text-muted-foreground">{label}</Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger size="sm" className="min-w-32">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={ANY}>any</SelectItem>
          {options.map((o) => (
            <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

const plain = (values: readonly string[]) =>
  values.map((v) => ({ value: v, label: v }));

export function MemberTable(
  { table, filter, onFilter, hubVersion, selected, onSelect }: {
    table: TableRows;
    filter: FleetFilter;
    onFilter: (next: FleetFilter) => void;
    hubVersion: string | null;
    selected: string | null;
    onSelect: (name: string) => void;
  },
) {
  const now = useNow();
  // filters and counts are about members; the hub is the reference row
  const choices = filterChoices(table.members);
  const shown = table.shown;
  const renderRow = (row: MemberRow, isHub: boolean) => (
    <TableRow
      key={row.name}
      className={`cursor-pointer ${isHub ? "sh-hub-row" : ""}`}
      data-state={row.name === selected ? "selected" : undefined}
      aria-selected={row.name === selected}
      onClick={() => onSelect(row.name)}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter") onSelect(row.name);
      }}
    >
      <TableCell className="font-medium">
        <span className="inline-flex items-center gap-2">
          {row.name}
          {isHub && <span className="sh-hub-badge">hub</span>}
        </span>
      </TableCell>
      <TableCell>
        <StatusBadge status={row.status} />
      </TableCell>
      <TableCell className="font-mono text-xs">
        {row.swampVersion}
        {row.onHubVersion === false && (
          <span className="ml-1 text-[color:var(--swamp-warning)]">
            (not the hub's)
          </span>
        )}
      </TableCell>
      <TableCell>{row.deploymentMode}</TableCell>
      <TableCell>{row.authMode}</TableCell>
      <TableCell>{yesNo(row.tls)}</TableCell>
      <TableCell>{yesNo(row.remoteOnly)}</TableCell>
      <TableCell>{row.team}</TableCell>
      <TableCell className="text-right tabular-nums">
        {row.instanceCount}
      </TableCell>
      <TableCell className="tabular-nums">
        {ago(row.lastSeenAt, now)}
      </TableCell>
    </TableRow>
  );
  const set = <K extends keyof FleetFilter>(key: K, value: FleetFilter[K]) =>
    onFilter({ ...filter, [key]: value });
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-end gap-3">
        <div className="flex flex-col gap-1">
          <Label
            htmlFor="name-filter"
            className="text-xs text-muted-foreground"
          >
            Name
          </Label>
          <Input
            id="name-filter"
            className="h-8 w-40"
            value={filter.text}
            placeholder="Filter by name"
            onChange={(e) => set("text", e.target.value)}
          />
        </div>
        <Pick
          label="Status"
          value={filter.status}
          options={plain(STATUSES)}
          onChange={(v) => set("status", v as FleetFilter["status"])}
        />
        <Pick
          label="Mode"
          value={filter.deploymentMode}
          options={plain(choices.deploymentModes)}
          onChange={(v) => set("deploymentMode", v)}
        />
        <Pick
          label="Auth"
          value={filter.authMode}
          options={plain(choices.authModes)}
          onChange={(v) => set("authMode", v)}
        />
        <Pick
          label="TLS"
          value={filter.tls}
          options={[{ value: "on", label: "on" }, {
            value: "off",
            label: "off",
          }]}
          onChange={(v) => set("tls", v as FleetFilter["tls"])}
        />
        <Pick
          label="Remote only"
          value={filter.remoteOnly}
          options={[{ value: "yes", label: "yes" }, {
            value: "no",
            label: "no",
          }]}
          onChange={(v) => set("remoteOnly", v as FleetFilter["remoteOnly"])}
        />
        <div className="flex items-center gap-2 pb-1">
          <Switch
            id="off-version"
            checked={filter.offHubVersion}
            disabled={hubVersion === null && !filter.offHubVersion}
            onCheckedChange={(on) => set("offHubVersion", on)}
          />
          <Label htmlFor="off-version" className="text-sm">
            Not on the hub's version
          </Label>
        </div>
      </div>
      <p className="text-xs text-muted-foreground">
        {shown.length} of {table.members.length} members
        {hubVersion !== null && <>{" · "}hub on {hubVersion}</>}
      </p>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Swamp</TableHead>
            <TableHead>Mode</TableHead>
            <TableHead>Auth</TableHead>
            <TableHead>TLS</TableHead>
            <TableHead>Remote only</TableHead>
            <TableHead>Serve nodes</TableHead>
            <TableHead className="text-right">Instances</TableHead>
            <TableHead>Last seen</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {
            /* the hub first, under any filter: it is what members are
              compared against, so it never leaves the table */
          }
          {table.hub !== null && renderRow(table.hub, true)}
          {shown.map((row) => renderRow(row, false))}
        </TableBody>
      </Table>
    </div>
  );
}
