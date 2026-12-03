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
 * A fake OBS for tests: obs-websocket v5 on a local port, over an in-memory
 * scene collection. It answers the requests @swamp/video/obs sends the way
 * protocol.md describes them (status codes included), fails loudly on any
 * other request, and records every request it gets.
 *
 * Like OBS: scenes are sources too; removing an input or a scene removes
 * every scene item showing it; new scene items go on top; a scene item
 * index counts from the bottom.
 *
 * @module
 */

import { authString } from "./obs_client.ts";

export interface FakeItem {
  sceneItemId: number;
  sourceName: string;
  enabled: boolean;
  transform: Record<string, unknown>;
}

export interface FakeFilter {
  filterName: string;
  filterKind: string;
  filterSettings: Record<string, unknown>;
}

export interface FakeSource {
  name: string;
  /** An input kind, or "scene". */
  kind: string;
  settings: Record<string, unknown>;
  filters: FakeFilter[];
  /** Scene items, bottom to top (scenes only). */
  items: FakeItem[];
}

export interface FakeObsOptions {
  password?: string;
  obsVersion?: string;
  canvas?: { width: number; height: number };
  collection?: string;
  inputKinds?: string[];
  /** Null: an obs-websocket without GetSourceFilterKindList. */
  filterKinds?: string[] | null;
}

export interface RecordedRequest {
  requestType: string;
  requestData: Record<string, unknown>;
}

const SALT = "c2FsdA==";
const CHALLENGE = "Y2hhbGxlbmdl";

class RequestFailure extends Error {
  constructor(readonly code: number, comment: string) {
    super(comment);
  }
}

const NOT_FOUND = 600;
const ALREADY_EXISTS = 601;
const WRONG_TYPE = 602;
const OUT_OF_RANGE = 402;
const UNKNOWN_REQUEST = 204;

const DEFAULT_TRANSFORM = {
  positionX: 0,
  positionY: 0,
  rotation: 0,
  scaleX: 1,
  scaleY: 1,
  alignment: 5,
  boundsType: "OBS_BOUNDS_NONE",
  boundsAlignment: 0,
  boundsWidth: 0,
  boundsHeight: 0,
  cropLeft: 0,
  cropRight: 0,
  cropTop: 0,
  cropBottom: 0,
  cropToBounds: false,
};

