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

import {
  assert,
  assertEquals,
  assertRejects,
  assertStringIncludes,
} from "jsr:@std/assert@1.0.19";
import {
  type CommandExecutor,
  denoExecutor,
  denoHolder,
  type ExecRequest,
  holdProcess,
  type HostPlan,
  isExitAllowed,
  probeKnownHostsCommand,
  resetCommandExecutor,
  runHosts,
  setCommandExecutor,
  TAILSCALE_AUTH_RE,
} from "./runner.ts";
import type { EffectiveHost } from "./hosts.ts";

function host(name: string): EffectiveHost {
  return {
    name,
    address: `${name}.example.com`,
    tags: [],
    attrs: {},
    env: {},
    transport: {
      kind: "ssh",
      user: "deploy",
      port: 22,
      auth: { kind: "key" },
      connectTimeoutSec: 10,
      extraOptions: [],
      controlMaster: { enabled: true, persistSec: 600 },
    },
  };
}

function plan(name: string, stdin?: string): HostPlan {
  return {
    host: host(name),
    argv: ["ssh", `${name}`, "--", "uptime"],
    env: {},
    stdin,
  };
}

function baseOpts() {
  return {
    method: "exec",
    parallel: 8,
    timeoutSec: 30,
    failFast: false,
    capture: true,
    recordedArgs: { command: "uptime" },
    signal: new AbortController().signal,
  };
}

/** Build a fake executor that records requests and returns canned outcomes. */
function recordingExecutor(
  respond: (req: ExecRequest) => {
    code?: number | null;
    signal?: string | null;
    stdout?: string;
    stderr?: string;
    stderrSentinelMatch?: string;
    delayMs?: number;
    throwMsg?: string;
  },
): { executor: CommandExecutor; requests: ExecRequest[] } {
  const requests: ExecRequest[] = [];
  const executor: CommandExecutor = async (req) => {
    requests.push(req);
    const r = respond(req);
    if (r.delayMs) await new Promise((res) => setTimeout(res, r.delayMs));
    if (r.throwMsg) throw new Error(r.throwMsg);
    return {
      code: r.code ?? 0,
      signal: r.signal ?? null,
      stdout: r.stdout ?? "",
      stderr: r.stderr ?? "",
      stderrSentinelMatch: r.stderrSentinelMatch,
    };
  };
  return { executor, requests };
}

// ---------------------------------------------------------------------------
// Basic capture
// ---------------------------------------------------------------------------

Deno.test("runHosts: captures stdout/stderr when capture=true", async () => {
  const { executor } = recordingExecutor(() => ({
    stdout: "load 0.1\n",
    stderr: "",
  }));
  setCommandExecutor(executor);
  try {
    const results = await runHosts([plan("web-1")], baseOpts());
    assertEquals(results.length, 1);
    assertEquals(results[0].exitCode, 0);
    assertEquals(results[0].stdout, "load 0.1\n");
    assertEquals(results[0].stderr, "");
    assertEquals(results[0].host, "web-1");
    assertEquals(results[0].method, "exec");
  } finally {
    resetCommandExecutor();
  }
});

Deno.test("runHosts: capture=false omits stdout/stderr from result", async () => {
  const { executor, requests } = recordingExecutor(() => ({ stdout: "x" }));
  setCommandExecutor(executor);
  try {
    const results = await runHosts([plan("web-1")], {
      ...baseOpts(),
      capture: false,
    });
    assertEquals(results[0].stdout, undefined);
    assertEquals(results[0].stderr, undefined);
    assertEquals(requests[0].capture, false);
  } finally {
    resetCommandExecutor();
  }
});

// ---------------------------------------------------------------------------
// stdin
// ---------------------------------------------------------------------------

Deno.test("runHosts: forwards stdin to the executor", async () => {
  const { executor, requests } = recordingExecutor(() => ({ code: 0 }));
  setCommandExecutor(executor);
  try {
    await runHosts([plan("web-1", "echo hi\n")], baseOpts());
    assertEquals(requests[0].stdin, "echo hi\n");
  } finally {
    resetCommandExecutor();
  }
});

// ---------------------------------------------------------------------------
// env
// ---------------------------------------------------------------------------

