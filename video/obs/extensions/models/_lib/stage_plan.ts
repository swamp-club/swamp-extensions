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
 * Adding the brand stage to one OBS scene, and taking it out again.
 *
 * `observe` reads everything with Get requests only. `checkAdd`,
 * `planAdd`, `checkRemove` and `planRemove` are pure: from what was read,
 * they give the refusals or the change requests, and only for what differs,
 * so a re-run plans nothing. `applyChanges` sends a plan. A dry run stops
 * after planning.
 *
 * Everything added is named with PREFIX. The user's screen item is moved;
 * their webcam item is hidden and a nested scene (the wrapper) shows the
 * webcam at the camera spot, with the circle mask on the wrapper so the
 * webcam source stays rectangular in every other scene.
 *
 * @module
 */

import type { ObsRequester } from "./obs_client.ts";
import type { Stage } from "./contract.ts";
import {
  type Canvas,
  type Placement,
  screenPlacement,
  stagePlacements,
} from "./placement.ts";

export const PREFIX = "swamp-video: ";
export const BACKDROP = `${PREFIX}backdrop`;
export const RING = `${PREFIX}ring`;
export const MASK = `${PREFIX}mask`;
export const MIN_OBS_MAJOR = 28;

/** The nested scene that wraps the webcam for one scene. */
export function wrapperName(sceneName: string): string {
  return `${PREFIX}webcam (${sceneName})`;
}

export const IMAGE_KIND = "image_source";
export const MEDIA_KIND = "ffmpeg_source";
export const MASK_FILTER_KIND = "mask_filter_v2";

export interface SceneItem {
  sceneItemId: number;
  sceneItemIndex: number;
  sceneItemEnabled: boolean;
  sourceName: string;
  /** OBS_SOURCE_TYPE_INPUT or OBS_SOURCE_TYPE_SCENE. */
  sourceType: string;
  transform: Record<string, unknown>;
}

export interface Filter {
  filterName: string;
  filterKind: string;
  filterSettings: Record<string, unknown>;
}

export interface Observation {
  obsVersion: string;
  websocketVersion: string;
  canvas: Canvas;
  recording: boolean;
  streaming: boolean;
  collection: string;
  scenes: string[];
  /** Every scene's items, bottom to top. */
  items: Record<string, SceneItem[]>;
  /** Input name to kind. */
  inputs: Record<string, string>;
  /** Settings of the prefixed inputs that exist. */
  inputSettings: Record<string, Record<string, unknown>>;
  /** Filters on the scene's wrapper, when it exists. */
  wrapperFilters: Filter[];
  inputKinds: string[];
  /** Undefined when OBS can't list them (websocket before 5.4). */
  filterKinds?: string[];
}

/** One request a plan sends. A `bind` names the scene item it creates. */
export interface Change {
  requestType: string;
  requestData: Record<string, unknown>;
  bind?: string;
}

/** Stands for the id of a scene item an earlier change creates. */
export interface ItemRef {
  ref: string;
}

type ItemKey = number | ItemRef;

function isRef(value: unknown): value is ItemRef {
  return typeof value === "object" && value !== null && "ref" in value;
}

function asRecord(value: unknown): Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? value as Record<string, unknown>
    : {};
}

function asArray(value: unknown): Record<string, unknown>[] {
  return Array.isArray(value) ? value.map(asRecord) : [];
}

// ---------------------------------------------------------------- observe

