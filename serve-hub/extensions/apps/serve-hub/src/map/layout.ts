// Pure layout maths for the pan-and-zoom fleet map.

/** Up to this many members, every spoke to the hub is drawn. */
export const ALL_SPOKES_UPTO = 12;

export const MIN_SCALE = 0.05;
export const MAX_SCALE = 2;

export interface Transform {
  readonly k: number;
  readonly x: number;
  readonly y: number;
}

export function clampScale(k: number): number {
  return Math.min(MAX_SCALE, Math.max(MIN_SCALE, k));
}

/**
 * The transform that shows the whole world in the viewport: 100% when it
 * fits, smaller when not, never larger, centred, with `pad` around it.
 */
export function fitTransform(
  world: { w: number; h: number },
  view: { w: number; h: number },
  pad = 32,
): Transform {
  if (world.w <= 0 || world.h <= 0 || view.w <= 0 || view.h <= 0) {
    return { k: 1, x: 0, y: 0 };
  }
  const k = clampScale(
    Math.min(1, (view.w - pad * 2) / world.w, (view.h - pad * 2) / world.h),
  );
  return {
    k,
    x: (view.w - world.w * k) / 2,
    // top-aligned: when height limits k this is where centring puts it, and
    // a short world reads better at the top than floating mid-way
    y: pad,
  };
}

/** The transform that centres a box of the world in the view at scale `k`. */
export function focusTransform(
  box: { x: number; y: number; w: number; h: number },
  view: { w: number; h: number },
  k: number,
): Transform {
  return {
    k,
    x: view.w / 2 - (box.x + box.w / 2) * k,
    y: view.h / 2 - (box.y + box.h / 2) * k,
  };
}

/** Whether a box of the world is wholly inside the view under `t`. */
export function inView(
  box: { x: number; y: number; w: number; h: number },
  view: { w: number; h: number },
  t: Transform,
  margin = 16,
): boolean {
  const left = box.x * t.k + t.x;
  const top = box.y * t.k + t.y;
  return left >= margin && top >= margin &&
    left + box.w * t.k <= view.w - margin &&
    top + box.h * t.k <= view.h - margin;
}

/** Whether a key event is the map's shortcut `key`, not typing in a field. */
export function isShortcut(
  e: { key: string; metaKey: boolean; ctrlKey: boolean; altKey: boolean },
  target: { tagName?: string; isContentEditable?: boolean } | null,
  key: string,
): boolean {
  if (e.metaKey || e.ctrlKey || e.altKey) return false;
  if (e.key.toLowerCase() !== key) return false;
  const tag = target?.tagName?.toUpperCase();
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return false;
  return target?.isContentEditable !== true;
}
