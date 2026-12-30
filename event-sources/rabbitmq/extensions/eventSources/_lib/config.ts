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

import { z } from "npm:zod@4.6.7";

const LOCAL_HOSTS = ["localhost", "127.0.0.1", "[::1]"];

/** Where a RabbitMQ URL points, in the form amqplib takes. */
export interface Address {
  readonly protocol: "amqp" | "amqps";
  /** An IPv6 address has no brackets. */
  readonly hostname: string;
  readonly port: number;
  /** Without a login, amqplib uses RabbitMQ's default, guest. */
  readonly username?: string;
  readonly password?: string;
  /** Still percent-encoded: amqplib decodes it. */
  readonly vhost: string;
  readonly isLocal: boolean;
}

/** Takes the URL apart; undefined if it is not one the source can use. */
export function addressOf(url: string): Address | undefined {
  try {
    const parts = new URL(url);
    const secure = parts.protocol === "amqps:";
    if (!secure && parts.protocol !== "amqp:") return undefined;
    if (parts.hostname === "" || parts.search !== "" || parts.hash !== "") {
      return undefined;
    }
    const hasLogin = parts.username !== "" || parts.password !== "";
    return {
      protocol: secure ? "amqps" : "amqp",
      hostname: parts.hostname.replace(/^\[|\]$/g, ""),
      port: Number(parts.port) || (secure ? 5671 : 5672),
      ...(hasLogin
        ? {
          username: decodeURIComponent(parts.username),
          password: decodeURIComponent(parts.password),
        }
        : {}),
      vhost: parts.pathname.slice(1),
      isLocal: LOCAL_HOSTS.includes(parts.hostname.toLowerCase()),
    };
  } catch {
    // the error would repeat the URL, which can hold a password
    return undefined;
  }
}

const url = z.string().refine(
  (value) => addressOf(value) !== undefined,
  "must be amqp:// or amqps:// with a host, and optionally user:password@, a port and /<virtual host>; percent-encode special characters, and set options in their own fields",
).meta({ sensitive: true });

const id = z.discriminatedUnion(
  "from",
  [
    z.strictObject({ from: z.literal("message-id") }),
    z.strictObject({
      from: z.literal("header"),
      name: z.string().min(1).max(255),
    }),
    z.strictObject({ from: z.literal("body-hash") }),
  ],
  "must be { from: message-id }, { from: header, name: <header> } or { from: body-hash }",
);

const pem = z.string().regex(
  /-----BEGIN [A-Z0-9 ]+-----/,
  "must be PEM text, not a path; use @file=<path> to read a file",
);

const tls = z.strictObject({
  ca: pem.optional().describe("CAs to trust instead of the system's"),
  cert: pem.optional().describe("Client certificate"),
  key: pem.meta({ sensitive: true }).optional().describe("Client key"),
}).refine(
  ({ cert, key }) => (cert === undefined) === (key === undefined),
  "must hold both cert and key, or neither",
);

export const configSchema = z.strictObject({
  url,
  queue: z.string().min(1).refine(
    (value) => new TextEncoder().encode(value).length <= 255,
    "must be at most 255 bytes",
  ),
  id: id.default({ from: "message-id" }).describe(
    "What tells one message from another, and a repeat from a new one",
  ),
  heartbeatSeconds: z.int().min(5).max(3_600).default(30),
  ackTimeoutSeconds: z.int().min(5).max(30 * 86_400).optional().describe(
    "How long RabbitMQ lets a message be held; quorum queues only",
  ),
  tls: tls.optional(),
  allowPlaintextAuth: z.boolean().default(false),
}).refine(
  ({ url, tls }) => tls === undefined || addressOf(url)?.protocol !== "amqp",
  "tls has no effect on an amqp:// URL: use amqps://",
).refine(
  ({ url, allowPlaintextAuth }) => {
    const address = addressOf(url);
    return !address?.password || address.protocol === "amqps" ||
      address.isLocal || allowPlaintextAuth;
  },
  "the password could cross the network in the clear: use amqps://, or allowPlaintextAuth: true",
);

export type RabbitConfig = z.infer<typeof configSchema>;