Deno.test("runHosts: passes env to the executor", async () => {
  const { executor, requests } = recordingExecutor(() => ({ code: 0 }));
  setCommandExecutor(executor);
  try {
    const p = plan("web-1");
    p.env = { SSHPASS: "secret", APP_ENV: "prod" };
    await runHosts([p], baseOpts());
    assertEquals(requests[0].env.SSHPASS, "secret");
    assertEquals(requests[0].env.APP_ENV, "prod");
  } finally {
    resetCommandExecutor();
  }
});

// ---------------------------------------------------------------------------
// non-zero exit
// ---------------------------------------------------------------------------

Deno.test("runHosts: records non-zero exit code", async () => {
  const { executor } = recordingExecutor(() => ({
    code: 7,
    stderr: "boom\n",
  }));
  setCommandExecutor(executor);
  try {
    const results = await runHosts([plan("web-1")], baseOpts());
    assertEquals(results[0].exitCode, 7);
    assertEquals(results[0].stderr, "boom\n");
  } finally {
    resetCommandExecutor();
  }
});

// ---------------------------------------------------------------------------
// executor throw → error field
// ---------------------------------------------------------------------------

Deno.test("runHosts: executor throw is captured as error, not propagated", async () => {
  const { executor } = recordingExecutor(() => ({
    throwMsg: "spawn ENOENT",
  }));
  setCommandExecutor(executor);
  try {
    const results = await runHosts([plan("web-1")], baseOpts());
    assertEquals(results[0].exitCode, null);
    assert(results[0].error?.includes("spawn ENOENT"));
  } finally {
    resetCommandExecutor();
  }
});

// ---------------------------------------------------------------------------
// concurrency limit
// ---------------------------------------------------------------------------

Deno.test("runHosts: respects parallel limit", async () => {
  let active = 0;
  let peak = 0;
  const executor: CommandExecutor = async () => {
    active++;
    peak = Math.max(peak, active);
    await new Promise((res) => setTimeout(res, 10));
    active--;
    return { code: 0, signal: null, stdout: "", stderr: "" };
  };
  setCommandExecutor(executor);
  try {
    const plans = Array.from({ length: 10 }, (_, i) => plan(`h-${i}`));
    await runHosts(plans, { ...baseOpts(), parallel: 3 });
    assert(peak <= 3, `peak concurrency ${peak} exceeded limit 3`);
    assert(peak >= 2, `expected real parallelism, peak was ${peak}`);
  } finally {
    resetCommandExecutor();
  }
});

Deno.test("runHosts: results returned in input order regardless of completion", async () => {
  const executor: CommandExecutor = async (req) => {
    // h-0 is slow, h-2 fast — completion order differs from input order.
    const isSlow = req.args.some((a) => a.includes("h-0"));
    await new Promise((res) => setTimeout(res, isSlow ? 20 : 1));
    return { code: 0, signal: null, stdout: "", stderr: "" };
  };
  setCommandExecutor(executor);
  try {
    const plans = [plan("h-0"), plan("h-1"), plan("h-2")];
    const results = await runHosts(plans, { ...baseOpts(), parallel: 3 });
    assertEquals(results.map((r) => r.host), ["h-0", "h-1", "h-2"]);
  } finally {
    resetCommandExecutor();
  }
});

// ---------------------------------------------------------------------------
// fail-fast
// ---------------------------------------------------------------------------

Deno.test("runHosts: failFast skips not-yet-started hosts", async () => {
  let started = 0;
  const executor: CommandExecutor = async (req) => {
    started++;
    await new Promise((res) => setTimeout(res, 5));
    // First host fails.
    const isFirst = req.args.some((a) => a.includes("h-0"));
    return {
      code: isFirst ? 1 : 0,
      signal: null,
      stdout: "",
      stderr: "",
    };
  };
  setCommandExecutor(executor);
  try {
    const plans = Array.from({ length: 20 }, (_, i) => plan(`h-${i}`));
    const results = await runHosts(plans, {
      ...baseOpts(),
      parallel: 1,
      failFast: true,
    });
    // With parallel=1 and the first host failing, the rest should be
    // skipped. At most a couple actually started.
    assert(
      started < 20,
      `expected fail-fast to stop early, started ${started}`,
    );
    const skipped = results.filter((r) => r.error?.includes("fail-fast"));
    assert(skipped.length > 0, "expected some hosts marked skipped");
  } finally {
    resetCommandExecutor();
  }
});

// ---------------------------------------------------------------------------
// isExitAllowed — the shared success predicate
// ---------------------------------------------------------------------------

