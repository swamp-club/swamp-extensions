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

/**
 * Credential loading on an EC2 instance profile (swamp-club #5727, #5729).
 *
 * These tests run the AWS SDK's real default credential chain against a mock
 * instance metadata service (IMDSv2) served from `Deno.serve`, pointed at by
 * `AWS_EC2_METADATA_SERVICE_ENDPOINT`, with every other credential source
 * removed from the environment. S3 itself is the in-process emulator.
 *
 * Every test uses `sanitizeResources: false` and `sanitizeOps: false`: the
 * SDK's node:http agents keep sockets to both mock servers alive past the
 * test, and the IMDS client's timeout timers can outlive a failed request.
 */

import { assert, assertEquals, assertRejects } from "jsr:@std/assert@1.0.19";
import {
  GetObjectCommand,
  S3Client as AwsS3Client,
} from "npm:@aws-sdk/client-s3@3.1177.0";
import {
  DEFAULT_CREDENTIAL_MAX_RETRIES,
  DEFAULT_CREDENTIAL_TIMEOUT_MS,
  installSignedIdentityCapture,
  resetSharedCredentialProvidersForTests,
  resolveCredentialOptions,
  S3Client,
  type S3ClientConfig,
  S3OperationError,
  signedIdentityForTests,
} from "./s3_client.ts";
import {
  createS3EmulatorHandler,
  type S3EmulatorState,
} from "./s3_emulator_test_util.ts";
import { S3Lock } from "./s3_lock.ts";

const IMDS_TOKEN_PATH = "/latest/api/token";
const IMDS_CREDS_PATH = "/latest/meta-data/iam/security-credentials/";
const ROLE = "swamp-test-role";

/** What the mock IMDS was asked, by request kind. */
interface ImdsCounts {
  token: number;
  role: number;
  creds: number;
}

/**
 * Decides how the mock IMDS answers. `"ok"` serves the request; `"fail"`
 * answers 500; a number delays the answer that many ms; `"hang"` never
 * answers until the test ends.
 */
type ImdsBehaviour = (
  kind: keyof ImdsCounts,
  counts: ImdsCounts,
) => "ok" | "fail" | "hang" | number;

const ENV_TO_CLEAR = [
  "AWS_ACCESS_KEY_ID",
  "AWS_SECRET_ACCESS_KEY",
  "AWS_SESSION_TOKEN",
  "AWS_PROFILE",
  "AWS_DEFAULT_PROFILE",
  "AWS_WEB_IDENTITY_TOKEN_FILE",
  "AWS_ROLE_ARN",
  "AWS_CONTAINER_CREDENTIALS_RELATIVE_URI",
  "AWS_CONTAINER_CREDENTIALS_FULL_URI",
  "AWS_EC2_METADATA_DISABLED",
  "AWS_EC2_METADATA_V1_DISABLED",
  "AWS_EC2_METADATA_SERVICE_ENDPOINT_MODE",
  "SWAMP_S3_CREDENTIAL_TIMEOUT_MS",
  "SWAMP_S3_CREDENTIAL_MAX_RETRIES",
  "SWAMP_S3_REQUEST_TIMEOUT_MS",
];
const ENV_TO_SET = [
  "AWS_CONFIG_FILE",
  "AWS_SHARED_CREDENTIALS_FILE",
  "AWS_EC2_METADATA_SERVICE_ENDPOINT",
];

interface Harness {
  counts: ImdsCounts;
  s3State: S3EmulatorState;
  client: (overrides?: Partial<S3ClientConfig>) => S3Client;
}