export async function observe(
  obs: ObsRequester,
  sceneName: string,
): Promise<Observation> {
  const version = await obs.request("GetVersion");
  const available = Array.isArray(version.availableRequests)
    ? version.availableRequests.map(String)
    : [];
  const video = await obs.request("GetVideoSettings");
  const record = await obs.request("GetRecordStatus");
  const stream = await obs.request("GetStreamStatus");
  const collections = await obs.request("GetSceneCollectionList");
  const sceneList = await obs.request("GetSceneList");
  const scenes = asArray(sceneList.scenes).map((s) => String(s.sceneName));
  const items: Record<string, SceneItem[]> = {};
  for (const scene of scenes) {
    const list = await obs.request("GetSceneItemList", { sceneName: scene });
    items[scene] = asArray(list.sceneItems)
      .map((i) => ({
        sceneItemId: Number(i.sceneItemId),
        sceneItemIndex: Number(i.sceneItemIndex),
        sceneItemEnabled: Boolean(i.sceneItemEnabled),
        sourceName: String(i.sourceName),
        sourceType: String(i.sourceType),
        transform: asRecord(i.sceneItemTransform),
      }))
      .sort((a, b) => a.sceneItemIndex - b.sceneItemIndex);
  }
  const inputList = await obs.request("GetInputList");
  const inputs: Record<string, string> = {};
  for (const i of asArray(inputList.inputs)) {
    inputs[String(i.inputName)] = String(i.inputKind);
  }
  const inputSettings: Record<string, Record<string, unknown>> = {};
  for (const name of [BACKDROP, RING]) {
    if (name in inputs) {
      const got = await obs.request("GetInputSettings", { inputName: name });
      inputSettings[name] = asRecord(got.inputSettings);
    }
  }
  let wrapperFilters: Filter[] = [];
  if (scenes.includes(wrapperName(sceneName))) {
    const got = await obs.request("GetSourceFilterList", {
      sourceName: wrapperName(sceneName),
    });
    wrapperFilters = asArray(got.filters).map((f) => ({
      filterName: String(f.filterName),
      filterKind: String(f.filterKind),
      filterSettings: asRecord(f.filterSettings),
    }));
  }
  const kinds = await obs.request("GetInputKindList");
  let filterKinds: string[] | undefined;
  if (available.includes("GetSourceFilterKindList")) {
    const got = await obs.request("GetSourceFilterKindList");
    filterKinds = Array.isArray(got.sourceFilterKinds)
      ? got.sourceFilterKinds.map(String)
      : [];
  }
  return {
    obsVersion: String(version.obsVersion),
    websocketVersion: String(version.obsWebSocketVersion),
    canvas: {
      width: Number(video.baseWidth),
      height: Number(video.baseHeight),
    },
    recording: Boolean(record.outputActive),
    streaming: Boolean(stream.outputActive),
    collection: String(collections.currentSceneCollectionName),
    scenes,
    items,
    inputs,
    inputSettings,
    wrapperFilters,
    inputKinds: Array.isArray(kinds.inputKinds)
      ? kinds.inputKinds.map(String)
      : [],
    filterKinds,
  };
}

// --------------------------------------------------------------- snapshot

/** One of the user's items as it was before the first change. */
export interface SavedItem {
  sceneItemId: number;
  sourceName: string;
  sceneItemIndex: number;
  sceneItemEnabled: boolean;
  transform: Record<string, unknown>;
}

/** Where the screen and webcam items were before the stage went in. */
export interface Snapshot {
  collection: string;
  sceneName: string;
  /** False once remove has put them back. */
  active: boolean;
  screen: SavedItem;
  webcam: SavedItem;
  savedAt: string;
}

function saved(item: SceneItem): SavedItem {
  return {
    sceneItemId: item.sceneItemId,
    sourceName: item.sourceName,
    sceneItemIndex: item.sceneItemIndex,
    sceneItemEnabled: item.sceneItemEnabled,
    transform: structuredClone(item.transform),
  };
}

/** The snapshot to save before the first change, from the clean scene. */
export function takeSnapshot(
  obs: Observation,
  input: { sceneName: string; screenSource: string; webcamSource: string },
  now: Date,
): Snapshot {
  const items = obs.items[input.sceneName];
  const find = (name: string) => {
    const item = items.find((i) => i.sourceName === name);
    if (!item) throw new Error(`${name} is not in ${input.sceneName}`);
    return saved(item);
  };
  return {
    collection: obs.collection,
    sceneName: input.sceneName,
    active: true,
    screen: find(input.screenSource),
    webcam: find(input.webcamSource),
    savedAt: now.toISOString(),
  };
}

/**
 * Whether an active snapshot still describes this scene's screen and
 * webcam items (the same items, by id and source), so it can be kept.
 */
export function snapshotStillFits(
  snapshot: Snapshot | undefined,
  obs: Observation,
  input: { sceneName: string; screenSource: string; webcamSource: string },
): boolean {
  if (!snapshot?.active || snapshot.collection !== obs.collection) return false;
  const items = obs.items[input.sceneName] ?? [];
  const has = (saved: SavedItem, name: string) =>
    saved.sourceName === name &&
    items.some((i) =>
      i.sceneItemId === saved.sceneItemId && i.sourceName === name
    );
  return has(snapshot.screen, input.screenSource) &&
    has(snapshot.webcam, input.webcamSource);
}

