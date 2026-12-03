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
import {
  type Installation,
  type InstalledVoice,
  model as setup,
} from "./setup.ts";
import {
  fakeContext,
  fakeExec,
  fakePiper,
  restoreExec,
  voiceConfig,
  voiceDir,
} from "./_lib/testing.ts";

/** A piper script with a python shebang, as uv, pipx and pip write it. */
async function piperScript(): Promise<string> {
  const dir = await Deno.makeTempDir({ prefix: "piper-bin-test-" });
  const path = `${dir}/piper`;
  await Deno.writeTextFile(
    path,
    "#!/fake/venv/bin/python3\nfrom piper.__main__ import main\n",
  );
  return path;
}

const VOICES_JSON = {
  "en_US-lessac-medium": {
    key: "en_US-lessac-medium",
    name: "lessac",
    language: {
      code: "en_US",
      family: "en",
      region: "US",
      name_english: "English",
      country_english: "United States",
    },
    quality: "medium",
    num_speakers: 1,
    speaker_id_map: {},
    files: {
      "en/en_US/lessac/medium/en_US-lessac-medium.onnx": {
        size_bytes: 63201294,
        md5_digest: "x",
      },
      "en/en_US/lessac/medium/en_US-lessac-medium.onnx.json": {
        size_bytes: 4885,
        md5_digest: "y",
      },
    },
    aliases: [],
  },
  "de_DE-thorsten-high": {
    key: "de_DE-thorsten-high",
    name: "thorsten",
    language: {
      code: "de_DE",
      family: "de",
      region: "DE",
      name_english: "German",
      country_english: "Germany",
    },
    quality: "high",
    num_speakers: 1,
    files: {},
  },
};

/**
 * A local piper-voices: voices.json, and the en_GB-vctk-medium voice with
 * two speakers. Counts the requests it serves.
 */
function voiceServer() {
  const requests: string[] = [];
  const server = Deno.serve(
    { port: 0, hostname: "127.0.0.1", onListen: () => {} },
    (req) => {
      const path = new URL(req.url).pathname;
      requests.push(path);
      if (path === "/voices.json") return Response.json(VOICES_JSON);
      const base = "/en/en_GB/vctk/medium/en_GB-vctk-medium.onnx";
      if (path === base) return new Response(new Uint8Array(1000));
      if (path === `${base}.json`) {
        return Response.json(voiceConfig({ p225: 0, p226: 1 }));
      }
      return new Response("not found", { status: 404 });
    },
  );
  return {
    url: `http://127.0.0.1:${server.addr.port}`,
    requests,
    close: () => server.shutdown(),
  };
}

Deno.test("check: binary, version from its python, installed voices", async () => {
  const bin = await piperScript();
  const dir = await voiceDir({
    "en_US-lessac-medium": {},
    "en_GB-alan-low": {},
  });
  // A model with no config is not an installed voice.
  await Deno.writeFile(`${dir}/de_DE-thorsten-high.onnx`, new Uint8Array([1]));
  const calls = fakeExec({
    [bin]: fakePiper(),
    "/fake/venv/bin/python3": () => ({ stdout: "1.8.0\n" }),
  });
  try {
    const ctx = fakeContext({ binary: bin, voiceDir: dir });
    await setup.methods.check.execute({}, ctx);
    const w = ctx.written[0];
    assertEquals([w.spec, w.name], ["installation", "piper"]);
    const d = w.data as Installation;
    assertEquals(d.path, bin);
    assertEquals(d.version, "1.8.0");
    assertEquals(d.voices, ["en_GB-alan-low", "en_US-lessac-medium"]);
    assertEquals(calls[0].args, ["--help"]);
  } finally {
    restoreExec();
  }
});