async function withInstanceProfile(
  behaviour: ImdsBehaviour,
  fn: (h: Harness) => Promise<void>,
  s3Override?: (
    req: Request,
  ) => Response | undefined | Promise<Response | undefined>,
): Promise<void> {
  const counts: ImdsCounts = { token: 0, role: 0, creds: 0 };
  let release!: () => void;
  const ended = new Promise<void>((resolve) => release = resolve);

  const imds = Deno.serve({ port: 0, onListen() {} }, async (req) => {
    const path = new URL(req.url).pathname;
    let kind: keyof ImdsCounts;
    if (req.method === "PUT" && path === IMDS_TOKEN_PATH) kind = "token";
    else if (req.method === "GET" && path === IMDS_CREDS_PATH) kind = "role";
    else if (req.method === "GET" && path === IMDS_CREDS_PATH + ROLE) {
      kind = "creds";
    } else return new Response("not found", { status: 404 });
    counts[kind]++;

    const answer = behaviour(kind, counts);
    if (answer === "hang") {
      await ended;
      return new Response("gone", { status: 500 });
    }
    if (typeof answer === "number") {
      await Promise.race([
        new Promise((r) => setTimeout(r, answer)),
        ended,
      ]);
    }
    if (answer === "fail") return new Response("throttled", { status: 500 });
    if (kind === "token") return new Response("mock-imds-token");
    if (kind === "role") return new Response(ROLE);
    return Response.json({
      Code: "Success",
      Type: "AWS-HMAC",
      AccessKeyId: `ASIAMOCK${counts.creds}`,
      SecretAccessKey: "mock-secret",
      Token: "mock-session-token",
      Expiration: new Date(
        Date.now() +
          (firstCredentialsExpireSoon && counts.creds === 1
            ? 4 * 60_000
            : 6 * 3600_000),
      ).toISOString(),
      LastUpdated: new Date().toISOString(),
    });
  });
  const { handler, state } = createS3EmulatorHandler();
  const s3 = Deno.serve(
    { port: 0, onListen() {} },
    async (req) => (await s3Override?.(req)) ?? handler(req),
  );

  const prior = new Map<string, string | undefined>();
  for (const name of [...ENV_TO_CLEAR, ...ENV_TO_SET]) {
    prior.set(name, Deno.env.get(name));
  }
  const emptyFile = await Deno.makeTempFile({ prefix: "swamp-empty-aws-" });
  for (const name of ENV_TO_CLEAR) Deno.env.delete(name);
  Deno.env.set("AWS_CONFIG_FILE", emptyFile);
  Deno.env.set("AWS_SHARED_CREDENTIALS_FILE", emptyFile);
  Deno.env.set(
    "AWS_EC2_METADATA_SERVICE_ENDPOINT",
    `http://127.0.0.1:${(imds.addr as Deno.NetAddr).port}`,
  );
  resetSharedCredentialProvidersForTests();

  const endpoint = `http://127.0.0.1:${(s3.addr as Deno.NetAddr).port}`;
  try {
    await fn({
      counts,
      s3State: state,
      client: (overrides) =>
        new S3Client({
          bucket: "test-bucket",
          region: "us-east-1",
          endpoint,
          forcePathStyle: true,
          ...overrides,
        }),
    });
  } finally {
    resetSharedCredentialProvidersForTests();
    release();
    for (const [name, value] of prior) {
      if (value === undefined) Deno.env.delete(name);
      else Deno.env.set(name, value);
    }
    await Deno.remove(emptyFile).catch(() => {});
    await imds.shutdown();
    await s3.shutdown();
  }
}

const IMDS_TEST = { sanitizeResources: false, sanitizeOps: false };

/**
 * When set, the first credentials the mock IMDS serves expire in 4 minutes:
 * inside the SDK's 5-minute window, so the provider renews them in the
 * background the moment they are handed out.
 */
let firstCredentialsExpireSoon = false;

// --- The reporter's failure ------------------------------------------------

Deno.test({
  ...IMDS_TEST,
  name:
    "instance profile: IMDS that always fails gives a neutral error after bounded retries",
  fn: () =>
    withInstanceProfile(() => "fail", async ({ counts, client }) => {
      const err = await assertRejects(
        () =>
          client().putObjectConditional(".datastore.lock", new Uint8Array(1)),
        S3OperationError,
      );
      assert(
        err.message.startsWith(
          "Datastore could not load AWS credentials from the credential chain",
        ),
        `expected the credentials-unavailable hint, got: ${err.message}`,
      );
      assert(
        err.message.includes("Could not load credentials from any providers"),
        `expected the SDK reason to be kept, got: ${err.message}`,
      );
      assert(
        !/sso login|session expired/i.test(err.message),
        `expected no SSO advice, got: ${err.message}`,
      );
      // 4 client attempts, each a full chain resolution whose IMDS role read
      // the SDK retries DEFAULT_CREDENTIAL_MAX_RETRIES times.
      assertEquals(counts.role, 4 * (1 + DEFAULT_CREDENTIAL_MAX_RETRIES));
      assertEquals(counts.creds, 0);
    }),
});