Deno.test("isExitAllowed: undefined okExitCodes means only 0 succeeds", () => {
  assert(isExitAllowed(0, undefined));
  assert(!isExitAllowed(1, undefined));
  assert(!isExitAllowed(255, undefined));
});

Deno.test("isExitAllowed: an array replaces the default rather than extending it", () => {
  assert(isExitAllowed(0, [0, 1]));
  assert(isExitAllowed(1, [0, 1]));
  assert(!isExitAllowed(2, [0, 1]));
  // [1] without 0 means exit 0 is NOT a success — the array is the whole
  // allow-list, not an addition to it.
  assert(isExitAllowed(1, [1]));
  assert(!isExitAllowed(0, [1]));
});

Deno.test("isExitAllowed: 'any' accepts every exit code", () => {
  for (const code of [0, 1, 77, 255]) {
    assert(isExitAllowed(code, "any"), `expected ${code} to be allowed`);
  }
});

Deno.test("isExitAllowed: a null code is never allowed, even under 'any'", () => {
  // null means the process never exited normally (signal kill or spawn
  // failure) — there is no status for the caller to have opted into.
  assert(!isExitAllowed(null, "any"));
  assert(!isExitAllowed(null, [0, 1]));
  assert(!isExitAllowed(null, undefined));
});

// ---------------------------------------------------------------------------
// fail-fast interaction with okExitCodes
// ---------------------------------------------------------------------------

Deno.test("runHosts: failFast does not abort on an allowed non-zero exit", async () => {
  let started = 0;
  const executor: CommandExecutor = async () => {
    started++;
    await new Promise((res) => setTimeout(res, 1));
    // Every host exits non-zero — all allowed by okExitCodes: "any".
    return { code: 3, signal: null, stdout: "", stderr: "" };
  };
  setCommandExecutor(executor);
  try {
    const plans = Array.from({ length: 6 }, (_, i) => plan(`h-${i}`));
    const results = await runHosts(plans, {
      ...baseOpts(),
      parallel: 1,
      failFast: true,
      okExitCodes: "any",
    });
    assertEquals(started, 6, "every host should have run");
    assertEquals(results.filter((r) => r.error).length, 0);
    assertEquals(results.map((r) => r.exitCode), [3, 3, 3, 3, 3, 3]);
  } finally {
    resetCommandExecutor();
  }
});

Deno.test("runHosts: failFast still aborts on an exit outside okExitCodes", async () => {
  let started = 0;
  const executor: CommandExecutor = async (req) => {
    started++;
    await new Promise((res) => setTimeout(res, 1));
    // h-0 exits 1 (allowed), h-1 exits 9 (not allowed → abort the rest).
    const isFirst = req.args.some((a) => a.includes("h-0"));
    return {
      code: isFirst ? 1 : 9,
      signal: null,
      stdout: "",
      stderr: "",
    };
  };
  setCommandExecutor(executor);
  try {
    const plans = Array.from({ length: 20 }, (_, i) => plan(`h-${i}`));
    const results = await runHosts(plans, {
      ...baseOpts(),
      parallel: 1,
      failFast: true,
      okExitCodes: [0, 1],
    });
    assert(
      started < 20,
      `expected fail-fast to stop early, started ${started}`,
    );
    assertEquals(results[0].exitCode, 1);
    assertEquals(results[0].error, undefined, "allowed exit is not an error");
    const skipped = results.filter((r) => r.error?.includes("fail-fast"));
    assert(skipped.length > 0, "expected some hosts marked skipped");
  } finally {
    resetCommandExecutor();
  }
});

Deno.test("runHosts: okExitCodes never suppresses a signal kill for failFast", async () => {
  let started = 0;
  const executor: CommandExecutor = async (req) => {
    started++;
    await new Promise((res) => setTimeout(res, 1));
    const isFirst = req.args.some((a) => a.includes("h-0"));
    return {
      code: null,
      signal: isFirst ? "SIGKILL" : null,
      stdout: "",
      stderr: "",
    };
  };
  setCommandExecutor(executor);
  try {
    const plans = Array.from({ length: 20 }, (_, i) => plan(`h-${i}`));
    const results = await runHosts(plans, {
      ...baseOpts(),
      parallel: 1,
      failFast: true,
      okExitCodes: "any",
    });
    assert(
      started < 20,
      `expected fail-fast to stop early, started ${started}`,
    );
    assertEquals(results[0].signal, "SIGKILL");
    const skipped = results.filter((r) => r.error?.includes("fail-fast"));
    assert(skipped.length > 0, "expected some hosts marked skipped");
  } finally {
    resetCommandExecutor();
  }
});

