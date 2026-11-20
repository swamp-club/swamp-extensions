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
// A repository's studio theme (DESIGN.md, "A studio theme"): a CSS file the
// studio reads with a strict parser of its own. It accepts a :root block,
// :root[data-theme="light"] and [data-theme="dark"] blocks of the theme
// tokens (studio_theme_tokens.ts), and @font-face rules for the repo's woff2
// files; it checks each value by its token's kind, and drops and reports
// anything else. The page never gets the file as written: themeCss writes a
// stylesheet of its own from the values accepted, so a theme cannot restyle
// an element, load from another origin, or get past the CSP.
// ---------------------------------------------------------------------------

import { dirname, isAbsolute, join, normalize } from "jsr:@std/path@1.1.4";
import type { RepoFiles } from "./studio_files.ts";
import { RefError, repoFileAt } from "./studio_refs.ts";
import {
  builtinModeTokens,
  builtinTokens,
  BUNDLED_FAMILIES,
  GENERIC_FAMILIES,
  type ThemeToken,
  TOKENS_BY_NAME,
} from "./studio_theme_tokens.ts";

/** A theme file larger than this is not read. */
export const MAX_THEME_BYTES = 64 * 1024;
/** A font file larger than this is not served. */
export const MAX_FONT_BYTES = 2 * 1024 * 1024;
/** How deep a value's functions may nest, as color-mix(var(...)) does. */
const MAX_NESTING = 6;
/** At most this many @font-face rules are read. */
export const MAX_FONT_FACES = 16;

export type Mode = "light" | "dark";
type Scope = "both" | Mode;

/** Something in the theme the studio ignored, and why. */
export interface ThemeProblem {
  /** The line in the theme file, when there is one. */
  line?: number;
  message: string;
}

/** A pair of colours below WCAG AA contrast. A warning, never a refusal. */
export interface ContrastWarning {
  mode: Mode;
  /** The token used as text or a line. */
  foreground: string;
  /** The token behind it. */
  background: string;
  ratio: number;
  /** The ratio WCAG AA asks for this pair. */
  needs: number;
  message: string;
}

/** What the studio made of a theme, as /api/theme and check_theme give it. */
export interface ThemeReport {
  /** The theme file, as the studio's theme argument names it. */
  path: string | null;
  /** Whether a theme is in effect: false with no file, or none readable. */
  applied: boolean;
  /** The tokens the theme sets. */
  tokens: string[];
  /** The font faces it serves. */
  fonts: number;
  problems: ThemeProblem[];
  warnings: ContrastWarning[];
}

/** One accepted declaration: the canonical value written back. */
interface Accepted {
  value: Value;
  line: number;
}

/** A face from an @font-face rule, before its file is read. */
interface FaceRule {
  family: string;
  url: string;
  weight: string;
  style: string;
  line: number;
}

/** A face whose file was read and checked. */
export interface ThemeFont {
  family: string;
  weight: string;
  style: string;
  bytes: Uint8Array;
}

/** A parsed theme: the values accepted, the faces, and the problems. */
export interface ParsedTheme {
  values: Map<string, Partial<Record<Scope, Accepted>>>;
  faces: FaceRule[];
  problems: ThemeProblem[];
}

/** A theme read from the repo, ready to serve. */
export interface LoadedTheme {
  /** The stylesheet the page loads as /assets/theme.css. */
  css: string;
  /** The font files, served as /assets/theme-fonts/<index>.woff2. */
  fonts: ThemeFont[];
  report: ThemeReport;
  /** Changes whenever the stylesheet or a font changes. */
  digest: string;
  /** The repo-relative files it was read from: the theme and its fonts. */
  sources: string[];
}

// ---------------------------------------------------------------------------
// Values: a small tokenizer and parser for the value forms a token takes.
// Every value is written back from what was parsed, never copied as text.
// ---------------------------------------------------------------------------

type Value =
  | { t: "num"; n: number; unit: string }
  | { t: "word"; v: string }
  | { t: "hash"; v: string }
  | { t: "str"; v: string }
  | { t: "fn"; name: string; args: Value[][] }
  | { t: "list"; items: Value[] };

type Tok =
  | { k: "num"; n: number; unit: string }
  | { k: "word"; v: string }
  | { k: "hash"; v: string }
  | { k: "str"; v: string }
  | { k: "fn"; v: string }
  | { k: "("; v: "(" }
  | { k: ")" }
  | { k: "," }
  | { k: "/" };

class ValueError extends Error {}

/** The characters a value may hold: no braces, semicolons, colons,
 * backslashes, angle brackets or at-signs. */
