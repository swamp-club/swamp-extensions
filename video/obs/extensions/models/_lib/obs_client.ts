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
 * A minimal obs-websocket v5 client: connect, identify (with the
 * password challenge when OBS asks for one), then request and response.
 * Shared by every @swamp/video/obs method, and meant for #4105's recording
 * control too. It subscribes to no events.
 *
 * Nothing here logs, and no error message carries the password or the
 * strings derived from it.
 *
 * @module
 */

/** What a method needs from a connection: one request at a time. */
export interface ObsRequester {
  request(
    requestType: string,
    requestData?: Record<string, unknown>,
  ): Promise<Record<string, unknown>>;
}

/** A request OBS answered with a failure, carrying OBS's status code. */
export class ObsRequestError extends Error {
  constructor(
    readonly requestType: string,
    readonly code: number,
    comment: string,
  ) {
    super(`OBS refused ${requestType} (code ${code}): ${comment}`);
    this.name = "ObsRequestError";
  }
}

export interface ConnectOptions {
  url: string;
  password?: string;
  timeoutMs: number;
}

/** OBS closes with this code when the authentication string is wrong. */
const AUTHENTICATION_FAILED = 4009;
/**
 * How long to wait for the socket to finish closing. A frozen OBS, or a
 * host that never answers, never completes the close, and nothing is
 * waiting on it after this.
 */
const CLOSE_WAIT_MS = 1000;
const RPC_VERSION = 1;

async function sha256Base64(text: string): Promise<string> {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(text),
  );
  return btoa(String.fromCharCode(...new Uint8Array(digest)));
}

/** The v5 authentication string for a password, salt and challenge. */
export async function authString(
  password: string,
  salt: string,
  challenge: string,
): Promise<string> {
  return await sha256Base64(await sha256Base64(password + salt) + challenge);
}