Deno.test("runHosts: without failFast, all hosts run despite a failure", async () => {
  let started = 0;
  const executor: CommandExecutor = (req) => {
    started++;
    const isFirst = req.args.some((a) => a.includes("h-0"));
    return Promise.resolve({
      code: isFirst ? 1 : 0,
      signal: null,
      stdout: "",
      stderr: "",
    });
  };
  setCommandExecutor(executor);
  try {
    const plans = Array.from({ length: 5 }, (_, i) => plan(`h-${i}`));
    const results = await runHosts(plans, { ...baseOpts(), parallel: 1 });
    assertEquals(started, 5);
    assertEquals(results.filter((r) => r.error).length, 0);
  } finally {
    resetCommandExecutor();
  }
});

// ---------------------------------------------------------------------------
// timeout (real executor, real subprocess)
// ---------------------------------------------------------------------------

Deno.test({
  name: "runHosts: per-host timeout kills a slow process (real sleep)",
  // The real executor spawns `sleep`, which holds an OS resource until
  // killed. sanitizeOps/Resources are relaxed because the kill races the
  // event loop teardown; the process IS terminated by SIGTERM.
  sanitizeOps: false,
  sanitizeResources: false,
  fn: async () => {
    const slow: HostPlan = {
      host: host("slow"),
      argv: ["sleep", "30"],
      env: {},
    };
    const results = await runHosts([slow], {
      ...baseOpts(),
      timeoutSec: 1,
    });
    assertEquals(results[0].exitCode, null);
    assertEquals(results[0].signal, "SIGTERM");
  },
});

// ---------------------------------------------------------------------------
// real executor smoke test (echo)
// ---------------------------------------------------------------------------

Deno.test("denoExecutor: runs a real command and captures stdout", async () => {
  const outcome = await denoExecutor({
    command: "printf",
    args: ["hello"],
    env: {},
    capture: true,
    signal: new AbortController().signal,
  });
  assertEquals(outcome.code, 0);
  assertEquals(outcome.stdout, "hello");
});

Deno.test("denoExecutor: pipes stdin to a real command", async () => {
  const outcome = await denoExecutor({
    command: "cat",
    args: [],
    env: {},
    stdin: "piped-content",
    capture: true,
    signal: new AbortController().signal,
  });
  assertEquals(outcome.code, 0);
  assertEquals(outcome.stdout, "piped-content");
});

// ---------------------------------------------------------------------------
// tailscale auth sentinel — mock executor (wiring through runSingle)
// ---------------------------------------------------------------------------

function tailscaleHost(name: string): EffectiveHost {
  return {
    name,
    address: `${name}.ts.example.com`,
    tags: [],
    attrs: {},
    env: {},
    transport: {
      kind: "tailscale",
      sshExtraArgs: [],
    },
  };
}

function tailscalePlan(name: string): HostPlan {
  return {
    host: tailscaleHost(name),
    argv: ["tailscale", "ssh", "--", `root@${name}`, "echo ok"],
    env: {},
  };
}

Deno.test("runHosts: tailscale host with auth URL in stderr produces structured error", async () => {
  const authUrl = "https://login.tailscale.com/a/abc123def456";
  const { executor } = recordingExecutor(() => ({
    code: null,
    signal: "SIGTERM",
    stderr: `# To authenticate, visit: ${authUrl}\n`,
    stderrSentinelMatch: `To authenticate, visit: ${authUrl}`,
  }));
  setCommandExecutor(executor);
  try {
    const results = await runHosts([tailscalePlan("ts-1")], baseOpts());
    assertEquals(results.length, 1);
    assertStringIncludes(
      results[0].error ?? "",
      "tailscale SSH requires re-authentication",
    );
    assertStringIncludes(results[0].error ?? "", authUrl);
    assertEquals(results[0].exitCode, null);
    assertEquals(results[0].signal, null);
  } finally {
    resetCommandExecutor();
  }
});