// ----------------------------------------------------------------- checks

export interface AddInput {
  sceneName: string;
  screenSource: string;
  webcamSource: string;
  stage: Stage;
  ring: boolean;
  mask: boolean;
}

function obsMajor(version: string): number {
  return Number.parseInt(version.split(".")[0], 10);
}

function commonProblems(obs: Observation, sceneName: string): string[] {
  const problems: string[] = [];
  const major = obsMajor(obs.obsVersion);
  if (!(major >= MIN_OBS_MAJOR)) {
    problems.push(
      `OBS ${obs.obsVersion} is too old: OBS ${MIN_OBS_MAJOR} or later (obs-websocket v5) is needed`,
    );
  }
  if (obs.recording) {
    problems.push("OBS is recording: stop the recording first");
  }
  if (obs.streaming) {
    problems.push("OBS is streaming: stop the stream first");
  }
  if (!obs.scenes.includes(sceneName)) {
    problems.push(
      `there is no scene named "${sceneName}" in scene collection "${obs.collection}" (scenes: ${
        obs.scenes.join(", ") || "none"
      })`,
    );
  }
  return problems;
}

/** Whether the scene holds anything this package added. */
export function hasStageItems(obs: Observation, sceneName: string): boolean {
  return (obs.items[sceneName] ?? []).some((i) =>
    i.sourceName.startsWith(PREFIX)
  );
}

/** Why add must not run, or an empty list. */
export function checkAdd(
  obs: Observation,
  input: AddInput,
  snapshot: Snapshot | undefined,
): string[] {
  const problems = commonProblems(obs, input.sceneName);
  const named = {
    screenSource: input.screenSource,
    webcamSource: input.webcamSource,
  };
  if (input.screenSource === input.webcamSource) {
    problems.push("screenSource and webcamSource name the same source");
  }
  for (const [arg, name] of Object.entries(named)) {
    if (name.startsWith(PREFIX)) {
      problems.push(
        `${arg} "${name}" starts with "${PREFIX}", which names what this package adds`,
      );
    }
  }
  const items = obs.items[input.sceneName];
  if (items) {
    for (const [arg, name] of Object.entries(named)) {
      const count = items.filter((i) => i.sourceName === name).length;
      if (count === 0) {
        problems.push(
          `${arg} "${name}" is not in scene "${input.sceneName}" (its sources: ${
            items.map((i) => i.sourceName).join(", ") || "none"
          })`,
        );
      } else if (
        arg === "screenSource" && count === 1 &&
        !visibleSize(items.find((i) => i.sourceName === name)!)
      ) {
        problems.push(
          `screenSource "${name}" reports no picture size yet: pick the screen or window it captures in OBS, then run again`,
        );
      } else if (count > 1) {
        problems.push(
          `${arg} "${name}" is in scene "${input.sceneName}" ${count} times; keep one`,
        );
      }
    }
    if (hasStageItems(obs, input.sceneName)) {
      if (!snapshot?.active) {
        problems.push(
          `scene "${input.sceneName}" already has ${PREFIX}items but no saved snapshot of where the screen and webcam were, so remove could not put them back: run remove-stage, put the screen back by hand or from your export, then add again`,
        );
      } else if (
        snapshot.screen.sourceName !== input.screenSource ||
        snapshot.webcam.sourceName !== input.webcamSource
      ) {
        problems.push(
          `the stage in "${input.sceneName}" was added with screen "${snapshot.screen.sourceName}" and webcam "${snapshot.webcam.sourceName}": run remove-stage before choosing other sources`,
        );
      }
    }
  }
  const kinds: [string, string][] = [[BACKDROP, IMAGE_KIND], [
    RING,
    MEDIA_KIND,
  ]];
  for (const [name, kind] of kinds) {
    if (!obs.inputKinds.includes(kind)) {
      problems.push(`this OBS has no ${kind} input kind, which ${name} needs`);
    }
    if (name in obs.inputs && obs.inputs[name] !== kind) {
      problems.push(
        `an input named "${name}" exists but is a ${
          obs.inputs[name]
        }, not a ${kind}: rename it`,
      );
    }
  }
  const wrapper = wrapperName(input.sceneName);
  if (wrapper in obs.inputs) {
    problems.push(`an input named "${wrapper}" exists: rename it`);
  }
  if (
    input.mask && obs.filterKinds &&
    !obs.filterKinds.includes(MASK_FILTER_KIND)
  ) {
    problems.push(
      `this OBS has no ${MASK_FILTER_KIND} filter (Image Mask/Blend) for the webcam circle; run with mask=false`,
    );
  }
  return problems;
}

