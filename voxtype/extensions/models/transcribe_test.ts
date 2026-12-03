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
  assertThrows,
} from "jsr:@std/assert@1.0.19";
import { encodeBase64 } from "jsr:@std/encoding@1.0.10/base64";
import {
  dataName,
  model as transcribe,
  type Transcript,
} from "./transcribe.ts";
import { decodeBase64, extensionFor, isWav } from "./_lib/audio.ts";
import { parseTranscribeOutput } from "./_lib/voxtype.ts";
import type { ExecRequest } from "./_lib/exec.ts";
import {
  CATALOG_JSON,
  fakeContext,
  fakeExec,
  restoreExec,
  transcribeStdout,
  wavBytes,
} from "./_lib/testing.ts";

const TEXT = "The quick brown fox jumps over the lazy swamp.";

/** A voxtype that is installed, configured for whisper base.en. */
function voxtype(text = TEXT) {
  return (req: ExecRequest) => {
    const a = req.args;
    if (a[0] === "--version") return { stdout: "voxtype 1.3.2\n" };
    if (a[0] === "config" && a[2] === "engine") {
      return { stdout: '{"key":"engine","value":"whisper"}' };
    }
    if (a[0] === "config" && a[2] === "whisper.model") {
      return { stdout: '{"key":"whisper.model","value":"base.en"}' };
    }
    if (a[0] === "info" && a[1] === "models") return { stdout: CATALOG_JSON };
    const t = a.indexOf("transcribe");
    if (t >= 0) return { stdout: transcribeStdout(a[t + 1], text) };
    return { exitCode: 2, stderr: `unexpected voxtype ${a.join(" ")}` };
  };
}

async function run(
  args: Record<string, unknown>,
  globalArgs: Record<string, unknown> = {},
  repoDir?: string,
) {
  const ctx = fakeContext(globalArgs, repoDir);
  const parsed = transcribe.methods.transcribe.arguments.parse(args);
  await transcribe.methods.transcribe.execute(parsed, ctx);
  return ctx;
}

Deno.test("parse: drops voxtype's status lines and keeps the text", () => {
  const out = parseTranscribeOutput(transcribeStdout("/x.wav", TEXT));
  assertEquals(out.text, TEXT);
  assertEquals(out.audioSeconds, 2.62);
});

Deno.test("parse: keeps multi-line text", () => {
  const out = parseTranscribeOutput(
    transcribeStdout("/x.wav", "First line.\n\nSecond line."),
  );
  assertEquals(out.text, "First line.\n\nSecond line.");
});

Deno.test("parse: a WAV voxtype resamples keeps only the text", () => {
  // voxtype 1.3.2, base.en, a 22050 Hz WAV from piper
  const out = parseTranscribeOutput(
    'Loading audio file: "/tmp/x/input.wav"\n' +
      "Audio format: 22050 Hz, 1 channel(s), Int\n" +
      "Resampling from 22050 Hz to 16000 Hz...\n" +
      "Processing 51270 samples (3.20s)...\n" +
      "\n" +
      "who led the Reds and Home runs in 1976.\n",
  );
  assertEquals(out.text, "who led the Reds and Home runs in 1976.");
  assertEquals(out.audioSeconds, 3.2);
});

Deno.test("parse: status lines it has never seen stay out of the text", () => {
  // VAD on: two more status lines after "Processing"
  const out = parseTranscribeOutput(
    'Loading audio file: "/x.wav"\n' +
      "Audio format: 48000 Hz, 2 channel(s), Float\n" +
      "Resampling from 48000 Hz to 16000 Hz...\n" +
      "Processing 32000 samples (2.00s)...\n" +
      "VAD backend: Energy\n" +
      "VAD: 1.20s speech (60.0% of audio)\n" +
      "Some future status line\n" +
      "\n" +
      "Hello.\n",
  );
  assertEquals(out.text, "Hello.");
  assertEquals(out.audioSeconds, 2);
});

