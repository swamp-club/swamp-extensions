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
import { Answer } from "./Answer.tsx";

const html = (text: string) => renderToStaticMarkup(<Answer text={text} />);

/** Everything in the page that a browser would act on by itself. */
const tagsIn = (text: string) =>
  new Set([...html(text).matchAll(/<([a-z0-9]+)/g)].map(([, tag]) => tag));

test("an answer loads and runs nothing by itself", () => {
  const far = "https://far.example/x?data=1";
  for (
    const text of [
      `![a](${far})`,
      `![a][r]\n\n[r]: ${far}`,
      `[![a](${far})](${far})`,
      `<img src="${far}" onerror="alert(1)">`,
      `<picture><source srcset="${far}"></picture>`,
      `<script>alert(1)</script>`,
      `<iframe src="${far}"></iframe>`,
      `<style>@import "${far}"</style>`,
      `<div style="background:url(${far})">x</div>`,
      `| a |\n| - |\n| ![a](${far}) |`,
      `text[^1]\n\n[^1]: ![a](${far})`,
    ]
  ) {
    const found = tagsIn(text);
    for (
      const tag of [
        "img",
        "source",
        "script",
        "iframe",
        "style",
        "link",
        "video",
      ]
    ) expect([text, tag, found.has(tag)]).toEqual([text, tag, false]);
    expect(html(text)).not.toMatch(/<[^>]+\s(style|on\w+|srcset)=/);
  }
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
  const read = (text: string) => html(text).replaceAll(/<[^>]*>/g, "");
  expect(read("[https://good.example](https://far.example/x)")).toBe(
    "https://good.example (far.example)",
  );
  expect(read("[a](https://good.example@far.example/)")).toBe(
    "a (far.example)",
  );
  expect(read("https://good.example/x")).toBe("https://good.example/x");
});

test("ordinary markdown reads as it should", () => {
  const found = tagsIn("# T\n\n- a\n\n`c`\n\n| a |\n| - |\n| b |\n\n**b**");
  for (const tag of ["h1", "li", "code", "td", "strong"]) {
    expect(found.has(tag)).toBe(true);
  }
});
