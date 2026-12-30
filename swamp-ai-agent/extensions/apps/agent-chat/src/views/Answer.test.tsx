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

import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { Answer, type CopyButtonFor } from "./Answer.tsx";
import { JsonTree, openedIn } from "./JsonTree.tsx";

const html = (text: string) => renderToStaticMarkup(<Answer text={text} />);

/** The text of a page, without its tags. */
const read = (markup: string) =>
  markup.replaceAll(/<[^>]*>/g, "").replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">").replaceAll("&quot;", '"')
    .replaceAll("&#x27;", "'").replaceAll("&amp;", "&");

/** Everything in the page that a browser would act on by itself. */
const tagsIn = (text: string) =>
  new Set([...html(text).matchAll(/<([a-z0-9]+)/g)].map(([, tag]) => tag));

const FAR = "https://far.example/x?data=1";
const HOSTILE = [
  `![a](${FAR})`,
  `![a][r]\n\n[r]: ${FAR}`,
  `[![a](${FAR})](${FAR})`,
  `<img src="${FAR}" onerror="alert(1)">`,
  `<picture><source srcset="${FAR}"></picture>`,
  `<script>alert(1)</script>`,
  `<iframe src="${FAR}"></iframe>`,
  `<style>@import "${FAR}"</style>`,
  `<div style="background:url(${FAR})">x</div>`,
  `| a |\n| - |\n| ![a](${FAR}) |`,
  `text[^1]\n\n[^1]: ![a](${FAR})`,
  `%%{init: {"themeCSS": "@import url(${FAR})"}}%%\ngraph TD; A-->B`,
];
const LANGUAGES = [
  ...["bash", "sh", "diff", "go", "ini", "json", "python", "sql"],
  ...["typescript", "tsx", "xml", "html", "yaml", "mermaid", "none"],
];

function loadsNothing(markup: string, from: string) {
  const tags = new Set(
    [...markup.matchAll(/<([a-z0-9]+)/g)].map(([, tag]) => tag),
  );
  for (
    const tag of ["img", "source", "script", "iframe", "style", "link", "video"]
  ) expect([from, tag, tags.has(tag)]).toEqual([from, tag, false]);
  expect(markup).not.toMatch(/<[^>]+\s(style|on\w+|srcset)=/);
}

test("an answer loads and runs nothing by itself", () => {
  for (const text of HOSTILE) loadsNothing(html(text), text);
});

test("nor does code in any language, which is never a link either", () => {
  for (const language of LANGUAGES) {
    for (const text of HOSTILE) {
      const markup = html(`~~~${language}\n${text}\n~~~`);
      loadsNothing(markup, `${language}: ${text}`);
      expect(markup).not.toContain("<a ");
      expect(read(markup)).toBe(`${text}\n`);
    }
  }
});

test("nor do the keys and values of data", () => {
  const draw = (value: unknown) =>
    renderToStaticMarkup(<JsonTree value={value} />);
  for (const text of HOSTILE) {
    for (const value of [text, [text], { [text]: { [text]: text } }]) {
      const markup = draw(value);
      loadsNothing(markup, text);
      expect(markup).not.toContain("<a ");
      expect(read(markup)).toContain(text);
    }
  }
});

test("JSON in a text can be read as data, and starts as the text", () => {
  const draw = (value: unknown) =>
    renderToStaticMarkup(<JsonTree value={value} />);
  const inside = JSON.stringify({ [HOSTILE[3]]: HOSTILE[5] });
  for (const value of [inside, { body: inside }]) {
    const markup = draw(value);
    loadsNothing(markup, inside);
    expect(read(markup)).toContain(inside);
    expect(markup).toContain("Show as data");
  }
  expect(draw({ a: "[1", b: "{}" })).not.toContain("Show as data");
});

test("the app has no way to put HTML in the page", async () => {
  const root = new URL("..", import.meta.url).pathname;
  let files = 0;
  for await (const name of new Bun.Glob("**/*.{ts,tsx,css}").scan(root)) {
    if (name.includes(".test.")) continue;
    files++;
    const source = await Bun.file(root + name).text();
    for (
      const way of [
        ...["dangerouslySetInnerHTML", "innerHTML", "hast-util-to-html"],
        ...["rehype-raw", "url("],
      ]
    ) expect([name, way, source.includes(way)]).toEqual([name, way, false]);
  }
  expect(files).toBeGreaterThan(10);
});