Deno.test("runHosts: tailscale host without auth URL reports normally", async () => {
  const { executor } = recordingExecutor(() => ({
    code: 1,
    stderr: "Connection refused\n",
  }));
  setCommandExecutor(executor);
  try {
    const results = await runHosts([tailscalePlan("ts-1")], baseOpts());
    assertEquals(results.length, 1);
    assertEquals(results[0].exitCode, 1);
    assertEquals(results[0].error, undefined);
  } finally {
    resetCommandExecutor();
  }
});

Deno.test("runHosts: ssh host ignores tailscale auth pattern in stderr", async () => {
  const { executor } = recordingExecutor(() => ({
    code: 1,
    stderr: "# To authenticate, visit: https://login.tailscale.com/a/abc\n",
  }));
  setCommandExecutor(executor);
  try {
    const results = await runHosts([plan("web-1")], baseOpts());
    assertEquals(results[0].exitCode, 1);
    assertEquals(results[0].error, undefined);
  } finally {
    resetCommandExecutor();
  }
});

// ---------------------------------------------------------------------------
// tailscale auth sentinel — real subprocess (streaming detection)
// ---------------------------------------------------------------------------

Deno.test({
  name:
    "denoExecutor: sentinel kills child immediately on stderr match (real subprocess)",
  sanitizeOps: false,
  sanitizeResources: false,
  fn: async () => {
    const start = Date.now();
    const outcome = await denoExecutor({
      command: "sh",
      args: [
        "-c",
        'echo "# To authenticate, visit: https://example.com/a/token123" >&2; sleep 60',
      ],
      env: {},
      capture: true,
      signal: AbortSignal.timeout(10_000),
      stderrSentinel: TAILSCALE_AUTH_RE,
    });
    const elapsed = Date.now() - start;

    assert(
      outcome.stderrSentinelMatch !== undefined,
      "sentinel should have matched",
    );
    assertStringIncludes(
      outcome.stderrSentinelMatch!,
      "https://example.com/a/token123",
    );
    assert(elapsed < 5_000, `expected fast kill, took ${elapsed}ms`);
  },
});

Deno.test("denoExecutor: no sentinel match when pattern absent from stderr", async () => {
  const outcome = await denoExecutor({
    command: "sh",
    args: ["-c", 'echo "all good" >&2'],
    env: {},
    capture: true,
    signal: new AbortController().signal,
    stderrSentinel: TAILSCALE_AUTH_RE,
  });
  assertEquals(outcome.stderrSentinelMatch, undefined);
  assertEquals(outcome.code, 0);
  assertStringIncludes(outcome.stderr, "all good");
});

Deno.test("denoExecutor: without sentinel, stderr is still captured normally", async () => {
  const outcome = await denoExecutor({
    command: "sh",
    args: [
      "-c",
      'echo "# To authenticate, visit: https://x.com/a/t" >&2; exit 1',
    ],
    env: {},
    capture: true,
    signal: new AbortController().signal,
  });
  assertEquals(outcome.code, 1);
  assertStringIncludes(outcome.stderr, "To authenticate");
  assertEquals(outcome.stderrSentinelMatch, undefined);
});

// ---------------------------------------------------------------------------
// timeouts with held pipes (swamp-club #4747) — real subprocesses
// ---------------------------------------------------------------------------
//
// An ssh ControlMaster client hands its stdin/stdout/stderr to the master, so
// killing the client leaves those pipes open until the remote command ends.
// A background `sleep` stands in for the master: it inherits the pipes and
// outlives the killed child. It lasts 3s so nothing outlives the test file.
// POSIX sh assigns a background job's stdin to /dev/null before explicit
// redirections apply, so the stdin tests save the pipe on fd 3 first
// (`exec 3<&0`) and hand that to the sleep. The abandoned stdin write stays
// pending until the sleep exits, after the test returns, hence
// sanitizeOps: false on those tests.

Deno.test("denoExecutor: timeout returns when another process holds stdout/stderr", async () => {
  const start = Date.now();
  const outcome = await denoExecutor({
    command: "sh",
    args: ["-c", "echo before; sleep 3 & exec sleep 100"],
    env: {},
    capture: true,
    signal: AbortSignal.timeout(500),
  });
  const elapsed = Date.now() - start;
  assert(elapsed < 2_000, `expected return at the timeout, took ${elapsed}ms`);
  assertEquals(outcome.signal, "SIGTERM");
  assertEquals(outcome.stdout, "before\n");
  assertEquals(outcome.outputTruncated, true);
});

