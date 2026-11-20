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

import { assert, assertEquals, assertMatch } from "@std/assert";

// The rules that keep a long key from widening a Board column or the
// work-item page. The studio's tests have no DOM, so this checks the rules
// are there; the layout itself was measured in headless Chromium for
// swamp-club #2963.

const CSS = await Deno.readTextFile(new URL("./studio.css", import.meta.url));

/** The declarations of the rule whose selector list is exactly `selector`. */
function declarations(selector: string): Map<string, string> {
  const rules = CSS.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(
    /([^{}]+)\{([^{}]*)\}/g,
  );
  for (const [, sel, body] of rules) {
    if (sel.trim().replace(/\s+/g, " ") !== selector) continue;
    return new Map(
      body.split(";").map((d) => d.split(":").map((s) => s.trim()))
        .filter((d) => d.length === 2 && d[0] !== "")
        .map(([k, v]) => [k, v]),
    );
  }
  throw new Error(`studio.css has no rule for ${selector}`);
}

function assertHas(selector: string, expected: Record<string, string>) {
  const got = declarations(selector);
  for (const [k, v] of Object.entries(expected)) {
    assert(
      got.get(k) === v,
      `${selector} should set ${k}: ${v}, has ${got.get(k) ?? "nothing"}`,
    );
  }
}

const SHRINKS = { "min-width": "0", "overflow-wrap": "anywhere" };

Deno.test("studio.css: no text in a Board card can widen its column", () => {
  assertHas(".col", { "flex": "0 0 260px", "min-width": "0" });
  assertHas(".col.terminal", { "flex-basis": "200px" });
  assertHas(".card > *, .card-head > *", SHRINKS);
});

Deno.test("studio.css: a card's key is one line, cut off, and whole on hover and focus", () => {
  assertHas(".card-key", {
    "white-space": "nowrap",
    "overflow": "hidden",
    "text-overflow": "ellipsis",
  });
  assertHas(".card:hover .card-key, .card:focus-visible .card-key", {
    "white-space": "normal",
  });
  assertHas(".card-ref", {
    "max-width": "50%",
    "overflow": "hidden",
    "text-overflow": "ellipsis",
  });
});

Deno.test("studio.css: the work-item page's key, title, ticket refs and relations wrap", () => {
  assertHas(".item-head h1", SHRINKS);
  assertHas(".item-head .key", { ...SHRINKS, "max-width": "100%" });
  assertHas(".stats dd", SHRINKS);
  assertHas(".relations li", { "overflow-wrap": "anywhere" });
});

