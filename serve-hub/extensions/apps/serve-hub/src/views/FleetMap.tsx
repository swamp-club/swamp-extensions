// The fleet as an orbit you can pan and zoom. The hub sits at the centre and
// each member has a fixed spot in a band by status, so distance from the hub
// says how out of touch it is. Zoom changes only how a member is drawn there:
// a glowing orb far out, the full card close in. d3-zoom
// handles the gestures and React renders the transform it produces.

import {
  type CSSProperties,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { select } from "d3-selection";
import { zoom, type ZoomBehavior, zoomIdentity } from "d3-zoom";
import type { FederationMember } from "@swamp-club/app-sdk";
import { useNow } from "../clock.tsx";
import {
  checkedInSince,
  lastSeenByName,
  liveOf,
  needsAttention,
  splitHub,
} from "../fleet/members.ts";
import { ago, splitVersion, STATUS_COLOR } from "../format.ts";
import {
  ALL_SPOKES_UPTO,
  fitTransform,
  focusTransform,
  inView,
  isShortcut,
  MAX_SCALE,
  MIN_SCALE,
  type Transform,
} from "../map/layout.ts";
import {
  CARD_H,
  CARD_MIN_SCALE,
  CARD_W,
  cardScreenScale,
  cardVisible,
  faceAt,
  HUB_H,
  HUB_W,
  ORB_BELOW,
  orbitLayout,
  RX,
  RY,
} from "../map/orbit.ts";
import { HubCard, Legend, MemberCard } from "./map/Cards.tsx";

/** How long a check-in dot takes to reach the hub. */
const PULSE_MS = 1_400;
/** How long a programmatic move (fit, focus, buttons) glides. */
const GLIDE_MS = 480;
/** Room around the outermost cards. */
const WORLD_PAD = 40;
/** Room kept clear under the floating legend when fitting. */
const LEGEND_CLEARANCE = 44;
/** Orbs carry name labels from this scale up. */
const ORB_LABELS_FROM = 0.16;
/** Ring labels sit on the map from this scale up; below it, a key in the corner. */
const RING_LABELS_FROM = 0.2;
/**
 * The hub never shrinks below this on screen, so it always reads as the hub:
 * zoomed out it holds this size and the orbit opens up round it.
 */
const HUB_MIN_SCALE = 0.55;
/**
 * How far, in screen pixels, the orbit opens round the hub when zoomed out:
 * the inner ring sits outside the hub card's screen footprint, not under it.
 */
const HUB_CLEAR_X = 150;
const HUB_CLEAR_Y = 84;
/** Screen sizes for things drawn in the world but kept a constant size. */
const ORB_PX = 6;
const HALO_PX = 16;

const reducedMotion = () =>
  globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

/**
 * Starts a dot when it appears. An SVG animation's clock starts with the whole
 * drawing, so one added later would already be over.
 */
const beginNow = (el: SVGAnimateMotionElement | null) => el?.beginElement();

const ease = (p: number) => 1 - Math.pow(1 - p, 3);

/** Whether an event started inside an overlay that must not pan the map. */
const fromPanel = (e: Event) =>
  e.target instanceof Element && e.target.closest("[data-no-pan]") !== null;

function ZoomButton(
  { label, onClick, children }: {
    label: string;
    onClick: () => void;
    children: React.ReactNode;
  },
) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="flex h-8 min-w-8 items-center justify-center px-2 text-sm text-muted-foreground transition-colors hover:bg-[color:var(--swamp-surface-hover)] hover:text-foreground"
    >
      {children}
    </button>
  );
}

/**
 * A slim pill over the map's corner: how the fleet splits across the rings,
 * and how many members need attention. Collapsed by default so it hides
 * almost nothing; opened, it lists them worst first, each one click from its
 * card.
 */
