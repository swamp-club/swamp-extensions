// The orbit: one layout for any size of fleet. The hub sits at the centre and
// each member has a fixed spot in a band by status (online inside, stale,
// then offline outside), so distance from the hub says how out of touch a
// member is. Zoom only changes how a member is drawn there, never where: far
// out an orb, closer in a full card that never shrinks below a readable size.
// Spots are packed as tightly as those cards allow without colliding. Within
// a band members go by name, so nothing jumps between polls, and a band too
// big for one ring spreads over several.

import type { MemberStatus } from "../fleet/members.ts";

/** Bands from the centre outward; removed members share the outer band. */
export const BANDS: readonly { status: MemberStatus[]; label: string }[] = [
  { status: ["online"], label: "online" },
  { status: ["stale"], label: "stale" },
  { status: ["offline", "removed"], label: "offline" },
];

/** A full card's own size, and the hub card's. */
export const CARD_W = 300;
export const CARD_H = 176;
export const HUB_W = 320;
export const HUB_H = 180;

/** Below this scale members are orbs; from it up, full cards. */
export const ORB_BELOW = 0.6;
/** A card never shows smaller than this on screen; zoomed out further it holds this size. */
export const CARD_MIN_SCALE = 0.75;
/**
 * How much bigger than its own size a card can be in the world: at
 * ORB_BELOW it is drawn at CARD_MIN_SCALE on screen, so in world units it is
 * CARD_MIN_SCALE / ORB_BELOW times its size. Spots are spaced for that.
 */
export const CARD_GROWTH = CARD_MIN_SCALE / ORB_BELOW;
/** Breathing room between neighbouring cards, in world units. */
export const GUTTER = 28;
/** The box every spot must keep clear, in world units. */
export const SLOT_W = CARD_W * CARD_GROWTH + GUTTER;
export const SLOT_H = CARD_H * CARD_GROWTH + GUTTER;

/**
 * Rings are ellipses, wider than tall: cards are wider than tall and so are
 * screens, so a flattened orbit fits more of the fleet at card size. A ring
 * of radius r has semi-axes r·RX and r·RY.
 */
export const RX = 1.4;
export const RY = 0.6;

/**
 * The first ring's radius. A spot at angle θ is r·RX·|cos θ| across and
 * r·RY·|sin θ| down from the hub; as with RING_STEP, one of them clears the
 * hub card at every θ, diagonals included, once r reaches this.
 */
export const FIRST_RING = Math.ceil(
  Math.hypot(
    (HUB_W * CARD_GROWTH + SLOT_W) / 2 / RX,
    (HUB_H * CARD_GROWTH + SLOT_H) / 2 / RY,
  ),
);
/**
 * The step in radius from one ring to the next. Two spots at the same angle
 * on neighbouring rings are d·RX·|cos θ| apart across and d·RY·|sin θ| down;
 * they clear when either reaches the slot, which holds at every θ once
 * d ≥ √((SLOT_W/RX)² + (SLOT_H/RY)²).
 */
export const RING_STEP = Math.ceil(
  Math.hypot(SLOT_W / RX, SLOT_H / RY),
);
/** Extra space between one band and the next, so bands read as bands. */
export const BAND_GAP = 120;

export interface OrbitInput {
  readonly name: string;
  readonly status: MemberStatus;
}

export interface OrbitSpot {
  readonly name: string;
  readonly status: MemberStatus;
  /** Relative to the hub's centre at (0, 0). */
  readonly x: number;
  readonly y: number;
  readonly band: number;
}

export interface OrbitRing {
  readonly band: number;
  readonly label: string;
  readonly r: number;
  /** Semi-axes of the ring's ellipse. */
  readonly rx: number;
  readonly ry: number;
  /** Members on this ring. */
  readonly count: number;
}

export interface Orbit {
  readonly spots: OrbitSpot[];
  readonly rings: OrbitRing[];
  /** The outermost ring's radius, 0 with no members. */
  readonly extent: number;
}

interface Point {
  x: number;
  y: number;
}

/** Two spots clear each other when their slots do not overlap. */
function clear(p: Point, q: Point, gap: number): boolean {
  return Math.abs(p.x - q.x) >= SLOT_W + gap ||
    Math.abs(p.y - q.y) >= SLOT_H + gap;
}

const SAMPLES = 2880;

/** Points round an ellipse, clockwise from its top. */
function sampleEllipse(a: number, b: number): Point[] {
  return Array.from({ length: SAMPLES }, (_, i) => {
    const t = -Math.PI / 2 + (2 * Math.PI * i) / SAMPLES;
    return { x: a * Math.cos(t), y: b * Math.sin(t) };
  });
}

