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
import {
  CONTRAST_PAIRS,
  contrastRatio,
  contrastWarnings,
  loadTheme,
  MAX_FONT_BYTES,
  MAX_FONT_FACES,
  MAX_THEME_BYTES,
  parseTheme,
  readBuiltins,
  reportLines,
  TICKS,
} from "./studio_theme.ts";
import {
  builtinTokens,
  THEME_TOKENS,
  TOKENS_BY_NAME,
} from "./studio_theme_tokens.ts";
import { memoryRepo } from "./fake_swamp.ts";
import { themeSource } from "./studio_theme_watch.ts";

const CSS = await Deno.readTextFile(
  new URL("../../../../studio/src/studio.css", import.meta.url),
);
const EXAMPLE = await Deno.readTextFile(
  new URL(
    "../../../../.claude/skills/stagecraft/references/examples/studio-theme.css",
    import.meta.url,
  ),
);
const builtins = readBuiltins(CSS);

/** A woff2 file's first bytes, then padding. */
function woff2(size = 64): Uint8Array {
  const bytes = new Uint8Array(size);
  bytes.set(new TextEncoder().encode("wOF2"));
  return bytes;
}

async function load(
  theme: string,
  extra?: (r: ReturnType<typeof memoryRepo>) => void,
) {
  const repo = memoryRepo();
  repo.write("studio/theme.css", theme);
  extra?.(repo);
  return await loadTheme(repo.files, repo.dir, "studio/theme.css", CSS);
}

Deno.test("theme tokens: the table and the stylesheet's :root name the same tokens", () => {
  const root = [...builtinTokens(CSS).keys()].sort();
  const table = THEME_TOKENS.map((t) => t.name).sort();
  assertEquals(table, root);
  assertEquals(new Set(table).size, table.length, "a token is listed twice");
  for (const t of THEME_TOKENS) {
    assert(t.description.length > 0, `${t.name} has no description`);
  }
});

Deno.test("theme tokens: every built-in colour is a colour the theme reader reads", () => {
  for (const t of THEME_TOKENS.filter((t) => t.kind === "colour")) {
    assert(builtins.light.has(t.name), `${t.name} has no light value`);
    assert(builtins.dark.has(t.name), `${t.name} has no dark value`);
  }
});

Deno.test("theme: the example theme applies in full, with no problems and no contrast warnings", async () => {
  const theme = await load(EXAMPLE);
  assertEquals(theme.report.problems, []);
  assertEquals(theme.report.warnings, []);
  assert(theme.report.applied);
  assert(theme.report.tokens.length > 60);
});