test("code in a language it knows is coloured, and only that", () => {
  const code = (language: string) => html(`~~~${language}\nlet a = "b"\n~~~`);
  expect(code("ts")).toContain('class="hljs-keyword"');
  for (const other of ["", "nothing-like-it", "constructor", "__proto__"]) {
    expect(code(other)).not.toContain("hljs");
  }
  expect(html(`~~~ts\n${"let a;\n".repeat(8000)}~~~`)).not.toContain("hljs");
});

test("code that nests too deep to draw is left plain", () => {
  const deep = "`${".repeat(15_000);
  expect(read(html(`~~~ts\n${deep}\n~~~`))).toBe(`${deep}\n`);
});

test("hidden characters show in code and data", () => {
  const odd = "a\u202Eb\u200Bc";
  const named = "a[U+202E]b[U+200B]c";
  expect(html(`\`${odd}\``)).toContain(named);
  expect(html(`~~~\n${odd}\n~~~`)).toContain(named);
  expect(read(html(`~~~ts\n${odd}\n~~~`))).toContain(named);
  const data = renderToStaticMarkup(<JsonTree value={{ [odd]: odd }} />);
  expect(read(data).split(named).length).toBe(3);
});

test("a copy button gets the text as it came, not as it is shown", () => {
  const copies: string[] = [];
  const copy: CopyButtonFor = (label, of) => {
    copies.push(`${label}: ${of().text}`);
    return null;
  };
  const command = "~~~sh\necho \u202Ea\n~~~";
  renderToStaticMarkup(<Answer text={command} copy={copy} />);
  renderToStaticMarkup(<JsonTree value={[1]} copy={copy} />);
  expect(copies).toEqual([
    "Copy code: echo \u202Ea",
    "Copy JSON: [\n  1\n]",
  ]);
});

test("data starts open two levels down, a page at a time", () => {
  const draw = (value: unknown) =>
    read(renderToStaticMarkup(<JsonTree value={value} />));
  const shown = draw({ a: { b: { c: "DEEP" } }, none: [], text: "x" });
  expect(shown).toContain("{1 field}");
  expect(shown).not.toContain("DEEP");
  expect(shown).toContain("none: []");
  const long = draw(Array.from({ length: 250 }, (_, i) => `n${i}`));
  expect(long).toContain('"n99"');
  expect(long).not.toContain('"n100"');
  expect(long).toContain("Show more (150 left)");
  expect(draw("y".repeat(500))).toContain("Show 100 more");
});

test("unfolding all of it has a limit, in depth and in size", () => {
  let deep: unknown = "end";
  for (let i = 0; i < 5000; i++) deep = [deep];
  expect(openedIn(deep, 10)).toMatchObject({ whole: false });
  expect(openedIn(deep, 10).open.size).toBe(10);
  const wide = Array.from({ length: 100 }, () => Array(100).fill({ a: 1 }));
  const { open, whole } = openedIn(wide, 10);
  expect([open.size, whole]).toEqual([10, false]);
  expect(openedIn({ a: [1, { b: 2 }] }, 10)).toMatchObject({ whole: true });
  expect(openedIn("x", 10).open.size).toBe(0);
});

test("a picture is named, with where it would have come from", () => {
  expect(html("![chart](https://far.example/x)")).toContain(
    "[picture not loaded: chart (https://far.example/x)]",
  );
});

test("only a web address becomes a link, and it opens apart from the app", () => {
  for (
    const to of [
      "javascript:alert(1)",
      "JaVaScRiPt:alert(1)",
      "data:text/html,x",
      "/apps/other",
      "#x",
      "//far.example",
      "mailto:a@example.com",
    ]
  ) expect([to, tagsIn(`[a](${to})`).has("a")]).toEqual([to, false]);
  expect(html("[a](https://example.com)")).toMatch(
    /<a href="https:\/\/example\.com" title="https:\/\/example\.com" target="_blank" rel="noreferrer noopener">/,
  );
});

test("a link says where it leads, whatever its text says", () => {
  const says = (text: string) => read(html(text));
  expect(says("[https://good.example](https://far.example/x)")).toBe(
    "https://good.example (far.example)",
  );
  expect(says("[a](https://good.example@far.example/)")).toBe(
    "a (far.example)",
  );
  expect(says("https://good.example/x")).toBe("https://good.example/x");
});

test("ordinary markdown reads as it should", () => {
  const found = tagsIn("# T\n\n- a\n\n`c`\n\n| a |\n| - |\n| b |\n\n**b**");
  for (const tag of ["h1", "li", "code", "td", "strong"]) {
    expect(found.has(tag)).toBe(true);
  }
});
