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
 * Bundles the source as swamp does and runs the conformance check on the
 * output, since a client library can work from source and break when bundled.
 */

import { fromFileUrl, join } from "jsr:@std/path@1.1.4";
import {
  assertEventSourceExportConformance,
  type EventSourceExport,
} from "@swamp-club/swamp-testing";
import { startFakeNatsServer } from "./fake_nats_server.ts";

const ROOT = fromFileUrl(new URL("..", import.meta.url));

/** Bundles into `dir` and imports the result. */
export async function bundledSource(dir: string): Promise<EventSourceExport> {
  const output = join(dir, "nats.js");
  // swamp gives an extension its own zod, so zod stays out of the bundle
  const { success, stderr } = await new Deno.Command("deno", {
    args: [
      "bundle",
      "--config",
      join(ROOT, "deno.json"),
      "--platform",
      "deno",
      "--external",
      "npm:zod@4.6.7",
      "--output",
      output,
      join(ROOT, "extensions/eventSources/nats.ts"),
    ],
    stdout: "null",
    stderr: "piped",
  }).output();
  if (!success) throw new Error(new TextDecoder().decode(stderr));
  return (await import(`file://${output}`)).eventSource;
}

if (import.meta.main) {
  const dir = await Deno.makeTempDir();
  try {
    await using upstream = startFakeNatsServer();
    await assertEventSourceExportConformance(await bundledSource(dir), {
      config: { servers: [upstream.address], stream: "ORDERS", durable: "d" },
      invalidConfigs: [{}],
      upstream,
    });
    console.log("The bundled source conforms");
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
}