const VALUE_CHARS = /^[A-Za-z0-9 \t\n#%.,()\-_/"'+]*$/;

function tokenize(text: string): Tok[] {
  if (!VALUE_CHARS.test(text)) {
    throw new ValueError("holds a character a theme value may not use");
  }
  const out: Tok[] = [];
  let i = 0;
  while (i < text.length) {
    const c = text[i];
    if (/\s/.test(c)) {
      i++;
      continue;
    }
    if (c === "(" || c === ")" || c === "," || c === "/") {
      out.push(c === "(" ? { k: "(", v: "(" } : { k: c } as Tok);
      i++;
      continue;
    }
    if (c === '"' || c === "'") {
      const end = text.indexOf(c, i + 1);
      if (end < 0) throw new ValueError("has an unclosed quote");
      out.push({ k: "str", v: text.slice(i + 1, end) });
      i = end + 1;
      continue;
    }
    if (c === "#") {
      const m = /^#([0-9a-fA-F]+)/.exec(text.slice(i));
      if (!m) throw new ValueError("has a # that is not a hex colour");
      out.push({ k: "hash", v: m[1].toLowerCase() });
      i += m[0].length;
      continue;
    }
    const num = /^[+-]?(\d+\.?\d*|\.\d+)([a-zA-Z%]*)/.exec(text.slice(i));
    if (num) {
      out.push({
        k: "num",
        n: Number(num[1]) * (num[0][0] === "-" ? -1 : 1),
        unit: num[2].toLowerCase(),
      });
      i += num[0].length;
      continue;
    }
    const word = /^-{0,2}[A-Za-z_][A-Za-z0-9_-]*/.exec(text.slice(i));
    if (word) {
      i += word[0].length;
      if (text[i] === "(") {
        out.push({ k: "fn", v: word[0].toLowerCase() });
        i++;
      } else out.push({ k: "word", v: word[0] });
      continue;
    }
    throw new ValueError(`cannot read '${text.slice(i, i + 10)}'`);
  }
  return out;
}

/** Parses a value: space-separated items, with commas kept as separators
 * at the top level as a list. */
function parseValue(text: string): Value[][] {
  const toks = tokenize(text);
  let at = 0;
  let depth = 0;
  function args(): Value[][] {
    const groups: Value[][] = [[]];
    while (at < toks.length) {
      const tok = toks[at];
      if (tok.k === ")") {
        at++;
        return groups;
      }
      if (tok.k === ",") {
        at++;
        groups.push([]);
        continue;
      }
      groups[groups.length - 1].push(item());
    }
    throw new ValueError("has an unclosed (");
  }
  function item(): Value {
    const tok = toks[at++];
    switch (tok.k) {
      case "num":
        return { t: "num", n: tok.n, unit: tok.unit };
      case "word":
        return { t: "word", v: tok.v };
      case "hash":
        return { t: "hash", v: tok.v };
      case "str":
        return { t: "str", v: tok.v };
      case "/":
        return { t: "word", v: "/" };
      case "fn":
        // Bounded, so a deeply nested value cannot exhaust the stack.
        if (++depth > MAX_NESTING) {
          throw new ValueError(`nests functions deeper than ${MAX_NESTING}`);
        }
        try {
          return { t: "fn", name: tok.v, args: args() };
        } finally {
          depth--;
        }
      default:
        throw new ValueError("has a stray bracket");
    }
  }
  const groups: Value[][] = [[]];
  while (at < toks.length) {
    if (toks[at].k === ",") {
      at++;
      groups.push([]);
      continue;
    }
    if (toks[at].k === ")") throw new ValueError("has a stray )");
    groups[groups.length - 1].push(item());
  }
  return groups;
}

// ---------------------------------------------------------------------------
// Colours.
// ---------------------------------------------------------------------------

/** An sRGB colour, 0-1 channels and alpha. */
export interface Rgba {
  r: number;
  g: number;
  b: number;
  a: number;
}

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

function num(v: Value | undefined, what: string): Value & { t: "num" } {
  if (v?.t !== "num") throw new ValueError(`needs a number for ${what}`);
  return v;
}

/** A channel given as a number or a percentage of `full`. */
function channel(v: Value | undefined, full: number, what: string): number {
  const n = num(v, what);
  if (n.unit === "%") return n.n / 100;
  if (n.unit !== "") throw new ValueError(`${what} takes no unit`);
  return n.n / full;
}

function alphaOf(v: Value | undefined): number {
  if (v === undefined) return 1;
  const n = num(v, "alpha");
  if (n.unit === "%") return clamp01(n.n / 100);
  if (n.unit !== "") throw new ValueError("alpha takes no unit");
  return clamp01(n.n);
}

/** A function's channels: comma or space separated, with an optional
 * "/ alpha". */
function channels(
  args: Value[][],
  count: number,
): [Value[], Value | undefined] {
  const flat = args.length === 1 ? args[0] : args.map((g) => {
    if (g.length !== 1) throw new ValueError("has a malformed colour");
    return g[0];
  });
  const slash = flat.findIndex((v) => v.t === "word" && v.v === "/");
  if (slash >= 0) {
    if (slash !== count || flat.length !== count + 2) {
      throw new ValueError("has a malformed colour");
    }
    return [flat.slice(0, count), flat[count + 1]];
  }
  if (flat.length === count) return [flat, undefined];
  if (flat.length === count + 1) return [flat.slice(0, count), flat[count]];
  throw new ValueError("has a malformed colour");
}

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  const k = (n: number) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) =>
    l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return [f(0), f(8), f(4)];
}

function oklchToRgb(l: number, c: number, h: number): [number, number, number] {
  const hr = (h * Math.PI) / 180;
  const a = c * Math.cos(hr);
  const b = c * Math.sin(hr);
  const l_ = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m_ = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s_ = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const lin = [
    4.0767416621 * l_ - 3.3077115913 * m_ + 0.2309699292 * s_,
    -1.2684380046 * l_ + 2.6097574011 * m_ - 0.3413193965 * s_,
    -0.0041960863 * l_ - 0.7034186147 * m_ + 1.707614701 * s_,
  ];
  const enc = (x: number) =>
    x <= 0.0031308 ? 12.92 * x : 1.055 * Math.pow(x, 1 / 2.4) - 0.055;
  return lin.map((x) => clamp01(enc(clamp01(x)))) as [number, number, number];
}

/** What a colour value may refer to, for checking and evaluating it. */
interface ColourEnv {
  /** A token's colour value in this mode, or undefined if it has none. */
  lookup(name: string): Value | undefined;
  mode: Mode;
}

/**
 * Checks a colour value and, given an environment, evaluates it. The forms:
 * a hex colour, rgb(), hsl(), oklch(), transparent, var() of a colour token,
 * color-mix(in srgb, …) of two colours, and light-dark() of two colours.
 */
