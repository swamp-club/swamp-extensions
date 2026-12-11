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

import { assert, assertEquals, assertRejects } from "jsr:@std/assert@1.0.19";
import { model as ops, resetSleep, setSleep } from "./ops.ts";
import {
  fakeExec,
  FakeSwamp,
  resetCommandExecutor,
  text,
} from "./_lib/testing.ts";
import type { ExecRequest } from "./_lib/exec.ts";
import { FakeGcs } from "./_lib/gcs/fake.ts";

const OPS = "https://ops.example.test";
const V = "2026.12.11.3";

type Answer = { exitCode?: number; stdout?: Uint8Array; stderr?: string };

/** A fake swamp that answers by subcommand. */
function fakeSwamp(answer: (args: string[]) => Answer): ExecRequest[] {
  return fakeExec({ swamp: (req) => answer(req.args) });
}

function json(v: unknown): Answer {
  return { stdout: text(JSON.stringify(v, null, 2)) };
}

async function withOps(
  fn: (swamp: FakeSwamp, gcs: FakeGcs, sleeps: number[]) => Promise<void>,
) {
  const swamp = new FakeSwamp();
  const gcs = new FakeGcs().start();
  const sleeps: number[] = [];
  setSleep((ms) => {
    sleeps.push(ms);
    return Promise.resolve();
  });
  try {
    await fn(swamp, gcs, sleeps);
  } finally {
    resetSleep();
    resetCommandExecutor();
    await gcs.stop();
  }
}

const ctxOf = (swamp: FakeSwamp) =>
  swamp.context("video-ops", { server: OPS, swamp: "swamp" });

type PublishInput = Parameters<typeof ops.methods.publish.execute>[0];

function publishArgs(over: Partial<PublishInput> = {}): PublishInput {
  return {
    slug: "weekly",
    version: "",
    stage: "video-stage",
    workflow: "@swamp/staff/youtube-publish",
    wait: true,
    pollSeconds: 10,
    timeoutSeconds: 60,
    ...over,
  };
}

Deno.test("ops sign: runs ops' workflow, then records the version it signed and no URL", async () => {
  await withOps(async (swamp, gcs) => {
    const urls = gcs.sign("swamp-youtube", "weekly", V);
    const calls = fakeSwamp((args) =>
      args[0] === "workflow"
        ? json({ id: "r1", status: "succeeded", outputs: { urls } })
        : json({ name: "uploadUrls.weekly", content: urls })
    );
    await ops.methods.sign.execute({
      slug: "weekly",
      workflow: "@swamp/staff/youtube-upload-urls",
      signer: "marketing-youtube-signer",
    }, ctxOf(swamp));
    assertEquals(calls.map((c) => c.args.slice(0, 4)), [
      ["workflow", "run", "@swamp/staff/youtube-upload-urls", "--input"],
      ["data", "get", "marketing-youtube-signer", "uploadUrls.weekly"],
    ]);
    assertEquals(calls[0].args.slice(4), [
      "slug=weekly",
      "--server",
      OPS,
      "--json",
      "--no-color",
    ]);
    const rec = swamp.latest("video-ops", "weekly")!;
    assertEquals(rec.version, V);
    assertEquals(rec.bucket, "swamp-youtube");
    assertEquals(rec.expiresAt, urls.expiresAt);
    const kept = JSON.stringify(rec) + swamp.logs.map((l) => l.msg).join();
    for (const f of urls.files) assert(!kept.includes(f.url));
  });
});

Deno.test("ops sign: a failed ops run, a failed read and a record that isn't a URL set are refused", async () => {
  await withOps(async (swamp, gcs) => {
    const urls = gcs.sign("swamp-youtube", "weekly", V);
    const args = {
      slug: "weekly",
      workflow: "@swamp/staff/youtube-upload-urls",
      signer: "marketing-youtube-signer",
    };
    fakeSwamp(() => json({ id: "r9", status: "failed" }));
    await assertRejects(
      () => ops.methods.sign.execute(args, ctxOf(swamp)),
      Error,
      "ended failed (run r9)",
    );
    fakeSwamp((a) =>
      a[0] === "workflow"
        ? json({ status: "succeeded" })
        : { exitCode: 1, stderr: `denied for ${urls.files[0].url}` }
    );
    const e = await assertRejects(
      () => ops.methods.sign.execute(args, ctxOf(swamp)),
      Error,
    );
    assert(!e.message.includes(urls.files[0].url));
    fakeSwamp((a) =>
      a[0] === "workflow" ? json({ status: "succeeded" }) : json({ a: 1 })
    );
    await assertRejects(
      () => ops.methods.sign.execute(args, ctxOf(swamp)),
      Error,
      "isn't an upload URL set",
    );
    await assertRejects(
      () =>
        ops.methods.sign.execute({ ...args, slug: "Bad Slug" }, ctxOf(swamp)),
      Error,
    );
    assertEquals(swamp.latest("video-ops", "weekly"), undefined);
  });
});

