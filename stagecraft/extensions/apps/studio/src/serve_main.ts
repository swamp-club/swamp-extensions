// Copyright (C) 2026 System Initiative, Inc.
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

// The studio page under studio serve: the same page the swamp app runs, for
// people with no dashboard. It sends the app's requests to studio serve
// (POST <base>/request), which answers them from the method context as the
// dashboard would. Built with React bundled (vite.serve.config.ts), and
// embedded in the serve method by deno task build:studio.

import { BrokerSource, setConnected, startStudio } from "@stagecraft/studio";
import studioCss from "@stagecraft/studio/studio.css?raw";

/** How often the page reads its work items again. */
const POLL_MS = 3000;

const meta = (name: string) =>
  document.querySelector(`meta[name="${name}"]`)?.getAttribute("content") ??
    "";

async function start() {
  const base = meta("stagecraft-base");
  // studio serve always names its theme, "" for none; without the tag the
  // page would take the first studio model's.
  const theme = document.querySelector('meta[name="stagecraft-theme"]') === null
    ? undefined
    : meta("stagecraft-theme");
  // Reading a remote serve, studio serve names a slower pace.
  const poll = Number(meta("stagecraft-poll")) || POLL_MS / 1000;
  const request = async (type: string, payload?: Record<string, unknown>) => {
    let res: Response;
    try {
      res = await fetch(`${base}/request`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ type, payload: payload ?? {} }),
      });
    } catch (e) {
      setConnected(false);
      throw e;
    }
    setConnected(true);
    const body = await res.json() as {
      payload?: unknown;
      error?: { code: string; message: string };
    };
    if (body.error !== undefined) {
      throw Object.assign(new Error(body.error.message), {
        code: body.error.code,
      });
    }
    return body.payload;
  };
  const source = new BrokerSource(request, {
    builtinCss: studioCss,
    visible: () => document.visibilityState === "visible",
    themePath: theme,
    relistSeconds: Math.max(poll, 5),
  });
  setInterval(() => void source.tick(), poll * 1000);
  document.addEventListener("visibilitychange", () => void source.shown());
  await source.start();
  await startStudio({ source, basePath: base });
}

void start();
