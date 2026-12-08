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

// ---------------------------------------------------------------------------
// The tokens a studio theme may set (REFERENCE.md, "Studio theme"): each
// one's kind, the bounds of its value, and what it styles. The built-in
// values are not repeated here: they are read from the :root block of the
// studio's stylesheet (builtinTokens), and studio_theme_test checks this
// table and that block name the same tokens.
// ---------------------------------------------------------------------------

/** What a token's value is, which decides how a theme's value is checked. */
export type TokenKind =
  | "colour"
  | "length"
  | "number"
  | "weight"
  | "case"
  | "font"
  | "font-role"
  | "shadow";

export interface ThemeToken {
  /** The custom property, with its leading dashes. */
  name: string;
  kind: TokenKind;
  /** The group REFERENCE.md lists it under. */
  group: string;
  /** What it styles, for REFERENCE.md and the theme report. */
  description: string;
  /** A length's largest value in px (rem counts 16px), or a number's. */
  max?: number;
  /** A number's smallest value; lengths and numbers start at 0 otherwise. */
  min?: number;
}

const colour = (name: string, group: string, description: string) => ({
  name,
  kind: "colour" as const,
  group,
  description,
});

const role = (
  name: string,
  group: string,
  what: string,
): ThemeToken[] => [
  colour(`--${name}`, group, `${what}: borders, strokes and glows (3:1)`),
  colour(`--${name}-ink`, group, `${what}: text (4.5:1)`),
];