Deno.test({
  ...IMDS_TEST,
  name:
    "instance profile: a transient IMDS failure is retried and the operation succeeds",
  fn: () =>
    // The first chain resolution fails (its 1 + 2 role reads all 500), the
    // second is served.
    withInstanceProfile(
      (kind, counts) =>
        kind === "role" && counts.role <= 1 + DEFAULT_CREDENTIAL_MAX_RETRIES
          ? "fail"
          : "ok",
      async ({ client, s3State }) => {
        const created = await client().putObjectConditional(
          "k",
          new TextEncoder().encode("v"),
        );
        assert(created);
        // The failed attempt never reached S3: exactly one write landed.
        assertEquals(
          s3State.requests.filter((r) => r.method === "PUT").length,
          1,
        );
      },
    ),
});

// --- One shared provider ----------------------------------------------------

Deno.test({
  ...IMDS_TEST,
  name:
    "instance profile: 8 concurrent clients fetch credentials from IMDS once",
  fn: () =>
    withInstanceProfile(() => "ok", async ({ counts, client }) => {
      const writer = client();
      await writer.putObject("shared", new TextEncoder().encode("x"));
      // The writer's own resolution already happened; reset the counts so
      // the assertion is about the 8 new clients alone.
      counts.token = counts.role = counts.creds = 0;
      const clients = Array.from({ length: 8 }, () => client());
      await Promise.all(clients.map((c) => c.getObject("shared")));
      // Before swamp-club #5729 every client resolved on its own: 8 of each.
      assertEquals(counts, { token: 0, role: 0, creds: 0 });
    }),
});

Deno.test({
  ...IMDS_TEST,
  name: "instance profile: concurrent first use shares one IMDSv2 resolution",
  fn: () =>
    withInstanceProfile(() => "ok", async ({ counts, client }) => {
      const clients = Array.from({ length: 8 }, () => client());
      await Promise.all(
        clients.map((c, i) => c.putObject(`k${i}`, new Uint8Array(1))),
      );
      assertEquals(counts, { token: 1, role: 1, creds: 1 });
    }),
});

// --- Tolerance options ------------------------------------------------------

Deno.test({
  ...IMDS_TEST,
  name: "instance profile: credentialTimeoutMs lets a slow IMDS answer in time",
  fn: () =>
    // 2.5s is past the 2s default but inside the 4s configured.
    withInstanceProfile(
      (kind) => kind === "creds" ? 2500 : "ok",
      async ({ counts, client }) => {
        await client({ credentialTimeoutMs: 4000 }).putObject(
          "k",
          new Uint8Array(1),
        );
        assertEquals(counts.creds, 1);
      },
    ),
});

// --- Every operation retries, the lock included ---------------------------

Deno.test({
  ...IMDS_TEST,
  name:
    "instance profile: S3Lock.acquire survives a transient credential failure",
  fn: () =>
    withInstanceProfile(
      (kind, counts) =>
        kind === "role" && counts.role <= 1 + DEFAULT_CREDENTIAL_MAX_RETRIES
          ? "fail"
          : "ok",
      async ({ client }) => {
        const lock = new S3Lock(client());
        await lock.acquire();
        await lock.release();
      },
    ),
});

// --- The retry is bounded -------------------------------------------------

Deno.test({
  ...IMDS_TEST,
  name: "instance profile: an aborted signal stops the credential retry",
  fn: () =>
    withInstanceProfile(() => "fail", async ({ client }) => {
      const controller = new AbortController();
      const started = Date.now();
      setTimeout(() => controller.abort(), 50);
      await assertRejects(() => client().getObject("k", controller.signal));
      // Without the abort, four attempts and their backoff take well over 1s.
      assert(
        Date.now() - started < 1000,
        `expected the abort to stop the retry, took ${Date.now() - started}ms`,
      );
    }),
});

