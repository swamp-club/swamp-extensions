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
  assertNotEquals,
  assertRejects,
  assertStringIncludes,
} from "jsr:@std/assert@1.0.19";
import { isAbsolutePath, model, sceneKey } from "./obs.ts";
import { BACKDROP, MASK, RING, wrapperName } from "./_lib/stage_plan.ts";
import type { FakeObs } from "./_lib/fake_obs.ts";
import {
  FakeSwamp,
  OTHER,
  PASSWORD,
  presenterObs,
  SCENE,
  SCREEN,
  stageOnDisk,
  WEBCAM,
} from "./_lib/testing.ts";

const add = model.methods["add-stage"];
const remove = model.methods["remove-stage"];

interface Rig {
  obs: FakeObs;
  swamp: FakeSwamp;
  add: (extra?: Record<string, unknown>) => Promise<unknown>;
  remove: (extra?: Record<string, unknown>) => Promise<unknown>;
  done: () => Promise<void>;
}

async function rig(obs = presenterObs()): Promise<Rig> {
  const swamp = new FakeSwamp();
  const { stage, dir } = await stageOnDisk();
  swamp.put("video-brand", "stage", "stage", { ...stage });
  const ctx = () => swamp.context("obs", obs.globalArgs());
  return {
    obs,
    swamp,
    add: (extra = {}) =>
      add.execute(
        add.arguments.parse({
          sceneName: SCENE,
          screenSource: SCREEN,
          webcamSource: WEBCAM,
          ...extra,
        }),
        ctx(),
      ),
    remove: (extra = {}) =>
      remove.execute(
        remove.arguments.parse({ sceneName: SCENE, ...extra }),
        ctx(),
      ),
    done: async () => {
      await obs.close();
      await Deno.remove(dir, { recursive: true });
    },
  };
}

function names(obs: FakeObs, scene: string): string[] {
  return obs.sources.get(scene)!.items.map((i) => i.sourceName);
}

Deno.test("add puts the stage into the scene", async () => {
  const r = await rig();
  try {
    await r.add();
    const wrapper = wrapperName(SCENE);
    // Bottom to top: backdrop, the user's items, wrapper and ring just above
    // the webcam, then the user's logo still on top.
    assertEquals(names(r.obs, SCENE), [
      BACKDROP,
      "Mic",
      SCREEN,
      WEBCAM,
      wrapper,
      RING,
      "Logo",
    ]);
    const screen = r.obs.item(SCENE, SCREEN)!;
    // 2560x1440 capture fitted into 1536x864 by scale, bounds untouched.
    assertEquals(
      [
        screen.transform.positionX,
        screen.transform.positionY,
        screen.transform.scaleX,
      ],
      [192, 108, 0.6],
    );
    assertEquals(screen.transform.boundsType, "OBS_BOUNDS_NONE");
    assertEquals(r.obs.item(SCENE, WEBCAM)!.enabled, false);
    const outer = r.obs.item(SCENE, wrapper)!;
    assertEquals(
      [
        outer.transform.positionX,
        outer.transform.boundsWidth,
        outer.transform.cropLeft,
      ],
      [1536, 300, 420],
    );
    // Inside the wrapper: the webcam filling it, with the user's crop.
    const inner = r.obs.item(wrapper, WEBCAM)!;
    assertEquals(
      [
        inner.transform.boundsType,
        inner.transform.boundsWidth,
        inner.transform.cropLeft,
      ],
      ["OBS_BOUNDS_SCALE_OUTER", 1920, 40],
    );
    const mask = r.obs.sources.get(wrapper)!.filters;
    assertEquals(mask.map((f) => [f.filterName, f.filterKind]), [[
      MASK,
      "mask_filter_v2",
    ]]);
    assertEquals(mask[0].filterSettings.stretch, false);
    const ring = r.obs.sources.get(RING)!;
    assertEquals([ring.kind, ring.settings.looping], ["ffmpeg_source", true]);
    assertEquals(r.obs.item(SCENE, RING)!.transform.boundsWidth, 420);
  } finally {
    await r.done();
  }
});