/** Every token a theme may set, in REFERENCE.md's order. */
export const THEME_TOKENS: readonly ThemeToken[] = [
  colour("--ground", "Surfaces and text", "The page behind everything"),
  colour("--canvas", "Surfaces and text", "The graph's canvas and code blocks"),
  colour("--panel", "Surfaces and text", "Panels, columns and buttons"),
  colour("--panel-2", "Surfaces and text", "Cards and raised rows on a panel"),
  colour("--rule", "Surfaces and text", "Light dividers"),
  colour("--rule-2", "Surfaces and text", "Card and chip borders"),
  colour("--text", "Surfaces and text", "Body text"),
  colour("--text-2", "Surfaces and text", "Secondary text"),
  colour("--muted", "Surfaces and text", "Quiet text: unselected tabs, hints"),
  colour("--faint", "Surfaces and text", "The quietest text: tags, counts"),
  colour("--hi", "Surfaces and text", "Emphasis brighter than text"),
  colour("--on-accent", "Surfaces and text", "Text on a filled accent"),
  colour(
    "--control",
    "Surfaces and text",
    "A control's only edge: input and button borders (3:1)",
  ),
  colour("--bar-1", "Surfaces and text", "The header bar's top"),
  colour("--bar-2", "Surfaces and text", "The header bar's bottom"),
  colour("--dock-1", "Surfaces and text", "The docked panel's top"),
  colour("--dock-2", "Surfaces and text", "The docked panel's bottom"),
  colour("--brand", "Surfaces and text", "The wordmark's first word"),
  colour("--brand-2", "Surfaces and text", "The wordmark's second word"),
  ...role("accent", "Meaning", "The choice in effect (view, tab, toggle)"),
  colour("--accent-2", "Meaning", "A progress bar's darker stop"),
  ...role("highlight", "Meaning", "Focus, hover, selection, links, changes"),
  ...role("success", "Meaning", "A good state: ready, passed, all clear"),
  ...role("warning", "Meaning", "Warnings, stale notes, parked cards"),
  ...role("danger", "Meaning", "Errors, blocked exits, refusals"),
  colour("--danger-text", "Meaning", "Text in an error box"),
  ...role("person", "Meaning", "Where a person decides: human gates, waits"),
  colour("--person-wash", "Meaning", "The background of a person's notice"),
  colour("--person-text", "Meaning", "Text on the person wash"),
  ...role("loop", "Meaning", "Loops back, overrides, stale pins"),
  ...role("mode-interactive", "Work modes", "Interactive stages"),
  ...role("mode-dispatch", "Work modes", "Dispatch stages"),
  ...role("mode-workflow", "Work modes", "Workflow stages"),
  ...role("mode-behavior", "Work modes", "Behavior stages"),
  ...role("default-tag", "Work modes", "The DEFAULT tag on a field"),
  colour("--tick", "Journal ticks", "A plain journal tick"),
  colour("--tick-record", "Journal ticks", "A recorded product"),
  colour("--tick-override", "Journal ticks", "An override"),
  colour("--tick-move", "Journal ticks", "A move between stages"),
  colour("--tick-wait", "Journal ticks", "A wait"),
  colour("--tick-refused", "Journal ticks", "A refused move"),
  {
    name: "--glow",
    kind: "number",
    group: "Effects",
    description: "How far glows spread: 0 for none, 1 for full",
    max: 1,
  },
  {
    name: "--font-display",
    kind: "font",
    group: "Fonts",
    description: "Headings, tabs and the wordmark",
  },
  {
    name: "--font-body",
    kind: "font",
    group: "Fonts",
    description: "Body text",
  },
  {
    name: "--font-mono",
    kind: "font",
    group: "Fonts",
    description: "Code, data, keys and buttons",
  },
  {
    name: "--radius",
    kind: "length",
    group: "Shape",
    description: "Corners of panels, cards, columns and floating boxes",
    max: 32,
  },
  {
    name: "--control-radius",
    kind: "length",
    group: "Shape",
    description: "Corners of buttons, inputs, switches and tabs (999px: pill)",
    max: 999,
  },
  {
    name: "--chip-radius",
    kind: "length",
    group: "Shape",
    description:
      "Corners of chips, tags and badges (999px: pill; Board badges, which wrap, round at most 6px)",
    max: 999,
  },
  {
    name: "--control-border-width",
    kind: "length",
    group: "Shape",
    description: "The border of buttons, inputs and switches",
    max: 3,
  },
  {
    name: "--panel-shadow",
    kind: "shadow",
    group: "Shape",
    description: "Cards and columns: none is flat",
  },
  {
    name: "--heading-font",
    kind: "font-role",
    group: "Headings and labels",
    description: "Section headings' font: var(--font-display), body or mono",
  },
  {
    name: "--heading-case",
    kind: "case",
    group: "Headings and labels",
    description: "Section headings: uppercase, none, lowercase or capitalize",
  },
  {
    name: "--heading-tracking",
    kind: "number",
    group: "Headings and labels",
    description: "Section headings' letter spacing, times the built-in",
    max: 3,
  },
  {
    name: "--label-case",
    kind: "case",
    group: "Headings and labels",
    description: "Small labels (field tags, journal kinds, facts)",
  },
  {
    name: "--label-tracking",
    kind: "number",
    group: "Headings and labels",
    description: "Small labels' letter spacing, times the built-in",
    max: 3,
  },
  {
    name: "--tab-font",
    kind: "font-role",
    group: "Tabs",
    description: "Tabs and the view switch: var(--font-display), body or mono",
  },
  {
    name: "--tab-weight",
    kind: "weight",
    group: "Tabs",
    description: "Tab labels' weight",
  },
  {
    name: "--tab-case",
    kind: "case",
    group: "Tabs",
    description: "Tab labels: uppercase, none, lowercase or capitalize",
  },
  {
    name: "--tab-tracking",
    kind: "number",
    group: "Tabs",
    description: "Tab labels' letter spacing, times the built-in",
    max: 3,
  },
  colour("--tab-text", "Tabs", "An unselected tab's text"),
  colour("--tab-on-text", "Tabs", "The selected tab's text"),
  colour("--tab-on-fill", "Tabs", "The selected tab's fill"),
  {
    name: "--tab-indicator",
    kind: "length",
    group: "Tabs",
    description: "The selected tab's underline: 0 for none",
    max: 4,
  },
  colour("--tab-indicator-color", "Tabs", "The selected tab's underline"),
  {
    name: "--button-font",
    kind: "font-role",
    group: "Buttons and switches",
    description: "Buttons' font: var(--font-mono), body or display",
  },
  {
    name: "--button-weight",
    kind: "weight",
    group: "Buttons and switches",
    description: "Buttons' weight",
  },
  {
    name: "--button-case",
    kind: "case",
    group: "Buttons and switches",
    description: "Buttons: none, uppercase, lowercase or capitalize",
  },
  colour("--button-fill", "Buttons and switches", "A button's fill"),
  colour(
    "--button-fill-2",
    "Buttons and switches",
    "A row button's fill (actions, scenarios, the factory list)",
  ),
  colour("--button-text", "Buttons and switches", "A button's text"),
  colour("--button-border", "Buttons and switches", "A button's border"),
  {
    name: "--button-shadow",
    kind: "shadow",
    group: "Buttons and switches",
    description: "Buttons: none is flat",
  },
  colour(
    "--button-hover-border",
    "Buttons and switches",
    "A button's border under the pointer",
  ),
  colour(
    "--button-hover-text",
    "Buttons and switches",
    "A button's text under the pointer",
  ),
  colour(
    "--button-on-fill",
    "Buttons and switches",
    "A pressed button's or picked option's fill",
  ),
  colour(
    "--button-on-text",
    "Buttons and switches",
    "A pressed button's or picked option's text",
  ),
  colour(
    "--button-on-border",
    "Buttons and switches",
    "A pressed button's border",
  ),
  colour("--input-fill", "Inputs", "A text field's fill"),
  colour("--input-text", "Inputs", "A text field's text"),
  colour("--input-border", "Inputs", "A text field's border"),
];

