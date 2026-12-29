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

const HINTS: readonly (readonly [RegExp, string])[] = [
  [
    /authorization violation|authentication|nkeys? not supported/i,
    "the server refused the login: check auth",
  ],
  [
    /permissions violation/i,
    "the user lacks a permission: see Server permissions in the README",
  ],
  [
    // what a server that wants a client certificate looks like from here
    /\bEPERM\b|certificate.?required|bad certificate|handshake failure/i,
    "the server broke off the TLS connection: it may want a client certificate (tls.cert and tls.key)",
  ],
  [
    /unknown.?issuer|unable to (get|verify)|self.signed|unknown ca/i,
    "the server's certificate is not signed by a trusted CA: check tls.ca",
  ],
  [
    /does not support .?tls/i,
    "the server offers no TLS: check servers and tls",
  ],
  [
    /altname|not valid for name|NotValidForName/i,
    "the server's certificate is for another host name: check servers",
  ],
  [
    /connection refused|ECONNREFUSED|ENOTFOUND|getaddrinfo/i,
    "no server could be reached: check servers",
  ],
];

/** One line that says what failed and, where it is known, what to check. */
export function failure(what: string, error: unknown): Error {
  const parts: string[] = [];
  for (
    let e = error, depth = 0;
    e instanceof Error && depth < 4;
    e = e.cause, depth++
  ) {
    const code = (e as Error & { code?: unknown }).code;
    parts.push(e.message, typeof code === "string" ? code : "");
  }
  const text = parts.join(" ");
  const hint = HINTS.find(([pattern]) => pattern.test(text))?.[1];
  const reason = (parts[0] ?? String(error)).split("\n")[0];
  return new Error(
    hint === undefined ? `${what}: ${reason}` : `${what}: ${hint} (${reason})`,
  );
}