/** Why remove must not run, or an empty list. */
export function checkRemove(obs: Observation, sceneName: string): string[] {
  return commonProblems(obs, sceneName);
}

// ---------------------------------------------------------------- planning

/** Whether the item's transform already has every field placement sets. */
export function sameTransform(
  current: Record<string, unknown>,
  desired: Record<string, unknown>,
): boolean {
  return Object.entries(desired).every(([key, want]) => {
    const have = current[key];
    if (typeof want === "number") {
      if (typeof have !== "number") return false;
      // With bounds, OBS works the scale out itself; only the sign (a flip)
      // is ours.
      if (
        (key === "scaleX" || key === "scaleY") &&
        desired.boundsType !== undefined &&
        desired.boundsType !== "OBS_BOUNDS_NONE"
      ) {
        return Math.sign(have) === Math.sign(want);
      }
      return Math.abs(have - want) < 0.01;
    }
    return have === want;
  });
}

function sameSettings(
  current: Record<string, unknown> | undefined,
  desired: Record<string, unknown>,
): boolean {
  return current !== undefined &&
    Object.entries(desired).every(([k, v]) => current[k] === v);
}

export function backdropSettings(stage: Stage): Record<string, unknown> {
  return { file: stage.backdropPath };
}

export function ringSettings(stage: Stage): Record<string, unknown> {
  return {
    is_local_file: true,
    local_file: stage.cameraRingPath,
    looping: true,
    restart_on_activate: true,
    close_when_inactive: false,
    hw_decode: false,
  };
}

export function maskSettings(stage: Stage): Record<string, unknown> {
  return {
    type: "mask_alpha_filter.effect",
    image_path: stage.cameraMaskPath,
    // Keep the disc's aspect: centred on the canvas-sized wrapper, it is a
    // circle as tall as the canvas, the square the wrapper is cropped to.
    stretch: false,
  };
}

const CROP_KEYS = ["cropLeft", "cropRight", "cropTop", "cropBottom"] as const;

/** An item's source size after its own crop; undefined if OBS has none. */
export function visibleSize(
  item: SceneItem,
): { width: number; height: number } | undefined {
  const t = item.transform;
  const n = (key: string) => typeof t[key] === "number" ? t[key] as number : 0;
  const width = n("sourceWidth") - n("cropLeft") - n("cropRight");
  const height = n("sourceHeight") - n("cropTop") - n("cropBottom");
  return width > 0 && height > 0 ? { width, height } : undefined;
}

/** The webcam inside the wrapper, with the user's crop and flip. */
function webcamPlacement(
  placement: Placement,
  userWebcam: SceneItem,
): Record<string, unknown> {
  const t = userWebcam.transform;
  const out: Record<string, unknown> = { ...placement };
  for (const key of CROP_KEYS) {
    out[key] = typeof t[key] === "number" ? t[key] : 0;
  }
  out.scaleX = typeof t.scaleX === "number" && t.scaleX < 0 ? -1 : 1;
  out.scaleY = typeof t.scaleY === "number" && t.scaleY < 0 ? -1 : 1;
  return out;
}

/** Scene items of other scenes that show a source. */
function usesElsewhere(
  obs: Observation,
  sceneName: string,
  sourceName: string,
): boolean {
  return Object.entries(obs.items).some(([scene, items]) =>
    scene !== sceneName && scene !== wrapperName(sceneName) &&
    items.some((i) => i.sourceName === sourceName)
  );
}

class Plan {
  changes: Change[] = [];
  #binds = 0;

  send(requestType: string, requestData: Record<string, unknown>): void {
    this.changes.push({ requestType, requestData });
  }