function colour(
  v: Value,
  env: ColourEnv | null,
  seen: Set<string> = new Set(),
): Rgba {
  const out = (r: number, g: number, b: number, a = 1): Rgba => ({
    r: clamp01(r),
    g: clamp01(g),
    b: clamp01(b),
    a: clamp01(a),
  });
  if (v.t === "hash") {
    const h = v.v;
    if (![3, 4, 6, 8].includes(h.length)) {
      throw new ValueError(`#${h} is not a hex colour`);
    }
    const full = h.length <= 4 ? [...h].map((c) => c + c).join("") : h;
    const n = (i: number) => parseInt(full.slice(i, i + 2), 16) / 255;
    return out(n(0), n(2), n(4), full.length === 8 ? n(6) : 1);
  }
  if (v.t === "word") {
    if (v.v === "transparent") return out(0, 0, 0, 0);
    throw new ValueError(`'${v.v}' is not a colour this theme reads`);
  }
  if (v.t !== "fn") throw new ValueError("is not a colour");
  switch (v.name) {
    case "rgb":
    case "rgba": {
      const [c, a] = channels(v.args, 3);
      return out(
        channel(c[0], 255, "red"),
        channel(c[1], 255, "green"),
        channel(c[2], 255, "blue"),
        alphaOf(a),
      );
    }
    case "hsl":
    case "hsla": {
      const [c, a] = channels(v.args, 3);
      const h = num(c[0], "hue");
      if (h.unit !== "" && h.unit !== "deg") {
        throw new ValueError("hue is in degrees");
      }
      const s = num(c[1], "saturation");
      const l = num(c[2], "lightness");
      if (s.unit !== "%" || l.unit !== "%") {
        throw new ValueError("saturation and lightness are percentages");
      }
      const [r, g, b] = hslToRgb(
        ((h.n % 360) + 360) % 360,
        clamp01(s.n / 100),
        clamp01(l.n / 100),
      );
      return out(r, g, b, alphaOf(a));
    }
    case "oklch": {
      const [c, a] = channels(v.args, 3);
      const l = num(c[0], "lightness");
      const ch = num(c[1], "chroma");
      const h = num(c[2], "hue");
      const L = l.unit === "%" ? l.n / 100 : l.unit === "" ? l.n : NaN;
      const C = ch.unit === "%"
        ? (ch.n / 100) * 0.4
        : ch.unit === ""
        ? ch.n
        : NaN;
      if (
        !Number.isFinite(L) || !Number.isFinite(C) ||
        (h.unit !== "" && h.unit !== "deg")
      ) {
        throw new ValueError("is not an oklch() colour");
      }
      const [r, g, b] = oklchToRgb(clamp01(L), Math.max(0, C), h.n);
      return out(r, g, b, alphaOf(a));
    }
    case "var": {
      const ref = v.args.length === 1 && v.args[0].length === 1
        ? v.args[0][0]
        : undefined;
      const name = ref?.t === "word" ? ref.v : "";
      if (TOKENS_BY_NAME.get(name)?.kind !== "colour") {
        throw new ValueError("var() may name only a colour token");
      }
      if (env === null) return out(0, 0, 0, 0);
      if (seen.has(name)) {
        throw new ValueError(`refers back to itself through ${name}`);
      }
      const target = env.lookup(name);
      if (target === undefined) throw new ValueError(`${name} has no value`);
      return colour(target, env, new Set([...seen, name]));
    }
    case "color-mix": {
      const [space, a, b] = v.args;
      if (
        v.args.length !== 3 || space.length !== 2 ||
        space[0].t !== "word" || space[0].v !== "in" ||
        space[1].t !== "word" || space[1].v !== "srgb"
      ) {
        throw new ValueError("color-mix() takes 'in srgb' and two colours");
      }
      const part = (g: Value[]): [Rgba, number | null] => {
        const pct = g.find((x) => x.t === "num" && x.unit === "%") as
          | (Value & { t: "num" })
          | undefined;
        const c = g.filter((x) => x !== pct);
        if (c.length !== 1) {
          throw new ValueError("color-mix() takes a colour and a percentage");
        }
        return [
          colour(c[0], env, seen),
          pct === undefined ? null : clamp01(pct.n / 100),
        ];
      };
      const [ca, pa] = part(a);
      const [cb, pb] = part(b);
      const wa = pa ?? (pb === null ? 0.5 : 1 - pb);
      const wb = pb ?? 1 - wa;
      const total = wa + wb;
      if (total === 0) throw new ValueError("color-mix() weights sum to 0");
      const fa = wa / total;
      const fb = wb / total;
      // Premultiplied, as CSS mixes.
      const alpha = ca.a * fa + cb.a * fb;
      const mix = (x: number, y: number) =>
        alpha === 0 ? 0 : (x * ca.a * fa + y * cb.a * fb) / alpha;
      return out(
        mix(ca.r, cb.r),
        mix(ca.g, cb.g),
        mix(ca.b, cb.b),
        alpha * Math.min(1, total),
      );
    }
    case "light-dark": {
      if (v.args.length !== 2 || v.args.some((g) => g.length !== 1)) {
        throw new ValueError("light-dark() takes two colours");
      }
      const light = colour(v.args[0][0], env, seen);
      const dark = colour(v.args[1][0], env, seen);
      return env?.mode === "dark" ? dark : light;
    }
    default:
      throw new ValueError(`${v.name}() is not a colour this theme reads`);
  }
}

// ---------------------------------------------------------------------------
// Writing values back.
// ---------------------------------------------------------------------------

function fmtNum(n: number): string {
  return String(Math.round(n * 10000) / 10000);
}

function write(v: Value): string {
  switch (v.t) {
    case "num":
      return fmtNum(v.n) + v.unit;
    case "word":
      return v.v;
    case "hash":
      return `#${v.v}`;
    case "str":
      return JSON.stringify(v.v);
    case "fn":
      return `${v.name}(${
        v.args.map((g) => g.map(write).join(" ")).join(", ")
      })`;
    case "list":
      return v.items.map(write).join(", ");
  }
}

// ---------------------------------------------------------------------------
// Checking a token's value by its kind.
// ---------------------------------------------------------------------------

const CASES = ["none", "uppercase", "lowercase", "capitalize"];
const FONT_ROLES = ["--font-display", "--font-body", "--font-mono"];
/** A family name a theme may write: letters, digits, spaces, - and _. */
const FAMILY = /^[A-Za-z0-9][A-Za-z0-9 _-]{0,62}$/;

function single(groups: Value[][]): Value[] {
  if (groups.length !== 1) throw new ValueError("takes one value, not a list");
  return groups[0];
}

function lengthPx(v: Value, token: ThemeToken): Value {
  if (v.t !== "num") throw new ValueError("is not a length");
  const px = v.unit === "px"
    ? v.n
    : v.unit === "rem"
    ? v.n * 16
    : v.unit === "" && v.n === 0
    ? 0
    : NaN;
  if (Number.isNaN(px)) throw new ValueError("is a length in px or rem");
  if (px < 0 || px > (token.max ?? Infinity)) {
    throw new ValueError(`is outside 0 to ${token.max}px`);
  }
  return v.unit === "" ? { t: "num", n: 0, unit: "px" } : v;
}

/** A shadow: none, or up to two of [inset] x y [blur [spread]] colour. */
function shadow(groups: Value[][]): Value {
  if (
    groups.length === 1 && groups[0].length === 1 &&
    groups[0][0].t === "word" && groups[0][0].v === "none"
  ) {
    return groups[0][0];
  }
  if (groups.length > 2) throw new ValueError("takes at most two shadows");
  const items = groups.map((g) => {
    const out: Value[] = [];
    let rest = g;
    if (rest[0]?.t === "word" && rest[0].v === "inset") {
      out.push(rest[0]);
      rest = rest.slice(1);
    }
    const lens = rest.filter((x) => x.t === "num");
    const colours = rest.filter((x) => x.t !== "num");
    if (lens.length < 2 || lens.length > 4 || colours.length !== 1) {
      throw new ValueError("is a shadow: [inset] x y [blur [spread]] colour");
    }
    for (const l of lens) {
      const n = l as Value & { t: "num" };
      if (
        (n.unit !== "px" && !(n.unit === "" && n.n === 0)) || Math.abs(n.n) > 40
      ) {
        throw new ValueError("shadow lengths are px from -40 to 40");
      }
      out.push(n.unit === "" ? { t: "num", n: 0, unit: "px" } : n);
    }
    colour(colours[0], null);
    out.push(colours[0]);
    return out;
  });
  return {
    t: "list",
    items: items.map((g) => ({ t: "word", v: g.map(write).join(" ") })),
  };
}

