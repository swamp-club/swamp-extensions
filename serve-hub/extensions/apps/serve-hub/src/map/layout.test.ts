import { describe, expect, test } from "bun:test";
import {
  clampScale,
  fitTransform,
  focusTransform,
  inView,
  MAX_SCALE,
  MIN_SCALE,
} from "./layout.ts";

describe("map layout", () => {
  test("a world that fits is shown at 100%, centred, at the top", () => {
    expect(fitTransform({ w: 600, h: 300 }, { w: 1000, h: 800 }, 20))
      .toEqual({ k: 1, x: 200, y: 20 });
  });

  test("a big world is scaled to fit, never below the minimum", () => {
    const t = fitTransform({ w: 4000, h: 1000 }, { w: 1040, h: 800 }, 20);
    expect(t.k).toBeCloseTo(0.25);
    expect(t.x).toBeCloseTo(20);
    expect(fitTransform({ w: 1_000_000, h: 10 }, { w: 500, h: 500 }).k).toBe(
      MIN_SCALE,
    );
    expect(clampScale(99)).toBe(MAX_SCALE);
  });

  test("an empty world or view does not divide by zero", () => {
    expect(fitTransform({ w: 0, h: 0 }, { w: 500, h: 500 })).toEqual({
      k: 1,
      x: 0,
      y: 0,
    });
  });

  test("focus centres a card; inView says whether it is on screen", () => {
    const box = { x: 1000, y: 500, w: 300, h: 150 };
    const view = { w: 800, h: 600 };
    const t = focusTransform(box, view, 1);
    expect(t).toEqual({ k: 1, x: 400 - 1150, y: 300 - 575 });
    expect(inView(box, view, t)).toBe(true);
    expect(inView(box, view, { k: 1, x: 0, y: 0 })).toBe(false);
  });
});

import { isShortcut } from "./layout.ts";

describe("shortcuts", () => {
  test("shortcuts fire on the bare key, never while typing", () => {
    const key = (k: string, mods = {}) => ({
      key: k,
      metaKey: false,
      ctrlKey: false,
      altKey: false,
      ...mods,
    });
    expect(isShortcut(key("h"), { tagName: "DIV" }, "h")).toBe(true);
    expect(isShortcut(key("H"), null, "h")).toBe(true);
    expect(isShortcut(key("h", { metaKey: true }), null, "h")).toBe(false);
    expect(isShortcut(key("h"), { tagName: "INPUT" }, "h")).toBe(false);
    expect(isShortcut(key("h"), { isContentEditable: true }, "h")).toBe(false);
    expect(isShortcut(key("f"), null, "h")).toBe(false);
  });
});