Deno.test({
  name: "denoExecutor: timeout returns when another process holds stdin unread",
  sanitizeOps: false,
  fn: async () => {
    const start = Date.now();
    const outcome = await denoExecutor({
      command: "sh",
      args: ["-c", "exec 3<&0; (sleep 3 <&3) & exec sleep 100"],
      env: {},
      capture: true,
      // Larger than any pipe buffer, so the write blocks until someone reads.
      stdin: "x".repeat(1 << 20),
      signal: AbortSignal.timeout(500),
    });
    const elapsed = Date.now() - start;
    assert(
      elapsed < 2_000,
      `expected return at the timeout, took ${elapsed}ms`,
    );
    assertEquals(outcome.signal, "SIGTERM");
  },
});

Deno.test({
  name:
    "denoExecutor: timeout returns with held pipes when output is not captured",
  sanitizeOps: false,
  fn: async () => {
    const start = Date.now();
    const outcome = await denoExecutor({
      command: "sh",
      args: ["-c", "exec 3<&0; (sleep 3 <&3) & exec sleep 100"],
      env: {},
      capture: false,
      stdin: "x".repeat(1 << 20),
      signal: AbortSignal.timeout(500),
    });
    const elapsed = Date.now() - start;
    assert(
      elapsed < 2_000,
      `expected return at the timeout, took ${elapsed}ms`,
    );
    assertEquals(outcome.signal, "SIGTERM");
    assertEquals(outcome.stdout, "");
  },
});

Deno.test("denoExecutor: without a timeout, output is drained to EOF after the child exits", async () => {
  // The child exits at once; its background job writes after that. Without
  // an abort the executor must keep reading until the pipe closes.
  const outcome = await denoExecutor({
    command: "sh",
    args: ["-c", "echo first; (sleep 0.3; echo late) &"],
    env: {},
    capture: true,
    signal: new AbortController().signal,
  });
  assertEquals(outcome.code, 0);
  assertEquals(outcome.stdout, "first\nlate\n");
});

Deno.test("denoExecutor: stdin is written and output read together", async () => {
  const input = "line\n".repeat(50_000); // larger than a pipe buffer each way
  const outcome = await denoExecutor({
    command: "cat",
    args: [],
    env: {},
    capture: true,
    stdin: input,
    signal: new AbortController().signal,
  });
  assertEquals(outcome.code, 0);
  assertEquals(outcome.stdout, input);
});

Deno.test("denoExecutor: a failed stdin write still reaches the caller without a timeout", async () => {
  let thrown: unknown;
  try {
    await denoExecutor({
      command: "sh",
      args: ["-c", "exit 0"],
      env: {},
      capture: true,
      stdin: "x".repeat(1 << 20),
      signal: new AbortController().signal,
    });
  } catch (err) {
    thrown = err;
  }
  assert(thrown instanceof Error, "expected the broken-pipe write to throw");
});

Deno.test("denoExecutor: an abort after a normal exit still reads output that arrives within the grace period", async () => {
  // The child exits 0 at once; its background job writes 200ms later. A
  // fail-fast cancel from another host lands at 100ms. The job's pipes close
  // inside the grace period, so the finished host's output is complete.
  const cancel = new AbortController();
  const timer = setTimeout(() => cancel.abort(), 100);
  try {
    const outcome = await denoExecutor({
      command: "sh",
      args: ["-c", "echo first; (sleep 0.2; echo late) &"],
      env: {},
      capture: true,
      signal: cancel.signal,
    });
    assertEquals(outcome.code, 0);
    assertEquals(outcome.stdout, "first\nlate\n");
    assertEquals(outcome.outputTruncated, undefined);
  } finally {
    clearTimeout(timer);
  }
});

Deno.test("denoExecutor: an abort after a normal exit stops a held drain and says so", async () => {
  // A background job that outlives the call (a daemon) holds the pipes. The
  // cancel must not hang on it: reading stops after the grace period, the
  // real exit code stands, and the cut is flagged rather than silent.
  const cancel = new AbortController();
  const timer = setTimeout(() => cancel.abort(), 100);
  try {
    const start = Date.now();
    const outcome = await denoExecutor({
      command: "sh",
      args: ["-c", "echo first; (sleep 3; echo late) &"],
      env: {},
      capture: true,
      signal: cancel.signal,
    });
    const elapsed = Date.now() - start;
    assert(elapsed < 1_500, `expected a bounded return, took ${elapsed}ms`);
    assertEquals(outcome.code, 0);
    assertEquals(outcome.signal, null);
    assertEquals(outcome.stdout, "first\n");
    assertEquals(outcome.outputTruncated, true);
  } finally {
    clearTimeout(timer);
  }
});

