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
import { compareExports } from "./compare_export.ts";

// The shape of an OBS 30 scene collection export, cut down.
function exported(
  overrides: {
    idCounter?: number;
    name?: string;
    screenX?: number;
    extra?: boolean;
  } = {},
) {
  const sources = [
    {
      name: "Product Demo",
      id: "scene",
      uuid: "a1",
      settings: {
        id_counter: overrides.idCounter ?? 4,
        items: [
          {
            name: "Screen",
            id: 2,
            pos: { x: overrides.screenX ?? 0, y: 0 },
            visible: true,
          },
          { name: "Webcam", id: 3, pos: { x: 1500, y: 800 }, visible: true },
        ],
      },
      hotkeys: { "libobs.show_scene_item.2": [] },
    },
    {
      name: "Screen",
      id: "pipewire-screen-capture-source",
      uuid: "b2",
      settings: {},
    },
    { name: "Webcam", id: "v4l2_input", uuid: "c3", settings: {}, filters: [] },
  ];
  if (overrides.extra) {
    sources.push({
      name: "swamp-video: ring",
      id: "ffmpeg_source",
      uuid: "d4",
      settings: {},
    });
  }
  return {
    name: overrides.name ?? "Product Demo copy",
    current_scene: "Product Demo",
    sources,
  };
}

Deno.test("an export matches itself after OBS bumps its counters", () => {
  assertEquals(
    compareExports(exported(), exported({ idCounter: 11, name: "renamed" })),
    [],
  );
});

Deno.test("source order in the file doesn't matter", () => {
  const after = exported();
  after.sources.reverse();
  assertEquals(compareExports(exported(), after), []);
});

Deno.test("a moved item and a leftover source are reported by path", () => {
  assertEquals(
    compareExports(exported(), exported({ screenX: 192, extra: true })),
    [
      '$.sources["Product Demo"].settings.items[0].pos.x: 0 before, 192 after',
      '$.sources["swamp-video: ring"]: only after',
    ],
  );
});

Deno.test("a source named __proto__ is compared like any other", () => {
  const before = {
    sources: [{
      name: "__proto__",
      id: "image_source",
      settings: { file: "a.png" },
    }],
  };
  const after = {
    sources: [{
      name: "__proto__",
      id: "image_source",
      settings: { file: "b.png" },
    }],
  };
  assertEquals(compareExports(before, after), [
    '$.sources.__proto__.settings.file: "a.png" before, "b.png" after',
  ]);
});
