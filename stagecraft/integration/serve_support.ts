// Copyright (C) 2026 System Initiative, Inc.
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

import type { SwampRepo } from "./harness.ts";

// swamp serve for the integration suite: started in a test repo without
// authentication, with its output collected, and stopped by SIGINT.

const decoder = new TextDecoder();

/** Collects a stream's text, and resolves the first match of a pattern. */
export function watchOutput(stream: ReadableStream<Uint8Array>) {
  let text = "";
  const waiters: { pattern: RegExp; resolve: (m: RegExpMatchArray) => void }[] =
    [];
  const done = (async () => {
    for await (const chunk of stream) {
      text += decoder.decode(chunk, { stream: true });
      for (const w of [...waiters]) {
        const m = text.match(w.pattern);
        if (m !== null) {
          waiters.splice(waiters.indexOf(w), 1);
          w.resolve(m);
        }
      }
    }
  })();
  return {
    text: () => text,
    done,
    match(pattern: RegExp): Promise<RegExpMatchArray> {
      const m = text.match(pattern);
      if (m !== null) return Promise.resolve(m);
      return new Promise((resolve) => waiters.push({ pattern, resolve }));
    },
  };
}

export async function within<T>(
  ms: number,
  what: string,
  p: Promise<T>,
): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      p,
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error(`timed out: ${what}`)), ms);
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}

/** A free port on 127.0.0.1, for swamp serve, which takes no port 0. */
export function freePort(): number {
  const listener = Deno.listen({ hostname: "127.0.0.1", port: 0 });
  const { port } = listener.addr as Deno.NetAddr;
  listener.close();
  return port;
}

/** Ends a spawned swamp, by SIGINT, then SIGKILL if it lingers. */
export async function stop(
  child: Deno.ChildProcess,
  outputs: { done: Promise<void> }[],
): Promise<void> {
  try {
    child.kill("SIGINT");
    await within(30_000, "swamp to exit", child.status);
  } catch {
    try {
      child.kill("SIGKILL");
    } catch {
      // Already gone.
    }
    await child.status;
  }
  await Promise.all(outputs.map((o) => o.done)).catch(() => {});
}

/** swamp serve in `repo`, without authentication, until stopped. */
export async function swampServe(repo: SwampRepo) {
  const port = freePort();
  const child = repo.spawn([
    "serve",
    "--port",
    String(port),
    "--auth-mode",
    "none",
  ]);
  const stdout = watchOutput(child.stdout);
  const stderr = watchOutput(child.stderr);
  const url = `http://127.0.0.1:${port}`;
  const ready = (async () => {
    for (;;) {
      try {
        const res = await fetch(`${url}/ready`);
        await res.body?.cancel();
        if (res.ok) return;
      } catch {
        // Not listening yet.
      }
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  })();
  await within(
    120_000,
    "swamp serve to be ready",
    Promise.race([
      ready,
      child.status.then((s) => {
        throw new Error(
          `swamp serve exited ${s.code}:\n${stdout.text()}\n${stderr.text()}`,
        );
      }),
    ]),
  );
  return { child, url, outputs: [stdout, stderr] };
}