Deno.test("ops publish: the staged version, started detached, waits until the run suspends", async () => {
  await withOps(async (swamp, _gcs, sleeps) => {
    await swamp.context("video-stage").writeResource("staged", "weekly", {
      version: V,
    });
    const statuses = ["pending", "running", "suspended"];
    const calls = fakeSwamp((args) =>
      args[1] === "run"
        ? json({
          runId: "run-7",
          workflowName: "@swamp/staff/youtube-publish",
          status: "running",
          detached: true,
        })
        : json({ id: "run-7", status: statuses.shift() })
    );
    await ops.methods.publish.execute(publishArgs(), ctxOf(swamp));
    assertEquals(calls[0].args.slice(0, 8), [
      "workflow",
      "run",
      "@swamp/staff/youtube-publish",
      "--detach",
      "--input",
      "slug=weekly",
      "--input",
      `version=${V}`,
    ]);
    assertEquals(calls.slice(1).map((c) => c.args.slice(0, 4)), [
      ["workflow", "history", "get", "run-7"],
      ["workflow", "history", "get", "run-7"],
      ["workflow", "history", "get", "run-7"],
    ]);
    assertEquals(sleeps, [10000, 10000, 10000]);
    const rec = swamp.latest("video-ops", "weekly")!;
    assertEquals(rec.runId, "run-7");
    assertEquals(rec.status, "suspended");
    assertEquals(rec.version, V);
  });
});

Deno.test("ops publish: wait false returns once started; an explicit version needs no stage record", async () => {
  await withOps(async (swamp) => {
    const calls = fakeSwamp(() => json({ runId: "run-8" }));
    await ops.methods.publish.execute(
      publishArgs({ version: "2026.12.01.1", wait: false }),
      ctxOf(swamp),
    );
    assertEquals(calls.length, 1);
    assert(calls[0].args.includes("version=2026.12.01.1"));
    assertEquals(swamp.latest("video-ops", "weekly")!.status, "running");
  });
});

Deno.test("ops publish: nothing staged, no run id, a failed run, an unknown status and a timeout are errors", async () => {
  await withOps(async (swamp) => {
    fakeSwamp(() => json({ runId: "x" }));
    await assertRejects(
      () => ops.methods.publish.execute(publishArgs(), ctxOf(swamp)),
      Error,
      "has staged nothing for weekly",
    );
    const withVersion = publishArgs({ version: V });
    fakeSwamp(() => json({ status: "running" }));
    await assertRejects(
      () => ops.methods.publish.execute(withVersion, ctxOf(swamp)),
      Error,
      "without a run id",
    );
    const answering = (status: string) =>
      fakeSwamp((a) =>
        a[1] === "run" ? json({ runId: "run-9" }) : json({ status })
      );
    answering("failed");
    await assertRejects(
      () => ops.methods.publish.execute(withVersion, ctxOf(swamp)),
      Error,
      "run run-9 of @swamp/staff/youtube-publish failed",
    );
    assertEquals(swamp.latest("video-ops", "weekly")!.status, "failed");
    answering("exploded");
    await assertRejects(
      () => ops.methods.publish.execute(withVersion, ctxOf(swamp)),
      Error,
      `status "exploded"`,
    );
    answering("running");
    await assertRejects(
      () =>
        ops.methods.publish.execute(
          { ...withVersion, timeoutSeconds: 30 },
          ctxOf(swamp),
        ),
      Error,
      "still running after 30s",
    );
  });
});

Deno.test("ops publish: an abort stops the wait", async () => {
  const swamp = new FakeSwamp();
  const abort = new AbortController();
  fakeSwamp((a) =>
    a[1] === "run" ? json({ runId: "run-1" }) : json({ status: "running" })
  );
  try {
    const ctx = { ...ctxOf(swamp), signal: abort.signal };
    const pending = ops.methods.publish.execute(
      publishArgs({ version: V }),
      ctx,
    );
    abort.abort(new Error("stopped"));
    await assertRejects(() => pending, Error, "stopped");
  } finally {
    resetCommandExecutor();
  }
});

Deno.test("ops sign: an answer without a status is refused, not taken as success", async () => {
  await withOps(async (swamp) => {
    fakeSwamp(() => json({ run: { status: "succeeded" } }));
    await assertRejects(
      () =>
        ops.methods.sign.execute({
          slug: "weekly",
          workflow: "@swamp/staff/youtube-upload-urls",
          signer: "marketing-youtube-signer",
        }, ctxOf(swamp)),
      Error,
      "ended with no status",
    );
  });
});

Deno.test("ops: instance and workflow names can't be flags", () => {
  assert(
    !ops.methods.sign.arguments.safeParse({
      slug: "weekly",
      signer: "--server=https://elsewhere.test",
    }).success,
  );
  assert(
    !ops.methods.publish.arguments.safeParse({
      slug: "weekly",
      workflow: "--detach",
    }).success,
  );
  assert(ops.methods.sign.arguments.safeParse({ slug: "weekly" }).success);
});

Deno.test("ops publish: the run id is recorded as soon as the run starts, before any status read", async () => {
  await withOps(async (swamp) => {
    fakeSwamp((a) =>
      a[1] === "run"
        ? json({ runId: "run-5" })
        : { exitCode: 1, stderr: "connection reset" }
    );
    await assertRejects(
      () =>
        ops.methods.publish.execute(publishArgs({ version: V }), ctxOf(swamp)),
      Error,
      "reading run run-5",
    );
    const rec = swamp.latest("video-ops", "weekly")!;
    assertEquals(rec.runId, "run-5");
    assertEquals(rec.status, "running");
    assert(swamp.logs.some((l) => l.msg.includes("started run run-5")));
  });
});
