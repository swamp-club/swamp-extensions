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

import { assertEquals, assertRejects } from "jsr:@std/assert@1.0.19";
import { type Installation, model as setup } from "./setup.ts";
import type { ExecRequest } from "./_lib/exec.ts";
import {
  CATALOG_JSON,
  fakeContext,
  fakeExec,
  restoreExec,
} from "./_lib/testing.ts";

const DOCTOR = JSON.stringify({
  ok: false,
  errors: 1,
  warnings: 0,
  checks: [
    { id: "transcription.model", severity: "ok", message: "model installed" },
    {
      id: "audio.device",
      severity: "error",
      message: "no input device",
      fix: "plug in a microphone",
    },
  ],
});

/** A voxtype whose catalog marks `installed` models as present. */
function voxtype(installed: Set<string> = new Set(["base.en"])) {
  return (req: ExecRequest) => {
    const a = req.args;
    if (a[0] === "--version") return { stdout: "voxtype 1.3.2\n" };
    if (a[0] === "info" && a[1] === "engines") {
      return {
        stdout: JSON.stringify([
          { name: "whisper", compiled: true, active: true },
          { name: "moonshine", compiled: false, active: false },
        ]),
      };
    }
    if (a[0] === "doctor") return { exitCode: 1, stdout: DOCTOR };
    if (a[0] === "info" && a[1] === "models") {
      const cat = JSON.parse(CATALOG_JSON);
      for (
        const e of Object.values(cat.engines) as {
          models: { name: string; installed: boolean }[];
        }[]
      ) {
        for (const m of e.models) m.installed = installed.has(m.name);
      }
      return { stdout: JSON.stringify(cat) };
    }
    if (a[0] === "setup" && a[1] === "--download") {
      installed.add(a[a.indexOf("--model") + 1]);
      return {};
    }
    return { exitCode: 2, stderr: `unexpected voxtype ${a.join(" ")}` };
  };
}

async function call(
  method: "check" | "models" | "install_model",
  args: Record<string, unknown> = {},
) {
  const ctx = fakeContext();
  const m = setup.methods;
  if (method === "check") await m.check.execute({}, ctx);
  if (method === "models") {
    await m.models.execute(m.models.arguments.parse(args), ctx);
  }
  if (method === "install_model") {
    await m.install_model.execute(m.install_model.arguments.parse(args), ctx);
  }
  return ctx;
}

Deno.test("check: version, engines and doctor, even when doctor finds errors", async () => {
  fakeExec({ voxtype: voxtype() });
  try {
    const ctx = await call("check");
    const w = ctx.written[0];
    assertEquals([w.spec, w.name], ["installation", "voxtype"]);
    const d = w.data as Installation;
    assertEquals(d.version, "1.3.2");
    assertEquals(d.engines.length, 2);
    assertEquals(d.doctor.errors, 1);
    assertEquals(d.doctor.checks[1].fix, "plug in a microphone");
  } finally {
    restoreExec();
  }
});

Deno.test("check: fails with where to get voxtype when it is missing", async () => {
  fakeExec({});
  try {
    await assertRejects(() => call("check"), Error, "https://voxtype.io");
  } finally {
    restoreExec();
  }
});

Deno.test("models: the catalog per engine, defaults marked", async () => {
  fakeExec({ voxtype: voxtype() });
  try {
    const ctx = await call("models");
    const engines = ctx.written[0].data.engines as {
      engine: string;
      models: { name: string; installed: boolean; default: boolean }[];
    }[];
    assertEquals(engines.map((e) => e.engine), [
      "moonshine",
      "parakeet",
      "whisper",
    ]);
    const base = engines[2].models.find((m) => m.name === "base.en")!;
    assertEquals([base.installed, base.default], [true, true]);
  } finally {
    restoreExec();
  }
});

Deno.test("install_model: downloads a missing model and records it", async () => {
  const calls = fakeExec({ voxtype: voxtype() });
  try {
    const ctx = await call("install_model", { model: "tiny.en" });
    const dl = calls.find((c) => c.args[0] === "setup")!;
    assertEquals(dl.args, [
      "setup",
      "--download",
      "--model",
      "tiny.en",
      "--quiet",
    ]);
    const w = ctx.written[0];
    assertEquals([w.spec, w.name], ["model", "tiny.en"]);
    assertEquals(w.data.engine, "whisper");
    assertEquals(w.data.downloadedNow, true);
  } finally {
    restoreExec();
  }
});

Deno.test("install_model: an installed model is not downloaded again", async () => {
  const calls = fakeExec({ voxtype: voxtype() });
  try {
    const ctx = await call("install_model", { model: "base.en" });
    assertEquals(calls.filter((c) => c.args[0] === "setup"), []);
    assertEquals(ctx.written[0].data.downloadedNow, false);
  } finally {
    restoreExec();
  }
});

Deno.test("install_model: activate passes --activate even when installed", async () => {
  const calls = fakeExec({ voxtype: voxtype() });
  try {
    await call("install_model", { model: "base.en", activate: true });
    const dl = calls.find((c) => c.args[0] === "setup")!;
    assertEquals(dl.args.at(-1), "--activate");
  } finally {
    restoreExec();
  }
});

Deno.test("install_model: an unknown model names the catalog", async () => {
  fakeExec({ voxtype: voxtype() });
  try {
    await assertRejects(
      () => call("install_model", { model: "nope" }),
      Error,
      "no model nope",
    );
  } finally {
    restoreExec();
  }
});
