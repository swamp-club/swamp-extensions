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

/**
 * Swamp audit sink that sends `swamp serve` audit events to a Sumo Logic HTTP
 * Logs and Metrics Source, one JSON event per line.
 *
 * serve sends a batch again whenever `write` rejects, so the sink has no retry
 * of its own.
 */

import { z } from "npm:zod@4.6.7";

/** Sumo Logic asks for at most 1 MB of uncompressed data per request. */
const MAX_REQUEST_BYTES = 1_000_000;

/** For a whole write, however many requests it takes. serve allows 30s. */
const WRITE_TIMEOUT_MS = 20_000;

const headerValue = z.string().regex(
  /^[\x20-\x7e]+$/,
  "must be printable ASCII",
);

/** https, or http to this machine, where a mock receiver can run. */
function isPrivateInTransit(url: string): boolean {
  if (!URL.canParse(url)) return false;
  const { protocol, hostname } = new URL(url);
  return protocol === "https:" ||
    ["localhost", "127.0.0.1", "[::1]"].includes(hostname);
}

const configSchema = z.strictObject({
  url: z.url({ protocol: /^https?$/ })
    .refine(isPrivateInTransit, "must be an https URL")
    .meta({ sensitive: true })
    .describe("HTTP Logs and Metrics Source URL; it is the credential"),
  category: headerValue.default("swamp/audit").describe("_sourceCategory"),
  sourceName: headerValue.optional().describe("_sourceName"),
  sourceHost: headerValue.optional().describe("_sourceHost"),
});

/**
 * Joins events into newline-delimited JSON bodies of at most
 * `MAX_REQUEST_BYTES`. An event over the limit on its own is sent alone.
 */
function requestBodies(events: readonly unknown[]): string[] {
  const encoder = new TextEncoder();
  const bodies: string[] = [];
  let lines: string[] = [];
  let size = 0;
  for (const event of events) {
    const line = JSON.stringify(event);
    const bytes = encoder.encode(line).length + 1;
    if (lines.length > 0 && size + bytes > MAX_REQUEST_BYTES) {
      bodies.push(lines.join("\n"));
      lines = [];
      size = 0;
    }
    lines.push(line);
    size += bytes;
  }
  if (lines.length > 0) bodies.push(lines.join("\n"));
  return bodies;
}

/**
 * The audit sink swamp loads for `type: "@swamp/sumologic-sink"` in
 * `serve.yaml`. `configSchema` lists its settings.
 */
export const auditSink = {
  type: "@swamp/sumologic-sink",
  name: "Sumo Logic",
  description:
    "Sends swamp serve audit events to a Sumo Logic HTTP Logs and Metrics Source",
  configSchema,
  createSink: (
    config: Record<string, unknown>,
    { signal }: { signal: AbortSignal },
  ) => {
    const { url, category, sourceName, sourceHost } = configSchema.parse(
      config,
    );
    const headers: Record<string, string> = {
      "x-sumo-category": category,
      ...(sourceName ? { "x-sumo-name": sourceName } : {}),
      ...(sourceHost ? { "x-sumo-host": sourceHost } : {}),
    };

    async function post(body: string, deadline: AbortSignal): Promise<number> {
      try {
        const response = await fetch(url, {
          method: "POST",
          headers,
          // Bytes, not a string: fetch labels a string text/plain.
          body: new TextEncoder().encode(body),
          // Never followed, so events cannot be sent on to another host.
          redirect: "manual",
          signal: AbortSignal.any([signal, deadline]),
        });
        // The answer is already known: failing to discard its body must not
        // turn a delivered batch into one that serve sends again.
        await response.body?.cancel().catch(() => {});
        return response.status;
      } catch {
        // The caught error can carry the URL, which is the credential, so
        // neither its text nor the error itself is passed on.
        if (signal.aborted) {
          throw new Error("Stopped sending to Sumo Logic: the sink is closed");
        }
        if (deadline.aborted) {
          throw new Error(
            `Sumo Logic did not answer within ${WRITE_TIMEOUT_MS / 1000}s`,
          );
        }
        throw new Error(
          "Could not reach Sumo Logic: check the host in the source URL and the network",
        );
      }
    }

    return {
      write: async (events: readonly unknown[]): Promise<void> => {
        const deadline = AbortSignal.timeout(WRITE_TIMEOUT_MS);
        for (const body of requestBodies(events)) {
          const status = await post(body, deadline);
          if (status < 200 || status > 299) {
            throw new Error(`Sumo Logic answered ${status}`);
          }
        }
      },
    };
  },
};