Deno.test({
  ...IMDS_TEST,
  name:
    "instance profile: a hanging IMDS costs about one request timeout, not one per attempt",
  fn: () =>
    withInstanceProfile(() => "hang", async ({ counts, client }) => {
      const started = Date.now();
      await assertRejects(() =>
        client({
          defaultRequestTimeoutMs: 1000,
          credentialTimeoutMs: 1000,
          credentialMaxRetries: 0,
        }).getObject("k")
      );
      const elapsed = Date.now() - started;
      // One resolution: the token PUT times out (1s), then the IMDSv1
      // fallback's role read times out (1s). The deadline has passed by then,
      // so no second attempt starts.
      assertEquals(counts.token, 1);
      assert(elapsed < 4000, `expected one bounded attempt, took ${elapsed}ms`);
    }),
});

Deno.test({
  ...IMDS_TEST,
  name: "budget: a long request timeout still caps credential retries at 10s",
  fn: () =>
    // Each load: the token PUT times out (3s), then the IMDSv1 role read
    // times out (3s). The second attempt ends past 10s, so a third never
    // starts, although the 60s request timeout would allow four.
    withInstanceProfile(() => "hang", async ({ counts, client }) => {
      await assertRejects(() =>
        client({
          defaultRequestTimeoutMs: 60_000,
          credentialTimeoutMs: 3000,
          credentialMaxRetries: 0,
        }).getObject("k")
      );
      assertEquals(counts.token, 2);
    }),
});

// --- Rotated credentials ----------------------------------------------------

/**
 * Runs `fn` against a mock S3 that accepts only the access keys in
 * `accepted`, answering any other with the 403 InvalidAccessKeyId real S3
 * sends. Credentials come from the environment or the shared credentials
 * file the test writes; IMDS is disabled.
 */
async function withKeyCheckingS3(
  fn: (h: {
    accepted: Set<string>;
    seen: string[];
    credentialsFile: string;
    client: () => S3Client;
    denyAll: (code: string) => void;
  }) => Promise<void>,
): Promise<void> {
  const accepted = new Set<string>();
  const seen: string[] = [];
  let forcedError: string | undefined;
  const { handler } = createS3EmulatorHandler();
  const s3 = Deno.serve({ port: 0, onListen() {} }, (req) => {
    const key = /Credential=([^/]+)\//.exec(
      req.headers.get("authorization") ?? "",
    )?.[1] ?? "";
    seen.push(key);
    const code = forcedError ??
      (accepted.has(key) ? undefined : "InvalidAccessKeyId");
    if (code && req.method === "HEAD") {
      // S3 sends no body with a HEAD error, so the SDK sees a bare 403.
      return new Response(null, { status: 403 });
    }
    if (code) {
      return new Response(
        `<?xml version="1.0" encoding="UTF-8"?><Error><Code>${code}</Code><Message>${code}</Message><RequestId>r</RequestId></Error>`,
        { status: 403, headers: { "content-type": "application/xml" } },
      );
    }
    return handler(req);
  });

  const names = [
    ...ENV_TO_CLEAR,
    ...ENV_TO_SET,
    "AWS_EC2_METADATA_DISABLED",
  ];
  const prior = new Map(names.map((n) => [n, Deno.env.get(n)]));
  const emptyFile = await Deno.makeTempFile({ prefix: "swamp-empty-aws-" });
  const credentialsFile = await Deno.makeTempFile({
    prefix: "swamp-creds-aws-",
  });
  for (const name of ENV_TO_CLEAR) Deno.env.delete(name);
  Deno.env.delete("AWS_EC2_METADATA_SERVICE_ENDPOINT");
  Deno.env.set("AWS_EC2_METADATA_DISABLED", "true");
  Deno.env.set("AWS_CONFIG_FILE", emptyFile);
  Deno.env.set("AWS_SHARED_CREDENTIALS_FILE", credentialsFile);
  resetSharedCredentialProvidersForTests();

  const endpoint = `http://127.0.0.1:${(s3.addr as Deno.NetAddr).port}`;
  try {
    await fn({
      accepted,
      seen,
      credentialsFile,
      denyAll: (code) => forcedError = code,
      client: () =>
        new S3Client({
          bucket: "test-bucket",
          region: "us-east-1",
          endpoint,
          forcePathStyle: true,
        }),
    });
  } finally {
    resetSharedCredentialProvidersForTests();
    for (const [name, value] of prior) {
      if (value === undefined) Deno.env.delete(name);
      else Deno.env.set(name, value);
    }
    await Deno.remove(emptyFile).catch(() => {});
    await Deno.remove(credentialsFile).catch(() => {});
    await s3.shutdown();
  }
}