Deno.test("denoExecutor: output written as the child is killed is kept", async () => {
  // The child prints its last line in response to the SIGTERM. Nothing else
  // holds the pipes, so they reach EOF inside the grace period.
  const outcome = await denoExecutor({
    command: "sh",
    args: ["-c", 'trap "echo dying; kill \\$!; exit 1" TERM; sleep 100 & wait'],
    env: {},
    capture: true,
    signal: AbortSignal.timeout(300),
  });
  assertEquals(outcome.stdout, "dying\n");
  assertEquals(outcome.outputTruncated, undefined);
});

Deno.test({
  name:
    "denoExecutor: a sentinel match returns promptly even when stdin is held unread",
  sanitizeOps: false, // the abandoned stdin write settles after the test
  fn: async () => {
    const start = Date.now();
    const outcome = await denoExecutor({
      command: "sh",
      args: [
        "-c",
        'exec 3<&0; (sleep 3 <&3) & echo "# To authenticate, visit: https://example.com/a/t" >&2; exec sleep 100',
      ],
      env: {},
      capture: true,
      stdin: "x".repeat(1 << 20),
      signal: AbortSignal.timeout(10_000),
      stderrSentinel: TAILSCALE_AUTH_RE,
    });
    const elapsed = Date.now() - start;
    assert(elapsed < 2_000, `expected a prompt return, took ${elapsed}ms`);
    assertStringIncludes(
      outcome.stderrSentinelMatch ?? "",
      "https://example.com/a/t",
    );
  },
});

Deno.test("runHosts: a truncated capture is recorded on the run result", async () => {
  setCommandExecutor(() =>
    Promise.resolve({
      code: 0,
      signal: null,
      stdout: "partial",
      stderr: "",
      outputTruncated: true,
    })
  );
  try {
    const [result] = await runHosts([plan("web-1")], baseOpts());
    assertEquals(result.outputTruncated, true);
    assertEquals(result.exitCode, 0);
  } finally {
    resetCommandExecutor();
  }
});

Deno.test("runHosts: a complete capture carries no truncation flag", async () => {
  setCommandExecutor(() =>
    Promise.resolve({ code: 0, signal: null, stdout: "all", stderr: "" })
  );
  try {
    const [result] = await runHosts([plan("web-1")], baseOpts());
    assert(!("outputTruncated" in result));
  } finally {
    resetCommandExecutor();
  }
});

// ---------------------------------------------------------------------------
// probeKnownHostsCommand
// ---------------------------------------------------------------------------

Deno.test("probeKnownHostsCommand: a client that knows the keyword", async () => {
  const seen: ExecRequest[] = [];
  setCommandExecutor((req) => {
    seen.push(req);
    return Promise.resolve({
      code: 0,
      signal: null,
      stdout: "user deploy\nhostname swamp-probe\nport 22\n",
      stderr: "",
    });
  });
  try {
    assertEquals(await probeKnownHostsCommand("/opt/ssh"), true);
    assertEquals(seen.length, 1);
    assertEquals(seen[0].command, "/opt/ssh");
    // The runner's ssh_config is kept out; -G never connects.
    assertEquals(seen[0].args, [
      "-F",
      "/dev/null",
      "-G",
      "-o",
      "KnownHostsCommand=none",
      "swamp-probe",
    ]);
    assert(seen[0].capture);
  } finally {
    resetCommandExecutor();
  }
});

Deno.test("probeKnownHostsCommand: a pre-8.5 client rejects the keyword", async () => {
  setCommandExecutor(() =>
    Promise.resolve({
      code: 255,
      signal: null,
      stdout: "",
      stderr:
        "command-line: line 0: Bad configuration option: knownhostscommand\n",
    })
  );
  try {
    assertEquals(await probeKnownHostsCommand("ssh"), false);
  } finally {
    resetCommandExecutor();
  }
});