interface Pending {
  requestType: string;
  resolve: (value: Record<string, unknown>) => void;
  reject: (error: Error) => void;
  timer: ReturnType<typeof setTimeout>;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export class ObsClient implements ObsRequester {
  #socket: WebSocket;
  #timeoutMs: number;
  #nextId = 1;
  #pending = new Map<string, Pending>();
  #failure: Error | undefined;
  #closed: Promise<void>;

  private constructor(socket: WebSocket, timeoutMs: number) {
    this.#socket = socket;
    this.#timeoutMs = timeoutMs;
    this.#closed = new Promise((resolve) => {
      socket.addEventListener("close", () => resolve());
    });
  }

  /** Open a connection and identify; rejects with a readable reason. */
  static connect(opts: ConnectOptions): Promise<ObsClient> {
    const socket = new WebSocket(opts.url, "obswebsocket.json");
    const client = new ObsClient(socket, opts.timeoutMs);
    return new Promise<ObsClient>((resolve, reject) => {
      let settled = false;
      const fail = (message: string) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        socket.onmessage = null;
        if (socket.readyState < WebSocket.CLOSING) socket.close();
        client.#waitClosed().then(() => reject(new Error(message)));
      };
      const timer = setTimeout(
        () => fail(`timed out connecting to OBS at ${opts.url}`),
        opts.timeoutMs,
      );
      socket.onerror = () =>
        fail(
          `could not connect to OBS at ${opts.url}: is OBS running, with ` +
            `Tools > WebSocket Server Settings > Enable WebSocket server on?`,
        );
      socket.onclose = (event) =>
        fail(
          event.code === AUTHENTICATION_FAILED
            ? "OBS refused the websocket password: check the password in your vault matches Tools > WebSocket Server Settings"
            : `OBS closed the connection while identifying (${event.code}${
              event.reason ? ` ${event.reason}` : ""
            })`,
        );
      socket.onmessage = async (event) => {
        let message: unknown;
        try {
          message = JSON.parse(String(event.data));
        } catch {
          fail("OBS sent a message that isn't JSON while identifying");
          return;
        }
        if (!isRecord(message) || !isRecord(message.d)) {
          fail("OBS sent a malformed message while identifying");
          return;
        }
        if (message.op === 0) {
          const hello = message.d;
          if (Number(hello.rpcVersion) < RPC_VERSION) {
            fail(
              `OBS speaks websocket RPC ${hello.rpcVersion}; obs-websocket v5 (OBS 28 or later) is needed`,
            );
            return;
          }
          const identify: Record<string, unknown> = {
            rpcVersion: RPC_VERSION,
            eventSubscriptions: 0,
          };
          const auth = hello.authentication;
          if (isRecord(auth)) {
            if (!opts.password) {
              fail(
                "OBS asks for a websocket password and none is set: set the obs instance's password global argument from your vault",
              );
              return;
            }
            identify.authentication = await authString(
              opts.password,
              String(auth.salt),
              String(auth.challenge),
            );
          }
          socket.send(JSON.stringify({ op: 1, d: identify }));
        } else if (message.op === 2) {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          socket.onmessage = (e) => client.#receive(String(e.data));
          socket.onerror = null;
          socket.onclose = (e) =>
            client.#failAll(
              new Error(
                `OBS closed the connection (${e.code}${
                  e.reason ? ` ${e.reason}` : ""
                })`,
              ),
            );
          resolve(client);
        }
      };
    });
  }

  request(
    requestType: string,
    requestData: Record<string, unknown> = {},
  ): Promise<Record<string, unknown>> {
    if (this.#failure) return Promise.reject(this.#failure);
    const requestId = String(this.#nextId++);
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.#pending.delete(requestId);
        reject(new Error(`OBS did not answer ${requestType} in time`));
      }, this.#timeoutMs);
      this.#pending.set(requestId, { requestType, resolve, reject, timer });
      this.#socket.send(
        JSON.stringify({ op: 6, d: { requestType, requestId, requestData } }),
      );
    });
  }

  /** Close the socket and wait until it has closed. */
  async close(): Promise<void> {
    this.#failAll(new Error("the OBS connection was closed"));
    if (this.#socket.readyState < WebSocket.CLOSING) this.#socket.close(1000);
    await this.#waitClosed();
  }

  /** The socket's close, or CLOSE_WAIT_MS, whichever comes first. */
  async #waitClosed(): Promise<void> {
    let timer: ReturnType<typeof setTimeout> | undefined;
    await Promise.race([
      this.#closed,
      new Promise<void>((resolve) => {
        timer = setTimeout(resolve, CLOSE_WAIT_MS);
      }),
    ]);
    clearTimeout(timer);
  }

  #receive(raw: string) {
    let message: unknown;
    try {
      message = JSON.parse(raw);
    } catch {
      this.#failAll(new Error("OBS sent a message that isn't JSON"));
      this.#socket.close();
      return;
    }
    // Events (op 5) and anything else unasked for are ignored.
    if (!isRecord(message) || message.op !== 7 || !isRecord(message.d)) return;
    const d = message.d;
    const pending = this.#pending.get(String(d.requestId));
    if (!pending) return;
    this.#pending.delete(String(d.requestId));
    clearTimeout(pending.timer);
    const status = d.requestStatus;
    if (!isRecord(status) || typeof status.result !== "boolean") {
      pending.reject(
        new Error(
          `OBS sent a malformed answer to ${pending.requestType} (no request status)`,
        ),
      );
    } else if (status.result) {
      pending.resolve(isRecord(d.responseData) ? d.responseData : {});
    } else {
      pending.reject(
        new ObsRequestError(
          pending.requestType,
          Number(status.code),
          typeof status.comment === "string" ? status.comment : "no detail",
        ),
      );
    }
  }

  #failAll(error: Error) {
    this.#failure ??= error;
    for (const pending of this.#pending.values()) {
      clearTimeout(pending.timer);
      pending.reject(error);
    }
    this.#pending.clear();
  }
}