Deno.test("round trip: add, re-add, ring off, mask off, remove restores the scene", async () => {
  const r = await rig();
  try {
    const before = r.obs.state();
    const otherBefore = structuredClone(r.obs.sources.get(OTHER));
    await r.add();

    // A re-run sends nothing new.
    const writes = r.obs.writes().length;
    await r.add();
    assertEquals(r.obs.writes().length, writes);
    await r.add({ dryRun: true });
    const lastRun = r.swamp.latest(
      "obs",
      `run-${await sceneKey("Product Demo copy", SCENE)}`,
    )!;
    assertEquals(lastRun.changes, []);

    // Ring off removes only the ring.
    await r.add({ ring: false });
    assertEquals(r.obs.sources.has(RING), false);
    assertEquals(names(r.obs, SCENE).includes(wrapperName(SCENE)), true);
    assertEquals(r.obs.sources.get(wrapperName(SCENE))!.filters.length, 1);

    // Mask off as well: a square webcam, no ring.
    await r.add({ ring: false, mask: false });
    assertEquals(r.obs.sources.get(wrapperName(SCENE))!.filters, []);

    // Back on, then out again.
    await r.add();
    assertEquals(names(r.obs, SCENE).includes(RING), true);
    await r.remove();
    assertEquals(r.obs.state(), before);

    // Removing again changes nothing.
    const afterRemove = r.obs.writes().length;
    await r.remove();
    assertEquals(r.obs.writes().length, afterRemove);

    // The webcam source never got a filter, and the other scene never moved.
    assertEquals(r.obs.sources.get(WEBCAM)!.filters, []);
    assertEquals(r.obs.sources.get(OTHER), otherBefore);
  } finally {
    await r.done();
  }
});

Deno.test("add keeps the user's items' order when the screen sits above the webcam", async () => {
  const r = await rig();
  try {
    // Move the screen above the webcam and logo, the way some scenes are.
    const scene = r.obs.sources.get(SCENE)!;
    const screen = scene.items.findIndex((i) => i.sourceName === SCREEN);
    scene.items.push(...scene.items.splice(screen, 1));
    const before = r.obs.state();
    await r.add();
    assertEquals(names(r.obs, SCENE), [
      BACKDROP,
      "Mic",
      WEBCAM,
      "Logo",
      SCREEN,
      wrapperName(SCENE),
      RING,
    ]);
    await r.remove();
    assertEquals(r.obs.state(), before);
  } finally {
    await r.done();
  }
});

Deno.test("a dry run lists every change and sends none", async () => {
  const r = await rig();
  try {
    const before = r.obs.state();
    await r.add({ dryRun: true });
    assertEquals(r.obs.writes(), []);
    assertEquals(r.obs.state(), before);
    const key = await sceneKey("Product Demo copy", SCENE);
    const run = r.swamp.latest("obs", `run-${key}`)!;
    assertEquals(run.dryRun, true);
    const changes = run.changes as string[];
    assert(
      changes.some((c) => c.startsWith("CreateInput") && c.includes(BACKDROP)),
    );
    assert(changes.some((c) => c.startsWith("CreateScene")));
    assert(changes.some((c) => c.startsWith("SetSceneItemEnabled")));
    assert(
      r.swamp.logs.some((l) => l.msg.startsWith("would send CreateInput")),
    );
    // No snapshot until something changes.
    assertEquals(
      [...r.swamp.data.get("obs")!.values()].some((e) => e.spec === "snapshot"),
      false,
    );

    // Applying it sends exactly what the dry run listed.
    await r.add();
    assertEquals(r.obs.writes().length, changes.length);

    const removing = r.obs.writes().length;
    await r.remove({ dryRun: true });
    assertEquals(r.obs.writes().length, removing);
  } finally {
    await r.done();
  }
});

