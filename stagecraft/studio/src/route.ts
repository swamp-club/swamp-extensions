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

// The page's addresses: each view has a path of its own, so it can be
// reloaded, bookmarked or shared, and the browser's back and forward move
// between views. The server serves the page on exactly these paths
// (isPagePath in studio_server.ts).
//
//   /                       the remembered factory's design view
//   /f/<factory>/design     Design mode
//   /f/<factory>/simulate   Simulate mode
//   /f/<factory>/board      the Board: every work item by stage
//   /w/<key>                one work item (the work-item page, #2944)
//
// Behind a reverse proxy the page may be served under a path prefix, such as
// /_stagecraft (serve's basePath). The server names it in a meta tag;
// setBasePath takes it once at startup, routeHref puts it in front of each
// address and parseRoute takes it off. At the root it is "" and changes
// nothing.
//
// Otherwise pure: it maps a path to a route and back.

import { FACTORY_VIEWS } from "../../extensions/models/_lib/engine/studio_cards.ts";

export { FACTORY_VIEWS };

export type FactoryView = typeof FACTORY_VIEWS[number];

export type Route =
  /** A factory view; factory null at /, until the page picks one. */
  | { view: FactoryView; factory: string | null }
  | { view: "work-item"; key: string }
  /** A ticket on the factory's tracker that no work item has taken. */
  | { view: "ticket"; factory: string; id: string };

let basePath = "";

/** The prefix the page is served under: "" at the root, else /_stagecraft. */
export function getBasePath(): string {
  return basePath;
}

/** Set the prefix the page is served under; "" serves at the root. */
export function setBasePath(path: string) {
  basePath = path;
}

/** The prefix the server named in the page, or "" when it named none. */
export function readBasePath(doc: {
  querySelector(
    selector: string,
  ): { getAttribute(name: string): string | null } | null;
}): string {
  return doc.querySelector('meta[name="stagecraft-base"]')
    ?.getAttribute("content") ?? "";
}

/** A path the server answers, such as /api/events, under the prefix. */
export function served(path: string): string {
  return `${basePath}${path}`;
}

function decode(part: string): string | null {
  try {
    return decodeURIComponent(part);
  } catch {
    return null;
  }
}

/** The route a path names, or null for one the page does not know. */
export function parseRoute(pathname: string): Route | null {
  // The server answers with or without the prefix (opened on its own port,
  // say), so an address without it is read as it is; the page then writes
  // the prefixed one.
  if (pathname === basePath) pathname = "/";
  else if (basePath !== "" && pathname.startsWith(`${basePath}/`)) {
    pathname = pathname.slice(basePath.length);
  }
  const raw = pathname.split("/").filter((s) => s !== "");
  const parts = raw.map(decode);
  if (parts.some((p) => p === null || p === "")) return null;
  const [head, name, view] = parts as string[];
  if (parts.length === 0) return { view: "design", factory: null };
  if (head === "f" && parts.length === 4 && view === "ticket") {
    return { view: "ticket", factory: name, id: parts[3] as string };
  }
  if (head === "f" && parts.length === 3) {
    return (FACTORY_VIEWS as readonly string[]).includes(view)
      ? { view: view as FactoryView, factory: name }
      : null;
  }
  if (head === "w" && parts.length === 2) {
    return { view: "work-item", key: name };
  }
  return null;
}

/** The path of a route; a factory view with no factory yet is /. */
export function routeHref(route: Route): string {
  return served(routePath(route));
}

export function routePath(route: Route): string {
  if (route.view === "work-item") {
    return `/w/${encodeURIComponent(route.key)}`;
  }
  if (route.view === "ticket") {
    return `/f/${encodeURIComponent(route.factory)}/ticket/${
      encodeURIComponent(route.id)
    }`;
  }
  if (route.factory === null) return "/";
  return `/f/${encodeURIComponent(route.factory)}/${route.view}`;
}

/** Whether two routes are the same address. */
export function sameRoute(a: Route, b: Route): boolean {
  return routeHref(a) === routeHref(b);
}

/** What the nav and the browser tab call each factory view. */
export const VIEW_NAMES: Record<FactoryView, string> = {
  design: "Design",
  simulate: "Simulate",
  board: "Board",
};

/**
 * How the nav marks a view's link on a route: "page" when the link is the
 * page shown, "true" when the page is under it (a work item or a ticket is
 * under the Board), and nothing otherwise.
 */
export function navCurrent(
  route: Route,
  view: FactoryView,
): "page" | "true" | undefined {
  if (route.view === "work-item" || route.view === "ticket") {
    return view === "board" ? "true" : undefined;
  }
  return route.view === view ? "page" : undefined;
}

/**
 * A view link's address, for the factory shown: null until a factory is
 * picked, except Design, which / shows.
 */
export function navHref(
  view: FactoryView,
  factory: string | null,
): string | null {
  if (factory === null) return view === "design" ? served("/") : null;
  return routeHref({ view, factory });
}

/** The browser tab's title for a route: where you are, most specific first. */
export function titleFor(route: Route, factory: string | null): string {
  const app = "Stagecraft Studio";
  if (route.view === "work-item") {
    return [route.key, "Board", factory, app].filter((p) => p !== null)
      .join(" · ");
  }
  if (route.view === "ticket") {
    return [route.id, "Board", route.factory, app].join(" · ");
  }
  const name = route.factory ?? factory;
  return [VIEW_NAMES[route.view], name, app].filter((p) => p !== null)
    .join(" · ");
}
