import { describe, expect, test } from "bun:test";
import type { MemberStatus } from "../fleet/members.ts";
import {
  CARD_GROWTH,
  CARD_H,
  CARD_MIN_SCALE,
  CARD_W,
  cardScreenScale,
  cardVisible,
  faceAt,
  FIRST_RING,
  HUB_H,
  HUB_W,
  ORB_BELOW,
  orbitLayout,
  ringCapacity,
  RY,
  SLOT_H,
  SLOT_W,
} from "./orbit.ts";

const fleet = (n: number, status: MemberStatus = "online") =>
  Array.from({ length: n }, (_, i) => ({
    name: `m-${String(i).padStart(3, "0")}`,
    status,
  }));

/**
 * Pairs of slots that overlap: a slot is a card at the biggest it is ever
 * drawn in world units, so cards never collide at any zoom.
 */
function overlaps(spots: { x: number; y: number }[]): number {
  let n = 0;
  for (let i = 0; i < spots.length; i++) {
    for (let j = i + 1; j < spots.length; j++) {
      if (
        Math.abs(spots[i].x - spots[j].x) < SLOT_W &&
        Math.abs(spots[i].y - spots[j].y) < SLOT_H
      ) n++;
    }
  }
  return n;
}

describe("orbit layout", () => {
  test("an empty fleet has no rings", () => {
    expect(orbitLayout([])).toEqual({ spots: [], rings: [], extent: 0 });
  });

  test("one member sits straight below the hub; four on the diagonals", () => {
    const one = orbitLayout(fleet(1)).spots[0];
    expect(one.x).toBe(0);
    expect(one.y).toBe(Math.round(FIRST_RING * RY));
    const four = orbitLayout(fleet(4)).spots;
    expect(four.every((s) => s.x !== 0 && s.y !== 0)).toBe(true);
  });

  test("bands go online, stale, offline from the centre out", () => {
    const o = orbitLayout([
      ...fleet(3, "offline").map((m) => ({ ...m, name: `o${m.name}` })),
      ...fleet(3, "online"),
      ...fleet(3, "stale").map((m) => ({ ...m, name: `s${m.name}` })),
    ]);
    expect(o.rings.map((r) => r.label)).toEqual(["online", "stale", "offline"]);
    // distance on the ellipse's own scale: equal for every spot on a ring
    const radius = (s: { x: number; y: number }) =>
      Math.hypot(s.x / 1.4, s.y / 0.6);
    const by = (st: string) =>
      o.spots.filter((s) => s.status === st).map(radius);
    expect(Math.max(...by("online"))).toBeLessThan(Math.min(...by("stale")));
    expect(Math.max(...by("stale"))).toBeLessThan(Math.min(...by("offline")));
  });

  test("a crowded band spreads over rings, and no two cards overlap", () => {
    for (const n of [2, 3, 5, 7, 8, 12, 13, 30, 60, 250, 500]) {
      const o = orbitLayout(fleet(n));
      expect(o.spots).toHaveLength(n);
      expect(overlaps(o.spots)).toBe(0);
    }
    expect(orbitLayout(fleet(60)).rings.length).toBeGreaterThan(1);
    expect(ringCapacity(FIRST_RING)).toBeGreaterThanOrEqual(6);
  });

  test("spots follow names, so a poll never shuffles them", () => {
    const a = orbitLayout(fleet(20));
    const b = orbitLayout([...fleet(20)].reverse());
    expect(b.spots).toEqual(a.spots);
  });
});

describe("faces", () => {
  test("zoom picks orb or card", () => {
    expect(faceAt(0.1)).toBe("orb");
    expect(faceAt(ORB_BELOW - 0.01)).toBe("orb");
    expect(faceAt(ORB_BELOW)).toBe("card");
    expect(faceAt(1)).toBe("card");
  });

  test("a card never shows below its minimum size, and grows past it", () => {
    expect(cardScreenScale(ORB_BELOW)).toBe(CARD_MIN_SCALE);
    expect(cardScreenScale(1.5)).toBe(1.5);
  });

  test("cards outside the visible rect are not drawn", () => {
    const view = { x: 0, y: 0, w: 1000, h: 800 };
    expect(cardVisible({ x: 500, y: 400 }, view)).toBe(true);
    expect(cardVisible({ x: 3000, y: 400 }, view)).toBe(false);
    expect(cardVisible({ x: -200, y: 400 }, view)).toBe(true);
    expect(cardVisible({ x: 1400, y: 400 }, view, 1)).toBe(false);
    expect(cardVisible({ x: 1400, y: 400 }, view, 3)).toBe(true);
  });
});

describe("the hub and mixed fleets", () => {
  const mixed = (n: number) =>
    fleet(n).map((m, i) => ({
      ...m,
      status: (i % 5 === 0
        ? "stale"
        : i % 7 === 0
        ? "offline"
        : "online") as MemberStatus,
    }));

  test("full outer rings after any inner bands place everyone", () => {
    for (const inner of [1, 6, 9, 20, 47]) {
      for (let outer = 1; outer <= 60; outer += 3) {
        const members = [
          ...fleet(inner),
          ...fleet(outer, "stale").map((m) => ({ ...m, name: `s${m.name}` })),
          ...fleet(outer, "offline").map((m) => ({ ...m, name: `o${m.name}` })),
        ];
        const { spots } = orbitLayout(members);
        expect(spots).toHaveLength(members.length);
        expect(overlaps(spots)).toBe(0);
      }
    }
  });

  test("no card overlaps the hub card, or another, at any size or mix", () => {
    for (let n = 1; n <= 120; n++) {
      for (const members of [fleet(n), mixed(n), fleet(n, "offline")]) {
        const { spots } = orbitLayout(members);
        expect(spots).toHaveLength(n);
        expect(overlaps(spots)).toBe(0);
        const onHub = spots.filter((s) =>
          Math.abs(s.x) < (HUB_W * CARD_GROWTH + CARD_W * CARD_GROWTH) / 2 &&
          Math.abs(s.y) < (HUB_H * CARD_GROWTH + CARD_H * CARD_GROWTH) / 2
        );
        expect({ n, onHub }).toEqual({ n, onHub: [] });
      }
    }
  });
});
