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

import {
  assert,
  assertEquals,
  assertStringIncludes,
} from "jsr:@std/assert@1.0.19";
import { embeddedAssets } from "./assets.ts";
import { type Presenter, PresenterSchema } from "./contract.ts";
import { qrSvg } from "./qr.ts";
import {
  backdropHtml,
  cameraRingHtml,
  fastForwardHtml,
  INTRO_SETTLED_SECONDS,
  introHtml,
  lowerThirdHtml,
  OUTRO_OVERFLOW_MESSAGE,
  OUTRO_PANEL_BOTTOM,
  outroHtml,
  stageLayout,
  stepHtml,
} from "./templates.ts";

const assets = embeddedAssets();
const layout = stageLayout(0.8, 300);
const full: Presenter = PresenterSchema.parse({
  name: "Pat Example",
  title: "Staff Engineer",
  handle: "@pat",
  email: "pat@example.com",
  campaignUrl: "https://example.com/pat",
  cta: "Book a call with Pat",
});
const bare: Presenter = PresenterSchema.parse({ name: "Pat Example" });

/** The page's markup, without its style and script. */
function body(html: string): string {
  return html.slice(html.indexOf("<body>"), html.indexOf("<script>"));
}

Deno.test("stage layout: centred 80% screen, webcam ring bottom-right", () => {
  assertEquals(layout.screen, { x: 192, y: 108, width: 1536, height: 864 });
  assertEquals(layout.ring, { x: 1476, y: 636, width: 420, height: 420 });
  assertEquals(layout.camera, { x: 1536, y: 696, width: 300, height: 300 });
});

Deno.test("intro: episode, title, subtitle and the presenter's details", () => {
  const html = introHtml({
    assets,
    episode: "Tutorial 3",
    title: "Ship it",
    subtitle: "From an empty repo",
    presenter: full,
  });
  for (
    const s of [
      "Tutorial 3",
      "Ship it",
      "From an empty repo",
      "Pat Example",
      "Staff Engineer",
      "@pat",
    ]
  ) assertStringIncludes(body(html), s);
  assertStringIncludes(html, "window.__seek");
  assert(!body(html).includes("stamp"), "no club stamp on the intro");
  // Fonts and images are inline; the page needs nothing next to it.
  assert(!html.includes("file://"));
  assertStringIncludes(html, "data:font/woff2;base64,");
});

Deno.test("text is escaped, so a title can't inject markup", () => {
  const html = introHtml({
    assets,
    episode: "<b>",
    title: '"><script>alert(1)</script>',
    subtitle: "Tom & Jerry's",
    presenter: { ...full, name: "<img src=x>" },
  });
  const b = body(html);
  assert(!b.includes("<script>alert"));
  assert(!b.includes("<img src=x>"));
  assertStringIncludes(b, "&lt;script&gt;alert(1)&lt;/script&gt;");
  assertStringIncludes(b, "Tom &amp; Jerry&#39;s");
});

Deno.test("empty presenter fields drop their lines; nothing stands in for them", () => {
  const intro = body(introHtml({
    assets,
    episode: "",
    title: "T",
    subtitle: "",
    presenter: bare,
  }));
  for (const cls of ["episode", "subtitle", "role", "handle"]) {
    assert(!intro.includes(`class="${cls}"`), cls);
  }
  const outro = body(
    outroHtml({ assets, presenter: bare, qrSvg: "", seconds: 8 }),
  );
  assert(!outro.includes("qr-card"));
  assert(!outro.includes('class="cta"'));
  assert(!outro.includes("<dt>Email</dt>"));
  assert(!outro.includes("<dt>Club</dt>"));
  const lt = body(
    lowerThirdHtml({ assets, presenter: bare, layout, seconds: 6 }),
  );
  assert(!lt.includes('class="meta"'));
  const backdrop = body(backdropHtml({ assets, presenter: bare, layout }));
  assert(!backdrop.includes('class="handle"'));
  assertStringIncludes(backdrop, "swamp-club.com");
});

Deno.test("outro: contact, QR code to the campaign page, and the call to action", () => {
  const html = body(outroHtml({
    assets,
    presenter: full,
    qrSvg: qrSvg(full.campaignUrl),
    seconds: 8,
  }));
  assertStringIncludes(html, "pat@example.com");
  assertStringIncludes(html, "@pat");
  assertStringIncludes(html, "qr-card");
  assertStringIncludes(html, qrSvg(full.campaignUrl));
  assertStringIncludes(html, "Book a call with Pat");
  assertStringIncludes(html, "example.com/pat");
  assert(
    !html.includes("https://example.com/pat"),
    "the scheme is dropped on screen",
  );
});

// Main's outro pages before outros could change, the embedded fonts and
// marks blanked; a video that sets nothing must still get exactly these.
const pinned = (name: string) =>
  Deno.readTextFile(
    new URL(`../../../testdata/${name}.html`, import.meta.url),
  );