/**
 * The canonical value of a declaration, or a ValueError saying why it is
 * refused. `families` are the theme's own @font-face families.
 */
function checkValue(
  token: ThemeToken,
  text: string,
  families: ReadonlySet<string>,
  allowLightDark: boolean,
): Value {
  if (/!\s*important/i.test(text)) {
    throw new ValueError("may not use !important");
  }
  if (/\burl\s*\(/i.test(text)) {
    throw new ValueError(
      "may not load a url(); a theme loads only its own @font-face files",
    );
  }
  const groups = parseValue(text);
  switch (token.kind) {
    case "colour": {
      const v = single(groups);
      if (v.length !== 1) throw new ValueError("is one colour");
      if (v[0].t === "fn" && v[0].name === "light-dark" && !allowLightDark) {
        throw new ValueError(
          "light-dark() belongs in :root, not a light or dark block",
        );
      }
      colour(v[0], null);
      return v[0];
    }
    case "length": {
      const v = single(groups);
      if (v.length !== 1) throw new ValueError("is one length");
      return lengthPx(v[0], token);
    }
    case "number": {
      const v = single(groups);
      if (v.length !== 1 || v[0].t !== "num" || v[0].unit !== "") {
        throw new ValueError("is a plain number");
      }
      const min = token.min ?? 0;
      if (v[0].n < min || v[0].n > (token.max ?? Infinity)) {
        throw new ValueError(`is outside ${min} to ${token.max}`);
      }
      return v[0];
    }
    case "weight": {
      const v = single(groups);
      if (
        v.length === 1 && v[0].t === "word" &&
        ["normal", "bold"].includes(v[0].v)
      ) return v[0];
      if (
        v.length !== 1 || v[0].t !== "num" || v[0].unit !== "" ||
        v[0].n < 100 || v[0].n > 900 || v[0].n % 100 !== 0
      ) {
        throw new ValueError(
          "is a weight: 100 to 900 in hundreds, normal or bold",
        );
      }
      return v[0];
    }
    case "case": {
      const v = single(groups);
      if (v.length !== 1 || v[0].t !== "word" || !CASES.includes(v[0].v)) {
        throw new ValueError(`is one of ${CASES.join(", ")}`);
      }
      return v[0];
    }
    case "font-role": {
      const v = single(groups);
      const ref = v.length === 1 && v[0].t === "fn" && v[0].name === "var" &&
          v[0].args.length === 1 && v[0].args[0].length === 1
        ? v[0].args[0][0]
        : undefined;
      if (ref?.t !== "word" || !FONT_ROLES.includes(ref.v)) {
        throw new ValueError(
          `is ${FONT_ROLES.map((r) => `var(${r})`).join(", ")}`,
        );
      }
      return v[0];
    }
    case "font": {
      const names: Value[] = [];
      for (const g of groups) {
        const name = g.length === 1 && g[0].t === "str"
          ? g[0].v
          : g.every((x) => x.t === "word")
          ? g.map((x) => (x as { v: string }).v).join(" ")
          : null;
        if (name === null || !FAMILY.test(name)) {
          throw new ValueError("is a list of font family names");
        }
        if (GENERIC_FAMILIES.includes(name)) {
          names.push({ t: "word", v: name });
        } else if (BUNDLED_FAMILIES.includes(name)) {
          names.push({ t: "str", v: name });
        } else if (families.has(name)) {
          names.push({ t: "str", v: themeFamily(name) });
        } else {
          throw new ValueError(
            `names '${name}', which is neither a bundled face (${
              BUNDLED_FAMILIES.join(", ")
            }), a generic family, nor an @font-face in the theme`,
          );
        }
      }
      if (names.length === 0 || names.length > 6) {
        throw new ValueError("is one to six font family names");
      }
      return { t: "list", items: names };
    }
    case "shadow":
      return shadow(groups);
  }
}

/** The family a theme's own face is served under, so it never shadows a
 * bundled face of the same name. */
export function themeFamily(name: string): string {
  return `theme ${name}`;
}

// ---------------------------------------------------------------------------
// The stylesheet: rules, declarations, line numbers.
// ---------------------------------------------------------------------------

/** Comments become spaces, keeping every newline, so offsets keep lines. */
function stripComments(text: string): string {
  return text.replace(/\/\*[\s\S]*?(\*\/|$)/g, (c) => c.replace(/[^\n]/g, " "));
}

/** The line of an offset, from an index of line starts built once per text. */
const lineStarts = new Map<string, number[]>();
function lineAt(text: string, offset: number): number {
  let starts = lineStarts.get(text);
  if (starts === undefined) {
    starts = [0];
    for (let i = 0; i < text.length; i++) {
      if (text[i] === "\n") starts.push(i + 1);
    }
    lineStarts.clear();
    lineStarts.set(text, starts);
  }
  let lo = 0;
  let hi = starts.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (starts[mid] <= offset) lo = mid;
    else hi = mid - 1;
  }
  return lo + 1;
}

/** Splits a rule body at semicolons outside quotes and parentheses. */
function declarations(
  body: string,
  base: number,
): { text: string; at: number }[] {
  const out: { text: string; at: number }[] = [];
  let depth = 0;
  let quote: string | null = null;
  let start = 0;
  for (let i = 0; i <= body.length; i++) {
    const c = body[i];
    if (quote !== null) {
      if (c === quote) quote = null;
      continue;
    }
    if (c === '"' || c === "'") quote = c;
    else if (c === "(") depth++;
    else if (c === ")") depth--;
    else if ((c === ";" && depth === 0) || i === body.length) {
      const text = body.slice(start, i);
      if (text.trim() !== "") {
        out.push({
          text,
          at: base + start + (text.length - text.trimStart().length),
        });
      }
      start = i + 1;
    }
  }
  return out;
}

