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

import { assertEquals } from "jsr:@std/assert@1.0.19";
import {
  placeRect,
  screenPlacement,
  squareCrop,
  stageFit,
  stagePlacements,
} from "./placement.ts";
import { LAYOUT } from "./testing.ts";

Deno.test("on a 1920x1080 canvas the stage rectangles are used as they are", () => {
  const p = stagePlacements(LAYOUT, { width: 1920, height: 1080 });
  assertEquals(p.screenRect, { x: 192, y: 108, width: 1536, height: 864 });
  assertEquals(
    [
      p.ring.positionX,
      p.ring.positionY,
      p.ring.boundsWidth,
      p.ring.boundsHeight,
    ],
    [1476, 636, 420, 420],
  );
  assertEquals(p.ring.boundsType, "OBS_BOUNDS_STRETCH");
  assertEquals(
    [p.backdrop.positionX, p.backdrop.boundsWidth, p.backdrop.boundsHeight],
    [0, 1920, 1080],
  );
});

Deno.test("16:9 canvases scale every rectangle by the same factor", () => {
  for (
    const [width, height, k] of [[2560, 1440, 4 / 3], [3840, 2160, 2], [
      1280,
      720,
      2 / 3,
    ]]
  ) {
    const fit = stageFit(LAYOUT, { width, height });
    assertEquals(fit, { scale: k, offsetX: 0, offsetY: 0 });
    const camera = placeRect(LAYOUT.camera, fit);
    assertEquals(
      camera.width,
      camera.height,
      `${width}x${height} camera is square`,
    );
    assertEquals(camera.x, Math.round(1536 * k));
    const ring = placeRect(LAYOUT.ring, fit);
    assertEquals(ring.x + ring.width <= width, true);
  }
});

Deno.test("a canvas that isn't 16:9 keeps the circle round and centres the stage", () => {
  const fit = stageFit(LAYOUT, { width: 2560, height: 1080 });
  assertEquals(fit, { scale: 1, offsetX: 320, offsetY: 0 });
  const p = stagePlacements(LAYOUT, { width: 2560, height: 1080 });
  assertEquals(p.wrapper.boundsWidth, p.wrapper.boundsHeight);
  assertEquals(p.wrapper.positionX, 1536 + 320);
  assertEquals(p.backdrop.boundsWidth, 2560);
  assertEquals(p.backdrop.boundsType, "OBS_BOUNDS_SCALE_OUTER");
});

Deno.test("the wrapper is cropped to its centred square", () => {
  assertEquals(squareCrop({ width: 1920, height: 1080 }), {
    cropLeft: 420,
    cropRight: 420,
    cropTop: 0,
    cropBottom: 0,
  });
  assertEquals(squareCrop({ width: 1366, height: 768 }), {
    cropLeft: 299,
    cropRight: 299,
    cropTop: 0,
    cropBottom: 0,
  });
  assertEquals(squareCrop({ width: 1080, height: 1921 }), {
    cropLeft: 0,
    cropRight: 0,
    cropTop: 420,
    cropBottom: 421,
  });
  const p = stagePlacements(LAYOUT, { width: 3840, height: 2160 });
  assertEquals([p.wrapper.cropLeft, p.wrapper.cropRight], [840, 840]);
  assertEquals([p.wrapper.boundsWidth, p.wrapper.boundsHeight], [600, 600]);
});

Deno.test("rounding never opens a gap between neighbouring edges", () => {
  const fit = stageFit(LAYOUT, { width: 1366, height: 768 });
  const ring = placeRect(LAYOUT.ring, fit);
  const camera = placeRect(LAYOUT.camera, fit);
  // The camera sits inside the ring at every scale.
  assertEquals(
    camera.x >= ring.x && camera.x + camera.width <= ring.x + ring.width,
    true,
  );
  assertEquals(
    camera.y >= ring.y && camera.y + camera.height <= ring.y + ring.height,
    true,
  );
});

Deno.test("the screen fits inside its rectangle by scale, centred", () => {
  const rect = { x: 192, y: 108, width: 1536, height: 864 };
  // 16:9 fills it.
  assertEquals(screenPlacement(rect, { width: 3840, height: 2160 }), {
    positionX: 192,
    positionY: 108,
    rotation: 0,
    alignment: 5,
    scaleX: 0.4,
    scaleY: 0.4,
    boundsType: "OBS_BOUNDS_NONE",
  });
  // An ultrawide window is letterboxed: full width, centred vertically.
  const wide = screenPlacement(rect, { width: 3440, height: 1440 });
  assertEquals(wide.positionX, 192);
  assertEquals(
    Math.round(wide.positionY),
    Math.round(108 + (864 - 1440 * (1536 / 3440)) / 2),
  );
  // A flipped item keeps its flip and is drawn from its far edge.
  const flipped = screenPlacement(rect, { width: 1920, height: 1080 }, {
    x: true,
    y: false,
  });
  assertEquals([flipped.scaleX, flipped.positionX], [-0.8, 192 + 1536]);
});
