// Copyright (C) 2026 Elder Swamp Club, Inc.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program.  If not, see <https://www.gnu.org/licenses/>.

/** The first that matches counts. A final one stops the source for good. */
const HINTS: readonly (readonly [RegExp, string, "final"?])[] = [
  [
    /handshake terminated by server.*ACCESS.REFUSED/i,
    "the server refused the login: check the user and password in url",
  ],
  [
    /ACCESS.REFUSED.*exclusive/i,
    "another consumer holds the queue for itself alone",
  ],
  [
    /ACCESS.REFUSED/i,
    "the user may not read the queue: see Server permissions in the README",
  ],
  [
    // amqplib keeps the reason of a close at this point to itself
    /got <ConnectionClose/,
    "the server refused the connection after the login: check that the virtual host in url exists and the user has access to it",
  ],
  [
    /NOT.IMPLEMENTED.*stream/i,
    "the queue is a stream, which this source cannot read: bind a classic or quorum queue to the same exchange",
    "final",
  ],
  [
    /delivery acknowledgement.*timed out/i,
    "a message was held longer than its ack timeout: see The ack timeout in the README",
  ],
  [
    /PRECONDITION.FAILED.*x-consumer-timeout/i,
    "the queue does not take ackTimeoutSeconds: only quorum queues do",
    "final",
  ],
  [
    /NOT.FOUND.*queue/i,
    "the queue does not exist: create it, or check queue and the virtual host in url",
  ],
  [
    // what a server that wants a client certificate looks like from here
    /certificate.?required|bad.?certificate|handshake.?failure/i,
    "the server broke off the TLS connection: it may want a client certificate (tls.cert and tls.key)",
  ],
  [
    /unknown.?issuer|unable to (get|verify)|self.signed|unknown.?ca/i,
    "the server's certificate is not signed by a trusted CA: check tls.ca",
  ],
  [
    /altname|not valid for name|NotValidForName/i,
    "the server's certificate is for another host name: check url",
  ],
  [
    /wrong version number|InvalidContentType|corrupt message/i,
    "the server does not speak TLS on this port: check url",
  ],
  [
    /closed abruptly|ECONNRESET/i,
    "the server broke off the connection: check the port, and whether it wants amqps://",
  ],
  [
    /connection refused|ECONNREFUSED|ENOTFOUND|EAI_AGAIN|getaddrinfo|ETIMEDOUT|EHOSTUNREACH/i,
    "the server could not be reached: check url",
  ],
];

/**
 * An error after which serve does not start the source again until it is
 * reloaded. Only for what an operator has to change, never for an outage.
 */
export function finalError(message: string): Error {
  return Object.assign(new Error(message), { stopSource: true });
}

/** A new error, final if `error` is: serve does not look at a cause. */
export function insteadOf(error: unknown, message: string): Error {
  const { stopSource } = Object(error);
  return stopSource === true ? finalError(message) : new Error(message);
}

/** One line that says what failed and, where it is known, what to check. */
export function failure(what: string, error: unknown): Error {
  const code = (error as { code?: unknown } | null | undefined)?.code;
  const message = error instanceof Error ? error.message : String(error);
  const reason = message.split("\n")[0];
  const text = typeof code === "string" ? `${reason} ${code}` : reason;
  const [, hint, final] = HINTS.find(([pattern]) => pattern.test(text)) ?? [];
  const told = hint === undefined
    ? `${what}: ${reason}`
    : `${what}: ${hint} (${reason})`;
  return final ? finalError(told) : insteadOf(error, told);
}