const SCOPES: Record<string, Scope> = {
  ":root": "both",
  ':root[data-theme="light"]': "light",
  ':root[data-theme="dark"]': "dark",
};

function scopeOf(prelude: string): Scope | null {
  const norm = prelude.trim().replace(/\s+/g, " ").replace(/'/g, '"')
    .replace(/\[data-theme=(light|dark)\]/, '[data-theme="$1"]');
  return Object.hasOwn(SCOPES, norm) ? SCOPES[norm] : null;
}

/** Parses a theme file into the values and faces it gives. */
export function parseTheme(source: string): ParsedTheme {
  const text = stripComments(source);
  const problems: ThemeProblem[] = [];
  const values = new Map<string, Partial<Record<Scope, Accepted>>>();
  const faces: FaceRule[] = [];
  const blocks: { scope: Scope; body: string; at: number }[] = [];
  let i = 0;
  while (i < text.length) {
    if (/\s/.test(text[i])) {
      i++;
      continue;
    }
    const brace = text.indexOf("{", i);
    const semi = text.indexOf(";", i);
    const line = lineAt(text, i);
    if (brace < 0 || (semi >= 0 && semi < brace)) {
      const end = semi < 0 ? text.length : semi + 1;
      const what = text.slice(i, end).trim().split(/\s+/)[0];
      problems.push({
        line,
        message: what.startsWith("@")
          ? `${what} is ignored: a theme holds :root blocks and @font-face only`
          : `'${
            text.slice(i, end).trim().slice(0, 40)
          }' is ignored: it is not inside a rule`,
      });
      i = end;
      continue;
    }
    // The matching close brace, counting nested ones.
    let depth = 0;
    let end = brace;
    for (; end < text.length; end++) {
      if (text[end] === "{") depth++;
      else if (text[end] === "}" && --depth === 0) break;
    }
    const prelude = text.slice(i, brace);
    const body = text.slice(brace + 1, end);
    const at = brace + 1;
    i = end + 1;
    if (end >= text.length) {
      problems.push({
        line,
        message: "a rule is not closed with }; it is ignored",
      });
      break;
    }
    if (body.includes("{")) {
      problems.push({
        line,
        message: `'${
          prelude.trim().slice(0, 40)
        }' is ignored: a theme's rules hold declarations only, not nested rules`,
      });
      continue;
    }
    if (text.slice(brace, end).includes("\\") || prelude.includes("\\")) {
      problems.push({
        line,
        message: "a rule with a backslash escape is ignored",
      });
      continue;
    }
    if (prelude.trim() === "@font-face") {
      const face = fontFace(body, at, text, problems);
      if (face !== null) {
        if (faces.length >= MAX_FONT_FACES) {
          problems.push({
            line,
            message:
              `more than ${MAX_FONT_FACES} @font-face rules; this one is ignored`,
          });
        } else faces.push(face);
      }
      continue;
    }
    const scope = scopeOf(prelude);
    if (scope === null) {
      problems.push({
        line,
        message: `'${
          prelude.trim().slice(0, 60)
        }' is ignored: a theme sets tokens on :root, :root[data-theme="light"] or :root[data-theme="dark"] only`,
      });
      continue;
    }
    blocks.push({ scope, body, at });
  }
  // Faces first, so a font token may name a family declared further down.
  const families = new Set(faces.map((f) => f.family));
  for (const { scope, body, at } of blocks) {
    for (const decl of declarations(body, at)) {
      const line = lineAt(text, decl.at);
      const colon = decl.text.indexOf(":");
      const name = (colon < 0 ? decl.text : decl.text.slice(0, colon)).trim();
      if (colon < 0) {
        problems.push({
          line,
          message: `'${name.slice(0, 40)}' is not a declaration`,
        });
        continue;
      }
      const token = TOKENS_BY_NAME.get(name);
      if (token === undefined) {
        problems.push({
          line,
          message: name.startsWith("--")
            ? `${name} is not a theme token; REFERENCE.md lists them`
            : `${name} is ignored: a theme sets theme tokens (--name), not CSS properties`,
        });
        continue;
      }
      try {
        const value = checkValue(
          token,
          decl.text.slice(colon + 1),
          families,
          scope === "both",
        );
        const entry = values.get(name) ?? {};
        entry[scope] = { value, line };
        values.set(name, entry);
      } catch (e) {
        if (!(e instanceof ValueError)) throw e;
        problems.push({
          line,
          message: `${name} ${e.message}; the built-in value stays`,
        });
      }
    }
  }
  return { values, faces, problems };
}

function fontFace(
  body: string,
  at: number,
  text: string,
  problems: ThemeProblem[],
): FaceRule | null {
  const line = lineAt(text, at);
  const props = new Map<string, string>();
  for (const decl of declarations(body, at)) {
    const colon = decl.text.indexOf(":");
    const name = decl.text.slice(0, colon).trim().toLowerCase();
    if (
      colon < 0 ||
      !["font-family", "src", "font-weight", "font-style", "font-display"]
        .includes(name)
    ) {
      problems.push({
        line: lineAt(text, decl.at),
        message: `@font-face: '${decl.text.trim().slice(0, 40)}' is ignored`,
      });
      continue;
    }
    props.set(name, decl.text.slice(colon + 1).trim());
  }
  const fail = (message: string) => {
    problems.push({ line, message: `@font-face is ignored: ${message}` });
    return null;
  };
  let family: string;
  let url: string;
  let weight = "400";
  let style = "normal";
  try {
    const fam = single(parseValue(props.get("font-family") ?? ""));
    family = fam.length === 1 && fam[0].t === "str"
      ? fam[0].v
      : fam.map((x) => (x.t === "word" ? x.v : "\u0000")).join(" ");
    if (!FAMILY.test(family)) {
      return fail("font-family is a name of letters, digits, spaces, - and _");
    }
    if (GENERIC_FAMILIES.includes(family)) {
      return fail(`font-family may not be the generic family ${family}`);
    }
    const src = parseValue(props.get("src") ?? "");
    if (src.length !== 1) {
      return fail("src is one url(), a woff2 file in this repo");
    }
    const [u, fmt] = src[0];
    const arg = u?.t === "fn" && u.name === "url" && u.args.length === 1 &&
        u.args[0].length === 1
      ? u.args[0][0]
      : undefined;
    if (arg?.t !== "str") {
      return fail('src is url("<path>.woff2"), quoted, a file in this repo');
    }
    if (fmt !== undefined) {
      const f = fmt.t === "fn" && fmt.name === "format"
        ? fmt.args[0]?.[0]
        : undefined;
      if (f?.t !== "str" || f.v !== "woff2" || src[0].length > 2) {
        return fail('src may add format("woff2") only');
      }
    }
    url = arg.v;
    if (
      /^[a-z][a-z0-9+.-]*:/i.test(url) || url.startsWith("/") ||
      url.startsWith("//")
    ) {
      return fail(
        `${url} is not a path in this repo; a theme loads nothing from another origin`,
      );
    }
    if (!/\.woff2$/i.test(url)) return fail(`${url} is not a .woff2 file`);
    if (props.has("font-weight")) {
      const w = single(parseValue(props.get("font-weight")!));
      if (
        w.length < 1 || w.length > 2 ||
        w.some((x) => x.t !== "num" || x.unit !== "" || x.n < 1 || x.n > 1000)
      ) {
        return fail(
          "font-weight is a number from 1 to 1000, or a range of two",
        );
      }
      weight = w.map(write).join(" ");
    }
    if (props.has("font-style")) {
      const s = single(parseValue(props.get("font-style")!));
      if (
        s.length !== 1 || s[0].t !== "word" ||
        !["normal", "italic"].includes(s[0].v)
      ) {
        return fail("font-style is normal or italic");
      }
      style = s[0].v;
    }
  } catch (e) {
    if (!(e instanceof ValueError)) throw e;
    return fail(e.message);
  }
  return { family, url, weight, style, line };
}

// ---------------------------------------------------------------------------
// The built-in values, per mode, and the stylesheet the page loads.
// ---------------------------------------------------------------------------

/** The built-in tokens: for each, its value in light and in dark. */
export interface Builtins {
  light: Map<string, Value>;
  dark: Map<string, Value>;
  /** As written, for REFERENCE.md and font stacks. */
  text: Map<string, string>;
  modeText: Record<Mode, Map<string, string>>;
}

export function readBuiltins(css: string): Builtins {
  const text = builtinTokens(css);
  const modeText = {
    light: builtinModeTokens(css, "light"),
    dark: builtinModeTokens(css, "dark"),
  };
  const light = new Map<string, Value>();
  const dark = new Map<string, Value>();
  for (const [name, raw] of text) {
    const token = TOKENS_BY_NAME.get(name);
    if (token?.kind !== "colour") continue;
    const v = single(parseValue(raw))[0];
    if (v.t === "fn" && v.name === "light-dark") {
      light.set(name, v.args[0][0]);
      dark.set(name, v.args[1][0]);
    } else {
      light.set(name, v);
      dark.set(name, v);
    }
  }
  return { light, dark, text, modeText };
}

/** A token's theme value in one mode: its mode block's, else :root's (the
 * matching side of a light-dark()). */
function themeColour(
  entry: Partial<Record<Scope, Accepted>> | undefined,
  mode: Mode,
): Value | undefined {
  const own = entry?.[mode]?.value;
  if (own !== undefined) return own;
  const both = entry?.both?.value;
  if (both?.t === "fn" && both.name === "light-dark") {
    return both.args[mode === "light" ? 0 : 1][0];
  }
  return both;
}

function envFor(
  parsed: ParsedTheme | null,
  builtins: Builtins,
  mode: Mode,
): ColourEnv {
  return {
    mode,
    lookup: (name) =>
      (parsed && themeColour(parsed.values.get(name), mode)) ??
        builtins[mode].get(name),
  };
}

/**
 * Drops colour values that do not resolve (a var() naming a token with no
 * value, or a loop of var()s), each with a problem.
 */
function dropUnresolved(parsed: ParsedTheme, builtins: Builtins): void {
  for (const mode of ["light", "dark"] as const) {
    for (const [name, entry] of parsed.values) {
      if (TOKENS_BY_NAME.get(name)?.kind !== "colour") continue;
      const v = themeColour(entry, mode);
      if (v === undefined) continue;
      try {
        colour(v, envFor(parsed, builtins, mode), new Set([name]));
      } catch (e) {
        if (!(e instanceof ValueError)) throw e;
        const line = entry[mode]?.line ?? entry.both?.line;
        parsed.problems.push({
          line,
          message: `${name} ${e.message}; the built-in value stays`,
        });
        parsed.values.delete(name);
      }
    }
  }
}

/** The page's /assets/theme.css for a parsed theme and its fonts. */
export function themeCss(
  parsed: ParsedTheme,
  fonts: { rule: FaceRule; index: number; digest: string }[],
  builtins: Builtins,
  path: string,
): string {
  const lines: string[] = [
    `/* The studio theme from ${path.replace(/\*\//g, "* /")}, as the studio`,
    "   accepted it: only theme tokens and font faces, rewritten. */",
  ];
  for (const { rule, index, digest } of fonts) {
    lines.push(
      "@font-face {",
      `  font-family: ${JSON.stringify(themeFamily(rule.family))};`,
      `  src: url("theme-fonts/${index}.woff2?v=${digest}") format("woff2");`,
      `  font-weight: ${rule.weight};`,
      `  font-style: ${rule.style};`,
      "  font-display: swap;",
      "}",
    );
  }
  const root: string[] = [];
  const perMode: Record<Mode, string[]> = { light: [], dark: [] };
  const everyMode: string[] = [];
  for (const [name, entry] of parsed.values) {
    const token = TOKENS_BY_NAME.get(name)!;
    if (token.kind === "colour") {
      const l = themeColour(entry, "light") ?? builtins.light.get(name)!;
      const d = themeColour(entry, "dark") ?? builtins.dark.get(name)!;
      const lw = write(l);
      const dw = write(d);
      root.push(`  ${name}: ${lw === dw ? lw : `light-dark(${lw}, ${dw})`};`);
      continue;
    }
    const out = (v: Value) =>
      token.kind === "font"
        ? `${write(v)}, ${builtins.text.get(name)}`
        : write(v);
    if (entry.both !== undefined) {
      everyMode.push(`  ${name}: ${out(entry.both.value)};`);
    }
    for (const mode of ["light", "dark"] as const) {
      const v = entry[mode];
      if (v !== undefined) perMode[mode].push(`  ${name}: ${out(v.value)};`);
    }
  }
  if (root.length > 0) lines.push(":root {", ...root, "}");
  // A value for every mode also beats the stylesheet's own mode rules (the
  // light --glow).
  if (everyMode.length > 0) {
    lines.push(
      ':root,\n:root[data-theme="light"],\n:root[data-theme="dark"] {',
      ...everyMode,
      "}",
    );
  }
  for (const mode of ["light", "dark"] as const) {
    if (perMode[mode].length === 0) continue;
    // data-theme is set once app.js runs; before it, the system's scheme.
    lines.push(
      `:root[data-theme="${mode}"] {`,
      ...perMode[mode],
      "}",
      `@media (prefers-color-scheme: ${mode}) {`,
      "  :root:not([data-theme]) {",
      ...perMode[mode].map((l) => `  ${l}`),
      "  }",
      "}",
    );
  }
  return lines.join("\n") + "\n";
}

// ---------------------------------------------------------------------------
// Contrast (WCAG 2): relative luminance and ratio.
// ---------------------------------------------------------------------------

function over(top: Rgba, under: Rgba): Rgba {
  const a = top.a + under.a * (1 - top.a);
  if (a === 0) return { r: 0, g: 0, b: 0, a: 0 };
  const mix = (x: number, y: number) =>
    (x * top.a + y * under.a * (1 - top.a)) / a;
  return {
    r: mix(top.r, under.r),
    g: mix(top.g, under.g),
    b: mix(top.b, under.b),
    a,
  };
}

function luminance(c: Rgba): number {
  const lin = (
    x: number,
  ) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4);
  return 0.2126 * lin(c.r) + 0.7152 * lin(c.g) + 0.0722 * lin(c.b);
}

