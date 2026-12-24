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

import { join } from "jsr:@std/path@1.1.4";

const NAME = /^\d+-[0-9a-f]{8}$/;

/** One attempt's own folder, held for as long as this process works in it. */
export interface AttemptFolder {
  /** The clone the agent works in. */
  readonly work: string;
  /** Files on their way to the checkout. */
  readonly staging: string;
  readonly index: string;
  /** Lets go of it, and removes it unless somebody should look at it. */
  end(options: { keep: boolean }): Promise<void>;
}

const missing = (error: unknown): undefined => {
  if (!(error instanceof Deno.errors.NotFound)) throw error;
};

/**
 * The attempts of one worker, in a folder beside the checkout. Each has a new
 * folder that nothing used before, and beside it a file that says whose it is,
 * locked while the worker runs. The system lets go of the lock when it dies.
 */
export class Attempts {
  readonly dir: string;

  constructor(checkout: string, private readonly worker: string) {
    this.dir = `${checkout}-attempts`;
  }

  async #requireFolder(): Promise<boolean> {
    const found = await Deno.lstat(this.dir).catch(missing);
    if (found && !found.isDirectory) {
      throw new Error(`"${this.dir}" is not a folder, and must be one`);
    }
    return found !== undefined;
  }

  /** Removes what this worker left, except what a live one still uses. */
  async tidy(): Promise<void> {
    if (!await this.#requireFolder()) return;
    const names: string[] = [];
    for await (const { name, isFile } of Deno.readDir(this.dir)) {
      const id = name.replace(/\.lock$/, "");
      if (isFile && id !== name && NAME.test(id)) names.push(id);
    }
    for (const id of names) {
      const path = join(this.dir, `${id}.lock`);
      const lock = await Deno.open(path, { read: true, write: true })
        .catch(missing);
      if (!lock) continue;
      try {
        if (!await lock.tryLock(true)) continue;
        if (await Deno.readTextFile(path) !== this.worker) continue;
        await this.#remove(id);
      } finally {
        lock.close();
      }
    }
    // Only when nothing is left in it, of this worker or another.
    await Deno.remove(this.dir).catch(() => {});
  }

  async #remove(id: string): Promise<void> {
    for (const name of [id, `${id}.new`, `${id}.index`]) {
      const path = join(this.dir, name);
      for (let tries = 1;; tries++) {
        try {
          await Deno.remove(path, { recursive: true }).catch(missing);
          break;
        } catch (error) {
          // Something that outlived its agent may still be writing in it.
          if (tries === 5) throw error;
          await new Promise((resolve) => setTimeout(resolve, 200));
        }
      }
    }
    await Deno.remove(join(this.dir, `${id}.lock`));
  }

  async start(attempt: number): Promise<AttemptFolder> {
    await this.#requireFolder();
    await Deno.mkdir(this.dir, { recursive: true });
    const id = `${attempt}-${crypto.randomUUID().slice(0, 8)}`;
    const at = (end: string) => join(this.dir, `${id}${end}`);
    const lock = await Deno.open(at(".lock"), {
      createNew: true,
      read: true,
      write: true,
    });
    try {
      await lock.lock(true);
      await lock.write(new TextEncoder().encode(this.worker));
      await Deno.mkdir(at(".new"));
    } catch (error) {
      lock.close();
      throw error;
    }
    return {
      work: at(""),
      staging: at(".new"),
      index: at(".index"),
      end: async ({ keep }) => {
        try {
          if (!keep) await this.#remove(id);
        } finally {
          lock.close();
        }
        if (!keep) await Deno.remove(this.dir).catch(() => {});
      },
    };
  }
}
