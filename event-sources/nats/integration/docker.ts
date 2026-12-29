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

/** NATS servers in Docker, each in a container of its own that is removed again. */

import { jetstreamManager } from "@nats-io/jetstream";
import type { JetStreamManager } from "@nats-io/jetstream";
import {
  connect,
  type ConnectionOptions,
  type NatsConnection,
} from "@nats-io/transport-node";

const IMAGE = "nats:2.15.4-alpine";
const READY_MS = 15_000;

export interface Broker extends AsyncDisposable {
  readonly address: string;
  /** Restarts the server at the same address; its streams are kept. */
  restart(): Promise<void>;
  /** An operator's connection. */
  connect(): Promise<Operator>;
}

export interface Operator extends AsyncDisposable {
  readonly connection: NatsConnection;
  readonly manager: JetStreamManager;
}

export async function run(command: string, args: string[]): Promise<string> {
  const { success, stdout, stderr } = await new Deno.Command(command, { args })
    .output();
  const decoder = new TextDecoder();
  if (!success) {
    throw new Error(`${command} ${args[0]}: ${decoder.decode(stderr)}`);
  }
  return decoder.decode(stdout).trim();
}

/** Fixed before the start, since Docker picks a new one at every restart. */
function freePort(): number {
  using listener = Deno.listen({ hostname: "127.0.0.1", port: 0 });
  return (listener.addr as Deno.NetAddr).port;
}

/**
 * Starts a server with JetStream and `config`. Files in `dir` are at `/c`.
 * `login` is how an operator connects. `readyOn` is an error that shows the
 * server is up, for one that no operator can connect to.
 */
export async function startBroker(
  { config = "", dir, login = {}, readyOn }: {
    config?: string;
    dir?: string;
    login?: Partial<ConnectionOptions>;
    readyOn?: RegExp;
  } = {},
): Promise<Broker> {
  const own = await Deno.makeTempDir();
  const name = `swamp-nats-test-${crypto.randomUUID().slice(0, 8)}`;
  const port = freePort();
  const address = `127.0.0.1:${port}`;
  const open = () =>
    connect({ servers: address, reconnect: false, timeout: 2_000, ...login });
  const ready = async () => {
    const deadline = Date.now() + READY_MS;
    while (true) {
      try {
        return await (await open()).close();
      } catch (error) {
        if (readyOn?.test(String(error))) return;
        if (Date.now() > deadline) {
          const logs = await new Deno.Command("docker", {
            args: ["logs", "--tail", "5", name],
          }).output();
          throw new Error(
            `NATS did not start: ${new TextDecoder().decode(logs.stderr)}`,
            { cause: error },
          );
        }
        await new Promise((resolve) => setTimeout(resolve, 100));
      }
    }
  };
  const dispose = async () => {
    await run("docker", ["rm", "--force", "--volumes", name]).catch(() => {});
    await Deno.remove(own, { recursive: true });
  };
  try {
    await Deno.writeTextFile(
      `${own}/nats.conf`,
      `port: 4222\njetstream {\n store_dir: "/data"\n}\n${config}\n`,
    );
    await Deno.chmod(own, 0o755);
    await run("docker", [
      "run",
      "--detach",
      `--name=${name}`,
      `--publish=127.0.0.1:${port}:4222`,
      `--volume=${own}/nats.conf:/etc/nats/test.conf:ro`,
      ...(dir ? [`--volume=${dir}:/c:ro`] : []),
      IMAGE,
      "--config",
      "/etc/nats/test.conf",
    ]);
    await ready();
  } catch (error) {
    await dispose();
    throw error;
  }
  return {
    address,
    restart: async () => {
      await run("docker", ["restart", "--time=1", name]);
      await ready();
    },
    connect: async () => {
      const connection = await open();
      return {
        connection,
        manager: await jetstreamManager(connection),
        [Symbol.asyncDispose]: () => connection.close(),
      };
    },
    [Symbol.asyncDispose]: dispose,
  };
}
