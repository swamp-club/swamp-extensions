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

// The studio as a swamp app: connect to the dashboard, start the studio page
// (stagecraft/studio/src) reading through the app's requests, and keep the
// dashboard's address, light or dark and connection in step with it.

import { connectApp, followDataChanges } from "@swamp-club/app-sdk";
import {
  BrokerSource,
  setAddressListener,
  setConnected,
  setHostTheme,
  startStudio,
} from "@stagecraft/studio";
import studioCss from "@stagecraft/studio/studio.css?raw";
import { appBase, belowBase } from "./paths.ts";
import { FIRST_CONNECTION_WAIT_MS, watchConnection } from "./connection.ts";

/** How often the page reads data again where serve has no change feed. */
const POLL_MS = 3000;

async function start() {
  const base = appBase(document.baseURI);
  // Back and forward in the dashboard: show the view its address names.
  const showPath = (path: string) => {
    if (belowBase(location.pathname, base) === path) return;
    history.pushState(null, "", base + path);
    dispatchEvent(new PopStateEvent("popstate"));
  };
  const connection = watchConnection();
  const { client, session, transport } = await connectApp({
    onTheme: (theme) => setHostTheme(theme.mode),
    onConnection: (connected) => {
      connection.update(connected);
      setConnected(connected);
    },
    onPath: showPath,
  });
  // The dashboard hands over the port before this app's socket opens, and
  // refuses a request until it does: the first reads wait for it.
  connection.settle(session.connected);
  // Open on the view the dashboard's address names.
  if (session.path !== "" && session.path !== "/") {
    history.replaceState(null, "", base + session.path);
  }
  // The studio moved: the dashboard's address follows.
  setAddressListener((path) => transport.post({ kind: "navigate", path }));

  const source = new BrokerSource(
    (type, payload) =>
      (client.request as (t: string, p?: unknown) => Promise<unknown>)(
        type,
        payload,
      ),
    {
      builtinCss: studioCss,
      visible: () => document.visibilityState === "visible",
    },
  );
  const changes = new AbortController();
  void followDataChanges({
    filter: {},
    signal: changes.signal,
    pollMs: POLL_MS,
    subscribe: (payload, signal) =>
      client.dataSubscribeStream(payload, { signal }),
    onChanges: () => void source.tick(),
    onStale: () => void source.tick(),
    onMode: () => {},
    wait: (ms) => new Promise<void>((resolve) => setTimeout(resolve, ms)),
  }).catch(() => {});
  document.addEventListener("visibilitychange", () => void source.shown());
  await connection.ready(FIRST_CONNECTION_WAIT_MS);
  await source.start();
  await startStudio({
    source,
    basePath: base,
    hostTheme: session.theme.mode,
    connected: connection.connected,
  });
}

void start();
