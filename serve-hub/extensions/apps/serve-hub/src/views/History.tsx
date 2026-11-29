import type { History as HistoryData } from "../data/source.ts";
import { STATUS_COLOR, when } from "../format.ts";

export function History({ history }: { history: HistoryData }) {
  if (history.entries.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        No data versions for this record.
      </p>
    );
  }
  return (
    <div className="flex flex-col gap-2">
      <ol className="relative ml-2 border-l border-border">
        {history.entries.map((entry) => (
          <li key={entry.version} className="mb-4 ml-4">
            {
              /* a status change takes the new status's colour, so an outage
                reads at a glance; other changes stay neutral */
            }
            <span
              aria-hidden
              className="absolute -left-1.5 mt-1.5 h-3 w-3 rounded-full border border-border"
              style={{
                background: entry.status
                  ? STATUS_COLOR[entry.status]
                  : "var(--swamp-text-3)",
              }}
            />
            <div className="flex items-baseline gap-2 text-xs text-muted-foreground">
              <span className="font-mono">v{entry.version}</span>
              <time dateTime={entry.at}>{when(entry.at)}</time>
            </div>
            {entry.kind === "unreadable"
              ? (
                <p className="text-sm text-muted-foreground">
                  This version could not be read.
                </p>
              )
              : (
                <ul className="text-sm">
                  {entry.changes.map((c, i) => (
                    <li key={`${c.field}-${i}`}>{c.summary}</li>
                  ))}
                </ul>
              )}
          </li>
        ))}
      </ol>
      {history.truncated && (
        <p className="text-xs text-muted-foreground">
          Showing the newest versions only.
        </p>
      )}
    </div>
  );
}