Deno.test("parse: empty or silent output is empty text", () => {
  assertEquals(parseTranscribeOutput(""), { text: "", audioSeconds: null });
  assertEquals(parseTranscribeOutput(transcribeStdout("/x.wav", "")), {
    text: "",
    audioSeconds: 2.62,
  });
  // VAD found no speech: voxtype returns before the blank line and the text
  const out = parseTranscribeOutput(
    'Loading audio file: "/x.wav"\n' +
      "Audio format: 16000 Hz, 1 channel(s), Int\n" +
      "Processing 16000 samples (1.00s)...\n" +
      "VAD backend: Energy\n" +
      "VAD: 0.00s speech (0.0% of audio)\n" +
      "No speech detected, skipping transcription.\n",
  );
  assertEquals(out, { text: "", audioSeconds: 1 });
});

Deno.test("parse: whisper's non-speech markers alone are no speech", () => {
  for (
    const marker of ["[BLANK_AUDIO]", "(cough)", "[MUSIC]\n(wind blowing)"]
  ) {
    assertEquals(
      parseTranscribeOutput(transcribeStdout("/x.wav", marker)).text,
      "",
      marker,
    );
  }
  // among words they stay
  assertEquals(
    parseTranscribeOutput(transcribeStdout("/x.wav", "So (laughs) anyway."))
      .text,
    "So (laughs) anyway.",
  );
});

Deno.test("parse: CRLF line endings", () => {
  const out = parseTranscribeOutput(
    transcribeStdout("/x.wav", "First line.\n\nSecond line.")
      .replace(/\n/g, "\r\n"),
  );
  assertEquals(out.text, "First line.\n\nSecond line.");
  assertEquals(out.audioSeconds, 2.62);
});

Deno.test("transcribe: a resampled WAV stores the text and its length", async () => {
  fakeExec({
    voxtype: (req) => {
      const t = req.args.indexOf("transcribe");
      if (t < 0) return voxtype()(req);
      return {
        stdout: `Loading audio file: "${req.args[t + 1]}"\n` +
          "Audio format: 22050 Hz, 1 channel(s), Int\n" +
          "Resampling from 22050 Hz to 16000 Hz...\n" +
          "Processing 51270 samples (3.20s)...\n\n" +
          "who led the Reds and Home runs in 1976.\n",
      };
    },
  });
  try {
    const ctx = fakeContext({});
    const args = transcribe.methods.transcribe_audio.arguments.parse({
      audioBase64: encodeBase64(wavBytes()),
      mimeType: "audio/wav",
    });
    await transcribe.methods.transcribe_audio.execute(args, ctx);
    const t = ctx.written[0].data as Transcript;
    assertEquals(t.text, "who led the Reds and Home runs in 1976.");
    assertEquals(t.audioSeconds, 3.2);
  } finally {
    restoreExec();
  }
});

Deno.test("audio: WAV detection, base64 and data URLs, mime extensions", () => {
  assert(isWav(wavBytes()));
  assert(!isWav(new TextEncoder().encode("\x1aE\xdf\xa3 webm header")));
  const wav = wavBytes();
  assertEquals(decodeBase64(encodeBase64(wav)).bytes, wav);
  const url = decodeBase64(
    `data:audio/webm;codecs=opus;base64,${encodeBase64(wav)}`,
  );
  assertEquals(url.mimeType, "audio/webm");
  assertEquals(url.bytes, wav);
  assertThrows(() => decodeBase64("!!!"), Error, "not valid base64");
  assertEquals(extensionFor("audio/webm;codecs=opus"), "webm");
  assertEquals(extensionFor("audio/mp4"), "m4a");
  assertEquals(extensionFor(undefined), "bin");
});

Deno.test("dataName: safe names from file names and labels", () => {
  assertEquals(
    dataName("Standup Notes 2026-12-02"),
    "standup-notes-2026-12-02",
  );
  assertEquals(dataName("base.en"), "base.en");
  assertThrows(() => dataName("///"), Error, "cannot make a data name");
});