Deno.test("refuses while recording or streaming, and changes nothing", async () => {
  const r = await rig();
  try {
    r.obs.recording = true;
    await assertRejects(() => r.add(), Error, "OBS is recording");
    await assertRejects(() => r.remove(), Error, "OBS is recording");
    r.obs.recording = false;
    r.obs.streaming = true;
    await assertRejects(() => r.add(), Error, "OBS is streaming");
    assertEquals(r.obs.writes(), []);
  } finally {
    await r.done();
  }
});

Deno.test("refuses a missing scene or source by name", async () => {
  const r = await rig();
  try {
    await assertRejects(
      () => r.add({ sceneName: "Nope" }),
      Error,
      'no scene named "Nope"',
    );
    const error = await assertRejects(
      () => r.add({ webcamSource: "Cam" }),
      Error,
    );
    assertStringIncludes(
      error.message,
      'webcamSource "Cam" is not in scene "Product Demo"',
    );
    assertStringIncludes(error.message, "Mic, Screen, Webcam, Logo");
    await assertRejects(
      () => r.add({ webcamSource: SCREEN }),
      Error,
      "same source",
    );
    await assertRejects(
      () => r.add({ screenSource: RING }),
      Error,
      "starts with",
    );
    await assertRejects(
      () => r.remove({ sceneName: "Nope" }),
      Error,
      'no scene named "Nope"',
    );
    assertEquals(r.obs.writes(), []);
  } finally {
    await r.done();
  }
});

Deno.test("refuses a screen capture that hasn't been pointed at anything", async () => {
  const r = await rig();
  try {
    r.obs.sizes.set(SCREEN, { width: 0, height: 0 });
    await assertRejects(() => r.add(), Error, "reports no picture size yet");
    assertEquals(r.obs.writes(), []);
  } finally {
    await r.done();
  }
});

Deno.test("refuses an OBS older than 28", async () => {
  const r = await rig(presenterObs({ obsVersion: "27.2.4" }));
  try {
    await assertRejects(() => r.add(), Error, "OBS 27.2.4 is too old");
  } finally {
    await r.done();
  }
});

Deno.test("refuses without the brand stage, or with its files gone", async () => {
  const r = await rig();
  try {
    await assertRejects(
      () => r.add({ brand: "nobody" }),
      Error,
      "no stage on nobody",
    );
    const stage = r.swamp.latest("video-brand", "stage")!;
    await Deno.remove(String(stage.cameraRingPath));
    await assertRejects(() => r.add(), Error, "ring file");
    assertEquals(r.obs.requests, []);
  } finally {
    await r.done();
  }
});

Deno.test("refuses to add over stage items it has no snapshot for", async () => {
  const r = await rig();
  try {
    await r.add();
    r.swamp.data.get("obs")!.clear();
    await assertRejects(() => r.add(), Error, "no saved snapshot");
    // remove still takes its own items out, and says what it couldn't restore.
    await r.remove();
    assertEquals(names(r.obs, SCENE), ["Mic", SCREEN, WEBCAM, "Logo"]);
    assert(
      r.swamp.logs.some((l) =>
        l.level === "warn" && l.msg.includes("no saved snapshot")
      ),
    );
  } finally {
    await r.done();
  }
});

Deno.test("refuses other sources than the stage was added with", async () => {
  const r = await rig();
  try {
    await r.add();
    await assertRejects(
      () => r.add({ screenSource: "Logo" }),
      Error,
      "run remove-stage before",
    );
  } finally {
    await r.done();
  }
});

Deno.test("on a 2560x1440 canvas the stage is scaled", async () => {
  const r = await rig(presenterObs({ canvas: { width: 2560, height: 1440 } }));
  try {
    const before = r.obs.state();
    await r.add();
    const screen = r.obs.item(SCENE, SCREEN)!.transform;
    assertEquals([screen.positionX, screen.scaleX], [256, 0.8]);
    assertEquals(
      r.obs.item(SCENE, wrapperName(SCENE))!.transform.boundsWidth,
      400,
    );
    await r.remove();
    assertEquals(r.obs.state(), before);
  } finally {
    await r.done();
  }
});

