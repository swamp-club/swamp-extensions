import {
  Alert,
  AlertDescription,
  AlertTitle,
  Badge,
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@swamp-club/ui";
import type { ErrorState } from "../errors/states.ts";
import type { MemberStatus } from "../fleet/members.ts";
import { STATUS_COLOR } from "../format.ts";

export function Refusal({ error }: { error: ErrorState }) {
  return (
    <Alert variant={error.kind === "error" ? "destructive" : "default"}>
      <AlertTitle>{error.title}</AlertTitle>
      <AlertDescription>
        <p>{error.message}</p>
        {error.code !== null && (
          <p className="mt-1 font-mono text-xs text-muted-foreground">
            {error.code}
          </p>
        )}
      </AlertDescription>
    </Alert>
  );
}

export function NoMembers() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyTitle>No serves have joined this hub</EmptyTitle>
        <EmptyDescription>
          Mint a join token with swamp serve member token create, then run swamp
          serve hub on the serve that should join.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  );
}

export function Loading({ what }: { what: string }) {
  return <p className="p-2 text-sm text-muted-foreground">Loading {what}…</p>;
}

/** A status mark with its word, never colour alone. */
export function StatusBadge({ status }: { status: MemberStatus }) {
  return (
    <Badge variant="outline" className="gap-1.5">
      <i
        aria-hidden
        className="inline-block h-2 w-2 rounded-full"
        style={{ background: STATUS_COLOR[status] }}
      />
      {status}
    </Badge>
  );
}
