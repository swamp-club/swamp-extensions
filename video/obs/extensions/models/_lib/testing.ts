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
 * Test doubles: an in-memory swamp (as @swamp/video/brand's tests use), a
 * rendered stage on disk, and a presenter's real-looking OBS scene on the
 * fake OBS.
 *
 * @module
 */

import type { DataRecord, ObsContext } from "./context.ts";
import type { Stage } from "./contract.ts";
import { FakeObs, type FakeObsOptions } from "./fake_obs.ts";

export class FakeSwamp {
  /** instance -> data name -> [spec, versions] */
  data = new Map<
    string,
    Map<string, { spec: string; versions: Record<string, unknown>[] }>
  >();
  logs: { level: string; msg: string }[] = [];

  context(
    instance: string,
    globalArgs: Record<string, unknown> = {},
  ): ObsContext {
    const mine = () => {
      let m = this.data.get(instance);
      if (!m) this.data.set(instance, m = new Map());
      return m;
    };
    const log = (level: string) => (msg: string) =>
      this.logs.push({ level, msg });
    return {
      signal: new AbortController().signal,
      definition: { name: instance },
      globalArgs,
      logger: {
        debug: log("debug"),
        info: log("info"),
        warn: log("warn"),
        error: log("error"),
      },
      writeResource: (spec, name, data) => {
        const m = mine();
        const entry = m.get(name) ?? { spec, versions: [] };
        entry.versions.push(structuredClone(JSON.parse(JSON.stringify(data))));
        m.set(name, entry);
        return Promise.resolve({ name, version: entry.versions.length });
      },
      readModelData: (modelName, specName) => {
        const out: DataRecord[] = [];
        for (const [name, entry] of this.data.get(modelName) ?? []) {
          if (specName !== undefined && entry.spec !== specName) continue;
          out.push({
            name,
            version: entry.versions.length,
            attributes: structuredClone(
              entry.versions[entry.versions.length - 1],
            ),
          });
        }
        return Promise.resolve(out);
      },
    };
  }

  /** Store a record as another instance's, e.g. brand's stage. */
  put(
    instance: string,
    spec: string,
    name: string,
    data: Record<string, unknown>,
  ) {
    let m = this.data.get(instance);
    if (!m) this.data.set(instance, m = new Map());
    m.set(name, { spec, versions: [structuredClone(data)] });
  }

  latest(instance: string, name: string): Record<string, unknown> | undefined {
    const versions = this.data.get(instance)?.get(name)?.versions;
    return versions?.[versions.length - 1];
  }

  /** Everything written and logged, as one string, for leak checks. */
  dump(): string {
    const data = [...this.data.entries()].map((
      [k, m],
    ) => [k, [...m.entries()]]);
    return JSON.stringify({ data, logs: this.logs });
  }
}

/** brand's default layout (screenScale 0.8, cameraSize 300). */
export const LAYOUT = {
  stageWidth: 1920,
  stageHeight: 1080,
  screen: { x: 192, y: 108, width: 1536, height: 864 },
  camera: { x: 1536, y: 696, width: 300, height: 300 },
  ring: { x: 1476, y: 636, width: 420, height: 420 },
};

/** A stage resource whose files exist in a temporary directory. */
export async function stageOnDisk(): Promise<{ stage: Stage; dir: string }> {
  const dir = await Deno.makeTempDir({ prefix: "obs-stage-" });
  const stage: Stage = {
    dir,
    backdropPath: `${dir}/backdrop.png`,
    cameraRingPath: `${dir}/camera-ring.webm`,
    cameraMaskPath: `${dir}/camera-mask.png`,
    layout: structuredClone(LAYOUT),
  };
  for (
    const path of [
      stage.backdropPath,
      stage.cameraRingPath,
      stage.cameraMaskPath,
    ]
  ) {
    await Deno.writeFile(path, new Uint8Array([1]));
  }
  return { stage, dir };
}

export const SCENE = "Product Demo";
export const OTHER = "Just Chatting";
export const SCREEN = "Screen";
export const WEBCAM = "Webcam";
export const PASSWORD = "hunter2-not-a-real-secret";

/**
 * A presenter's existing collection: "Product Demo" with a mic, the
 * screen, the webcam (cropped and placed by hand) and a logo on top;
 * "Just Chatting" showing the same webcam full screen.
 */
export function presenterObs(options: FakeObsOptions = {}): FakeObs {
  const obs = FakeObs.start({
    password: PASSWORD,
    collection: "Product Demo copy",
    ...options,
  });
  obs.addScene(SCENE).addScene(OTHER);
  obs.addInput(SCENE, "Mic", "pulse_input_capture");
  obs.addInput(SCENE, SCREEN, "pipewire-screen-capture-source", {
    transform: { scaleX: 0.75, scaleY: 0.75 },
  });
  obs.addInput(SCENE, WEBCAM, "v4l2_input", {
    transform: {
      positionX: 1500,
      positionY: 800,
      scaleX: 0.3,
      scaleY: 0.3,
      cropLeft: 40,
      cropRight: 40,
    },
  });
  obs.addInput(SCENE, "Logo", "image_source", {
    transform: { positionX: 20, positionY: 20 },
  });
  obs.addInput(OTHER, WEBCAM, "v4l2_input", {
    transform: {
      boundsType: "OBS_BOUNDS_SCALE_INNER",
      boundsWidth: 1920,
      boundsHeight: 1080,
    },
  });
  return obs;
}
