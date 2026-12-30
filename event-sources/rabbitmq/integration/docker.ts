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

/** RabbitMQ brokers in Docker, each in a container of its own that is removed again. */

import { Buffer } from "node:buffer";
import {
  type Channel,
  type ChannelModel,
  connect,
  type Options,
  type SocketOptions,
} from "amqplib";

/** Another release can be tried with RABBITMQ_IMAGE. */
const IMAGE = Deno.env.get("RABBITMQ_IMAGE") ?? "rabbitmq:4.4.2-alpine";
const READY_MS = 60_000;
/** How often a quorum queue reports its counts, in place of every 5 seconds. */
const TICK_MS = 100;
const LOGIN = { username: "guest", password: "guest" };

export interface Broker extends AsyncDisposable {
  readonly port: number;
  /** `amqp://` with a login. */
  readonly url: string;
  /** Restarts the broker at the same port; durable queues are kept. */
  restart(): Promise<void>;
  /** An operator's connection. */
  connect(): Promise<Operator>;
  /** Runs `rabbitmqctl`. */
  control(...args: string[]): Promise<string>;
  /** Messages in the queue, those a consumer holds included. */
  count(queue: string): Promise<number>;
}

export interface Operator extends AsyncDisposable {
  readonly channel: Channel;
  /** Returns once the broker has the message. */
  publish(
    queue: string,
    body: string,
    options?: Options.Publish,
  ): Promise<void>;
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

export const pause = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

/** Fixed before the start, since Docker picks a new one at every restart. */
function freePort(): number {
  using listener = Deno.listen({ hostname: "127.0.0.1", port: 0 });
  return (listener.addr as Deno.NetAddr).port;
}

/**
 * Starts a broker with the lines of `config`. Files in `dir` are at `/c`. With
 * `tls` it listens for TLS alone, and that is how an operator connects.
 */
export async function startBroker(
  { config = [], dir, tls }: {
    config?: string[];
    dir?: string;
    tls?: SocketOptions;
  } = {},
): Promise<Broker> {
  const own = await Deno.makeTempDir();
  const name = `swamp-rabbitmq-test-${crypto.randomUUID().slice(0, 8)}`;
  const port = freePort();
  const open = async (): Promise<ChannelModel> => {
    const connection = await connect({
      protocol: tls ? "amqps" : "amqp",
      hostname: "127.0.0.1",
      port,
      ...LOGIN,
    }, { timeout: 5_000, ...tls });
    connection.on("error", () => {});
    return connection;
  };
  // the port opens before the broker takes a login
  const ready = async () => {
    const deadline = Date.now() + READY_MS;
    while (true) {
      try {
        return await (await open()).close();
      } catch (error) {
        if (Date.now() > deadline) {
          const logs = await run("docker", ["logs", "--tail", "5", name]);
          throw new Error(`RabbitMQ did not start: ${logs}`, { cause: error });
        }
        await pause(250);
      }
    }
  };
  const dispose = async () => {
    await run("docker", ["rm", "--force", "--volumes", name]).catch(() => {});
    await Deno.remove(own, { recursive: true });
  };
  try {
    await Deno.writeTextFile(`${own}/20-test.conf`, `${config.join("\n")}\n`);
    await Deno.writeTextFile(
      `${own}/advanced.config`,
      `[{rabbit, [{quorum_tick_interval, ${TICK_MS}}]}].\n`,
    );
    await Deno.chmod(own, 0o755);
    await run("docker", [
      "run",
      "--detach",
      `--name=${name}`,
      // the broker's files are found by its host name after a restart
      "--hostname=rabbit",
      `--publish=127.0.0.1:${port}:${tls ? 5671 : 5672}`,
      `--volume=${own}/20-test.conf:/etc/rabbitmq/conf.d/20-test.conf:ro`,
      `--volume=${own}/advanced.config:/etc/rabbitmq/advanced.config:ro`,
      ...(dir ? [`--volume=${dir}:/c:ro`] : []),
      IMAGE,
    ]);
    await ready();
  } catch (error) {
    await dispose();
    throw error;
  }
  const control = (...args: string[]) =>
    run("docker", ["exec", name, "rabbitmqctl", "--quiet", ...args]);
  return {
    port,
    url: `amqp://${LOGIN.username}:${LOGIN.password}@127.0.0.1:${port}`,
    control,
    count: async (queue) => {
      const rows = await control("list_queues", "name", "messages");
      const row = rows.split("\n").map((line) => line.split("\t"))
        .find(([name]) => name === queue);
      return Number(row?.[1] ?? 0);
    },
    restart: async () => {
      await run("docker", ["restart", "--time=5", name]);
      await ready();
    },
    connect: async () => {
      const connection = await open();
      const channel = await connection.createConfirmChannel();
      return {
        channel,
        publish: async (queue, body, options) => {
          channel.sendToQueue(queue, Buffer.from(body), {
            persistent: true,
            messageId: crypto.randomUUID(),
            ...options,
          });
          await channel.waitForConfirms();
          // until the queue's counts include it
          await pause(3 * TICK_MS);
        },
        [Symbol.asyncDispose]: () => connection.close(),
      };
    },
    [Symbol.asyncDispose]: dispose,
  };
}

/** Each case has brokers of its own, so they need not wait for each other. */
export async function sideBySide(
  t: Deno.TestContext,
  cases: Record<string, () => Promise<void>>,
): Promise<void> {
  const passed = await Promise.all(
    Object.entries(cases).map(([name, fn]) =>
      t.step({
        name,
        fn,
        sanitizeOps: false,
        sanitizeResources: false,
        sanitizeExit: false,
      })
    ),
  );
  assertAll(passed);
}

function assertAll(passed: boolean[]): void {
  if (passed.includes(false)) throw new Error("a case failed");
}
