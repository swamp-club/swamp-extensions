// What a refusal means to the viewer. Codes as serve and the broker send them:
// app_capability_denied from the dashboard's broker; unauthorized from serve's
// access check (no read on access:swamp/federation); on a serve that is not a
// hub, invalid_request (the federation requests validate only on a hub) or
// unsupported_operation (the handler's own check).

export type ErrorKind =
  | "capability-denied"
  | "access-denied"
  | "not-a-hub"
  | "error";

export interface ErrorState {
  readonly kind: ErrorKind;
  readonly title: string;
  readonly message: string;
  readonly code: string | null;
}

function codeOf(error: unknown): string | null {
  if (error !== null && typeof error === "object" && "code" in error) {
    const code = (error as { code: unknown }).code;
    return typeof code === "string" ? code : null;
  }
  return null;
}

function messageOf(error: unknown): string {
  if (error instanceof Error) return error.message;
  return String(error);
}

export function classifyError(
  error: unknown,
  requestType: string,
): ErrorState {
  const code = codeOf(error);
  const message = messageOf(error);
  const federation = requestType.startsWith("federation.");
  if (code === "app_capability_denied") {
    return {
      kind: "capability-denied",
      title: "This app is not allowed to read that",
      message:
        `The app's approval does not cover ${requestType}. Ask an operator to approve @swamp/serve-hub with federation:read and data:read. (${message})`,
      code,
    };
  }
  if (code === "unauthorized") {
    return {
      kind: "access-denied",
      title: federation
        ? "You cannot see this hub's members"
        : "You cannot see this member's history",
      message: federation
        ? "Reading members needs read on access:swamp/federation. Ask an operator for a grant."
        : "Reading member history needs data read on swamp/serve-member. Ask an operator for a grant.",
      code,
    };
  }
  if (
    // get's name comes from the address, so a malformed one is also
    // invalid_request; only the list, with no payload, means "not a hub"
    (federation && code === "unsupported_operation") ||
    (requestType === "federation.member.list" && code === "invalid_request")
  ) {
    return {
      kind: "not-a-hub",
      title: "This serve is not a federation hub",
      message: "Open this app on the serve that is the hub to see its members.",
      code,
    };
  }
  return { kind: "error", title: "Request failed", message, code };
}