function FleetPanel(
  { members, hubVersion, rings, selected, onPick }: {
    members: FederationMember[];
    hubVersion: string | null;
    rings: { label: string; count: number; color: string }[];
    selected: string | null;
    onPick: (name: string) => void;
  },
) {
  const [open, setOpen] = useState(false);
  const flagged = members.filter((m) => needsAttention(m, hubVersion));
  const behind = (m: FederationMember) =>
    hubVersion !== null && m.fingerprint.swampVersion !== hubVersion;
  // the order the attention matters in: offline, stale, then behind
  const rank = (m: FederationMember) =>
    m.status === "offline" || m.status === "removed"
      ? 0
      : m.status === "stale"
      ? 1
      : 2;
  const ordered = [...flagged].sort((a, b) =>
    rank(a) - rank(b) || a.name.localeCompare(b.name)
  );
  const reason = (m: FederationMember) =>
    m.status === "online"
      ? "not on the hub's version"
      : behind(m)
      ? `${m.status} · other version`
      : m.status;
  const worst = ordered[0];
  return (
    <div
      // its list scrolls and its rows click; none of that pans the map
      data-no-pan
      className="sh-overlay absolute bottom-3 left-3 z-10 flex max-h-[min(60%,420px)] max-w-[calc(100%-1.5rem)] flex-col overflow-hidden rounded-xl"
    >
      {open && ordered.length > 0 && (
        <ul className="sh-strip flex w-72 flex-col overflow-y-auto border-b border-border py-1">
          {ordered.map((m) => (
            <li key={m.name}>
              <button
                type="button"
                onClick={() => onPick(m.name)}
                aria-pressed={m.name === selected}
                className="flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs hover:bg-[color:var(--swamp-surface-hover)] aria-pressed:bg-[color:var(--swamp-surface-hover)]"
              >
                <i
                  aria-hidden
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{
                    background: STATUS_COLOR[m.status],
                    boxShadow: behind(m)
                      ? "0 0 0 2px var(--swamp-warning)"
                      : undefined,
                  }}
                />
                <span className="truncate font-medium">{m.name}</span>
                <span className="ml-auto shrink-0 text-[11px] text-muted-foreground">
                  {reason(m)}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="flex items-center gap-3 py-1.5 pr-1.5 pl-3">
        {rings.map((r) => (
          <span
            key={r.label}
            className="inline-flex items-center gap-1.5 text-[11px] whitespace-nowrap text-muted-foreground"
            title={`${r.label} ring`}
          >
            <i
              aria-hidden
              className="h-2 w-2 rounded-full"
              style={{ background: r.color }}
            />
            <span className="font-semibold text-foreground tabular-nums">
              {r.count}
            </span>
            {r.label}
          </span>
        ))}
        <span aria-hidden className="h-4 w-px bg-border" />
        {flagged.length === 0
          ? (
            <span className="inline-flex items-center gap-1.5 pr-1.5 text-[11px] whitespace-nowrap text-muted-foreground">
              <i aria-hidden className="sh-live" />
              all healthy
            </span>
          )
          : (
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-medium whitespace-nowrap hover:bg-[color:var(--swamp-surface-hover)]"
            >
              <i
                aria-hidden
                className="h-2 w-2 rounded-full"
                style={{ background: STATUS_COLOR[worst.status] }}
              />
              {flagged.length} {flagged.length === 1 ? "needs" : "need"}{" "}
              attention
              <span aria-hidden className="text-muted-foreground">
                {open ? "▾" : "▴"}
              </span>
            </button>
          )}
      </div>
    </div>
  );
}

export function FleetMap(
  { members, hubVersion, selected, onSelect }: {
    members: FederationMember[];
    hubVersion: string | null;
    selected: string | null;
    onSelect: (name: string) => void;
  },
) {
  const now = useNow();
  const split = splitHub(members);
  const byName = useMemo(
    () => new Map(split.members.map((m) => [m.name, m])),
    // split is derived from members
    [members],
  );
  const count = split.members.length;

  // -- the world: fixed spots, sized tightly round them ----------------------
  const layoutKey = split.members.map((m) => `${m.name}:${m.status}`).sort()
    .join("|");
  const orbit = useMemo(
    () =>
      orbitLayout(split.members.map((m) => ({
        name: m.name,
        status: m.status,
      }))),
    // the layout depends only on names and statuses
    [layoutKey],
  );
  const half = useMemo(() => {
    let w = HUB_W / 2;
    let h = HUB_H / 2;
    for (const s of orbit.spots) {
      w = Math.max(w, Math.abs(s.x) + CARD_W / 2);
      h = Math.max(h, Math.abs(s.y) + CARD_H / 2);
    }
    // rings and their labels reach a little past the cards
    const ringW = orbit.extent > 0 ? orbit.extent * RX + 24 : 0;
    const ringH = orbit.extent > 0 ? orbit.extent * RY + 40 : 0;
    return {
      w: Math.max(w, ringW) + WORLD_PAD,
      h: Math.max(h, ringH) + WORLD_PAD,
    };
  }, [orbit]);
  const world = { w: half.w * 2, h: half.h * 2 };
  const cx = half.w;
  const cy = half.h;
  const hubBox = {
    x: cx - HUB_W / 2,
    y: cy - HUB_H / 2,
    w: HUB_W,
    h: HUB_H,
  };
  const cardBox = (s: { x: number; y: number }) => ({
    x: cx + s.x - CARD_W / 2,
    y: cy + s.y - CARD_H / 2,
    w: CARD_W,
    h: CARD_H,
  });
  const spotOf = useMemo(
    () => new Map(orbit.spots.map((s) => [s.name, s])),
    [orbit],
  );

  // -- the viewport and its zoom behaviour -----------------------------------
  const viewport = useRef<HTMLDivElement | null>(null);
  const behavior = useRef<ZoomBehavior<HTMLDivElement, unknown> | null>(null);
  const userMoved = useRef(false);
  const glide = useRef<number | null>(null);
  // the viewer's own gesture always wins over a move in progress
  const stopGlide = () => {
    if (glide.current !== null) cancelAnimationFrame(glide.current);
    glide.current = null;
  };
  const [t, setT] = useState<Transform>({ k: 1, x: 0, y: 0 });
  const tRef = useRef(t);
  tRef.current = t;
  const [view, setView] = useState({ w: 0, h: 0 });
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const el = viewport.current;
    if (el === null) return;
    const z = zoom<HTMLDivElement, unknown>()
      .scaleExtent([MIN_SCALE, MAX_SCALE])
      // a hand moves a little as it clicks
      .clickDistance(4)
      // a plain wheel pans (below); pinch and ⌘/Ctrl-wheel zoom
      .filter((e: Event) => {
        if (fromPanel(e)) return false;
        if (e.type === "wheel") {
          const w = e as WheelEvent;
          return w.ctrlKey || w.metaKey;
        }
        return !(e as MouseEvent).button;
      })
      .on("zoom", (e) => {
        if (e.sourceEvent) {
          userMoved.current = true;
          stopGlide();
        }
        const { k, x, y } = e.transform;
        setT({ k, x, y });
      });
    behavior.current = z;
    const sel = select(el);
    // double-click opens and closes a member's panel, so it does not zoom
    sel.call(z).on("dblclick.zoom", null);
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey || fromPanel(e)) return;
      e.preventDefault();
      userMoved.current = true;
      stopGlide();
      z.translateBy(
        sel,
        -e.deltaX / tRef.current.k,
        -e.deltaY / tRef.current.k,
      );
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    const observer = new ResizeObserver(() =>
      setView({ w: el.clientWidth, h: el.clientHeight })
    );
    observer.observe(el);
    setView({ w: el.clientWidth, h: el.clientHeight });
    return () => {
      observer.disconnect();
      el.removeEventListener("wheel", onWheel);
      sel.on(".zoom", null);
    };
  }, []);

  const apply = useCallback((v: Transform) => {
    const el = viewport.current;
    const z = behavior.current;
    if (el === null || z === null) return;
    z.transform(select(el), zoomIdentity.translate(v.x, v.y).scale(v.k));
  }, []);

  /** Moves to a transform, gliding unless motion is reduced. */
  const moveTo = useCallback((target: Transform) => {
    if (glide.current !== null) cancelAnimationFrame(glide.current);
    if (reducedMotion()) return apply(target);
    const from = tRef.current;
    const start = performance.now();
    // scale glides in log space, so a big zoom does not rush its far end
    const lk0 = Math.log(from.k);
    const lk1 = Math.log(target.k);
    const step = (time: number) => {
      const p = ease(Math.min(1, (time - start) / GLIDE_MS));
      apply({
        k: Math.exp(lk0 + (lk1 - lk0) * p),
        x: from.x + (target.x - from.x) * p,
        y: from.y + (target.y - from.y) * p,
      });
      glide.current = p < 1 ? requestAnimationFrame(step) : null;
    };
    glide.current = requestAnimationFrame(step);
  }, [apply]);
  useEffect(() => () => {
    if (glide.current !== null) cancelAnimationFrame(glide.current);
  }, []);

  // a new ring grows the world round the hub: a viewer who has moved, or has a
  // member open, must not see the map jump, so the hub keeps its place
  const extent = useRef(half);
  useLayoutEffect(() => {
    const before = extent.current;
    extent.current = half;
    const dw = half.w - before.w;
    const dh = half.h - before.h;
    if ((dw === 0 && dh === 0) || (!userMoved.current && selected === null)) {
      return;
    }
    stopGlide();
    const { k, x, y } = tRef.current;
    apply({ k, x: x - dw * k, y: y - dh * k });
  }, [half.w, half.h]);

  const fitted = useCallback((): Transform => {
    // zoomed out, the orbit opens round the hub by a fixed screen distance,
    // so fit the world into the view less that opening
    let f = fitTransform(
      world,
      { w: view.w, h: view.h - LEGEND_CLEARANCE },
      16,
    );
    if (faceAt(f.k) === "orb") {
      f = fitTransform(
        world,
        {
          // on a narrow screen the opening may not eat the whole view
          w: Math.max(view.w / 3, view.w - 2 * HUB_CLEAR_X),
          h: Math.max(
            view.h / 3,
            view.h - LEGEND_CLEARANCE - 2 * HUB_CLEAR_Y,
          ),
        },
        16,
      );
    }
    // centre in the space under the legend
    return {
      k: f.k,
      x: (view.w - world.w * f.k) / 2,
      y: LEGEND_CLEARANCE + (view.h - LEGEND_CLEARANCE - world.h * f.k) / 2,
    };
  }, [world.w, world.h, view]);

  const fit = useCallback(() => {
    userMoved.current = false;
    moveTo(fitted());
  }, [moveTo, fitted]);

  const toHub = useCallback(() => {
    userMoved.current = true;
    moveTo(focusTransform(hubBox, view, 1));
  }, [moveTo, view, hubBox.x, hubBox.y]);

  /** Zooms to scale `k` about the viewport's centre. */
  const zoomTo = (target: number) => {
    const k = Math.min(MAX_SCALE, Math.max(MIN_SCALE, target));
    const mx = view.w / 2;
    const my = view.h / 2;
    userMoved.current = true;
    moveTo({
      k,
      x: mx - (mx - t.x) * (k / t.k),
      y: my - (my - t.y) * (k / t.k),
    });
  };

  // H snaps back to the hub, F fits the fleet; never while typing
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (isShortcut(e, target, "h")) {
        e.preventDefault();
        toHub();
      } else if (isShortcut(e, target, "f")) {
        e.preventDefault();
        fit();
      }
    };
    globalThis.addEventListener("keydown", onKey);
    return () => globalThis.removeEventListener("keydown", onKey);
  }, [toHub, fit]);

  // the opening view: the whole fleet; but a small fleet opens on the hub at
  // card level, so its members read as cards straight away
  const opening = useCallback((): Transform => {
    const f = fitted();
    if (count > ALL_SPOKES_UPTO || faceAt(f.k) === "card") return f;
    return focusTransform(hubBox, view, ORB_BELOW + 0.05);
  }, [fitted, count, view, hubBox.x, hubBox.y]);

  // open on first show, when the fleet's shape changes, or the viewport does,
  // until the viewer moves the map themselves or a member is in focus
  const fitKey = `${world.w}|${world.h}|${view.w}|${view.h}`;
  useEffect(() => {
    if (view.w === 0 || userMoved.current) return;
    // a link to a member that is gone still opens on the fleet
    if (
      selected !== null &&
      (spotOf.has(selected) || selected === split.hub?.name)
    ) return;
    if (glide.current !== null) cancelAnimationFrame(glide.current);
    apply(opening());
    // world and view are read through fitKey
  }, [fitKey]);

  // bring a selected member into view, at card level, if it is not already;
  // re-run when the viewport resizes, since opening the panel narrows it
  useEffect(() => {
    if (selected === null || view.w === 0) return;
    const spot = spotOf.get(selected);
    const vp = viewport.current;
    // the hub has no spot in the orbit: selecting it focuses the hub card
    const isHub = !spot && selected === split.hub?.name;
    if ((!spot && !isHub) || vp === null) return;
    const live = { w: vp.clientWidth, h: vp.clientHeight };
    const box = spot ? cardBox(spot) : hubBox;
    const cur = tRef.current;
    if (faceAt(cur.k) === "card" && inView(box, live, cur)) return;
    // keep a card-level zoom the viewer chose; otherwise the level where
    // cards first read at full size, with their neighbours in view
    const k = userMoved.current && faceAt(cur.k) === "card"
      ? cur.k
      : ORB_BELOW + 0.15;
    moveTo(focusTransform(box, live, k));
    // not on layout changes: another member going stale must not pull the map
    // back from wherever the viewer has panned to
  }, [selected, moveTo, view.w, view.h]);

  // -- check-in pulses -------------------------------------------------------
  const [pulses, setPulses] = useState<{ name: string; id: number }[]>([]);
  const seenBefore = useRef<Map<string, string | null> | null>(null);
  const pulseId = useRef(0);
  const pulseTimers = useRef(new Set<ReturnType<typeof setTimeout>>());
  useEffect(() => () => {
    for (const timer of pulseTimers.current) clearTimeout(timer);
  }, []);
  // a member whose check-in moved forward since the last poll sends a dot in
  // to the hub; a first load sends none
  useEffect(() => {
    const before = seenBefore.current;
    seenBefore.current = lastSeenByName(split.members);
    if (before === null || reducedMotion()) return;
    const fresh = checkedInSince(before, split.members).map((name) => ({
      name,
      id: ++pulseId.current,
    }));
    if (fresh.length === 0) return;
    setPulses((p) => [...p, ...fresh]);
    const ids = new Set(fresh.map((f) => f.id));
    // not cleared by the next poll, only on unmount, so no dot is left behind
    const timer = setTimeout(() => {
      pulseTimers.current.delete(timer);
      setPulses((p) => p.filter((x) => !ids.has(x.id)));
    }, PULSE_MS + 200);
    pulseTimers.current.add(timer);
    // split is derived from members
  }, [members]);

  // -- drawing -----------------------------------------------------------------
  const k = t.k;
  const face = faceAt(k);
  // one level of detail at a time: orbs, or cards, never both (a cross-fade
  // showed faded labels and dots through half-transparent cards)
  const orbAlpha = face === "orb" ? 1 : 0;
  const px = (n: number) => n / k; // a constant screen size, in world units
  // zoomed out, push every spot outward along its ring by a fixed screen
  // distance so the orbit clears the hub; the push eases off with the orbs
  const open = orbAlpha;
  const placed = (s: { x: number; y: number }) => {
    const r = Math.hypot(s.x / RX, s.y / RY) || 1;
    return {
      x: cx + s.x + (s.x / (r * RX)) * px(HUB_CLEAR_X) * open,
      y: cy + s.y + (s.y / (r * RY)) * px(HUB_CLEAR_Y) * open,
    };
  };
  const ringRx = (rx: number) => rx + px(HUB_CLEAR_X) * open;
  const ringRy = (ry: number) => ry + px(HUB_CLEAR_Y) * open;
  // the hub holds a readable size: compact far out, a full card closer in
  const hubScale =
    Math.max(k, face === "orb" ? HUB_MIN_SCALE : CARD_MIN_SCALE) /
    k;
  // a card never shows smaller than CARD_MIN_SCALE on screen
  const cardScale = cardScreenScale(k) / k;
  const visible = {
    x: -t.x / k,
    y: -t.y / k,
    w: view.w / k,
    h: view.h / k,
  };
  const online = split.members.filter((m) => m.status === "online").length;
  const hubOffScreen = view.w > 0 && !inView(hubBox, view, t, 0);
  const tip = hovered !== null && orbAlpha > 0.5 ? spotOf.get(hovered) : null;
  const tipMember = tip ? byName.get(tip.name) : undefined;
  const bandFirst = orbit.rings.filter((r, i, all) =>
    i === 0 || all[i - 1].band !== r.band
  );
  const bandCount = (band: number) =>
    orbit.rings.filter((r) => r.band === band).reduce((n, r) => n + r.count, 0);

  return (
    <div className="flex flex-col gap-3">
      <div
        ref={viewport}
        className="sh-canvas sh-viewport relative h-[clamp(420px,calc(100vh-190px),1400px)] w-full touch-none overflow-hidden rounded-xl border border-border select-none"
        style={{
          // the dot grid moves and scales with the map
          backgroundSize: `${22 * k}px ${22 * k}px`,
          backgroundPosition: `${t.x}px ${t.y}px`,
        }}
      >
        <div
          className="absolute top-0 left-0"
          style={{
            width: world.w,
            height: world.h,
            transform: `translate(${t.x}px, ${t.y}px) scale(${k})`,
            transformOrigin: "0 0",
          }}
        >
          {/* rings, spokes, pulses and orbs */}
          <svg
            className="absolute top-0 left-0 overflow-visible"
            width={world.w}
            height={world.h}
          >
            <defs>
              {(["online", "stale", "offline", "removed"] as const).map((
                st,
              ) => (
                <radialGradient key={st} id={`sh-halo-${st}`}>
                  <stop
                    offset="0%"
                    style={{ stopColor: STATUS_COLOR[st], stopOpacity: 0.55 }}
                  />
                  <stop
                    offset="100%"
                    style={{ stopColor: STATUS_COLOR[st], stopOpacity: 0 }}
                  />
                </radialGradient>
              ))}
              <radialGradient id="sh-halo-hub">
                <stop
                  offset="0%"
                  style={{ stopColor: "var(--swamp-accent)", stopOpacity: 0.5 }}
                />
                <stop
                  offset="100%"
                  style={{ stopColor: "var(--swamp-accent)", stopOpacity: 0 }}
                />
              </radialGradient>
            </defs>

            {/* the bands: faint rings, each band labelled at its top */}
            <g className="pointer-events-none">
              {orbit.rings.map((ring, i) => (
                <ellipse
                  key={i}
                  cx={cx}
                  cy={cy}
                  rx={ringRx(ring.rx)}
                  ry={ringRy(ring.ry)}
                  fill="none"
                  stroke={ring.band === 0
                    ? "var(--swamp-border-strong)"
                    : STATUS_COLOR[ring.band === 1 ? "stale" : "offline"]}
                  strokeOpacity={ring.band === 0 ? 0.35 : 0.4}
                  strokeWidth={px(1)}
                  strokeDasharray={`${px(2)} ${px(6)}`}
                />
              ))}
              {/* ring labels only among orbs: at card level the cards say it */}
              {face === "orb" && k >= RING_LABELS_FROM &&
                bandFirst.map((ring) => (
                  <text
                    key={ring.band}
                    x={cx}
                    y={cy - ringRy(ring.ry) - px(10)}
                    textAnchor="middle"
                    className="sh-ring-label"
                    style={{
                      fontSize: px(10.5),
                      fill: ring.band === 0
                        ? "var(--swamp-text-3)"
                        : STATUS_COLOR[ring.band === 1 ? "stale" : "offline"],
                    }}
                  >
                    {ring.label} · {bandCount(ring.band)}
                  </text>
                ))}
            </g>

            {
              /* spokes: far out, every one, faint, a starburst from the hub;
                closer in, every member on screen at full strength */
            }
            <g className="pointer-events-none">
              {orbit.spots.map((s) => {
                const active = s.name === selected || s.name === hovered;
                const isOnline = s.status === "online";
                const at = placed(s);
                const onScreen = face === "card" &&
                  cardVisible(at, visible, cardScale);
                if (face === "card" && !onScreen && !active) return null;
                const faint = face === "orb" && !active;
                return (
                  <line
                    key={s.name}
                    x1={cx}
                    y1={cy}
                    x2={at.x}
                    y2={at.y}
                    stroke={isOnline
                      ? "var(--swamp-accent)"
                      : STATUS_COLOR[s.status]}
                    strokeWidth={px(active ? 2.5 : faint ? 1 : 1.5)}
                    strokeDasharray={isOnline ? undefined : `${px(4)} ${px(6)}`}
                    opacity={active
                      ? 0.9
                      : faint
                      ? (count > ALL_SPOKES_UPTO ? 0.12 : 0.35)
                      : 0.45}
                  />
                );
              })}
            </g>

            {/* check-ins on their way in */}
            {pulses.map((p) => {
              const s = spotOf.get(p.name);
              if (!s) return null;
              const at = placed(s);
              return (
                <circle
                  key={p.id}
                  r={px(4)}
                  fill={STATUS_COLOR.online}
                  className="sh-pulse pointer-events-none"
                >
                  <animateMotion
                    dur={`${PULSE_MS}ms`}
                    path={`M ${at.x} ${at.y} L ${cx} ${cy}`}
                    ref={beginNow}
                    begin="indefinite"
                    calcMode="spline"
                    keyTimes="0;1"
                    keySplines="0.4 0 0.2 1"
                    fill="freeze"
                  />
                </circle>
              );
            })}

            {/* orbs: far out, each member is a glowing dot */}
            {orbAlpha > 0 && (
              <g style={{ opacity: orbAlpha }}>
                {/* a glow behind the hub card, so the centre of the orbit is lit */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={px(HUB_CLEAR_X * 1.3)}
                  fill="url(#sh-halo-hub)"
                  className="sh-orb-halo pointer-events-none"
                />
                {orbit.spots.map((s, i) => {
                  const m = byName.get(s.name);
                  const behind = m !== undefined && hubVersion !== null &&
                    m.fingerprint.swampVersion !== hubVersion;
                  const { x, y } = placed(s);
                  const isSel = s.name === selected;
                  const isHover = s.name === hovered;
                  return (
                    <g
                      key={s.name}
                      className="sh-orb"
                      role="button"
                      tabIndex={0}
                      aria-label={`${s.name}, ${s.status}`}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          onSelect(s.name);
                        }
                      }}
                      onMouseEnter={() => setHovered(s.name)}
                      onMouseLeave={() => setHovered(null)}
                      onClick={() => onSelect(s.name)}
                    >
                      <circle
                        cx={x}
                        cy={y}
                        r={px(HALO_PX * (isHover ? 1.4 : 1))}
                        fill={`url(#sh-halo-${s.status})`}
                        className={s.status === "online" ? "sh-orb-halo" : ""}
                        style={{ animationDelay: `${(i * 0.37) % 3.2}s` }}
                      />
                      {behind && (
                        <circle
                          cx={x}
                          cy={y}
                          r={px(ORB_PX + 3.5)}
                          fill="none"
                          stroke="var(--swamp-warning)"
                          strokeWidth={px(1.5)}
                        />
                      )}
                      <circle
                        cx={x}
                        cy={y}
                        r={px(ORB_PX * (isHover ? 1.3 : 1))}
                        fill={STATUS_COLOR[s.status]}
                      />
                      <circle
                        cx={x - px(1.8)}
                        cy={y - px(2)}
                        r={px(2)}
                        fill="white"
                        opacity={0.4}
                      />
                      {isSel && (
                        <circle
                          cx={x}
                          cy={y}
                          r={px(ORB_PX + 7)}
                          fill="none"
                          stroke="var(--swamp-accent)"
                          strokeWidth={px(2)}
                        />
                      )}
                      {/* a generous invisible target, so small orbs are easy to hit */}
                      <circle
                        cx={x}
                        cy={y}
                        r={px(14)}
                        fill="transparent"
                        className="cursor-pointer"
                      />
                      {k >= ORB_LABELS_FROM && (
                        <text
                          x={x}
                          y={y + px(20)}
                          textAnchor="middle"
                          className="sh-orb-label"
                          style={{ fontSize: px(10) }}
                        >
                          {s.name}
                        </text>
                      )}
                    </g>
                  );
                })}
              </g>
            )}
          </svg>

          {/* closer in, the same spots carry full cards */}
          {orbAlpha < 1 && (
            <div
              className="absolute top-0 left-0"
              style={{ width: world.w, height: world.h }}
            >
              {orbit.spots.map((s) => {
                const m = byName.get(s.name);
                if (!m) return null;
                const pos = { x: cx + s.x, y: cy + s.y };
                if (!cardVisible(pos, visible, cardScale)) return null;
                return (
                  <div
                    key={s.name}
                    className="sh-face absolute"
                    style={{
                      left: pos.x,
                      top: pos.y,
                      transform: `translate(-50%, -50%) scale(${cardScale})`,
                    } as CSSProperties}
                  >
                    <MemberCard
                      member={m}
                      hubVersion={hubVersion}
                      selected={s.name === selected}
                      onSelect={onSelect}
                      onHover={setHovered}
                    />
                  </div>
                );
              })}
            </div>
          )}

          {
            /* the hub: always on top, never fading, never smaller than
              HUB_MIN_SCALE on screen */
          }
          <div
            className="absolute z-[1]"
            style={{
              left: cx,
              top: cy,
              transform: `translate(-50%, -50%) scale(${hubScale})`,
            }}
          >
            <HubCard
              hub={split.hub}
              hubVersion={hubVersion}
              count={count}
              online={online}
              compact={face === "orb"}
            />
          </div>
        </div>

        {/* overlays, outside the transformed world */}
        {tip && tipMember && (
          <div
            className="sh-overlay pointer-events-none absolute z-10 flex -translate-x-1/2 flex-col gap-0.5 rounded-lg px-3 py-2 text-xs"
            style={{
              left: placed(tip).x * k + t.x,
              top: placed(tip).y * k + t.y + 18,
            }}
          >
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <i
                aria-hidden
                className="h-1.5 w-1.5 rounded-full"
                style={{ background: STATUS_COLOR[tipMember.status] }}
              />
              {tipMember.name}
            </span>
            <span className="font-mono text-[11px] text-muted-foreground">
              {splitVersion(tipMember.fingerprint.swampVersion).build}
            </span>
            <span className="text-muted-foreground">
              {tipMember.status === "online" ? "checked in " : "last seen "}
              {ago(liveOf(tipMember)?.lastSeenAt ?? null, now)}
            </span>
          </div>
        )}
        <div className="sh-overlay pointer-events-none absolute top-3 left-3 rounded-lg px-3 py-2">
          <Legend />
        </div>
        {count > 0 && (
          <FleetPanel
            members={split.members}
            hubVersion={hubVersion}
            rings={bandFirst.map((ring) => ({
              label: ring.label,
              count: bandCount(ring.band),
              color: ring.band === 0
                ? STATUS_COLOR.online
                : STATUS_COLOR[ring.band === 1 ? "stale" : "offline"],
            }))}
            selected={selected}
            onPick={onSelect}
          />
        )}
        {hubOffScreen && (
          <button
            type="button"
            data-no-pan
            onClick={toHub}
            className="sh-overlay sh-hub-pill absolute top-3 right-3 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium"
          >
            <i aria-hidden className="sh-live" />
            Back to hub
            <kbd className="rounded border border-border px-1 font-mono text-[10px] text-muted-foreground">
              H
            </kbd>
          </button>
        )}
        <div
          data-no-pan
          className="absolute right-3 bottom-3 flex items-center gap-2"
        >
          <span className="sh-overlay hidden rounded-md px-2 py-1 text-[11px] text-muted-foreground lg:inline">
            drag or scroll to pan · pinch or ⌘ scroll to zoom · H hub · F fit
          </span>
          <div className="sh-overlay flex items-center divide-x divide-border overflow-hidden rounded-lg">
            <ZoomButton label="Zoom out" onClick={() => zoomTo(k / 1.4)}>
              −
            </ZoomButton>
            <ZoomButton label="Reset to 100%" onClick={() => zoomTo(1)}>
              <span className="w-10 text-center text-xs tabular-nums">
                {Math.round(k * 100)}%
              </span>
            </ZoomButton>
            <ZoomButton label="Zoom in" onClick={() => zoomTo(k * 1.4)}>
              +
            </ZoomButton>
            <ZoomButton label="Back to the hub (H)" onClick={toHub}>
              <span className="inline-flex items-center gap-1.5 text-xs">
                <i aria-hidden className="sh-live" />
                Hub
              </span>
            </ZoomButton>
            <ZoomButton label="Fit the whole fleet (F)" onClick={fit}>
              <span className="text-xs">Fit</span>
            </ZoomButton>
          </div>
        </div>
      </div>
    </div>
  );
}
