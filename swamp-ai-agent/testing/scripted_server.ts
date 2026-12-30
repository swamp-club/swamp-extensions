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

import type { ScriptedReply } from "./provider_conformance.ts";

export type Answered = Extract<ScriptedReply, { readonly finish: string }>;

export interface Received {
  readonly path: string;
  readonly text: string;
  readonly headers: Headers;
}

/** a local server that gives these replies in turn, each in its service's own form */
export async function withScript(
  script: readonly (ScriptedReply | { readonly raw: unknown })[],
  render: (reply: Answered) => unknown,
  use: (url: string, requests: Received[]) => Promise<void>,
): Promise<void> {
  const requests: Received[] = [];
  const release = Promise.withResolvers<void>();
  const server = Deno.serve(
    { port: 0, hostname: "127.0.0.1", onListen: () => {} },
    async (request) => {
      requests.push({
        path: new URL(request.url).pathname,
        text: await request.text(),
        headers: request.headers,
      });
      const reply = script[requests.length - 1];
      if (reply === undefined) return new Response(null, { status: 418 });
      if (reply === "hang") {
        await release.promise;
        return new Response();
      }
      if (reply === "drop") {
        return new Response(
          new ReadableStream({ start: (c) => c.error(new Error("cut")) }),
        );
      }
      if ("raw" in reply) return Response.json(reply.raw);
      if ("redirect" in reply) {
        return new Response(null, {
          status: 307,
          headers: { location: reply.redirect },
        });
      }
      if ("status" in reply) {
        return Response.json({
          error: { type: "some_error", message: "no", ...reply.error },
        }, {
          status: reply.status,
          headers: reply.retryAfterSeconds === undefined
            ? {}
            : { "retry-after": String(reply.retryAfterSeconds) },
        });
      }
      return Response.json(render(reply));
    },
  );
  try {
    await use(`http://127.0.0.1:${server.addr.port}`, requests);
  } finally {
    release.resolve();
    await server.shutdown();
  }
}

/** every request goes to `reply` in place of the network */
export async function withFetch(
  reply: (url: string, init: RequestInit) => Response,
  use: () => Promise<void>,
): Promise<void> {
  const real = globalThis.fetch;
  globalThis.fetch = (url, init = {}) =>
    Promise.resolve().then(() => reply(String(url), init));
  try {
    await use();
  } finally {
    globalThis.fetch = real;
  }
}