export function contrastRatio(fg: Rgba, bg: Rgba): number {
  const a = luminance(fg);
  const b = luminance(bg);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

/**
 * A pair to check: a foreground on a background, which itself sits on
 * `under` when it is translucent, at the ratio WCAG AA asks.
 */
interface Pair {
  fg: string;
  bg: string;
  under?: string;
  needs: number;
}

const SURFACES = ["--panel", "--panel-2", "--canvas"];
const TEXT = ["--text", "--text-2", "--muted", "--faint"];
const INKS = [
  "--accent-ink",
  "--highlight-ink",
  "--success-ink",
  "--warning-ink",
  "--danger-ink",
  "--person-ink",
  "--loop-ink",
  "--mode-interactive-ink",
  "--mode-dispatch-ink",
  "--mode-workflow-ink",
  "--mode-behavior-ink",
  "--default-tag-ink",
];
const LINES = [
  "--accent",
  "--highlight",
  "--success",
  "--warning",
  "--danger",
  "--person",
  "--loop",
  "--mode-interactive",
  "--mode-dispatch",
  "--mode-workflow",
  "--mode-behavior",
  "--control",
];
export const TICKS = [
  "--tick",
  "--tick-record",
  "--tick-override",
  "--tick-move",
  "--tick-wait",
  "--tick-refused",
];

/** Every pair the contrast check measures. */
export const CONTRAST_PAIRS: readonly Pair[] = [
  ...[...TEXT, ...INKS].flatMap((fg) =>
    SURFACES.map((bg) => ({ fg, bg, needs: 4.5 }))
  ),
  ...LINES.flatMap((fg) =>
    ["--panel", "--canvas"].map((bg) => ({ fg, bg, needs: 3 }))
  ),
  { fg: "--person-text", bg: "--person-wash", needs: 4.5 },
  { fg: "--danger-text", bg: "--panel", needs: 4.5 },
  { fg: "--button-text", bg: "--button-fill", under: "--panel", needs: 4.5 },
  { fg: "--button-text", bg: "--button-fill-2", under: "--panel", needs: 4.5 },
  {
    fg: "--button-hover-text",
    bg: "--button-fill",
    under: "--panel",
    needs: 4.5,
  },
  {
    fg: "--button-on-text",
    bg: "--button-on-fill",
    under: "--button-fill",
    needs: 4.5,
  },
  { fg: "--button-border", bg: "--panel", needs: 3 },
  { fg: "--tab-text", bg: "--panel", needs: 4.5 },
  { fg: "--tab-on-text", bg: "--tab-on-fill", under: "--panel", needs: 4.5 },
  { fg: "--input-text", bg: "--input-fill", under: "--panel", needs: 4.5 },
  { fg: "--input-border", bg: "--panel", needs: 3 },
  // Graphics, not text (WCAG 1.4.11), on the Simulate dock they sit on: a
  // gradient from --dock-1 to --dock-2, drawn over the canvas pane.
  ...TICKS.flatMap((fg) =>
    ["--dock-1", "--dock-2"].map((bg) => ({
      fg,
      bg,
      under: "--canvas",
      needs: 3,
    }))
  ),
];

/**
 * The pairs below their ratio in either mode. With `onlyChanged`, a pair is
 * measured only when the theme changes one of its colours, so a theme is
 * warned about what it did, not about the built-in palette.
 */
export function contrastWarnings(
  parsed: ParsedTheme | null,
  builtins: Builtins,
  onlyChanged = true,
): ContrastWarning[] {
  const out: ContrastWarning[] = [];
  for (const mode of ["light", "dark"] as const) {
    const themed = envFor(parsed, builtins, mode);
    const base = envFor(null, builtins, mode);
    const resolve = (env: ColourEnv, name: string) =>
      colour(env.lookup(name)!, env, new Set([name]));
    const same = (a: Rgba, b: Rgba) =>
      Math.abs(a.r - b.r) + Math.abs(a.g - b.g) + Math.abs(a.b - b.b) +
          Math.abs(a.a - b.a) < 1e-6;
    for (const pair of CONTRAST_PAIRS) {
      const names = [pair.fg, pair.bg, ...(pair.under ? [pair.under] : [])];
      if (
        onlyChanged &&
        names.every((n) => same(resolve(themed, n), resolve(base, n)))
      ) continue;
      const ground = resolve(themed, "--ground");
      const opaque = (n: string) => over(resolve(themed, n), ground);
      const bg = over(
        resolve(themed, pair.bg),
        pair.under ? opaque(pair.under) : ground,
      );
      const fg = over(resolve(themed, pair.fg), bg);
      const ratio = contrastRatio(fg, bg);
      if (ratio + 1e-9 < pair.needs) {
        const r = Math.floor(ratio * 100) / 100;
        out.push({
          mode,
          foreground: pair.fg,
          background: pair.bg,
          ratio: r,
          needs: pair.needs,
          message:
            `${mode}: ${pair.fg} on ${pair.bg} is ${r}:1; WCAG AA asks ${pair.needs}:1 for ${
              pair.needs === 3 ? "lines and graphics" : "text"
            }`,
        });
      }
    }
  }
  return out;
}

/**
 * A selected tab told apart by colour alone (WCAG 1.4.1): no underline and
 * no fill of its own.
 */
function stateWarnings(
  parsed: ParsedTheme,
  builtins: Builtins,
): ThemeProblem[] {
  const entry = parsed.values.get("--tab-indicator");
  for (const mode of ["light", "dark"] as const) {
    const set = entry?.[mode] ?? entry?.both;
    if (set?.value.t !== "num" || set.value.n !== 0) continue;
    const env = envFor(parsed, builtins, mode);
    const fill = colour(
      env.lookup("--tab-on-fill")!,
      env,
      new Set(["--tab-on-fill"]),
    );
    if (fill.a > 0.05) continue;
    return [{
      line: set.line,
      message:
        `${mode}: --tab-indicator is 0 and --tab-on-fill is transparent, so the selected tab differs only by its colour (WCAG 1.4.1); give it an underline or a fill`,
    }];
  }
  return [];
}

// ---------------------------------------------------------------------------
// Reading a theme from the repo.
// ---------------------------------------------------------------------------

async function sha256(bytes: Uint8Array): Promise<string> {
  const hash = await crypto.subtle.digest("SHA-256", bytes as BufferSource);
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, "0"))
    .join("").slice(0, 16);
}

