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

/**
 * Stage placement: the brand stage's rectangles (1920x1080 stage pixels)
 * as OBS scene-item transforms on any canvas. One uniform scale and a
 * centring offset keep the webcam circle round on a canvas that isn't
 * 16:9. Shared with #4105.
 *
 * @module
 */

import type { Rect, StageLayout } from "./contract.ts";

export interface Canvas {
  width: number;
  height: number;
}

export interface StageFit {
  scale: number;
  offsetX: number;
  offsetY: number;
}

/** OBS_ALIGN_TOP | OBS_ALIGN_LEFT: positions name the top-left corner. */
export const ALIGN_TOP_LEFT = 5;
/** OBS_ALIGN_CENTER, for content inside its bounds box. */
export const ALIGN_CENTER = 0;

export type BoundsType =
  | "OBS_BOUNDS_STRETCH"
  | "OBS_BOUNDS_SCALE_INNER"
  | "OBS_BOUNDS_SCALE_OUTER";

/** The scene-item transform fields placement sets. */
export interface Placement {
  positionX: number;
  positionY: number;
  rotation: number;
  alignment: number;
  boundsType: BoundsType;
  boundsAlignment: number;
  boundsWidth: number;
  boundsHeight: number;
  cropLeft?: number;
  cropRight?: number;
  cropTop?: number;
  cropBottom?: number;
}

/** The largest uniform scale of the stage that fits, centred. */
export function stageFit(layout: StageLayout, canvas: Canvas): StageFit {
  const scale = Math.min(
    canvas.width / layout.stageWidth,
    canvas.height / layout.stageHeight,
  );
  return {
    scale,
    offsetX: (canvas.width - layout.stageWidth * scale) / 2,
    offsetY: (canvas.height - layout.stageHeight * scale) / 2,
  };
}

/** A stage rectangle in canvas pixels, rounded to whole pixels. */
export function placeRect(rect: Rect, fit: StageFit): Rect {
  const x = Math.round(fit.offsetX + rect.x * fit.scale);
  const y = Math.round(fit.offsetY + rect.y * fit.scale);
  return {
    x,
    y,
    width: Math.round(fit.offsetX + (rect.x + rect.width) * fit.scale) - x,
    height: Math.round(fit.offsetY + (rect.y + rect.height) * fit.scale) - y,
  };
}

function boxed(rect: Rect, boundsType: BoundsType): Placement {
  return {
    positionX: rect.x,
    positionY: rect.y,
    rotation: 0,
    alignment: ALIGN_TOP_LEFT,
    boundsType,
    boundsAlignment: ALIGN_CENTER,
    boundsWidth: rect.width,
    boundsHeight: rect.height,
  };
}

/** The centred square of a canvas-sized source, as crop amounts. */
export function squareCrop(canvas: Canvas): {
  cropLeft: number;
  cropRight: number;
  cropTop: number;
  cropBottom: number;
} {
  const side = Math.min(canvas.width, canvas.height);
  const cropLeft = Math.floor((canvas.width - side) / 2);
  const cropTop = Math.floor((canvas.height - side) / 2);
  return {
    cropLeft,
    cropRight: canvas.width - side - cropLeft,
    cropTop,
    cropBottom: canvas.height - side - cropTop,
  };
}

export interface StagePlacements {
  /** Covers the whole canvas, centred, cropped by the canvas edge. */
  backdrop: Placement;
  /** The screen rectangle; see `screenPlacement` for the item itself. */
  screenRect: Rect;
  /**
   * The webcam wrapper (a canvas-sized nested scene) in the user's scene:
   * cropped to its centred square, then sized to the camera rectangle.
   */
  wrapper: Placement;
  /** The webcam inside the wrapper, filling it. */
  webcam: Placement;
  /** The looping ring, stretched to its square. */
  ring: Placement;
}

export function stagePlacements(
  layout: StageLayout,
  canvas: Canvas,
): StagePlacements {
  const fit = stageFit(layout, canvas);
  const full = { x: 0, y: 0, width: canvas.width, height: canvas.height };
  return {
    backdrop: boxed(full, "OBS_BOUNDS_SCALE_OUTER"),
    screenRect: placeRect(layout.screen, fit),
    wrapper: {
      ...boxed(placeRect(layout.camera, fit), "OBS_BOUNDS_STRETCH"),
      ...squareCrop(canvas),
    },
    webcam: boxed(full, "OBS_BOUNDS_SCALE_OUTER"),
    ring: boxed(placeRect(layout.ring, fit), "OBS_BOUNDS_STRETCH"),
  };
}

/** Scale and position for the user's screen item, with no bounds. */
export interface ScreenPlacement {
  positionX: number;
  positionY: number;
  rotation: number;
  alignment: number;
  scaleX: number;
  scaleY: number;
  boundsType: "OBS_BOUNDS_NONE";
}

/**
 * The user's screen item fitted inside the screen rectangle and centred,
 * by scale alone. Bounds stay as the user had them: OBS won't take back
 * bounds under one pixel, so an item that had none could not be restored
 * exactly. `source` is the item's size after its own crop.
 */
export function screenPlacement(
  rect: Rect,
  source: { width: number; height: number },
  flip: { x: boolean; y: boolean } = { x: false, y: false },
): ScreenPlacement {
  const scale = Math.min(
    rect.width / source.width,
    rect.height / source.height,
  );
  const round = (n: number) => Math.round(n * 1e6) / 1e6;
  const width = source.width * scale;
  const height = source.height * scale;
  // A flipped item is drawn from its other edge.
  const left = rect.x + (rect.width - width) / 2;
  const top = rect.y + (rect.height - height) / 2;
  return {
    positionX: round(flip.x ? left + width : left),
    positionY: round(flip.y ? top + height : top),
    rotation: 0,
    alignment: ALIGN_TOP_LEFT,
    scaleX: round(flip.x ? -scale : scale),
    scaleY: round(flip.y ? -scale : scale),
    boundsType: "OBS_BOUNDS_NONE",
  };
}
