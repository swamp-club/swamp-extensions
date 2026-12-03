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
import { model as speak, type Speech } from "./speak.ts";
import { parseVoice, wavInfo } from "./_lib/piper.ts";
import {
  fakeContext,
  fakeExec,
  fakePiper,
  restoreExec,
  voiceDir,
  wavBytes,
} from "./_lib/testing.ts";

const m = speak.methods.synthesize;

async function synth(
  args: Record<string, unknown>,
  globals: Record<string, unknown>,
) {
  const ctx = fakeContext(globals);
  await m.execute(m.arguments.parse(args), ctx);
  return ctx;
}

Deno.test("synthesize: stores the WAV and a speech record that names it", async () => {
  const dir = await voiceDir();
  const calls = fakeExec({ piper: fakePiper() });
  try {
    const ctx = await synth(
      { text: "Hello there.", name: "Greeting", lengthScale: 1.2 },
      { voiceDir: dir },
    );
    const w = ctx.written[0];
    assertEquals([w.spec, w.name], ["speech", "greeting"]);
    const s = w.data as Speech;
    assertEquals(s.text, "Hello there.");
    assertEquals(s.wordCount, 2);
    assertEquals(s.voice, "en_US-lessac-medium");
    assertEquals(s.audioName, "greeting-audio");
    assertEquals(s.sampleRate, 22050);
    // fakePiper writes 2205 samples (0.1s) per character.
    assertEquals(s.audioSeconds, 1.2);
    assertEquals(s.settings.lengthScale, 1.2);
    assertEquals(s.speaker, null);

    const f = ctx.files[0];
    assertEquals([f.spec, f.name, f.contentType], [
      "audio",
      "greeting-audio",
      "audio/wav",
    ]);
    assertEquals(f.bytes.length, s.bytes);

    const run = calls.find((c) => c.args.includes("-i"))!;
    assertEquals(run.args.slice(0, 4), [
      "-m",
      `${dir}/en_US-lessac-medium.onnx`,
      "-c",
      `${dir}/en_US-lessac-medium.onnx.json`,
    ]);
    assert(run.args.includes("--length-scale"));
    assert(!run.args.includes("-s"));
  } finally {
    restoreExec();
  }
});

Deno.test("synthesize: the default name is stable for the same voice and text", async () => {
  const dir = await voiceDir();
  fakeExec({ piper: fakePiper() });
  try {
    const a = await synth({ text: "Same words" }, { voiceDir: dir });
    const b = await synth({ text: "Same words" }, { voiceDir: dir });
    assert(a.written[0].name.startsWith("speech-"));
    assertEquals(a.written[0].name, b.written[0].name);
  } finally {
    restoreExec();
  }
});

Deno.test("synthesize: a speaker by name becomes its id", async () => {
  const dir = await voiceDir({ "en_GB-vctk-medium": { p225: 0, p226: 1 } });
  const calls = fakeExec({ piper: fakePiper() });
  try {
    const ctx = await synth(
      { text: "Hi", voice: "en_GB-vctk-medium", speaker: "p226" },
      { voiceDir: dir },
    );
    assertEquals((ctx.written[0].data as Speech).speaker, 1);
    const run = calls.find((c) => c.args.includes("-i"))!;
    assertEquals(run.args[run.args.indexOf("-s") + 1], "1");
    await assertRejects(
      () =>
        synth(
          { text: "Hi", voice: "en_GB-vctk-medium", speaker: "nobody" },
          { voiceDir: dir },
        ),
      Error,
      "p225, p226",
    );
    await assertRejects(
      () =>
        synth(
          { text: "Hi", voice: "en_GB-vctk-medium", speaker: 5 },
          { voiceDir: dir },
        ),
      Error,
      "2 speaker(s)",
    );
  } finally {
    restoreExec();
  }
});

Deno.test("synthesize: a numeric speaker name is a name first, an id only when no speaker has it", async () => {
  const dir = await voiceDir({
    "en_US-libritts-high": { "3922": 0, "8699": 1 },
  });
  const calls = fakeExec({ piper: fakePiper() });
  try {
    const ctx = await synth(
      { text: "Hi", voice: "en_US-libritts-high", speaker: "8699" },
      { voiceDir: dir },
    );
    assertEquals((ctx.written[0].data as Speech).speaker, 1);
    const run = calls.find((c) => c.args.includes("-i"))!;
    assertEquals(run.args[run.args.indexOf("-s") + 1], "1");
    // "1" names no speaker, so it is id 1
    const byId = await synth(
      { text: "Hi", voice: "en_US-libritts-high", speaker: "1" },
      { voiceDir: dir },
    );
    assertEquals((byId.written[0].data as Speech).speaker, 1);
  } finally {
    restoreExec();
  }
});

Deno.test("synthesize: fails with how to install piper when it is missing", async () => {
  const dir = await voiceDir();
  fakeExec({});
  try {
    await assertRejects(
      () => synth({ text: "Hi" }, { voiceDir: dir }),
      Error,
      "uv tool install piper-tts",
    );
  } finally {
    restoreExec();
  }
});

Deno.test("synthesize: a voice that is not installed says to run install_voice", async () => {
  const dir = await voiceDir({});
  fakeExec({ piper: fakePiper() });
  try {
    await assertRejects(
      () => synth({ text: "Hi" }, { voiceDir: dir }),
      Error,
      "install_voice with voice en_US-lessac-medium",
    );
  } finally {
    restoreExec();
  }
});

Deno.test("synthesize: empty text is refused", () => {
  assertThrows(() => m.arguments.parse({ text: "  \n" }));
});

Deno.test("synthesize: piper failing surfaces its stderr", async () => {
  const dir = await voiceDir();
  fakeExec({
    piper: (req) =>
      req.args[0] === "--help"
        ? {}
        : { exitCode: 1, stderr: "onnxruntime: bad model" },
  });
  try {
    await assertRejects(
      () => synth({ text: "Hi" }, { voiceDir: dir }),
      Error,
      "onnxruntime: bad model",
    );
  } finally {
    restoreExec();
  }
});

Deno.test("wavInfo: format and length; not a WAV is an error", () => {
  assertEquals(wavInfo(wavBytes(22050)), {
    sampleRate: 22050,
    channels: 1,
    bitsPerSample: 16,
    seconds: 1,
  });
  assertThrows(() => wavInfo(new Uint8Array(20)), Error, "not write a WAV");
  // a fmt chunk cut short is reported, not read past
  assertThrows(() => wavInfo(wavBytes(22050).subarray(0, 30)), Error, "no fmt");
});

Deno.test("parseVoice: names and qualities are plain words, so '..' cannot shift the URL", () => {
  assertEquals(
    parseVoice("en_GB-northern_english_male-x_low").quality,
    "x_low",
  );
  assertThrows(() => parseVoice("en_US-..-.."), Error, "not a piper voice");
  assertThrows(
    () => parseVoice("en_US-lessac-med.um"),
    Error,
    "not a piper voice",
  );
});