Deno.test("an OBS without the filter kind list still works", async () => {
  const r = await rig(presenterObs({ filterKinds: null }));
  try {
    await r.add();
    assertEquals(r.obs.sources.get(wrapperName(SCENE))!.filters.length, 1);
  } finally {
    await r.done();
  }
});

Deno.test("refuses the mask when OBS has no image mask filter", async () => {
  const r = await rig(presenterObs({ filterKinds: ["crop_filter"] }));
  try {
    await assertRejects(() => r.add(), Error, "mask=false");
    await r.add({ mask: false });
  } finally {
    await r.done();
  }
});

Deno.test("a duplicated collection gets its own snapshot", async () => {
  assertNotEquals(
    await sceneKey("Product Demo", SCENE),
    await sceneKey("Product Demo copy", SCENE),
  );
  const key = await sceneKey("My/Collection..", "a\\b");
  assert(!/[/\\]|\.\./.test(key));
  assertNotEquals(await sceneKey("a b", "c"), await sceneKey("a-b", "c"));
});

Deno.test("the password appears in no log, record or error", async () => {
  const r = await rig();
  try {
    await r.add({ dryRun: true });
    await r.add();
    r.obs.recording = true;
    const error = await assertRejects(() => r.remove(), Error);
    r.obs.recording = false;
    await r.remove();
    assert(!error.message.includes(PASSWORD));
    assert(!r.swamp.dump().includes(PASSWORD));
    assert(!JSON.stringify(r.obs.requests).includes(PASSWORD));
  } finally {
    await r.done();
  }
});

Deno.test("the password is a sensitive global argument", () => {
  const meta = model.globalArguments.shape.password.meta();
  assertEquals(meta?.sensitive, true);
});

Deno.test("stage paths are absolute on Linux, macOS and Windows", () => {
  for (
    const path of [
      "/home/me/video-stage/backdrop.png",
      "C:\\Users\\me\\backdrop.png",
      "d:/stage/ring.webm",
      "\\\\server\\share\\mask.png",
    ]
  ) {
    assertEquals(isAbsolutePath(path), true, path);
  }
  for (
    const path of [
      "video-stage/backdrop.png",
      "./backdrop.png",
      "C:backdrop.png",
    ]
  ) {
    assertEquals(isAbsolutePath(path), false, path);
  }
});

Deno.test("stage items deleted by hand: the first snapshot is kept, so remove still restores", async () => {
  const r = await rig();
  try {
    const before = r.obs.state();
    await r.add();
    // The user deletes the stage items in OBS but leaves the screen where
    // add-stage moved it, and the webcam hidden.
    const scene = r.obs.sources.get(SCENE)!;
    scene.items = scene.items.filter((i) =>
      !i.sourceName.startsWith("swamp-video: ")
    );
    await r.add();
    await r.remove();
    assertEquals(r.obs.state(), before);
  } finally {
    await r.done();
  }
});

Deno.test("an OBS on another machine gets a warning about the stage paths", async () => {
  const r = await rig();
  try {
    const ctx = r.swamp.context("obs", r.obs.globalArgs());
    await add.execute(
      add.arguments.parse({
        sceneName: SCENE,
        screenSource: SCREEN,
        webcamSource: WEBCAM,
        dryRun: true,
      }),
      ctx,
    );
    assertEquals(r.swamp.logs.some((l) => l.level === "warn"), false);
    // The warning comes before connecting. The connection itself is refused
    // by the tests' --allow-net=127.0.0.1, so no packet leaves this machine;
    // only the warning is under test here.
    const remote = r.swamp.context("obs", {
      ...r.obs.globalArgs(),
      host: "192.0.2.10",
      timeoutMs: 200,
    });
    await assertRejects(() =>
      add.execute(
        add.arguments.parse({
          sceneName: SCENE,
          screenSource: SCREEN,
          webcamSource: WEBCAM,
          dryRun: true,
        }),
        remote,
      )
    );
    assert(
      r.swamp.logs.some((l) =>
        l.level === "warn" && l.msg.includes("not this machine")
      ),
    );
  } finally {
    await r.done();
  }
});
