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
 * How @swamp/video/obs reaches OBS: the global arguments every method
 * shares, and `withObs`, which connects, runs a function and always closes.
 *
 * The password is a sensitive global argument. Set it from a vault when the
 * instance is created, so it is never written to a file or a log:
 *
 *     swamp model create @swamp/video/obs obs \
 *       --global-arg 'password=${{ vault.get("<vault>", "obs-password") }}'
 *
 * Shared with #4105's recording control.
 *
 * @module
 */

import { z } from "zod";
import { ObsClient } from "./obs_client.ts";

export const ConnectionArgs = z.object({
  host: z.string().default("127.0.0.1").describe(
    "Where OBS's websocket server listens (this machine by default)",
  ),
  port: z.number().int().min(1).max(65535).default(4455).describe(
    "OBS websocket port (Tools > WebSocket Server Settings)",
  ),
  password: z.string().optional().meta({ sensitive: true }).describe(
    "OBS websocket password; set it from a vault with a vault.get expression",
  ),
  timeoutMs: z.number().int().positive().default(10000).describe(
    "How long to wait for OBS to connect or answer one request",
  ),
});

export type Connection = z.infer<typeof ConnectionArgs>;

export function obsUrl(c: Connection): string {
  const host = c.host.includes(":") && !c.host.startsWith("[")
    ? `[${c.host}]`
    : c.host;
  return `ws://${host}:${c.port}`;
}

/** Connect, run `fn` with the client, and close whatever happens. */
export async function withObs<T>(
  c: Connection,
  fn: (obs: ObsClient) => Promise<T>,
): Promise<T> {
  const obs = await ObsClient.connect({
    url: obsUrl(c),
    password: c.password,
    timeoutMs: c.timeoutMs,
  });
  try {
    return await fn(obs);
  } finally {
    await obs.close();
  }
}