const NO_THEME_CSS = "/* No studio theme: the built-in look. */\n";

/** A short, stable hash of a text, for the built-in look's digest. */
function simpleHash(text: string): string {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  }
  return (h >>> 0).toString(16);
}

/** The built-in look, with a report saying why no theme is in effect. */
function builtinOnly(
  path: string | null,
  problems: ThemeProblem[],
): LoadedTheme {
  return {
    css: NO_THEME_CSS,
    fonts: [],
    report: {
      path,
      applied: false,
      tokens: [],
      fonts: 0,
      problems,
      warnings: [],
    },
    // From the report, so one reason for showing no theme giving way to
    // another still reads as a change.
    digest: `none-${simpleHash(JSON.stringify({ path, problems }))}`,
    sources: path === null ? [] : [path],
  };
}

/**
 * Reads the theme the studio's theme argument names, with the repo-file
 * rules the refs routes use, and its font files. Never throws for a bad
 * theme: whatever is wrong is reported, and the rest applies.
 */
export async function loadTheme(
  files: RepoFiles,
  repoDir: string,
  path: string | undefined,
  builtinCss: string,
): Promise<LoadedTheme> {
  if (path === undefined || path === "") return builtinOnly(null, []);
  let text: string;
  try {
    const real = await repoFileAt(
      files,
      repoDir,
      path,
      MAX_THEME_BYTES,
      "a theme is tokens and font faces only",
    );
    if (real === null) {
      return builtinOnly(path, [{
        message: `there is no theme file at ${path}; the built-in look shows`,
      }]);
    }
    text = await files.readTextFile(real);
  } catch (e) {
    const why = e instanceof RefError
      ? e.message
      : `${path} could not be read: ${e instanceof Error ? e.message : e}`;
    return builtinOnly(path, [{ message: `${why}; the built-in look shows` }]);
  }
  if (text.includes("\u0000")) {
    return builtinOnly(path, [{
      message: `${path} is not a text file; the built-in look shows`,
    }]);
  }
  // The built-in values come from the studio's own stylesheet; if a change
  // there ever stops it reading, the theme is reported, never thrown.
  let builtins: Builtins;
  try {
    builtins = readBuiltins(builtinCss);
  } catch (e) {
    return builtinOnly(path, [{
      message: `the studio could not read its own built-in values (${
        e instanceof Error ? e.message : e
      }); the built-in look shows`,
    }]);
  }
  const parsed = parseTheme(text);
  dropUnresolved(parsed, builtins);
  const fonts: ThemeFont[] = [];
  const served: { rule: FaceRule; index: number; digest: string }[] = [];
  const sources = [path];
  for (const rule of parsed.faces) {
    const fontPath = normalize(join(dirname(path), rule.url));
    // Watched only inside the repo; one that leaves it is refused below.
    if (!fontPath.startsWith("..") && !isAbsolute(fontPath)) {
      sources.push(fontPath);
    }
    try {
      const real = await repoFileAt(
        files,
        repoDir,
        fontPath,
        MAX_FONT_BYTES,
        "use a subset",
      );
      if (real === null) {
        throw new RefError(404, `there is no font file at ${fontPath}`);
      }
      const bytes = await files.readFile(real);
      const sig = new TextDecoder().decode(bytes.slice(0, 4));
      if (sig !== "wOF2") {
        throw new RefError(415, `${fontPath} is not a woff2 font`);
      }
      served.push({ rule, index: fonts.length, digest: await sha256(bytes) });
      fonts.push({
        family: rule.family,
        weight: rule.weight,
        style: rule.style,
        bytes,
      });
    } catch (e) {
      parsed.problems.push({
        line: rule.line,
        message: `@font-face '${rule.family}': ${
          e instanceof Error ? e.message : e
        }; the role's built-in face shows`,
      });
    }
  }
  const css = themeCss(parsed, served, builtins, path);
  const problems = [...parsed.problems, ...stateWarnings(parsed, builtins)]
    .sort((a, b) => (a.line ?? 0) - (b.line ?? 0));
  const report: ThemeReport = {
    path,
    applied: parsed.values.size > 0 || fonts.length > 0,
    tokens: [...parsed.values.keys()].sort(),
    fonts: fonts.length,
    problems,
    warnings: contrastWarnings(parsed, builtins),
  };
  return {
    css,
    fonts,
    report,
    digest: await sha256(
      new TextEncoder().encode(css + JSON.stringify(report)),
    ),
    sources,
  };
}

/** The report as lines for a log or the check_theme method. */
export function reportLines(report: ThemeReport): string[] {
  if (report.path === null) {
    return ["studio theme: none; the built-in look shows"];
  }
  const head = report.applied
    ? `studio theme ${report.path}: ${report.tokens.length} token(s), ${report.fonts} font face(s)`
    : `studio theme ${report.path}: not applied`;
  return [
    head,
    ...report.problems.map((p) =>
      `  ${p.line === undefined ? "" : `line ${p.line}: `}${p.message}`
    ),
    ...report.warnings.map((w) => `  contrast ${w.message}`),
  ];
}