  create(
    requestType: string,
    requestData: Record<string, unknown>,
    name: string,
  ): ItemRef {
    const bind = `${name}#${++this.#binds}`;
    this.changes.push({ requestType, requestData, bind });
    return { ref: bind };
  }
}

function keyOf(key: ItemKey): string {
  return isRef(key) ? `ref:${key.ref}` : `id:${key}`;
}

/** SetSceneItemIndex requests that turn `current` into `desired`. */
function reorder(
  plan: Plan,
  sceneName: string,
  current: ItemKey[],
  desired: ItemKey[],
): void {
  const sim = [...current];
  desired.forEach((want, index) => {
    if (sim[index] !== undefined && keyOf(sim[index]) === keyOf(want)) return;
    const from = sim.findIndex((k) => keyOf(k) === keyOf(want));
    sim.splice(from, 1);
    sim.splice(index, 0, want);
    plan.send("SetSceneItemIndex", {
      sceneName,
      sceneItemId: want,
      sceneItemIndex: index,
    });
  });
}

/** The change requests that bring the scene to the stage; none if it's there. */
export function planAdd(obs: Observation, input: AddInput): Change[] {
  const plan = new Plan();
  const scene = input.sceneName;
  const wrapper = wrapperName(scene);
  const items = obs.items[scene];
  const place = stagePlacements(input.stage.layout, obs.canvas);
  const find = (name: string) => items.find((i) => i.sourceName === name);
  const screen = find(input.screenSource)!;
  const webcam = find(input.webcamSource)!;
  // Items as OBS will hold them after this plan, before reordering.
  const order: ItemKey[] = items.map((i) => i.sceneItemId);

  const transform = (
    sceneName: string,
    key: ItemKey,
    current: Record<string, unknown> | undefined,
    desired: Record<string, unknown>,
  ) => {
    if (current && sameTransform(current, desired)) return;
    plan.send("SetSceneItemTransform", {
      sceneName,
      sceneItemId: key,
      sceneItemTransform: desired,
    });
  };

  /** An input of ours in this scene: created, updated and placed. */
  const ensureInput = (
    name: string,
    kind: string,
    settings: Record<string, unknown>,
    placement: Placement,
  ): ItemKey => {
    let key: ItemKey;
    let current: Record<string, unknown> | undefined;
    if (!(name in obs.inputs)) {
      key = plan.create("CreateInput", {
        sceneName: scene,
        inputName: name,
        inputKind: kind,
        inputSettings: settings,
        sceneItemEnabled: true,
      }, name);
      order.push(key);
    } else {
      if (!sameSettings(obs.inputSettings[name], settings)) {
        plan.send("SetInputSettings", {
          inputName: name,
          inputSettings: settings,
          overlay: true,
        });
      }
      const item = find(name);
      if (item) {
        key = item.sceneItemId;
        current = item.transform;
      } else {
        key = plan.create("CreateSceneItem", {
          sceneName: scene,
          sourceName: name,
          sceneItemEnabled: true,
        }, name);
        order.push(key);
      }
    }
    transform(scene, key, current, { ...placement });
    return key;
  };

  // The backdrop, at the bottom.
  const backdrop = ensureInput(
    BACKDROP,
    IMAGE_KIND,
    backdropSettings(input.stage),
    place.backdrop,
  );

  // The screen, in the screen rectangle.
  transform(scene, screen.sceneItemId, screen.transform, {
    ...screenPlacement(place.screenRect, visibleSize(screen)!, {
      x: Number(screen.transform.scaleX) < 0,
      y: Number(screen.transform.scaleY) < 0,
    }),
  });

  // The wrapper: a nested scene holding the webcam, masked when asked.
  const inner = webcamPlacement(place.webcam, webcam);
  if (!obs.scenes.includes(wrapper)) {
    plan.send("CreateScene", { sceneName: wrapper });
    const key = plan.create("CreateSceneItem", {
      sceneName: wrapper,
      sourceName: input.webcamSource,
      sceneItemEnabled: true,
    }, "wrapped webcam");
    transform(wrapper, key, undefined, inner);
  } else {
    const wrapped = obs.items[wrapper] ?? [];
    for (const item of wrapped) {
      if (item.sourceName !== input.webcamSource) {
        plan.send("RemoveSceneItem", {
          sceneName: wrapper,
          sceneItemId: item.sceneItemId,
        });
      }
    }
    const mine = wrapped.find((i) => i.sourceName === input.webcamSource);
    if (mine) {
      transform(wrapper, mine.sceneItemId, mine.transform, inner);
    } else {
      const key = plan.create("CreateSceneItem", {
        sceneName: wrapper,
        sourceName: input.webcamSource,
        sceneItemEnabled: true,
      }, "wrapped webcam");
      transform(wrapper, key, undefined, inner);
    }
  }
  const mask = obs.wrapperFilters.find((f) => f.filterName === MASK);
  if (input.mask) {
    const settings = maskSettings(input.stage);
    if (!mask) {
      plan.send("CreateSourceFilter", {
        sourceName: wrapper,
        filterName: MASK,
        filterKind: MASK_FILTER_KIND,
        filterSettings: settings,
      });
    } else if (!sameSettings(mask.filterSettings, settings)) {
      plan.send("SetSourceFilterSettings", {
        sourceName: wrapper,
        filterName: MASK,
        filterSettings: settings,
        overlay: true,
      });
    }
  } else if (mask) {
    plan.send("RemoveSourceFilter", { sourceName: wrapper, filterName: MASK });
  }

  // The wrapper in the scene at the camera spot; the user's webcam hidden.
  const wrapperItem = find(wrapper);
  let wrapperKey: ItemKey;
  if (wrapperItem) {
    wrapperKey = wrapperItem.sceneItemId;
    transform(scene, wrapperKey, wrapperItem.transform, { ...place.wrapper });
  } else {
    wrapperKey = plan.create("CreateSceneItem", {
      sceneName: scene,
      sourceName: wrapper,
      sceneItemEnabled: true,
    }, wrapper);
    order.push(wrapperKey);
    transform(scene, wrapperKey, undefined, { ...place.wrapper });
  }
  if (webcam.sceneItemEnabled) {
    plan.send("SetSceneItemEnabled", {
      sceneName: scene,
      sceneItemId: webcam.sceneItemId,
      sceneItemEnabled: false,
    });
  }

  // The ring, or none.
  let ringKey: ItemKey | undefined;
  if (input.ring) {
    ringKey = ensureInput(
      RING,
      MEDIA_KIND,
      ringSettings(input.stage),
      place.ring,
    );
  } else {
    const ring = find(RING);
    if (ring) {
      if (usesElsewhere(obs, scene, RING)) {
        plan.send("RemoveSceneItem", {
          sceneName: scene,
          sceneItemId: ring.sceneItemId,
        });
      } else {
        plan.send("RemoveInput", { inputName: RING });
      }
      order.splice(order.findIndex((k) => k === ring.sceneItemId), 1);
    }
  }

  // Order: backdrop at the bottom; wrapper and ring just above the higher
  // of the screen and webcam. The user's items keep their order.
  const ours = new Set(
    [backdrop, wrapperKey, ringKey].map((k) => k === undefined ? "" : keyOf(k)),
  );
  const user = order.filter((k) => !ours.has(keyOf(k)));
  const above = Math.max(
    user.indexOf(screen.sceneItemId),
    user.indexOf(webcam.sceneItemId),
  );
  const desired: ItemKey[] = [
    backdrop,
    ...user.slice(0, above + 1),
    wrapperKey,
    ...(ringKey === undefined ? [] : [ringKey]),
    ...user.slice(above + 1),
  ];
  reorder(plan, scene, order, desired);
  return plan.changes;
}