Deno.test("probeKnownHostsCommand: any other outcome throws rather than guess", async () => {
  const cases: Array<
    [() => Promise<never> | ReturnType<CommandExecutor>, string]
  > = [
    [
      () =>
        Promise.reject(new Deno.errors.NotFound("No such file or directory")),
      "No such file or directory",
    ],
    [
      () =>
        Promise.resolve({
          code: 2,
          signal: null,
          stdout: "",
          stderr: "wrapper: unknown flag -G\nusage: ...\n",
        }),
      "wrapper: unknown flag -G",
    ],
    [
      () =>
        Promise.resolve({
          code: null,
          signal: "SIGTERM",
          stdout: "",
          stderr: "",
        }),
      "killed by SIGTERM",
    ],
    [
      () => Promise.resolve({ code: 1, signal: null, stdout: "", stderr: "" }),
      "exit 1",
    ],
    // A wrapper that exits 0 without honouring -G must not pass for a
    // modern client.
    [
      () => Promise.resolve({ code: 0, signal: null, stdout: "", stderr: "" }),
      "without `ssh -G` output",
    ],
  ];
  for (const [respond, detail] of cases) {
    setCommandExecutor(respond);
    try {
      const err = await assertRejects(() => probeKnownHostsCommand("ssh"));
      assertStringIncludes((err as Error).message, detail);
      assertStringIncludes((err as Error).message, "refusing to connect");
    } finally {
      resetCommandExecutor();
    }
  }
});

Deno.test("probeKnownHostsCommand: bounded by the call's timeout, capped at 10s", async () => {
  const seen: AbortSignal[] = [];
  setCommandExecutor((req) => {
    seen.push(req.signal);
    // Never answers until aborted, like a wedged wrapper.
    return new Promise((_, reject) =>
      req.signal.addEventListener("abort", () => reject(req.signal.reason))
    );
  });
  try {
    const started = Date.now();
    const err = await assertRejects(() => probeKnownHostsCommand("ssh", 50));
    assert(Date.now() - started < 5_000, "used the call's 50ms, not 10s");
    assertStringIncludes((err as Error).message, "refusing to connect");
    assert(seen[0].aborted);
  } finally {
    resetCommandExecutor();
  }
});

// ---------------------------------------------------------------------------
// held processes (swamp-club #6250) — real subprocesses
// ---------------------------------------------------------------------------

function hold(script: string, startTimeoutMs = 5_000) {
  return {
    command: "sh",
    args: ["-c", script],
    startTimeoutMs,
    signal: new AbortController().signal,
  };
}

Deno.test("denoHolder: reports the first line and ends when released", async () => {
  const p = await denoHolder(hold("echo ready; cat >/dev/null"));
  assertEquals(p.firstLine, "ready");
  assertEquals(await p.release(5_000), true);
});

Deno.test("denoHolder: release says when the process ignored it; kill ends it", async () => {
  const p = await denoHolder(hold("echo ready; exec sleep 30"));
  assertEquals(await p.release(50), false);
  p.kill();
  assertEquals(await p.release(5_000), true);
});

Deno.test("denoHolder: a process that exits without a line fails with its stderr", async () => {
  const err = await assertRejects(
    () => denoHolder(hold("echo no such thing >&2; exit 3")),
    Error,
  );
  assertStringIncludes(err.message, "exit 3");
  assertStringIncludes(err.message, "no such thing");
});

Deno.test("denoHolder: a process that never gets ready is ended", async () => {
  await assertRejects(
    () => denoHolder(hold("cat >/dev/null", 50)),
    Error,
    "did not start",
  );
});

Deno.test("holdProcess: refuses to start a real process under a fake executor", async () => {
  setCommandExecutor(() =>
    Promise.resolve({ code: 0, signal: null, stdout: "", stderr: "" })
  );
  try {
    await assertRejects(
      () => holdProcess(hold("echo ready")),
      Error,
      "process holder is not",
    );
  } finally {
    resetCommandExecutor();
  }
});

Deno.test("runHosts: a process that finished cleanly as the cancel came keeps exit 0", async () => {
  const run = new AbortController();
  setCommandExecutor(() => {
    run.abort();
    return Promise.resolve({ code: 0, signal: null, stdout: "", stderr: "" });
  });
  try {
    const [r] = await runHosts([plan("web-1")], {
      ...baseOpts(),
      signal: run.signal,
    });
    assertEquals([r.exitCode, r.signal, r.error], [0, null, undefined]);
  } finally {
    resetCommandExecutor();
  }
});