/**
 * Walks the ellipse from sample `start`, placing each spot at the first
 * sample that clears the one before it by `gap`, and stops before one would
 * crowd the first. Neighbours side by side sit a slot's width apart, those
 * above and below only a slot's height: as tight as the card's shape allows.
 */
function walk(
  ring: Point[],
  start: number,
  gap: number,
  max: number,
): Point[] {
  const placed: Point[] = [ring[start]];
  let from = start;
  for (let step = 1; step < SAMPLES && placed.length < max; step++) {
    const index = from + step;
    if (index - start >= SAMPLES) break;
    const p = ring[index % SAMPLES];
    if (!clear(p, placed[placed.length - 1], gap)) continue;
    if (!clear(p, placed[0], gap)) break;
    placed.push(p);
    from = index;
    step = 0;
  }
  return placed;
}

/** How many spots fit on a ring of radius `r`. */
export function ringCapacity(r: number): number {
  return walk(sampleEllipse(r * RX, r * RY), 0, 0, Infinity).length;
}

/**
 * `n` spots on the ring of radius `r`, no more than fit: spare room is
 * shared out by widening every gap alike, so a part-filled ring is evenly
 * spread. `shift` turns the start round by that fraction of a spot.
 */
export function ringSpots(r: number, n: number, shift: number): Point[] {
  const ring = sampleEllipse(r * RX, r * RY);
  const start = Math.round((shift / n) * SAMPLES) % SAMPLES;
  // the widest even gap at which all n still fit
  let lo = 0;
  let hi = Math.max(r * RX, r * RY) * 2;
  for (let i = 0; i < 24; i++) {
    const mid = (lo + hi) / 2;
    if (walk(ring, start, mid, n).length >= n) lo = mid;
    else hi = mid;
  }
  return walk(ring, start, lo, n);
}

export function orbitLayout(members: readonly OrbitInput[]): Orbit {
  const spots: OrbitSpot[] = [];
  const rings: OrbitRing[] = [];
  let r = FIRST_RING;
  BANDS.forEach((band, b) => {
    const inBand = members
      .filter((m) => band.status.includes(m.status))
      .sort((x, y) => x.name.localeCompare(y.name));
    if (inBand.length === 0) return;
    if (rings.length > 0) r += RING_STEP + BAND_GAP;
    let placed = 0;
    while (placed < inBand.length) {
      // half a spot round from the top: one member sits below the hub, two
      // either side; rings alternate so neighbouring rings interleave
      const shift = 0.5 + (rings.length % 2) * 0.5;
      // what was placed decides, not what capacity promised: packing depends
      // on where the walk starts, so a shifted start may fit one fewer
      const points = ringSpots(
        r,
        Math.min(ringCapacity(r), inBand.length - placed),
        shift,
      );
      const take = points.length;
      for (let i = 0; i < take; i++) {
        const m = inBand[placed + i];
        spots.push({
          name: m.name,
          status: m.status,
          x: Math.round(points[i].x),
          y: Math.round(points[i].y),
          band: b,
        });
      }
      rings.push({
        band: b,
        label: band.label,
        r,
        rx: r * RX,
        ry: r * RY,
        count: take,
      });
      placed += take;
      if (placed < inBand.length) r += RING_STEP;
    }
  });
  return { spots, rings, extent: rings.length === 0 ? 0 : r };
}

/** The face a member is drawn with at scale `k`. */
export type Face = "orb" | "card";

export function faceAt(k: number): Face {
  return k < ORB_BELOW ? "orb" : "card";
}

/** A card's screen scale at map scale `k`: its own scale, but never below CARD_MIN_SCALE. */
export function cardScreenScale(k: number): number {
  return Math.max(k, CARD_MIN_SCALE);
}

/**
 * Whether a card centred at (x, y) in the world, drawn `grow` times its own
 * size, overlaps the visible world rect.
 */
export function cardVisible(
  spot: { x: number; y: number },
  visible: { x: number; y: number; w: number; h: number },
  grow = 1,
  margin = 80,
): boolean {
  const w = (CARD_W * grow) / 2 + margin;
  const h = (CARD_H * grow) / 2 + margin;
  return spot.x + w >= visible.x && spot.x - w <= visible.x + visible.w &&
    spot.y + h >= visible.y && spot.y - h <= visible.y + visible.h;
}