/** Transform fields OBS accepts back from what it reported. */
export function settableTransform(
  t: Record<string, unknown>,
): Record<string, unknown> {
  const keys = [
    "positionX",
    "positionY",
    "rotation",
    "scaleX",
    "scaleY",
    "alignment",
    "boundsType",
    "boundsAlignment",
    "boundsWidth",
    "boundsHeight",
    ...CROP_KEYS,
    "cropToBounds",
  ];
  const out: Record<string, unknown> = {};
  for (const key of keys) {
    if (!(key in t)) continue;
    // OBS refuses bounds smaller than one pixel, which it reports when an
    // item has no bounds.
    if (
      (key === "boundsWidth" || key === "boundsHeight") &&
      Number(t[key]) < 1
    ) continue;
    out[key] = t[key];
  }
  return out;
}

export interface RemovePlan {
  changes: Change[];
  warnings: string[];
}

/** The change requests that take the stage out and put the user's items back. */
export function planRemove(
  obs: Observation,
  sceneName: string,
  snapshot: Snapshot | undefined,
): RemovePlan {
  const plan = new Plan();
  const warnings: string[] = [];
  const items = obs.items[sceneName] ?? [];
  const wrapper = wrapperName(sceneName);

  for (const item of items.filter((i) => i.sourceName.startsWith(PREFIX))) {
    const name = item.sourceName;
    const ownInput = name === BACKDROP || name === RING;
    const elsewhere = usesElsewhere(obs, sceneName, name);
    if (ownInput && !elsewhere) continue; // RemoveInput below takes it.
    if (name === wrapper && !elsewhere) continue; // RemoveScene below.
    plan.send("RemoveSceneItem", { sceneName, sceneItemId: item.sceneItemId });
  }
  if (obs.scenes.includes(wrapper)) {
    if (usesElsewhere(obs, sceneName, wrapper)) {
      warnings.push(
        `"${wrapper}" is also used in another scene, so it was left in place`,
      );
    } else {
      plan.send("RemoveScene", { sceneName: wrapper });
    }
  }
  for (const name of [BACKDROP, RING]) {
    if (
      name in obs.inputs && !usesElsewhere(obs, sceneName, name) &&
      items.some((i) => i.sourceName === name)
    ) {
      plan.send("RemoveInput", { inputName: name });
    }
  }

  if (!snapshot?.active) {
    if (items.some((i) => i.sourceName.startsWith(PREFIX))) {
      warnings.push(
        `no saved snapshot for "${sceneName}" in collection "${obs.collection}": the screen and webcam items were left as they are`,
      );
    }
    return { changes: plan.changes, warnings };
  }
  for (const savedItem of [snapshot.screen, snapshot.webcam]) {
    const item = items.find((i) => i.sceneItemId === savedItem.sceneItemId);
    if (!item || item.sourceName !== savedItem.sourceName) {
      warnings.push(
        `"${savedItem.sourceName}" is no longer in "${sceneName}" as it was saved, so it could not be put back`,
      );
      continue;
    }
    const restore = settableTransform(savedItem.transform);
    if (!sameTransform(item.transform, restore)) {
      plan.send("SetSceneItemTransform", {
        sceneName,
        sceneItemId: item.sceneItemId,
        sceneItemTransform: restore,
      });
    }
    if (item.sceneItemEnabled !== savedItem.sceneItemEnabled) {
      plan.send("SetSceneItemEnabled", {
        sceneName,
        sceneItemId: item.sceneItemId,
        sceneItemEnabled: savedItem.sceneItemEnabled,
      });
    }
  }
  return { changes: plan.changes, warnings };
}

// ------------------------------------------------------------------- apply

function resolveRefs(
  data: Record<string, unknown>,
  ids: Map<string, number>,
): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(data)) {
    if (isRef(value)) {
      const id = ids.get(value.ref);
      if (id === undefined) throw new Error(`no scene item for ${value.ref}`);
      out[key] = id;
    } else {
      out[key] = value;
    }
  }
  return out;
}

/** Send a plan in order; a failure names how far it got. */
export async function applyChanges(
  obs: ObsRequester,
  changes: Change[],
): Promise<void> {
  const ids = new Map<string, number>();
  for (const [index, change] of changes.entries()) {
    let response: Record<string, unknown>;
    try {
      response = await obs.request(
        change.requestType,
        resolveRefs(change.requestData, ids),
      );
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      throw new Error(
        `${message} (change ${
          index + 1
        } of ${changes.length}; ${index} sent before it)`,
      );
    }
    if (change.bind) ids.set(change.bind, Number(response.sceneItemId));
  }
}

/** A change as a line for a dry run or a run record. */
export function describeChange(change: Change): string {
  const data = JSON.stringify(
    change.requestData,
    (_key, value) => isRef(value) ? `<new item: ${value.ref}>` : value,
  );
  return `${change.requestType} ${data}`;
}