const blankAssets = (html: string) =>
  html.replace(/data:[^")]+/g, "data:ASSET");

Deno.test("outro: with nothing set, today's card byte for byte", async () => {
  const cases = {
    "outro-full-qr": { presenter: full, qrSvg: qrSvg(full.campaignUrl) },
    "outro-full-no-qr": { presenter: full, qrSvg: "" },
    "outro-bare": { presenter: bare, qrSvg: "" },
  };
  for (const [name, c] of Object.entries(cases)) {
    const want = await pinned(name);
    assertEquals(blankAssets(outroHtml({ assets, ...c, seconds: 8 })), want);
    // The workflow's defaults: empty strings, no steps, contact on.
    assertEquals(
      blankAssets(outroHtml({
        assets,
        ...c,
        seconds: 8,
        headline: "",
        thanks: "",
        steps: [],
        contact: true,
      })),
      want,
      name,
    );
  }
});

Deno.test("outro: a video's own headline and thanks, the last word glowing", () => {
  const html = body(outroHtml({
    assets,
    presenter: full,
    qrSvg: "",
    seconds: 8,
    headline: "Now go <ship> it",
    thanks: "Tom & Jerry's demo.",
  }));
  assertStringIncludes(
    html,
    '<p class="headline">Now go &lt;ship&gt; <span class="wordmark">it</span></p>',
  );
  assertStringIncludes(html, '<p class="thanks">Tom &amp; Jerry\'s demo.</p>');
  assert(!html.includes("It's time to"));
  assert(!html.includes("Thanks for watching."));
  // One word glows whole; blank falls back.
  assertStringIncludes(
    body(outroHtml({
      assets,
      presenter: full,
      qrSvg: "",
      seconds: 8,
      headline: " Build ",
      thanks: "  ",
    })),
    '<span class="wordmark">Build</span></p>\n    <p class="thanks">Thanks for watching.</p>',
  );
});

Deno.test("outro: numbered steps with commands as code, in place of the contact rows", () => {
  const html = outroHtml({
    assets,
    presenter: full,
    qrSvg: qrSvg(full.campaignUrl),
    seconds: 8,
    steps: [
      "Install swamp",
      "Create an account at https://swamp-club.com",
      "`swamp auth login`",
      "`swamp start`",
    ],
  });
  const b = body(html);
  assertStringIncludes(b, '<ol class="steps">');
  assertStringIncludes(
    b,
    '<span class="n">2</span><span>Create an account at https://swamp-club.com</span>',
  );
  assertStringIncludes(
    b,
    '<span class="n">3</span><span><code>swamp auth login</code></span>',
  );
  assertEquals([...b.matchAll(/<li /g)].length, 4);
  // Steps sit under the thanks line, before the presenter.
  assert(b.indexOf("Thanks for watching.") < b.indexOf('class="steps"'));
  assert(b.indexOf('class="steps"') < b.indexOf('class="who"'));
  // The rows go; the presenter, the QR card and its call to action stay.
  assert(!b.includes('class="contact"'));
  assert(!b.includes("<dt>Web</dt>"));
  assertStringIncludes(b, "Pat Example");
  assertStringIncludes(b, "Staff Engineer");
  assertStringIncludes(b, "qr-card");
  assertStringIncludes(b, "Book a call with Pat");
  // Each step rises in turn, after the panel lands and before the fade.
  assertStringIncludes(b, 'style="animation-delay:1.1s"');
  assertStringIncludes(b, 'style="animation-delay:1.55s"');
  assertStringIncludes(html, ".steps code{font-family:ui-monospace");
  // Shrinks to fit the card once the fonts are in.
  assertStringIncludes(html, "document.fonts.ready.then(");
  assertStringIncludes(html, `> ${OUTRO_PANEL_BOTTOM};`);
});

Deno.test("outro: only a video's own headline, thanks or steps can need shrinking to fit", () => {
  const fits = (o: Partial<Parameters<typeof outroHtml>[0]>) =>
    outroHtml({ assets, presenter: full, qrSvg: "", seconds: 8, ...o })
      .includes("document.fonts.ready");
  assert(fits({ headline: "Go build" }));
  assert(fits({ steps: ["One"] }));
  assert(fits({ thanks: "See you next time." }));
  assert(!fits({}));
  assert(!fits({ headline: " ", thanks: "  ", contact: false }));
});

Deno.test("outro: the fit tells the renderer whether the card still overflows", () => {
  const html = outroHtml({
    assets,
    presenter: full,
    qrSvg: "",
    seconds: 8,
    headline: "Go build",
  });
  // The renderer waits on this before its first frame.
  assertStringIncludes(html, "window.__sceneReady = () => fitted;");
  // Judged from the layout after the last shrink, not the loop's condition.
  assertStringIncludes(
    html,
    `return over() ? ${JSON.stringify(OUTRO_OVERFLOW_MESSAGE)} : "";`,
  );
  assertStringIncludes(OUTRO_OVERFLOW_MESSAGE, "outroHeadline");
  assertStringIncludes(OUTRO_OVERFLOW_MESSAGE, "presenter's name or title");
});

Deno.test("outro: a video's own long words break instead of pushing the QR card off", () => {
  const wrap =
    ".headline,.thanks,.steps li>span:last-child{overflow-wrap:anywhere}";
  const html = (o: Partial<Parameters<typeof outroHtml>[0]>) =>
    outroHtml({ assets, presenter: full, qrSvg: "", seconds: 8, ...o });
  assertStringIncludes(
    html({ steps: ["Docs: https://swamp-club.com/docs/a-very-long-path"] }),
    wrap,
  );
  assertStringIncludes(html({ headline: "Supercalifragilistic" }), wrap);
  assert(!html({}).includes(wrap));
});

Deno.test("outro: the glow takes the last word whatever the whitespace", () => {
  assertStringIncludes(
    body(outroHtml({
      assets,
      presenter: full,
      qrSvg: "",
      seconds: 8,
      headline: "Go\tand\nbuild",
    })),
    '<p class="headline">Go and <span class="wordmark">build</span></p>',
  );
});

Deno.test("outro: contact false drops the rows on a card with no steps", () => {
  const b = body(outroHtml({
    assets,
    presenter: full,
    qrSvg: "",
    seconds: 8,
    contact: false,
  }));
  assert(!b.includes('class="contact"'));
  assert(!b.includes("pat@example.com"));
  assert(!b.includes('class="steps"'));
  assertStringIncludes(b, "Pat Example");
  // No QR card: the call to action stays under the presenter.
  assertStringIncludes(b, '<p class="cta">Book a call with Pat</p>');
});

Deno.test("step text: backticks make code, everything is escaped, a lone backtick stays", () => {
  assertEquals(
    stepHtml("Run `swamp start` then `swamp <x>`"),
    "Run <code>swamp start</code> then <code>swamp &lt;x&gt;</code>",
  );
  assertEquals(stepHtml("a `b"), "a `b");
  assertEquals(stepHtml("`a` and ` b"), "<code>a</code> and ` b");
  assertEquals(stepHtml("<b>&"), "&lt;b&gt;&amp;");
});

Deno.test("no identity lives in the scenes: only what the presenter gives", async () => {
  const source = await Deno.readTextFile(
    new URL("./templates.ts", import.meta.url),
  );
  for (
    const s of [
      "Adam Jacob",
      "adam@",
      "campaign/adam",
      "@adam",
      "Book 30 minutes",
    ]
  ) {
    assert(!source.includes(s), s);
  }
  const pages = [
    introHtml({
      assets,
      episode: "E",
      title: "T",
      subtitle: "",
      presenter: bare,
    }),
    outroHtml({ assets, presenter: bare, qrSvg: "", seconds: 8 }),
    lowerThirdHtml({ assets, presenter: bare, layout, seconds: 6 }),
    backdropHtml({ assets, presenter: bare, layout }),
  ].map(body).join("");
  assert(!pages.includes("@"), "no handle or email appears unless given");
});

Deno.test("overlays are transparent; the lower third leaves before its time is up", () => {
  const lt = lowerThirdHtml({ assets, presenter: full, layout, seconds: 6 });
  assertStringIncludes(lt, "html,body{background:transparent}");
  assertStringIncludes(lt, "lt-out .6s 5.3s");
  // Beside the ring: its right edge 10px into the ring's box.
  assertStringIncludes(lt, `right:${1920 - 1476 - 10}px`);
  const ff = fastForwardHtml({ assets, layout });
  assertStringIncludes(ff, "html,body{background:transparent}");
  assertStringIncludes(ff, "Fast forward");
  assertStringIncludes(ff, "infinite");
  const ring = cameraRingHtml({ assets, layout });
  assertStringIncludes(ring, "html,body{background:transparent}");
  assertStringIncludes(ring, "left:1476px;top:636px;width:420px;height:420px");
});

Deno.test("every intro animation has ended by INTRO_SETTLED_SECONDS", () => {
  const html = introHtml({
    assets,
    episode: "Demo",
    title: "Ship it",
    subtitle: "",
    presenter: full,
  });
  // The intro's shorthand: animation:<name> <duration>s [<delay>s] ...,
  // several per rule, comma separated.
  const ends: number[] = [];
  for (const [, list] of html.matchAll(/animation:([^;}]+)/g)) {
    for (const one of list.split(",")) {
      const [duration = 0, delay = 0] = [...one.matchAll(/(\d*\.?\d+)s\b/g)]
        .map((m) => Number(m[1]));
      ends.push(duration + delay);
    }
  }
  assert(ends.length > 10, "found the intro's animations");
  assertEquals(Math.max(...ends), INTRO_SETTLED_SECONDS);
});