Deno.test("transcribe: a WAV file goes to voxtype as is, named after the file", async () => {
  const dir = await Deno.makeTempDir();
  const calls = fakeExec({ voxtype: voxtype() });
  try {
    await Deno.writeFile(`${dir}/Fox Clip.wav`, wavBytes());
    const ctx = await run({ audioPath: "Fox Clip.wav" }, {}, dir);
    assertEquals(calls.filter((c) => c.bin === "ffmpeg"), []);
    const tx = calls.find((c) => c.args.includes("transcribe"))!;
    assertEquals(tx.args, ["--quiet", "transcribe", `${dir}/Fox Clip.wav`]);
    assertEquals(ctx.written.length, 1);
    const w = ctx.written[0];
    assertEquals([w.spec, w.name], ["transcript", "fox-clip"]);
    const t = w.data as Transcript;
    assertEquals(t.text, TEXT);
    assertEquals(t.wordCount, 9);
    assertEquals(t.audioSeconds, 2.62);
    assertEquals(t.engine, "whisper");
    assertEquals(t.model, "base.en");
    assertEquals(t.voxtypeVersion, "1.3.2");
    assertEquals(t.source.kind, "file");
    assertEquals(t.source.converted, false);
    assertEquals(t.source.sha256.length, 64);
  } finally {
    restoreExec();
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("transcribe: base64 webm from an app is converted with ffmpeg first", async () => {
  const webm = new TextEncoder().encode("\x1aE\xdf\xa3 not really webm");
  let wavArg = "";
  const calls = fakeExec({
    voxtype: (req) => {
      const t = req.args.indexOf("transcribe");
      if (t >= 0) wavArg = req.args[t + 1];
      return voxtype()(req);
    },
    ffmpeg: () => ({}),
  });
  try {
    const ctx = await run({
      audioBase64: encodeBase64(webm),
      mimeType: "audio/webm;codecs=opus",
      metadata: { app: "notes" },
    });
    const ff = calls.find((c) => c.bin === "ffmpeg")!;
    const input = ff.args[ff.args.indexOf("-i") + 1];
    assert(input.endsWith("/input.webm"), input);
    // decoded as webm by name, never probed, and only from a local file
    const i = ff.args.indexOf("-i");
    assertEquals(ff.args.slice(i - 4, i), [
      "-protocol_whitelist",
      "file",
      "-f",
      "matroska",
    ]);
    for (const flag of ["-ar", "16000", "-ac", "1", "pcm_s16le"]) {
      assert(ff.args.includes(flag), flag);
    }
    assert(wavArg.endsWith("/converted.wav"), wavArg);
    // the work dir is removed afterwards
    await assertRejects(() => Deno.stat(input));
    const t = ctx.written[0].data as Transcript;
    assert(/^audio-[0-9a-f]{12}$/.test(t.name), t.name);
    assertEquals(t.source.kind, "base64");
    assertEquals(t.source.path, null);
    assertEquals(t.source.mimeType, "audio/webm;codecs=opus");
    assertEquals(t.source.converted, true);
    assertEquals(t.metadata, { app: "notes" });
  } finally {
    restoreExec();
  }
});

Deno.test("transcribe: per-run engine, model, language and prompt reach voxtype", async () => {
  const calls = fakeExec({ voxtype: voxtype() });
  try {
    const ctx = await run(
      {
        audioBase64: encodeBase64(wavBytes()),
        name: "memo",
        model: "parakeet-ultra-Q8_0.gguf",
        prompt: "swamp, VoxType",
      },
      { language: "en", threads: 4 },
    );
    const tx = calls.find((c) => c.args.includes("transcribe"))!;
    assertEquals(tx.args.slice(0, -1), [
      "--quiet",
      "--model",
      "parakeet-ultra-Q8_0.gguf",
      "--language",
      "en",
      "--threads",
      "4",
      "--initial-prompt",
      "swamp, VoxType",
      "transcribe",
    ]);
    const t = ctx.written[0].data as Transcript;
    assertEquals(t.name, "memo");
    // the engine is the model's, from the catalog
    assertEquals(t.engine, "parakeet");
    assertEquals(t.model, "parakeet-ultra-Q8_0.gguf");
    assertEquals(t.language, "en");
  } finally {
    restoreExec();
  }
});

Deno.test("transcribe: exactly one of audioPath and audioBase64", () => {
  const args = transcribe.methods.transcribe.arguments;
  assert(!args.safeParse({}).success);
  assert(!args.safeParse({ audioPath: "a.wav", audioBase64: "AAAA" }).success);
  assert(args.safeParse({ audioPath: "a.wav" }).success);
});

Deno.test("transcribe: silence stores empty text, or fails with requireSpeech", async () => {
  fakeExec({ voxtype: voxtype("") });
  try {
    const ctx = await run({ audioBase64: encodeBase64(wavBytes()) });
    assertEquals((ctx.written[0].data as Transcript).text, "");
    assertEquals((ctx.written[0].data as Transcript).wordCount, 0);
    await assertRejects(
      () => run({ audioBase64: encodeBase64(wavBytes()), requireSpeech: true }),
      Error,
      "no speech",
    );
  } finally {
    restoreExec();
  }
});

Deno.test("transcribe: [BLANK_AUDIO] alone fails requireSpeech", async () => {
  fakeExec({ voxtype: voxtype("[BLANK_AUDIO]") });
  try {
    const ctx = await run({ audioBase64: encodeBase64(wavBytes()) });
    assertEquals((ctx.written[0].data as Transcript).text, "");
    await assertRejects(
      () => run({ audioBase64: encodeBase64(wavBytes()), requireSpeech: true }),
      Error,
      "no speech",
    );
  } finally {
    restoreExec();
  }
});

Deno.test("transcribe: a missing model fails with voxtype's own fix", async () => {
  fakeExec({
    voxtype: (req) =>
      req.args.includes("transcribe")
        ? {
          exitCode: 1,
          stderr: "Run: voxtype setup --download --model tiny",
        }
        : voxtype()(req),
  });
  try {
    await assertRejects(
      () => run({ audioBase64: encodeBase64(wavBytes()), model: "tiny" }),
      Error,
      "voxtype setup --download --model tiny",
    );
  } finally {
    restoreExec();
  }
});

Deno.test("transcribe: a catalog voxtype cannot list leaves the engine unknown, not the run failed", async () => {
  fakeExec({
    voxtype: (req) =>
      req.args[0] === "info"
        ? { exitCode: 1, stderr: "info models broke" }
        : voxtype()(req),
  });
  try {
    const ctx = await run({
      audioBase64: encodeBase64(wavBytes()),
      model: "tiny.en",
    });
    const t = ctx.written[0].data as Transcript;
    assertEquals(t.text, TEXT);
    // config's engine stands in for the one the catalog would have named
    assertEquals([t.engine, t.model], ["whisper", "tiny.en"]);
  } finally {
    restoreExec();
  }
});

Deno.test("transcribe: no voxtype says how to get it", async () => {
  fakeExec({});
  try {
    await assertRejects(
      () => run({ audioBase64: encodeBase64(wavBytes()) }),
      Error,
      "voxtype is not installed",
    );
  } finally {
    restoreExec();
  }
});

Deno.test("transcribe: empty strings count as unset (workflow inputs)", () => {
  const args = transcribe.methods.transcribe.arguments;
  const parsed = args.parse({ audioPath: "a.wav", audioBase64: "", model: "" });
  assertEquals(parsed.audioBase64, undefined);
  assertEquals(parsed.model, undefined);
});

Deno.test("transcribe: keepAudio stores the clip as given, for playback", async () => {
  const webm = new TextEncoder().encode("\x1aE\xdf\xa3 not really webm");
  fakeExec({ voxtype: voxtype(), ffmpeg: () => ({}) });
  try {
    const ctx = await run({
      audioBase64: encodeBase64(webm),
      mimeType: "audio/webm;codecs=opus",
      name: "clip-1",
      keepAudio: true,
    });
    assertEquals((ctx.written[0].data as Transcript).audioName, "clip-1-audio");
    assertEquals(ctx.files.length, 1);
    const f = ctx.files[0];
    assertEquals([f.spec, f.name], ["audio", "clip-1-audio"]);
    assertEquals(f.contentType, "audio/webm;codecs=opus");
    assertEquals(f.bytes, webm);
  } finally {
    restoreExec();
  }
});

Deno.test("transcribe: no audio is kept by default", async () => {
  fakeExec({ voxtype: voxtype() });
  try {
    const ctx = await run({ audioBase64: encodeBase64(wavBytes()) });
    assertEquals((ctx.written[0].data as Transcript).audioName, null);
    assertEquals(ctx.files, []);
  } finally {
    restoreExec();
  }
});

Deno.test("transcribe_audio: base64 audio in, transcript out, like transcribe", async () => {
  fakeExec({ voxtype: voxtype() });
  try {
    const ctx = fakeContext({});
    const args = transcribe.methods.transcribe_audio.arguments.parse({
      audioBase64: encodeBase64(wavBytes()),
      name: "app-clip",
      keepAudio: true,
    });
    await transcribe.methods.transcribe_audio.execute(args, ctx);
    const t = ctx.written[0].data as Transcript;
    assertEquals([t.name, t.text, t.source.kind], ["app-clip", TEXT, "base64"]);
    assertEquals(ctx.files[0].name, "app-clip-audio");
  } finally {
    restoreExec();
  }
});

Deno.test("transcribe_audio: refuses a host path, so an app cannot read files with it", () => {
  const args = transcribe.methods.transcribe_audio.arguments;
  assertThrows(() =>
    args.parse({
      audioPath: "/etc/passwd",
      audioBase64: "AAAA",
      keepAudio: true,
    })
  );
  assertThrows(
    () => args.parse({ audioPath: "/etc/passwd" }),
    Error,
    "takes no audioPath",
  );
  // swamp passes the global arguments in with the method's
  args.parse({ audioBase64: "AAAA", binary: "voxtype", ffmpeg: "ffmpeg" });
  assertThrows(() => args.parse({}), Error, "audioBase64 is required");
  assertThrows(
    () => args.parse({ audioBase64: "" }),
    Error,
    "audioBase64 is required",
  );
});

Deno.test("audio bytes: only recording types are decoded, each by name", async () => {
  const calls = fakeExec({ voxtype: voxtype(), ffmpeg: () => ({}) });
  try {
    await run({
      audioBase64: encodeBase64(new Uint8Array([1, 2, 3])),
      mimeType: "audio/mp4",
    });
    const ff = calls.find((c) => c.bin === "ffmpeg")!;
    const i = ff.args.indexOf("-i");
    // mp4 may reference other files: drefs stay off
    assertEquals(ff.args.slice(i - 4, i), ["-enable_drefs", "0", "-f", "mov"]);

    // an HLS playlist, or bytes with no type, never reach ffmpeg
    const playlist = encodeBase64(
      new TextEncoder().encode(
        "#EXTM3U\n#EXTINF:1,\n/home/someone/secret.mp3\n",
      ),
    );
    for (const mimeType of ["application/vnd.apple.mpegurl", undefined]) {
      calls.length = 0;
      await assertRejects(
        () => run({ audioBase64: playlist, ...(mimeType ? { mimeType } : {}) }),
        Error,
        "send mimeType as one of",
      );
      assertEquals(calls.filter((c) => c.bin === "ffmpeg"), []);
    }
  } finally {
    restoreExec();
  }
});

Deno.test("audio file: a path the caller named is still read by ffmpeg as it is", async () => {
  const dir = await Deno.makeTempDir();
  const calls = fakeExec({ voxtype: voxtype(), ffmpeg: () => ({}) });
  try {
    await Deno.writeFile(`${dir}/talk.mkv`, new Uint8Array([1, 2, 3]));
    await run({ audioPath: `${dir}/talk.mkv` });
    const ff = calls.find((c) => c.bin === "ffmpeg")!;
    assertEquals(ff.args.includes("-f"), false);
  } finally {
    restoreExec();
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("transcribe_audio: model and engine are names, never paths or options", () => {
  const args = transcribe.methods.transcribe_audio.arguments;
  const base = { audioBase64: "AAAA" };
  assertEquals(
    args.parse({ ...base, model: "base.en", engine: "whisper" }).model,
    "base.en",
  );
  assertEquals(args.parse({ ...base, model: "" }).model, undefined);
  for (const model of ["/etc/passwd", "../x.bin", "-h", "~/m.bin"]) {
    assertThrows(() => args.parse({ ...base, model }), Error, "not a path");
  }
  assertThrows(
    () => args.parse({ ...base, engine: "/bin/sh" }),
    Error,
    "not a path",
  );
});