Deno.test("theme: a light-only colour keeps the built-in dark value, and the reverse", async () => {
  const theme = await load(`
    :root[data-theme="light"] { --accent: #2457c5; }
    :root[data-theme='dark'] { --danger: #ff0000; }
  `);
  assertEquals(theme.report.problems, []);
  assertMatch(theme.css, /--accent: light-dark\(#2457c5, #39ff14\);/);
  assertMatch(theme.css, /--danger: light-dark\(#f64646, #ff0000\);/);
});

Deno.test("theme: a colour given once applies to both modes; light-dark() splits them", async () => {
  const theme = await load(`:root {
    --panel: #fafafa;
    --text: light-dark(#111111, #eeeeee);
  }`);
  assertMatch(theme.css, /--panel: #fafafa;/);
  assertMatch(theme.css, /--text: light-dark\(#111111, #eeeeee\);/);
});

Deno.test("theme: a value for every mode beats the stylesheet's own mode rules; a mode's value is set before app.js runs too", async () => {
  const theme = await load(`
    :root { --glow: 0; --radius: 8px; }
    :root[data-theme="dark"] { --panel-shadow: none; }
    :root[data-theme="light"] { --panel-shadow: 0 1px 2px rgb(0 0 0 / 0.1); }
  `);
  const has = (text: string) => assert(theme.css.includes(text), theme.css);
  has(
    ':root,\n:root[data-theme="light"],\n:root[data-theme="dark"] {\n' +
      "  --glow: 0;\n  --radius: 8px;\n}",
  );
  has(
    ':root[data-theme="light"] {\n' +
      "  --panel-shadow: 0px 1px 2px rgb(0 0 0 / 0.1);",
  );
  has(
    "@media (prefers-color-scheme: light) {\n" +
      "  :root:not([data-theme]) {\n    --panel-shadow:",
  );
});

Deno.test("theme: colours take hex, rgb(), hsl(), oklch(), transparent, var() of a colour token and color-mix()", async () => {
  const theme = await load(`:root {
    --panel: #fff;
    --panel-2: #ffffffcc;
    --rule: rgb(10 20 30 / 50%);
    --rule-2: rgba(10, 20, 30, 0.5);
    --text: hsl(210 10% 15%);
    --muted: oklch(0.55 0.02 250);
    --tab-on-fill: transparent;
    --button-on-fill: var(--accent);
    --button-fill: color-mix(in srgb, var(--accent) 10%, var(--panel));
  }`);
  assertEquals(theme.report.problems, []);
  assertEquals(theme.report.tokens.length, 9);
});

Deno.test("theme: a value of the wrong kind or out of bounds is dropped with its line, and the built-in value stays", async () => {
  const theme = await load([
    ":root {",
    "  --accent: red;", // 2: a named colour
    "  --radius: 40px;", // 3: above 32px
    "  --control-radius: 1em;", // 4: em is not px or rem
    "  --glow: 2;", // 5: above 1
    "  --tab-case: shout;", // 6
    "  --tab-weight: 450;", // 7
    "  --tab-font: Inter;", // 8: a font role is var(--font-*)
    "  --font-body: Comic Sans;", // 9: not bundled, generic or declared
    "  --panel-shadow: 0 0 80px #000;", // 10: above 40px
    "  --button-on-fill: var(--radius);", // 11: not a colour token
    "  --tab-indicator: 2px;", // 12: fine
    "}",
  ].join("\n"));
  assertEquals(
    theme.report.problems.map((p) => p.line),
    [2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
  );
  assertEquals(theme.report.tokens, ["--tab-indicator"]);
  for (const p of theme.report.problems) {
    assertMatch(p.message, /the built-in value stays/);
  }
});

Deno.test("theme: anything but theme tokens and @font-face is ignored and reported, and none of it reaches the stylesheet", async () => {
  const hostile = [
    "@import url(https://evil.example/x.css);",
    "@charset 'utf-8';",
    "body { background: url(https://evil.example/t.png); }",
    ":root { color: red; --nope: 1px; --accent: url(https://evil.example/a); }",
    ":root { --accent: #fff !important; }",
    ":root { --accent: expression(alert(1)); }",
    ":root { --accent: calc(1px + 2px); }",
    ":root { --accent: \\23 fff; }",
    ":root { --accent: #fff; } } body { display: none }",
    "@media screen { :root { --accent: #000; } }",
    ":root { --accent: #abc; --text: #111</style><script>; }",
    ":root:hover { --accent: #000; }",
    "html { --accent: #000; }",
  ].join("\n");
  const theme = await load(hostile);
  assert(
    theme.report.problems.length >= 12,
    reportLines(theme.report).join("\n"),
  );
  assert(
    theme.report.problems.some((p) => /may not load a url\(\)/.test(p.message)),
  );
  for (
    const bad of [
      "evil",
      "!important",
      "expression",
      "calc",
      "display",
      "script",
      "@import",
      "@media",
      "body",
      "html",
      ":hover",
      "\\",
    ]
  ) {
    assert(
      !theme.css.includes(bad),
      `${bad} reached the stylesheet:\n${theme.css}`,
    );
  }
});

Deno.test("theme: deeply nested functions are refused, not followed", async () => {
  const deep = "color-mix(in srgb, ".repeat(2000) + "#000" +
    " 50%, #fff)".repeat(2000);
  const theme = await load(`:root { --accent: ${deep}; }`);
  assertEquals(theme.report.tokens, []);
  assertMatch(theme.report.problems[0].message, /nests functions deeper/);
});

Deno.test("theme: a var() loop is broken by dropping the value that closes it", async () => {
  const theme = await load(`:root {
    --button-fill: var(--button-fill-2);
    --button-fill-2: var(--button-fill);
  }`);
  // The first is dropped; the second then names the built-in --button-fill.
  assertEquals(theme.report.tokens, ["--button-fill-2"]);
  assertEquals(theme.report.problems.length, 1);
  assertMatch(theme.report.problems[0].message, /refers back to itself/);
  assert(!/--button-fill: var/.test(theme.css));
});

Deno.test("theme: a missing, oversized, hidden or outside theme file is reported and the built-in look shows", async () => {
  const repo = memoryRepo();
  const missing = await loadTheme(
    repo.files,
    repo.dir,
    "studio/theme.css",
    CSS,
  );
  assertEquals(missing.report.applied, false);
  assertMatch(
    missing.report.problems[0].message,
    /there is no theme file at studio\/theme.css/,
  );
  assertMatch(missing.css, /No studio theme/);

  repo.write("big.css", ":root{}" + " ".repeat(MAX_THEME_BYTES));
  const big = await loadTheme(repo.files, repo.dir, "big.css", CSS);
  assertMatch(big.report.problems[0].message, /larger than 64 KB/);

  repo.write(".git/theme.css", ":root { --accent: #000; }");
  const hidden = await loadTheme(repo.files, repo.dir, ".git/theme.css", CSS);
  assertMatch(hidden.report.problems[0].message, /is not a file in this repo/);

  repo.write("/elsewhere/theme.css", ":root { --accent: #000; }");
  repo.symlink("linked.css", "/elsewhere/theme.css");
  const outside = await loadTheme(repo.files, repo.dir, "linked.css", CSS);
  assertMatch(outside.report.problems[0].message, /is not a file in this repo/);

  const none = await loadTheme(repo.files, repo.dir, undefined, CSS);
  assertEquals(none.report.path, null);
  assertEquals(none.report.problems, []);
});

Deno.test("theme: a repo woff2 font is served under its own family, and its role's built-in stack follows it", async () => {
  const theme = await load(
    `@font-face { font-family: "Brand Sans"; src: url("fonts/brand.woff2") format("woff2"); font-weight: 100 900; }
     :root { --font-body: "Brand Sans", system-ui; }`,
    (repo) => repo.writeBytes("studio/fonts/brand.woff2", woff2()),
  );
  assertEquals(theme.report.problems, []);
  assertEquals(theme.fonts.length, 1);
  assertMatch(theme.css, /font-family: "theme Brand Sans";/);
  assertMatch(
    theme.css,
    /src: url\("theme-fonts\/0\.woff2\?v=[0-9a-f]+"\) format\("woff2"\);/,
  );
  assertMatch(theme.css, /font-weight: 100 900;/);
  assertMatch(
    theme.css,
    /--font-body: "theme Brand Sans", system-ui, "Chakra Petch", ui-sans-serif, system-ui, sans-serif;/,
  );
  assertEquals(theme.sources, ["studio/theme.css", "studio/fonts/brand.woff2"]);
});

Deno.test("theme: a font that is missing, not woff2, too large or from another origin is dropped and reported", async () => {
  const theme = await load(
    [
      `@font-face { font-family: "A"; src: url("fonts/missing.woff2"); }`,
      `@font-face { font-family: "B"; src: url("fonts/fake.woff2"); }`,
      `@font-face { font-family: "C"; src: url("fonts/huge.woff2"); }`,
      `@font-face { font-family: "D"; src: url("https://fonts.example/d.woff2"); }`,
      `@font-face { font-family: "E"; src: url("/abs/e.woff2"); }`,
      `@font-face { font-family: "F"; src: url("fonts/f.ttf"); }`,
      `@font-face { font-family: "G"; src: local("Arial"); }`,
      `:root { --font-body: "A", sans-serif; }`,
    ].join("\n"),
    (repo) => {
      repo.write("studio/fonts/fake.woff2", "not a font");
      repo.writeBytes("studio/fonts/huge.woff2", woff2(MAX_FONT_BYTES + 1));
    },
  );
  assertEquals(theme.fonts, []);
  const messages = theme.report.problems.map((p) => p.message).join("\n");
  assertMatch(
    messages,
    /there is no font file at studio\/fonts\/missing\.woff2/,
  );
  assertMatch(messages, /is not a woff2 font/);
  assertMatch(messages, /larger than 2048 KB/);
  assertMatch(messages, /not a path in this repo/);
  assertMatch(messages, /not a \.woff2 file/);
  assertMatch(messages, /src is url/);
  // The role still names the face, after which its built-in stack applies.
  assertMatch(theme.css, /--font-body: "theme A", sans-serif, "Chakra Petch"/);
});

Deno.test("theme: at most MAX_FONT_FACES faces are read", () => {
  const faces = Array.from(
    { length: MAX_FONT_FACES + 1 },
    (_, i) => `@font-face { font-family: "F${i}"; src: url("f${i}.woff2"); }`,
  ).join("\n");
  const parsed = parseTheme(faces);
  assertEquals(parsed.faces.length, MAX_FONT_FACES);
  assertMatch(parsed.problems[0].message, /more than 16 @font-face rules/);
});

Deno.test("contrast: the built-in palette meets every pair", () => {
  const failing = contrastWarnings(null, builtins, false);
  assertEquals(failing.map((w) => w.message), []);
});

Deno.test("contrast: every built-in tick is 3:1 on every surface it could sit on", () => {
  const rgba = (hex: string) => {
    assertMatch(hex, /^#[0-9a-f]{6}$/);
    const n = (i: number) => parseInt(hex.slice(i, i + 2), 16) / 255;
    return { r: n(1), g: n(3), b: n(5), a: 1 };
  };
  const surfaces = ["--panel", "--panel-2", "--canvas", "--dock-1", "--dock-2"];
  for (const mode of ["light", "dark"] as const) {
    const value = (name: string) => {
      const both = builtins.text.get(name)?.match(
        /^light-dark\((#[0-9a-f]{6}), (#[0-9a-f]{6})\)$/,
      );
      assert(both, `${name} is a light-dark() pair of hex colours`);
      return rgba(mode === "light" ? both[1] : both[2]);
    };
    for (const tick of TICKS) {
      for (const surface of surfaces) {
        const ratio = contrastRatio(value(tick), value(surface));
        assert(
          ratio >= 3,
          `${mode}: ${tick} on ${surface} is ${ratio.toFixed(2)}:1`,
        );
      }
    }
  }
  // The pairs check_theme measures put the ticks on the dock.
  for (const tick of TICKS) {
    for (const bg of ["--dock-1", "--dock-2"]) {
      assert(CONTRAST_PAIRS.some((p) => p.fg === tick && p.bg === bg));
    }
  }
});

Deno.test("contrast: a theme is warned only about pairs it changed, never refused", async () => {
  const theme = await load(
    `:root { --panel: #000000; --text: #111111; --dock-2: #6a6a6a; }`,
  );
  assert(theme.report.applied);
  const pairs = theme.report.warnings.map((w) =>
    `${w.mode} ${w.foreground} ${w.background}`
  );
  assert(pairs.includes("light --text --panel"), pairs.join("\n"));
  assert(pairs.includes("dark --text --panel"));
  // The ticks are measured on the dock the theme changed, not the panel.
  const ticks = theme.report.warnings.filter((w) =>
    TICKS.includes(w.foreground)
  );
  assert(ticks.length > 0);
  assert(ticks.every((w) => w.background === "--dock-2"));
  assertMatch(theme.report.warnings[0].message, /WCAG AA asks/);
  // A pair with neither side changed is not measured.
  assert(!pairs.some((p) => p.includes("--person-text --person-wash")));
});

Deno.test("contrast: a translucent fill is measured over what is behind it", async () => {
  const theme = await load(
    `:root { --button-on-fill: color-mix(in srgb, #ffffff 5%, transparent); --button-on-text: #f0f0f0; }`,
  );
  const pair = theme.report.warnings.find((w) =>
    w.foreground === "--button-on-text" && w.mode === "light"
  );
  assert(
    pair !== undefined,
    "white text on a near-transparent fill over a white button is too faint",
  );
  assert(
    CONTRAST_PAIRS.some((p) =>
      p.fg === "--button-on-text" && p.under === "--button-fill"
    ),
  );
});

Deno.test("theme: a selected tab told apart by colour alone is reported", async () => {
  const theme = await load(
    `:root { --tab-indicator: 0; --tab-on-fill: transparent; }`,
  );
  assert(
    theme.report.problems.some((p) => /only by its colour/.test(p.message)),
  );
  const filled = await load(
    `:root { --tab-indicator: 0; --tab-on-fill: #dde6ff; }`,
  );
  assert(
    !filled.report.problems.some((p) => /only by its colour/.test(p.message)),
  );
});

Deno.test("theme: comments are allowed and keep line numbers", () => {
  const parsed = parseTheme("/* a\n   comment */\n:root {\n  --nope: 1px;\n}");
  assertEquals(parsed.problems[0].line, 4);
});

Deno.test("theme: a 64 KB theme parses quickly", () => {
  const decls = Array.from(
    { length: 2000 },
    (_, i) => `  --accent: #${(i % 4096).toString(16).padStart(3, "0")};`,
  );
  const text = `:root {\n${decls.join("\n")}\n}`;
  const start = performance.now();
  const parsed = parseTheme(text);
  assert(performance.now() - start < 1000);
  assertEquals(parsed.problems, []);
  assert(TOKENS_BY_NAME.has("--accent"));
});

Deno.test("theme source: an edit is read again, logged, and told to the page once; an unchanged read tells nothing", async () => {
  const repo = memoryRepo();
  repo.write("studio/theme.css", ":root { --accent: #2457c5; }");
  const logged: string[] = [];
  let told = 0;
  const source = await themeSource({
    files: repo.files,
    repoDir: repo.dir,
    path: "studio/theme.css",
    builtinCss: CSS,
    log: (line) => logged.push(line),
    onChange: () => told++,
    watch: false,
  });
  try {
    assertMatch(logged[0], /studio theme studio\/theme.css: 1 token/);
    const first = source.current().digest;
    await source.reload();
    assertEquals(told, 0);
    repo.write("studio/theme.css", ":root { --accent: #000; --nope: 1px; }");
    await source.reload();
    assertEquals(told, 1);
    assert(source.current().digest !== first);
    assert(logged.some((l) => /--nope is not a theme token/.test(l)));
  } finally {
    source.close();
  }
});

Deno.test("theme: each reason for showing no theme has its own digest, so a change of reason reaches the page", async () => {
  const repo = memoryRepo();
  const missing = await loadTheme(
    repo.files,
    repo.dir,
    "studio/theme.css",
    CSS,
  );
  repo.write("studio/theme.css", " ".repeat(MAX_THEME_BYTES + 1));
  const big = await loadTheme(repo.files, repo.dir, "studio/theme.css", CSS);
  const none = await loadTheme(repo.files, repo.dir, undefined, CSS);
  assert(missing.digest !== big.digest);
  assert(missing.digest !== none.digest);
});

Deno.test("theme: a font path that leaves the repo is refused and not watched", async () => {
  const theme = await load(
    `@font-face { font-family: "X"; src: url("../../../tmp/x.woff2"); }
     @font-face { font-family: "Y"; src: url("fonts/later.woff2"); }`,
  );
  assertEquals(theme.fonts, []);
  // A missing font inside the repo is watched, so adding it later reloads.
  assertEquals(theme.sources, ["studio/theme.css", "studio/fonts/later.woff2"]);
  assert(
    theme.report.problems.some((p) =>
      /is not a file in this repo|no font file/.test(p.message)
    ),
  );
});

Deno.test("theme: a tab told apart by colour alone in one mode's block is reported for that mode", async () => {
  const theme = await load(
    `:root[data-theme="dark"] { --tab-indicator: 0; --tab-on-fill: transparent; }`,
  );
  const note = theme.report.problems.find((p) =>
    /only by its colour/.test(p.message)
  );
  assert(note !== undefined);
  assertMatch(note.message, /^dark:/);
});