function setEnvKeys(id: string): void {
  Deno.env.set("AWS_ACCESS_KEY_ID", id);
  Deno.env.set("AWS_SECRET_ACCESS_KEY", `${id}-secret`);
}

Deno.test({
  ...IMDS_TEST,
  name: "rotation: rotated environment keys are picked up by a live client",
  fn: () =>
    withKeyCheckingS3(async ({ accepted, seen, client }) => {
      setEnvKeys("AKIAOLD");
      accepted.add("AKIAOLD");
      const c = client();
      await c.putObject("k", new Uint8Array(1));

      // Rotate: S3 stops accepting the old key, the environment has the new.
      accepted.clear();
      accepted.add("AKIANEW");
      setEnvKeys("AKIANEW");
      seen.length = 0;

      await c.putObject("k", new Uint8Array(1));
      // One rejected request with the old key, one replay with the new.
      assertEquals(seen, ["AKIAOLD", "AKIANEW"]);
    }),
});

Deno.test({
  ...IMDS_TEST,
  name: "rotation: rotated keys in the shared credentials file are picked up",
  fn: () =>
    withKeyCheckingS3(async ({ accepted, seen, credentialsFile, client }) => {
      const write = (id: string) =>
        Deno.writeTextFile(
          credentialsFile,
          `[default]\naws_access_key_id = ${id}\naws_secret_access_key = ${id}-secret\n`,
        );
      await write("AKIAFILEOLD");
      accepted.add("AKIAFILEOLD");
      const c = client();
      await c.putObject("k", new Uint8Array(1));

      accepted.clear();
      accepted.add("AKIAFILENEW");
      await write("AKIAFILENEW");
      seen.length = 0;

      await c.putObject("k", new Uint8Array(1));
      assertEquals(seen, ["AKIAFILEOLD", "AKIAFILENEW"]);
    }),
});

Deno.test({
  ...IMDS_TEST,
  name: "rotation: rejected keys that did not change are not replayed",
  fn: () =>
    withKeyCheckingS3(async ({ seen, client }) => {
      setEnvKeys("AKIAREVOKED");
      const err = await assertRejects(
        () => client().putObject("k", new Uint8Array(1)),
        S3OperationError,
      );
      assert(
        err.message.startsWith("Datastore credentials rejected by AWS"),
        `expected the credentials-rejected hint, got: ${err.message}`,
      );
      assertEquals(seen, ["AKIAREVOKED"]);
    }),
});

Deno.test({
  ...IMDS_TEST,
  name: "rotation: AccessDenied is a permission answer and is not retried",
  fn: () =>
    withKeyCheckingS3(async ({ accepted, seen, client, denyAll }) => {
      setEnvKeys("AKIAOK");
      accepted.add("AKIAOK");
      denyAll("AccessDenied");
      await assertRejects(() => client().putObject("k", new Uint8Array(1)));
      assertEquals(seen, ["AKIAOK"]);
    }),
});

Deno.test({
  ...IMDS_TEST,
  name: "rotation: concurrent operations rejected on the old key all replay",
  fn: () =>
    withKeyCheckingS3(async ({ accepted, seen, client }) => {
      setEnvKeys("AKIAOLD");
      accepted.add("AKIAOLD");
      const clients = Array.from({ length: 4 }, () => client());
      await Promise.all(
        clients.map((c) => c.putObject("k", new Uint8Array(1))),
      );

      accepted.clear();
      accepted.add("AKIANEW");
      setEnvKeys("AKIANEW");
      seen.length = 0;

      // Only one of them forces the refresh; the rest must still see that
      // the credentials they signed with were replaced, and replay.
      await Promise.all(
        clients.map((c) => c.putObject("k", new Uint8Array(1))),
      );
      assertEquals(seen.filter((k) => k === "AKIAOLD").length, 4);
      assertEquals(seen.filter((k) => k === "AKIANEW").length, 4);
    }),
});

