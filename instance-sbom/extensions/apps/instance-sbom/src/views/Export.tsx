import { useRef, useState } from "react";
import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@swamp-club/ui";
import type { InstanceRow } from "../data/source.ts";
import { shortId } from "../format.ts";
import { useExportText } from "../hooks.ts";

/** the app's sandbox allows no downloads, so an export is text to copy */
export function ExportView({ rows }: { rows: readonly InstanceRow[] }) {
  const [shownKey, setShownKey] = useState<string | null>(null);
  const text = useRef<HTMLTextAreaElement>(null);
  const sharing = rows.filter((r) => r.sbom !== null && r.document !== null);
  const shown = sharing.find((r) => r.key === shownKey) ?? null;
  const shownText = useExportText(shown);
  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-muted-foreground">
        Standard CycloneDX 1.6 JSON for Dependency-Track, Grype or OSV-Scanner,
        to select and copy. Each document names its member, carries the instance
        id as its version, and is stamped with the time the hub received it.
      </p>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Member</TableHead>
            <TableHead>Instance</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {sharing.map((row) => (
            <TableRow key={row.key}>
              <TableCell>{row.memberName}</TableCell>
              <TableCell
                className="font-mono text-xs"
                title={row.instanceId ?? ""}
              >
                {shortId(row.instanceId)}
              </TableCell>
              <TableCell className="flex justify-end">
                <Button
                  size="sm"
                  variant={row.key === shownKey ? "secondary" : "ghost"}
                  aria-pressed={row.key === shownKey}
                  onClick={() => setShownKey(row.key)}
                >
                  Show CycloneDX
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {shown !== null && shownText !== null && (
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-sm">
              {shown.memberName}
              <span className="ml-2 font-mono text-xs text-muted-foreground">
                {shown.instanceId}
              </span>
            </span>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => text.current?.select()}
              >
                Select all
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setShownKey(null)}
              >
                Close
              </Button>
            </div>
          </div>
          <textarea
            ref={text}
            readOnly
            aria-label={`CycloneDX for ${shown.memberName} ${
              shortId(shown.instanceId)
            }`}
            className="h-80 w-full rounded-md border bg-transparent p-2 font-mono text-xs"
            value={shownText}
          />
        </div>
      )}
    </div>
  );
}
