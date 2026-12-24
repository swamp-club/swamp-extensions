// Generated from agent-runner/extensions/models/_lib/ - do not edit this copy.
// Change the source, then run `deno task generate` in factory/_shared/.

/**
 * Binary downloads that cannot hang: a connection that delivers no bytes for
 * `stallMs` (waiting for the response included) is aborted, and a stalled or
 * dropped download is tried again. An HTTP error is not retried.
 */

export const DOWNLOAD_STALL_MS = 30_000;
export const DOWNLOAD_ATTEMPTS = 3;

export class DownloadStalledError extends Error {
  constructor(what: string, stallMs: number) {
    super(
      `Downloading ${what} stalled: no data for ${
        Math.round(stallMs / 1000)
      } seconds`,
    );
    this.name = "DownloadStalledError";
  }
}

export class DownloadHttpError extends Error {
  constructor(what: string, readonly status: number, statusText: string) {
    super(`Failed to download ${what}: ${status} ${statusText}`);
    this.name = "DownloadHttpError";
  }
}

export interface DownloadOptions {
  readonly signal?: AbortSignal;
  readonly stallMs?: number;
  readonly attempts?: number;
  /** told before each retry, with the reason the last attempt failed */
  readonly onRetry?: (attempt: number, reason: string) => void;
}

/**
 * Fetches `url` and hands its body to `consume` through a stream that fails
 * with DownloadStalledError once no chunk arrives for `stallMs`. One attempt:
 * a stream already consumed cannot be replayed.
 */
export async function fetchGuarded<T>(
  url: string,
  what: string,
  consume: (body: ReadableStream<Uint8Array<ArrayBuffer>>) => Promise<T>,
  options: Pick<DownloadOptions, "signal" | "stallMs"> = {},
): Promise<T> {
  const stallMs = options.stallMs ?? DOWNLOAD_STALL_MS;
  const stall = new AbortController();
  const signal = options.signal
    ? AbortSignal.any([options.signal, stall.signal])
    : stall.signal;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const arm = () => {
    clearTimeout(timer);
    timer = setTimeout(
      () => stall.abort(new DownloadStalledError(what, stallMs)),
      stallMs,
    );
  };
  arm();
  try {
    const resp = await fetch(url, { signal });
    // the answer arriving is progress: the body gets the full window too
    arm();
    if (!resp.ok || !resp.body) {
      await resp.body?.cancel();
      throw new DownloadHttpError(what, resp.status, resp.statusText);
    }
    const guarded = resp.body.pipeThrough(
      new TransformStream<Uint8Array<ArrayBuffer>, Uint8Array<ArrayBuffer>>({
        transform(chunk, controller) {
          arm();
          controller.enqueue(chunk);
        },
      }),
      { signal },
    );
    return await consume(guarded);
  } catch (error) {
    if (stall.signal.aborted && !options.signal?.aborted) {
      throw stall.signal.reason;
    }
    throw error;
  } finally {
    clearTimeout(timer);
  }
}

async function readAll(
  body: ReadableStream<Uint8Array<ArrayBuffer>>,
): Promise<Uint8Array> {
  return new Uint8Array(await new Response(body).arrayBuffer());
}

/** The whole body, tried again after a stall or a dropped connection. */
export async function downloadBytes(
  url: string,
  what: string,
  options: DownloadOptions = {},
): Promise<Uint8Array> {
  const attempts = options.attempts ?? DOWNLOAD_ATTEMPTS;
  for (let attempt = 1;; attempt++) {
    try {
      return await fetchGuarded(url, what, readAll, options);
    } catch (error) {
      const retriable = !(error instanceof DownloadHttpError) &&
        !options.signal?.aborted;
      if (!retriable || attempt >= attempts) throw error;
      options.onRetry?.(
        attempt + 1,
        error instanceof Error ? error.message : String(error),
      );
    }
  }
}
