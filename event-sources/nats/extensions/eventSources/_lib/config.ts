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

/** The host of `host`, `host:port` or `nats://host:port`; undefined if it is none. */
function hostOf(server: string): string | undefined {
  const match = /^(?:nats:\/\/)?(\[[0-9a-f:.]+\]|[a-z0-9._-]+)(?::(\d{1,5}))?$/i
    .exec(
      server,
    );
  return match === null || Number(match[2] ?? 0) > 65535
    ? undefined
    : match[1].toLowerCase();
}

const server = z.string().refine(
  (value) => hostOf(value) !== undefined,
  "must be host, host:port or nats://host:port; set tls and auth in their own fields",
);

// NATS refuses these characters in a stream's or a durable's name
const name = z.string().regex(
  /^[^\s.*>/\\]+$/,
  "must not be empty or contain spaces, '.', '*', '>', '/' or '\\'",
);

const subject = z.string().regex(/^\S+$/, "must not contain spaces");

const start = z.union([
  z.literal("all"),
  z.literal("new"),
  z.strictObject({ sequence: z.int().positive() }),
  z.strictObject({ time: z.iso.datetime({ offset: true }) }),
], "must be all, new, { sequence: <number> } or { time: <quoted ISO time> }");

const secret = z.string().min(1).meta({ sensitive: true });

const auth = z.strictObject({
  user: z.string().min(1).optional(),
  password: secret.optional(),
  token: secret.optional(),
  nkeySeed: z.string().trim()
    .regex(/^SU[A-Z2-7]{56}$/, "must be a user seed, which starts with SU")
    .meta({ sensitive: true }).optional(),
  credentials: z.string().regex(
    /BEGIN NATS USER JWT[\s\S]+BEGIN USER NKEY SEED/,
    "must be the content of a .creds file, not its path",
  ).meta({ sensitive: true }).optional(),
}).refine(
  ({ user, password, token, nkeySeed, credentials }) =>
    (user === undefined) === (password === undefined) &&
    [user, token, nkeySeed, credentials].filter((v) => v !== undefined)
        .length === 1,
  "must hold exactly one of: user with password, token, nkeySeed, credentials",
);

const pem = z.string().regex(
  /-----BEGIN [A-Z0-9 ]+-----/,
  "must be PEM text, not a path; use @file=<path> to read a file",
);

const tls = z.strictObject({
  ca: pem.optional().describe("CAs to trust instead of the system's"),
  cert: pem.optional().describe("Client certificate"),
  key: pem.meta({ sensitive: true }).optional().describe("Client key"),
  handshakeFirst: z.boolean().default(false),
}).refine(
  ({ cert, key }) => (cert === undefined) === (key === undefined),
  "must hold both cert and key, or neither",
);

export const configSchema = z.strictObject({
  servers: z.array(server).min(1),
  stream: name,
  durable: name.describe("Durable consumer; one per event-sources entry"),
  subjects: z.array(subject).min(1).optional()
    .describe("Only messages on these subjects; every subject without it"),
  start: start.default("all").describe(
    "Where a durable that does not exist yet begins",
  ),
  ackWaitSeconds: z.int().min(5).max(86_400).default(30),
  auth: auth.optional(),
  tls: tls.optional(),
  allowPlaintextAuth: z.boolean().default(false),
}).refine(
  ({ servers, auth, tls, allowPlaintextAuth }) =>
    (auth?.password === undefined && auth?.token === undefined) ||
    tls !== undefined || allowPlaintextAuth ||
    servers.every((s) => LOCAL_HOSTS.includes(hostOf(s) ?? "")),
  "a password or token could cross the network in the clear: set tls (tls: {} is enough for a public CA), or allowPlaintextAuth: true",
);

export type NatsConfig = z.infer<typeof configSchema>;