/** The declarations of `selector` inside the `@media (<query>)` block. */
function inMedia(query: string, selector: string): Map<string, string> {
  const css = CSS.replace(/\/\*[\s\S]*?\*\//g, "");
  const at = css.indexOf(`@media (${query})`);
  assert(at >= 0, `studio.css has no @media (${query})`);
  // The block runs to the brace that closes it.
  let depth = 0, end = css.indexOf("{", at);
  for (let i = end; i < css.length; i++) {
    if (css[i] === "{") depth++;
    if (css[i] === "}" && --depth === 0) {
      end = i;
      break;
    }
  }
  const body = css.slice(css.indexOf("{", at) + 1, end);
  for (const [, sel, decls] of body.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    if (sel.trim().replace(/\s+/g, " ") !== selector) continue;
    return new Map(
      decls.split(";").map((d) => d.split(":").map((s) => s.trim()))
        .filter((d) => d.length === 2 && d[0] !== "")
        .map(([k, v]) => [k, v]),
    );
  }
  throw new Error(`@media (${query}) has no rule for ${selector}`);
}

Deno.test("studio.css: below 1600px Board columns narrow and text keeps its size (swamp-club #3380)", () => {
  const q = "max-width: 1600px";
  assert(inMedia(q, ".col").get("flex-basis") === "208px");
  assert(inMedia(q, ".col.terminal").get("flex-basis") === "168px");
  // Denser, not smaller: the compact rules set no font size.
  for (const sel of [".col", ".col.terminal", ".col-cards", ".card"]) {
    const d = inMedia(q, sel);
    assert(!d.has("font") && !d.has("font-size"), `${sel} keeps its font`);
  }
});

Deno.test("studio.css: a column showing no cards is a narrow rail with its name down it", () => {
  assertHas(".col.rail, .col.rail.terminal", { "flex": "0 0 36px" });
  assertHas(".rail-name", { "writing-mode": "vertical-rl" });
  // The Board's cues sit in the line above the columns, never over a head.
  assertHas(".board-head .edge-cue", { "position": "static" });
  assertHas(".board-head .cue-after", { "margin-left": "auto" });
  assertHas(".edge-cue", { "position": "absolute" });
});

Deno.test("studio.css: the page is one column bounded by the window, so a wide Board scrolls (swamp-club #3380)", () => {
  assertHas(".app", {
    "grid-template-columns": "minmax(0, 1fr)",
    "grid-template-rows": "auto minmax(0, 1fr)",
  });
});

// The light theme: every colour is a token on :root with a light and a dark
// value, so a second theme never needs a second stylesheet.

/** The body of the first rule whose selector is exactly `selector`. */
function block(selector: string): string {
  const css = CSS.replace(/\/\*[\s\S]*?\*\//g, "");
  for (const [, sel, body] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    if (sel.trim() === selector) return body;
  }
  throw new Error(`studio.css has no rule for ${selector}`);
}

const COLOUR = /#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(/;

Deno.test("studio.css: no colour is written outside the :root tokens", () => {
  const root = block(":root");
  const rest = CSS.replace(/\/\*[\s\S]*?\*\//g, "").replace(root, "");
  const found = rest.split("\n").filter((line) => COLOUR.test(line));
  assertEquals(found, [], "use a token from :root");
});

Deno.test("studio.css: every colour token has a light and a dark value", () => {
  const tokens = [...block(":root").matchAll(/(--[\w-]+):\s*([^;]+);/g)]
    .filter(([, , value]) => COLOUR.test(value));
  assert(tokens.length > 0);
  for (const [, name, value] of tokens) {
    assertMatch(value, /^light-dark\(#\w+, #\w+\)$/, name);
  }
  assertHas(":root", { "color-scheme": "light dark" });
  assertHas(':root[data-theme="light"]', { "color-scheme": "light" });
  assertHas(':root[data-theme="dark"]', { "color-scheme": "dark" });
});

Deno.test("studio.css: text takes a role's ink, never its brighter line colour", () => {
  const roles =
    "accent|highlight|success|warning|danger|person|loop|mode-[a-z]+|default-tag|mc";
  const text = new RegExp(`^\\s*color: var\\(--(${roles})\\)`, "m");
  assert(!text.test(CSS), "color: uses the -ink token");
});

Deno.test("studio.css: colours are named by meaning; no hue token is left (swamp-club #4939)", () => {
  const hue = /var\(--(green|cyan|pink|gold|red|orange|lime)(-ink|-2)?\)/;
  assert(!hue.test(CSS), "use a role token: accent, highlight, success, …");
  assert(!/--(hud|display|mono)\b(?!-)/.test(CSS.replace(/font-display/g, "")));
});

Deno.test("studio.css: corners come only from the radius tokens (swamp-club #4939)", () => {
  const rest = CSS.replace(/\/\*[\s\S]*?\*\//g, "").replace(block(":root"), "");
  const fixed = rest.split("\n").filter((line) =>
    /border(-[a-z-]+)?-radius:|^\s*rx:/.test(line) &&
    !/var\(--(radius|control-radius|chip-radius)\)|calc\(var\(--control-radius\)/
      .test(line)
  );
  // The scrollbar thumb and the health dot keep their own shape.
  assertEquals(fixed.map((l) => l.trim()), [
    "border-radius: 4px;",
    "border-radius: 50%;",
  ]);
});

Deno.test("studio.css: the controls read the theme's control tokens (swamp-club #4939)", () => {
  assertHas(".tools button", {
    "background": "var(--button-fill)",
    "border": "var(--control-border-width) solid var(--button-border)",
    "font-family": "var(--button-font)",
    "border-radius": "var(--control-radius)",
  });
  assertHas('.tools button[aria-pressed="true"]', {
    "background": "var(--button-on-fill)",
    "color": "var(--button-on-text)",
  });
  assertHas(".tabs button", {
    "font-family": "var(--tab-font)",
    "text-transform": "var(--tab-case)",
    "letter-spacing": "calc(.16em * var(--tab-tracking))",
    "border-bottom": "var(--tab-indicator) solid transparent",
  });
  assertHas('.tabs button[aria-selected="true"]', {
    "color": "var(--tab-on-text)",
    "background": "var(--tab-on-fill)",
  });
  assertHas(".item-go input", { "background": "var(--input-fill)" });
  assertHas("button.wide", { "background": "var(--button-fill)" });
  assertHas(".card", { "border-radius": "var(--radius)" });
});

Deno.test("studio.css: a switch rounds its end options, not by clipping, so a picked option's glow shows (swamp-club #4939)", () => {
  for (const sel of [".modes", ".theme-pick", ".seg", ".fbox-switch"]) {
    assert(!declarations(sel).has("overflow"), `${sel} clips its options`);
  }
});

Deno.test("studio.css: nothing changes on hover; descriptions show only when asked (swamp-club #4938)", () => {
  assertHas(".fdesc", { "display": "none" });
  assertHas(".describe-all .fdesc", { "display": "block" });
  const css = CSS.replace(/\/\*[\s\S]*?\*\//g, "");
  assert(!/:hover[^{]*\.fdesc/.test(css), "no description shows on hover");
  assert(!/:focus-within[^{]*\.fdesc/.test(css), "nor on focus within");
  // A field name wraps after its path's dots first (field_explorer.tsx puts
  // <wbr> there), and inside a name only when one is wider than the column.
  assertHas(".fname", SHRINKS);
  assertHas(".fval", { "min-width": "0", "overflow-wrap": "anywhere" });
});

Deno.test("studio.css: the field box floats over the graph, scrolls inside, and wraps its text (swamp-club #4938)", () => {
  assertHas(".fbox", {
    "position": "fixed",
    "z-index": "20",
    "overflow": "auto",
    "background": "var(--panel)",
  });
  assertHas(".fbox-pre", {
    "white-space": "pre-wrap",
    "overflow-wrap": "anywhere",
  });
  assertHas(".sn-head", { "min-width": "0", "overflow-wrap": "anywhere" });
});

Deno.test("studio.css: in a narrow panel a field's name sits over its value (swamp-club #4938)", () => {
  assertHas(".explorer, .exit-card", { "container": "insp / inline-size" });
  const css = CSS.replace(/\/\*[\s\S]*?\*\//g, "");
  assertMatch(
    css,
    /@container insp \(max-width: 340px\) \{\s*\.frow \{\s*grid-template-columns: minmax\(0, 1fr\);/,
  );
});