Deno.test({
  ...IMDS_TEST,
  name:
    "rotation: a persistent rejection forces at most one IMDS reload per interval",
  fn: () =>
    withInstanceProfile(
      () => "ok",
      async ({ counts, client }) => {
        const c = client();
        await assertRejects(() => c.getObject("a"));
        // The first load, then one forced refresh.
        assertEquals(counts.creds, 2);
        for (const key of ["b", "c", "d"]) {
          await assertRejects(() => c.getObject(key));
        }
        assertEquals(counts.creds, 2);
      },
      () =>
        new Response(
          `<?xml version="1.0" encoding="UTF-8"?><Error><Code>InvalidAccessKeyId</Code><Message>revoked</Message></Error>`,
          { status: 403, headers: { "content-type": "application/xml" } },
        ),
    ),
});

Deno.test({
  ...IMDS_TEST,
  name:
    "rotation: a HEAD's bodiless 403 does not force a reload, and works once the keys move on",
  fn: () =>
    withKeyCheckingS3(async ({ accepted, seen, client }) => {
      setEnvKeys("AKIAOLD");
      accepted.add("AKIAOLD");
      const c = client();
      await c.putObject("k", new Uint8Array(1));

      accepted.clear();
      accepted.add("AKIANEW");
      setEnvKeys("AKIANEW");
      seen.length = 0;

      // A bare 403 may be a permission denial, so it does not force the
      // chain to run again: the HEAD fails on the old key.
      await assertRejects(() => c.headObject("k"));
      // A definite rejection does force it, and the PUT replays.
      await c.putObject("k", new Uint8Array(1));
      // The next HEAD signs with the new key.
      assert((await c.headObject("k")).exists);
      assertEquals(seen, ["AKIAOLD", "AKIAOLD", "AKIANEW", "AKIANEW"]);
    }),
});

Deno.test({
  ...IMDS_TEST,
  name:
    "rotation: credentials renewed near expiry are replayed without a forced reload",
  fn: async () => {
    firstCredentialsExpireSoon = true;
    try {
      await withInstanceProfile(
        () => "ok",
        async ({ counts, client }) => {
          // Signed with ASIAMOCK1; the provider renews to ASIAMOCK2 in the
          // background, and S3 has already retired the first. The replay
          // must see the renewal rather than force a third IMDS read.
          const data = await client().putObject("k", new Uint8Array(1));
          assert(data !== undefined);
          assertEquals(counts.creds, 2);
        },
        async (req) => {
          if (
            !/Credential=ASIAMOCK1\//.test(
              req.headers.get("authorization") ?? "",
            )
          ) {
            return undefined;
          }
          // A real round trip to S3 gives the background renewal time to
          // land before the rejection comes back.
          await new Promise((r) => setTimeout(r, 200));
          return new Response(
            `<?xml version="1.0" encoding="UTF-8"?><Error><Code>ExpiredToken</Code><Message>expired</Message></Error>`,
            { status: 400, headers: { "content-type": "application/xml" } },
          );
        },
      );
    } finally {
      firstCredentialsExpireSoon = false;
    }
  },
});

Deno.test({
  ...IMDS_TEST,
  name:
    "rotation: a forced reload stalled on IMDS does not hold the operation past its budget",
  fn: () =>
    // The first credentials load; every later credential read hangs, so the
    // forced reload after S3's rejection cannot finish.
    withInstanceProfile(
      (kind, counts) => kind === "creds" && counts.creds > 1 ? "hang" : "ok",
      async ({ client }) => {
        const c = client({
          defaultRequestTimeoutMs: 1000,
          credentialTimeoutMs: 3000,
          credentialMaxRetries: 0,
        });
        const started = Date.now();
        await assertRejects(() => c.getObject("k"), S3OperationError);
        const elapsed = Date.now() - started;
        // Waiting for the reload would take its 3s metadata timeout.
        assert(
          elapsed < 2000,
          `expected the budget to end the wait, took ${elapsed}ms`,
        );
      },
      () =>
        new Response(
          `<?xml version="1.0" encoding="UTF-8"?><Error><Code>InvalidAccessKeyId</Code><Message>revoked</Message></Error>`,
          { status: 403, headers: { "content-type": "application/xml" } },
        ),
    ),
});

// --- The SDK internals the replay depends on -------------------------------