export const TOKENS_BY_NAME: ReadonlyMap<string, ThemeToken> = new Map(
  THEME_TOKENS.map((t) => [t.name, t]),
);

/**
 * The tokens the studio's stylesheet sets in its :root block, with their
 * built-in values as written (comments removed).
 */
export function builtinTokens(css: string): Map<string, string> {
  const text = css.replace(/\/\*[\s\S]*?\*\//g, "");
  const start = text.search(/(^|\n):root\s*\{/);
  if (start < 0) throw new Error("the studio stylesheet has no :root block");
  const open = text.indexOf("{", start);
  const close = text.indexOf("}", open);
  const out = new Map<string, string>();
  for (const decl of text.slice(open + 1, close).split(";")) {
    const at = decl.indexOf(":");
    if (at < 0) continue;
    const name = decl.slice(0, at).trim();
    if (name.startsWith("--")) {
      out.set(name, decl.slice(at + 1).trim().replace(/\s+/g, " "));
    }
  }
  return out;
}

/**
 * The tokens the stylesheet sets again for one mode
 * (:root[data-theme="light"] or "dark"), such as --glow on light.
 */
export function builtinModeTokens(
  css: string,
  mode: "light" | "dark",
): Map<string, string> {
  const text = css.replace(/\/\*[\s\S]*?\*\//g, "");
  const m = text.match(
    new RegExp(`:root\\[data-theme="${mode}"\\]\\s*\\{([^}]*)\\}`),
  );
  const out = new Map<string, string>();
  for (const decl of (m?.[1] ?? "").split(";")) {
    const at = decl.indexOf(":");
    if (at < 0) continue;
    const name = decl.slice(0, at).trim();
    if (name.startsWith("--")) out.set(name, decl.slice(at + 1).trim());
  }
  return out;
}

/** The faces the studio bundles, which a theme may name without a file. */
export const BUNDLED_FAMILIES: readonly string[] = [
  "Chakra Petch",
  "JetBrains Mono",
  "Orbitron",
];

/** CSS generic families: the viewer's own fonts, nothing loaded. */
export const GENERIC_FAMILIES: readonly string[] = [
  "serif",
  "sans-serif",
  "monospace",
  "cursive",
  "system-ui",
  "ui-serif",
  "ui-sans-serif",
  "ui-monospace",
  "ui-rounded",
];