export class FakeObs {
  readonly requests: RecordedRequest[] = [];
  recording = false;
  streaming = false;
  readonly sources = new Map<string, FakeSource>();
  /** Scene names in the Scenes list order. */
  readonly sceneOrder: string[] = [];
  /** Source sizes to report instead of the defaults (0x0: not picked yet). */
  readonly sizes = new Map<string, { width: number; height: number }>();
  #nextItemId = 1;
  #options: Required<Omit<FakeObsOptions, "password" | "filterKinds">> & {
    password?: string;
    filterKinds: string[] | null;
  };
  #server: Deno.HttpServer<Deno.NetAddr>;
  #sockets = new Set<WebSocket>();

  private constructor(options: FakeObsOptions) {
    this.#options = {
      password: options.password,
      obsVersion: options.obsVersion ?? "31.0.2",
      canvas: options.canvas ?? { width: 1920, height: 1080 },
      collection: options.collection ?? "Untitled",
      inputKinds: options.inputKinds ??
        [
          "image_source",
          "ffmpeg_source",
          "v4l2_input",
          "pipewire-screen-capture-source",
        ],
      filterKinds: options.filterKinds === undefined
        ? ["mask_filter_v2", "crop_filter", "color_filter_v2"]
        : options.filterKinds,
    };
    this.#server = Deno.serve(
      { port: 0, hostname: "127.0.0.1", onListen: () => {} },
      (req) => this.#upgrade(req),
    );
  }

  static start(options: FakeObsOptions = {}): FakeObs {
    return new FakeObs(options);
  }

  get port(): number {
    return this.#server.addr.port;
  }

  /** Connection global arguments for this fake. */
  globalArgs(password = this.#options.password): Record<string, unknown> {
    return { host: "127.0.0.1", port: this.port, password, timeoutMs: 5000 };
  }

  async close(): Promise<void> {
    for (const socket of this.#sockets) {
      if (socket.readyState < WebSocket.CLOSING) socket.close(1001);
    }
    await this.#server.shutdown();
  }

  // ----------------------------------------------------------- set-up

  addScene(name: string): this {
    this.#createScene(name);
    return this;
  }

  addInput(
    scene: string,
    name: string,
    kind: string,
    options: { enabled?: boolean; transform?: Record<string, unknown> } = {},
  ): this {
    if (!this.sources.has(name)) {
      this.sources.set(name, {
        name,
        kind,
        settings: {},
        filters: [],
        items: [],
      });
    }
    const item = this.#addItem(
      this.#scene(scene),
      name,
      options.enabled ?? true,
    );
    Object.assign(item.transform, options.transform ?? {});
    return this;
  }

  /** The collection as OBS would save it, without its id counter. */
  state(): unknown {
    const sources = [...this.sources.values()]
      .sort((a, b) => a.name.localeCompare(b.name));
    return structuredClone({ scenes: [...this.sceneOrder], sources });
  }

  /** Requests that change something (not Get*). */
  writes(): RecordedRequest[] {
    return this.requests.filter((r) => !r.requestType.startsWith("Get"));
  }

  item(scene: string, sourceName: string): FakeItem | undefined {
    return this.sources.get(scene)?.items.find((i) =>
      i.sourceName === sourceName
    );
  }

  // ----------------------------------------------------------- server

  #upgrade(req: Request): Response {
    const { socket, response } = Deno.upgradeWebSocket(req, {
      protocol: "obswebsocket.json",
    });
    this.#sockets.add(socket);
    socket.onclose = () => this.#sockets.delete(socket);
    socket.onopen = () => {
      const d: Record<string, unknown> = {
        obsWebSocketVersion: "5.5.4",
        rpcVersion: 1,
      };
      if (this.#options.password) {
        d.authentication = { salt: SALT, challenge: CHALLENGE };
      }
      socket.send(JSON.stringify({ op: 0, d }));
    };
    socket.onmessage = async (event) => {
      const message = JSON.parse(String(event.data));
      if (message.op === 1) {
        if (this.#options.password) {
          const want = await authString(
            this.#options.password,
            SALT,
            CHALLENGE,
          );
          if (message.d.authentication !== want) {
            socket.close(4009, "Authentication failed.");
            return;
          }
        }
        socket.send(JSON.stringify({ op: 2, d: { negotiatedRpcVersion: 1 } }));
      } else if (message.op === 6) {
        const { requestType, requestId } = message.d;
        const requestData = message.d.requestData ?? {};
        this.requests.push({
          requestType,
          requestData: structuredClone(requestData),
        });
        let d: Record<string, unknown>;
        try {
          const responseData = this.#handle(requestType, requestData);
          d = {
            requestType,
            requestId,
            requestStatus: { result: true, code: 100 },
            responseData,
          };
        } catch (error) {
          if (!(error instanceof RequestFailure)) throw error;
          d = {
            requestType,
            requestId,
            requestStatus: {
              result: false,
              code: error.code,
              comment: error.message,
            },
          };
        }
        socket.send(JSON.stringify({ op: 7, d }));
      }
    };
    return response;
  }

  // ---------------------------------------------------------- helpers

  #createScene(name: string): FakeSource {
    if (this.sources.has(name)) {
      throw new RequestFailure(
        ALREADY_EXISTS,
        `A source already exists by that scene name.`,
      );
    }
    const scene: FakeSource = {
      name,
      kind: "scene",
      settings: {},
      filters: [],
      items: [],
    };
    this.sources.set(name, scene);
    this.sceneOrder.push(name);
    return scene;
  }

  #source(name: unknown): FakeSource {
    const source = this.sources.get(String(name));
    if (!source) {
      throw new RequestFailure(
        NOT_FOUND,
        `No source was found by the name of \`${name}\`.`,
      );
    }
    return source;
  }

  #scene(name: unknown): FakeSource {
    const source = this.#source(name);
    if (source.kind !== "scene") {
      throw new RequestFailure(
        WRONG_TYPE,
        "The specified source is not a scene.",
      );
    }
    return source;
  }

  #input(name: unknown): FakeSource {
    const source = this.#source(name);
    if (source.kind === "scene") {
      throw new RequestFailure(
        WRONG_TYPE,
        "The specified source is not an input.",
      );
    }
    return source;
  }

  #item(data: Record<string, unknown>): { scene: FakeSource; item: FakeItem } {
    const scene = this.#scene(data.sceneName);
    const item = scene.items.find((i) => i.sceneItemId === data.sceneItemId);
    if (!item) {
      throw new RequestFailure(
        NOT_FOUND,
        `No scene items were found in the specified scene by that ID.`,
      );
    }
    return { scene, item };
  }

  #addItem(scene: FakeSource, sourceName: string, enabled: boolean): FakeItem {
    const item: FakeItem = {
      sceneItemId: this.#nextItemId++,
      sourceName,
      enabled,
      transform: { ...DEFAULT_TRANSFORM },
    };
    scene.items.push(item);
    return item;
  }

  #dropItemsOf(name: string) {
    for (const source of this.sources.values()) {
      source.items = source.items.filter((i) => i.sourceName !== name);
    }
  }

  #sourceSize(name: string): { width: number; height: number } {
    const size = this.sizes.get(name);
    if (size) return size;
    const source = this.sources.get(name);
    if (!source || source.kind === "scene" || source.kind === "image_source") {
      return this.#options.canvas;
    }
    return source.kind === "v4l2_input"
      ? { width: 1280, height: 720 }
      : { width: 2560, height: 1440 };
  }

  #handle(
    type: string,
    data: Record<string, unknown>,
  ): Record<string, unknown> {
    switch (type) {
      case "GetVersion":
        return {
          obsVersion: this.#options.obsVersion,
          obsWebSocketVersion: "5.5.4",
          rpcVersion: 1,
          availableRequests: HANDLED.filter((r) =>
            r !== "GetSourceFilterKindList" || this.#options.filterKinds
          ),
          platform: "ubuntu",
        };
      case "GetVideoSettings": {
        const { width, height } = this.#options.canvas;
        return {
          baseWidth: width,
          baseHeight: height,
          outputWidth: width,
          outputHeight: height,
          fpsNumerator: 30,
          fpsDenominator: 1,
        };
      }
      case "GetRecordStatus":
        return { outputActive: this.recording, outputPaused: false };
      case "GetStreamStatus":
        return { outputActive: this.streaming };
      case "GetSceneCollectionList":
        return {
          currentSceneCollectionName: this.#options.collection,
          sceneCollections: [this.#options.collection],
        };
      case "GetSceneList":
        return {
          currentProgramSceneName: this.sceneOrder[0] ?? null,
          scenes: this.sceneOrder.map((sceneName, i) => ({
            sceneName,
            sceneUuid: `uuid-${sceneName}`,
            sceneIndex: this.sceneOrder.length - 1 - i,
          })),
        };
      case "GetSceneItemList": {
        const scene = this.#scene(data.sceneName);
        return {
          sceneItems: scene.items.map((item, index) => {
            const source = this.sources.get(item.sourceName)!;
            const size = this.#sourceSize(item.sourceName);
            return {
              sceneItemId: item.sceneItemId,
              sceneItemIndex: index,
              sceneItemEnabled: item.enabled,
              sceneItemLocked: false,
              sceneItemBlendMode: "OBS_BLEND_NORMAL",
              sourceName: item.sourceName,
              sourceUuid: `uuid-${item.sourceName}`,
              sourceType: source.kind === "scene"
                ? "OBS_SOURCE_TYPE_SCENE"
                : "OBS_SOURCE_TYPE_INPUT",
              inputKind: source.kind === "scene" ? null : source.kind,
              isGroup: source.kind === "scene" ? false : null,
              sceneItemTransform: {
                ...item.transform,
                sourceWidth: size.width,
                sourceHeight: size.height,
              },
            };
          }),
        };
      }
      case "GetInputList":
        return {
          inputs: [...this.sources.values()]
            .filter((s) => s.kind !== "scene")
            .map((s) => ({
              inputName: s.name,
              inputKind: s.kind,
              unversionedInputKind: s.kind,
            })),
        };
      case "GetInputSettings": {
        const input = this.#input(data.inputName);
        return {
          inputSettings: structuredClone(input.settings),
          inputKind: input.kind,
        };
      }
      case "GetSourceFilterList":
        return {
          filters: this.#source(data.sourceName).filters.map((f, i) => ({
            ...structuredClone(f),
            filterIndex: i,
            filterEnabled: true,
          })),
        };
      case "GetInputKindList":
        return { inputKinds: [...this.#options.inputKinds] };
      case "GetSourceFilterKindList":
        if (!this.#options.filterKinds) break;
        return { sourceFilterKinds: [...this.#options.filterKinds] };
      case "CreateInput": {
        const scene = this.#scene(data.sceneName);
        const name = String(data.inputName);
        if (this.sources.has(name)) {
          throw new RequestFailure(
            ALREADY_EXISTS,
            "A source already exists by that input name.",
          );
        }
        if (!this.#options.inputKinds.includes(String(data.inputKind))) {
          throw new RequestFailure(
            OUT_OF_RANGE,
            "Your specified input kind is not supported by OBS.",
          );
        }
        this.sources.set(name, {
          name,
          kind: String(data.inputKind),
          settings: structuredClone(asRecord(data.inputSettings)),
          filters: [],
          items: [],
        });
        const item = this.#addItem(
          scene,
          name,
          data.sceneItemEnabled !== false,
        );
        return { inputUuid: `uuid-${name}`, sceneItemId: item.sceneItemId };
      }
      case "SetInputSettings": {
        const input = this.#input(data.inputName);
        const settings = structuredClone(asRecord(data.inputSettings));
        input.settings = data.overlay === false
          ? settings
          : { ...input.settings, ...settings };
        return {};
      }
      case "RemoveInput": {
        const input = this.#input(data.inputName);
        this.sources.delete(input.name);
        this.#dropItemsOf(input.name);
        return {};
      }
      case "CreateScene": {
        this.#createScene(String(data.sceneName));
        return { sceneUuid: `uuid-${data.sceneName}` };
      }
      case "RemoveScene": {
        const scene = this.#scene(data.sceneName);
        this.sources.delete(scene.name);
        this.sceneOrder.splice(this.sceneOrder.indexOf(scene.name), 1);
        this.#dropItemsOf(scene.name);
        return {};
      }
      case "CreateSceneItem": {
        const scene = this.#scene(data.sceneName);
        const source = this.#source(data.sourceName);
        if (source === scene) {
          throw new RequestFailure(
            OUT_OF_RANGE,
            "You cannot create scene item of a scene within itself.",
          );
        }
        const item = this.#addItem(
          scene,
          source.name,
          data.sceneItemEnabled !== false,
        );
        return { sceneItemId: item.sceneItemId };
      }
      case "RemoveSceneItem": {
        const { scene, item } = this.#item(data);
        scene.items.splice(scene.items.indexOf(item), 1);
        return {};
      }
      case "SetSceneItemTransform": {
        const { item } = this.#item(data);
        const t = asRecord(data.sceneItemTransform);
        for (const key of ["boundsWidth", "boundsHeight"]) {
          if (key in t && Number(t[key]) < 1) {
            throw new RequestFailure(
              OUT_OF_RANGE,
              `The field ${key} must be at least 1.`,
            );
          }
        }
        for (const key of ["scaleX", "scaleY"]) {
          if (key in t && Number(t[key]) === 0) {
            throw new RequestFailure(
              OUT_OF_RANGE,
              `The field ${key} cannot be 0.`,
            );
          }
        }
        for (const [key, value] of Object.entries(t)) {
          if (key in DEFAULT_TRANSFORM) item.transform[key] = value;
        }
        return {};
      }
      case "SetSceneItemIndex": {
        const { scene, item } = this.#item(data);
        const index = Number(data.sceneItemIndex);
        if (!(index >= 0)) {
          throw new RequestFailure(
            OUT_OF_RANGE,
            "The field sceneItemIndex must be at least 0.",
          );
        }
        scene.items.splice(scene.items.indexOf(item), 1);
        scene.items.splice(Math.min(index, scene.items.length), 0, item);
        return {};
      }
      case "SetSceneItemEnabled": {
        const { item } = this.#item(data);
        item.enabled = Boolean(data.sceneItemEnabled);
        return {};
      }
      case "CreateSourceFilter": {
        const source = this.#source(data.sourceName);
        if (source.filters.some((f) => f.filterName === data.filterName)) {
          throw new RequestFailure(
            ALREADY_EXISTS,
            "A filter already exists by that name.",
          );
        }
        if (
          this.#options.filterKinds &&
          !this.#options.filterKinds.includes(String(data.filterKind))
        ) {
          throw new RequestFailure(
            OUT_OF_RANGE,
            "Your specified filter kind is not supported by OBS.",
          );
        }
        source.filters.push({
          filterName: String(data.filterName),
          filterKind: String(data.filterKind),
          filterSettings: structuredClone(asRecord(data.filterSettings)),
        });
        return {};
      }
      case "SetSourceFilterSettings": {
        const filter = this.#filter(data);
        const settings = structuredClone(asRecord(data.filterSettings));
        filter.filterSettings = data.overlay === false
          ? settings
          : { ...filter.filterSettings, ...settings };
        return {};
      }
      case "RemoveSourceFilter": {
        const source = this.#source(data.sourceName);
        const filter = this.#filter(data);
        source.filters.splice(source.filters.indexOf(filter), 1);
        return {};
      }
    }
    throw new RequestFailure(
      UNKNOWN_REQUEST,
      `Your request type \`${type}\` is not valid.`,
    );
  }

  #filter(data: Record<string, unknown>): FakeFilter {
    const filter = this.#source(data.sourceName).filters.find((f) =>
      f.filterName === data.filterName
    );
    if (!filter) {
      throw new RequestFailure(
        NOT_FOUND,
        "No filter was found in the source by that name.",
      );
    }
    return filter;
  }
}

const HANDLED = [
  "GetVersion",
  "GetVideoSettings",
  "GetRecordStatus",
  "GetStreamStatus",
  "GetSceneCollectionList",
  "GetSceneList",
  "GetSceneItemList",
  "GetInputList",
  "GetInputSettings",
  "GetSourceFilterList",
  "GetInputKindList",
  "GetSourceFilterKindList",
  "CreateInput",
  "SetInputSettings",
  "RemoveInput",
  "CreateScene",
  "RemoveScene",
  "CreateSceneItem",
  "RemoveSceneItem",
  "SetSceneItemTransform",
  "SetSceneItemIndex",
  "SetSceneItemEnabled",
  "CreateSourceFilter",
  "SetSourceFilterSettings",
  "RemoveSourceFilter",
];

function asRecord(value: unknown): Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? value as Record<string, unknown>
    : {};
}