Deno.test("check: a version piper's python cannot give is null, not a failure", async () => {
  const bin = await piperScript();
  fakeExec({ [bin]: fakePiper() });
  try {
    const ctx = fakeContext({
      binary: bin,
      voiceDir: "/nonexistent/piper-voices",
    });
    await setup.methods.check.execute({}, ctx);
    const d = ctx.written[0].data as Installation;
    assertEquals(d.version, null);
    assertEquals(d.voices, []);
  } finally {
    restoreExec();
  }
});

Deno.test("check: fails with how to install piper when it is missing", async () => {
  fakeExec({});
  try {
    const ctx = fakeContext({ binary: "piper-not-here" });
    await assertRejects(
      () => setup.methods.check.execute({}, ctx),
      Error,
      "uv tool install piper-tts",
    );
    assertEquals(ctx.written, []);
  } finally {
    restoreExec();
  }
});

Deno.test("voices: the catalog, installed marked, filtered by language", async () => {
  const srv = voiceServer();
  const dir = await voiceDir();
  try {
    const ctx = fakeContext({ voiceDir: dir, voiceBaseUrl: srv.url });
    await setup.methods.voices.execute(
      setup.methods.voices.arguments.parse({ language: "en" }),
      ctx,
    );
    const voices = ctx.written[0].data.voices as {
      voice: string;
      installed: boolean;
      modelBytes: number | null;
      country: string;
    }[];
    assertEquals(voices.length, 1);
    assertEquals(voices[0].voice, "en_US-lessac-medium");
    assertEquals(voices[0].installed, true);
    assertEquals(voices[0].modelBytes, 63201294);
    assertEquals(voices[0].country, "United States");
  } finally {
    await srv.close();
  }
});

Deno.test("install_voice: downloads model and config, then is a no-op", async () => {
  const srv = voiceServer();
  const dir = `${await Deno.makeTempDir()}/voices`;
  try {
    const g = { voiceDir: dir, voiceBaseUrl: srv.url };
    const args = setup.methods.install_voice.arguments.parse({
      voice: "en_GB-vctk-medium",
    });
    const first = fakeContext(g);
    await setup.methods.install_voice.execute(args, first);
    const v = first.written[0].data as InstalledVoice;
    assertEquals(first.written[0].name, "en_GB-vctk-medium");
    assertEquals(v.downloadedNow, true);
    assertEquals(v.speakers, 2);
    assertEquals(v.speakerIds, { p225: 0, p226: 1 });
    assertEquals(v.modelBytes, 1000);
    assertEquals(v.model, `${dir}/en_GB-vctk-medium.onnx`);
    assertEquals(srv.requests.length, 2);

    const second = fakeContext(g);
    await setup.methods.install_voice.execute(args, second);
    assertEquals(
      (second.written[0].data as InstalledVoice).downloadedNow,
      false,
    );
    assertEquals(srv.requests.length, 2);
  } finally {
    await srv.close();
  }
});

Deno.test("install_voice: a voice the server does not have leaves nothing behind", async () => {
  const srv = voiceServer();
  const dir = await Deno.makeTempDir();
  try {
    const ctx = fakeContext({ voiceDir: dir, voiceBaseUrl: srv.url });
    await assertRejects(
      () =>
        setup.methods.install_voice.execute(
          setup.methods.install_voice.arguments.parse({
            voice: "xx_XX-nobody-low",
          }),
          ctx,
        ),
      Error,
      "HTTP 404",
    );
    const left = [];
    for await (const e of Deno.readDir(dir)) left.push(e.name);
    assertEquals(left, []);
  } finally {
    await srv.close();
  }
});

Deno.test("install_voice: a name that is not a voice is refused before any download", async () => {
  const ctx = fakeContext({ voiceBaseUrl: "http://127.0.0.1:9" });
  const err = await assertRejects(
    () =>
      setup.methods.install_voice.execute(
        setup.methods.install_voice.arguments.parse({ voice: "../etc/passwd" }),
        ctx,
      ),
    Error,
  );
  assert(err.message.includes("en_US-lessac-medium"));
});