Deno.test({
  ...IMDS_TEST,
  name:
    "signed identity: the capture still finds the SDK's resolved credentials",
  fn: async () => {
    // Reads __smithy_context.commandInstance and
    // selectedHttpAuthScheme.identity, which are SDK internals. If an SDK
    // upgrade moves them, rejected-credential replay switches off without an
    // error; this test is what notices.
    const server = Deno.serve(
      { port: 0, onListen() {} },
      () =>
        new Response(
          `<?xml version="1.0" encoding="UTF-8"?><Error><Code>NoSuchKey</Code><Message>none</Message></Error>`,
          { status: 404, headers: { "content-type": "application/xml" } },
        ),
    );
    try {
      const client = new AwsS3Client({
        region: "us-east-1",
        endpoint: `http://127.0.0.1:${(server.addr as Deno.NetAddr).port}`,
        forcePathStyle: true,
        maxAttempts: 1,
        credentials: { accessKeyId: "AKIAGUARD", secretAccessKey: "guard" },
      });
      installSignedIdentityCapture(client);
      const command = new GetObjectCommand({ Bucket: "b", Key: "k" });
      await assertRejects(() => client.send(command));
      assertEquals(signedIdentityForTests(command)?.accessKeyId, "AKIAGUARD");
    } finally {
      await server.shutdown();
    }
  },
});

// --- The sync preflight -----------------------------------------------------

Deno.test({
  ...IMDS_TEST,
  name:
    "preflight: allows for the configured credential tolerance, not a fixed 3s",
  fn: () =>
    // 4s for the credential read: past the SDK-level 3s preflight, inside
    // a 5s credentialTimeoutMs.
    withInstanceProfile(
      (kind) => kind === "creds" ? 4000 : "ok",
      async ({ client }) => {
        await client({ credentialTimeoutMs: 5000 }).preflightCredentials();
      },
    ),
});

// --- Option resolution ----------------------------------------------------

Deno.test("resolveCredentialOptions: defaults, config, and env overrides", () => {
  const priorTimeout = Deno.env.get("SWAMP_S3_CREDENTIAL_TIMEOUT_MS");
  const priorRetries = Deno.env.get("SWAMP_S3_CREDENTIAL_MAX_RETRIES");
  try {
    Deno.env.delete("SWAMP_S3_CREDENTIAL_TIMEOUT_MS");
    Deno.env.delete("SWAMP_S3_CREDENTIAL_MAX_RETRIES");
    assertEquals(resolveCredentialOptions({}), {
      timeoutMs: DEFAULT_CREDENTIAL_TIMEOUT_MS,
      maxRetries: DEFAULT_CREDENTIAL_MAX_RETRIES,
    });
    assertEquals(
      resolveCredentialOptions({
        credentialTimeoutMs: 5000,
        credentialMaxRetries: 0,
      }),
      { timeoutMs: 5000, maxRetries: 0 },
    );

    // The env var wins over config.
    Deno.env.set("SWAMP_S3_CREDENTIAL_TIMEOUT_MS", "7000");
    Deno.env.set("SWAMP_S3_CREDENTIAL_MAX_RETRIES", "5");
    assertEquals(
      resolveCredentialOptions({
        credentialTimeoutMs: 5000,
        credentialMaxRetries: 0,
      }),
      { timeoutMs: 7000, maxRetries: 5 },
    );

    // Out-of-range or non-integer env values are ignored.
    for (const [timeout, retries] of [["500", "11"], ["abc", "1.5"]]) {
      Deno.env.set("SWAMP_S3_CREDENTIAL_TIMEOUT_MS", timeout);
      Deno.env.set("SWAMP_S3_CREDENTIAL_MAX_RETRIES", retries);
      assertEquals(
        resolveCredentialOptions({ credentialTimeoutMs: 5000 }),
        { timeoutMs: 5000, maxRetries: DEFAULT_CREDENTIAL_MAX_RETRIES },
      );
    }
  } finally {
    if (priorTimeout !== undefined) {
      Deno.env.set("SWAMP_S3_CREDENTIAL_TIMEOUT_MS", priorTimeout);
    } else Deno.env.delete("SWAMP_S3_CREDENTIAL_TIMEOUT_MS");
    if (priorRetries !== undefined) {
      Deno.env.set("SWAMP_S3_CREDENTIAL_MAX_RETRIES", priorRetries);
    } else Deno.env.delete("SWAMP_S3_CREDENTIAL_MAX_RETRIES");
  }
});
