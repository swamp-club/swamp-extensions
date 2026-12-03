# @swamp/voxtype

Speech to text with [VoxType](https://voxtype.io), kept as swamp data. Give it a
WAV, any audio file ffmpeg reads, or base64 audio (a swamp app recording), and
it stores what was said as a `transcript` resource. Other behaviors, workflows
and apps then read the text from swamp data. They don't need to know anything
about VoxType.

```bash
swamp workflow run @swamp/voxtype/speech-to-text --input audioPath=~/memo.wav
swamp data query 'behavior("voxtype") && name == "memo"' --select content
```

Everything runs on this machine: VoxType transcribes locally, and nothing is
sent anywhere.

## Requirements

- **voxtype**, installed outside swamp: see <https://voxtype.io> (on Arch, the
  `voxtype-bin` AUR package). `@swamp/voxtype/setup check` reports the version
  and VoxType's own doctor report. The dictation daemon does not need to be
  running.
- **ffmpeg**, only for audio that is not WAV (webm/opus from a browser, ogg,
  mp3, m4a, flac...).
- **A speech model.** `@swamp/voxtype/setup install_model` downloads one when it
  is missing. The workflow does this for you.

## Behaviors

### `@swamp/voxtype/transcribe`

`transcribe` turns one piece of audio into a `transcript`. `transcribe_audio`
does the same with base64 audio only: it takes every argument below except
`audioPath`. Grant swamp apps `transcribe_audio`, never `transcribe`. With
`audioPath` and `keepAudio`, an app could have any file on the swamp host read
and copied into data it can read back. `transcribe_audio` also takes `model` and
`engine` only as names (`base.en`), never as paths.

| Argument        | Meaning                                                                                           |
| --------------- | ------------------------------------------------------------------------------------------------- |
| `audioPath`     | Audio file: absolute, `~/`, or relative to the repo                                               |
| `audioBase64`   | The audio itself as base64, plain or a `data:` URL (instead of `audioPath`)                       |
| `mimeType`      | The audio's type, e.g. `audio/webm;codecs=opus`; a hint for ffmpeg                                |
| `name`          | Data name (default: the file's base name, or `audio-<first 12 of sha256>` for base64 audio)       |
| `engine`        | Engine for this run (`whisper`, `parakeet`, `cohere`, `gguf`, ...)                                |
| `model`         | Model for this run (`base.en`, `large-v3-turbo`, `parakeet-ultra-Q8_0.gguf`, ...)                 |
| `language`      | Language hint: `en`, `fr`, `auto`, or a list such as `en,fr`                                      |
| `prompt`        | Initial prompt (Whisper): names and terms to spell right                                          |
| `metadata`      | Your own string labels, stored with the transcript as given                                       |
| `keepAudio`     | Also keep the audio, as given, as the `audio` file `<name>-audio`, for playback (default `false`) |
| `requireSpeech` | Fail when nothing is heard, instead of storing an empty text (default `false`)                    |

Give exactly one of `audioPath` and `audioBase64`. An empty string counts as not
given, so workflow inputs can default to `""`.

Global arguments set the defaults: `binary` (default `voxtype`), `ffmpeg`,
`engine`, `model`, `language`, `threads`, `prompt`. Without an engine or a model
the run uses VoxType's configuration (`~/.config/voxtype/config.toml`). Pass a
model from another engine and that engine is used, which is how VoxType itself
behaves.

A WAV file goes to VoxType unchanged. Anything else is converted with ffmpeg to
16 kHz mono 16-bit WAV. A file named by `audioPath` can be anything ffmpeg
reads. Base64 audio that is not WAV must say what it is in `mimeType` (or a
`data:` URL): `audio/webm`, `audio/ogg`, `audio/opus`, `audio/mpeg`,
`audio/mp4`, `audio/aac` or `audio/flac`. ffmpeg decodes it as that format and
nothing else, so bytes from an app cannot steer ffmpeg to another file (an HLS
playlist, say). Other types are refused. The conversion runs in a temporary
directory, which is deleted when the run ends. By default the audio is not stored, only its sha256 and size. With
`keepAudio: true` the audio is also stored, in the format it arrived in, as the
`audio` file `<name>-audio`, with the clip's mime type as its content type. Read
it back with
`--select '{"content": content, "contentEncoding":
contentEncoding}'`; binary
content comes back as base64.

#### The `transcript` resource

```jsonc
{
  "name": "memo",
  "text": "The quick brown fox jumps over the lazy swamp.", // "" when silent
  "wordCount": 9,
  "audioSeconds": 2.62, // as VoxType reports it; null when it doesn't
  "source": {
    "kind": "file", // or "base64"
    "path": "/home/me/memo.wav", // null for base64
    "mimeType": null,
    "sha256": "7f43…",
    "bytes": 84042,
    "converted": false // true when ffmpeg made the WAV
  },
  "engine": "whisper",
  "model": "base.en",
  "language": null,
  "prompt": null,
  "voxtypeVersion": "1.3.2",
  "elapsedMs": 796,
  "audioName": null, // "memo-audio" with keepAudio
  "metadata": {},
  "transcribedAt": "2026-12-03T00:13:10.173Z"
}
```

Each run under the same name adds a version. The latest 10 versions of a
transcript are kept, and the latest 3 of a kept clip.

### `@swamp/voxtype/setup`

| Method          | Does                                                                                          | Resource                                        |
| --------------- | --------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| `check`         | Records the voxtype version, engines and `voxtype doctor` report; fails if voxtype is missing | `installation`, named `voxtype`                 |
| `models`        | Records every engine's downloadable models and which are installed (`engine` to filter)       | `catalog`, named `catalog`                      |
| `install_model` | Downloads `model` when it is not installed (`force` to download again)                        | `model`, named after the model (e.g. `base.en`) |

`install_model` downloads only. It leaves VoxType's configured model alone, so
the dictation daemon keeps the model it has. To use a model, pass `model` to
`transcribe`. Pass `activate: true` to also make it VoxType's configured model
and engine; this changes the user's config file.

Smaller models are faster, larger ones more accurate: `tiny.en` and `base.en`
take seconds on a CPU, `large-v3-turbo` is the accurate Whisper option, and the
`.en` models are English only. Run `models` for the full list.

## Workflow

`@swamp/voxtype/speech-to-text` runs `install_model` on the instance
`voxtype-setup` (default model `base.en`), then `transcribe` on the instance
`voxtype`. Its inputs are `audioPath` or `audioBase64`, `mimeType`, `name`,
`model`, `language` and `prompt`.

```bash
swamp workflow run @swamp/voxtype/speech-to-text \
  --input audioPath=recordings/standup.wav --input model=small.en
```

## Using it from other extensions

This extension handles speech to text for other extensions. To use it, put
`"@swamp/voxtype"` under `dependencies:` in your manifest, run a transcribe
step, and read the text from swamp data. You never call VoxType yourself.

### From a workflow

Add a step that transcribes, then refer to the text in later steps with CEL:

```yaml
jobs:
  - name: notes
    steps:
      - name: hear
        task:
          type: behavior
          behaviorType: "@swamp/voxtype/transcribe"
          behaviorName: voxtype
          methodName: transcribe
          inputs:
            audioPath: ${{ inputs.recording }}
            name: standup
      - name: summarize
        dependsOn:
          - step: hear
            condition:
              type: succeeded
        task:
          type: behavior
          behaviorType: "@acme/notes/summary"
          behaviorName: notes
          methodName: summarize
          inputs:
            text: ${{ data.latest("voxtype", "standup").attributes.text }}
```

Pick the data name yourself (`name`) so the next step knows where to look. To
make sure the model is there first, run `@swamp/voxtype/setup` `install_model`
before the transcribe step, as the bundled workflow does.

### From a behavior

A behavior in another extension reads the stored transcript through its method
context, without running VoxType:

```ts
const records = await ctx.readModelData("voxtype", "transcript");
const standup = records.find((r) => r.name === "standup");
const text = standup?.attributes?.text as string | undefined;
```

### From a swamp app (`useAudioRecorder`)

An app that records with `useAudioRecorder` can send the clip directly. In
`app.yaml` the app needs platform `"1.7"`, the `microphone` and `data:read`
capabilities, and only the `transcribe_audio` method pinned. It takes base64
audio and no file path:

```yaml
methods:
  - behavior: voxtype
    type: "@swamp/voxtype/transcribe"
    methods: [transcribe_audio]
```

```tsx
import { blobToBase64 } from "@swamp-club/app-sdk";
import { useAudioRecorder, useMethodRun } from "@swamp-club/app-sdk/react";

const recorder = useAudioRecorder();
const method = useMethodRun();

async function dictate() {
  const { blob, mimeType } = await recorder.start({ maxSeconds: 60 });
  const name = `clip-${Date.now()}`;
  await method.run({
    modelIdOrName: "voxtype",
    methodName: "transcribe_audio",
    inputs: {
      audioBase64: await blobToBase64(blob),
      mimeType, // e.g. audio/webm;codecs=opus: converted with ffmpeg
      name,
      metadata: { app: "notes" },
    },
  });
  // read the text: a data.query request for
  // behavior("voxtype") && name == "<name>", selecting content
}
```

Create the `voxtype` instance once with
`swamp behavior create @swamp/voxtype/transcribe voxtype`, or run the workflow
once, which creates it. The host limits a recording to 5 minutes and 4 MB, which
VoxType handles easily. Pass your own `name` so you know where the transcript
lands. Without one, base64 audio is stored as `audio-<hash>`, so the same clip
sent twice lands on the same name.

Pass `keepAudio: true` to play clips back later. The
[sample app](samples/README.md) does this and shows the whole round trip.

Call the method directly, as above, rather than the workflow. A workflow run
records its inputs, so base64 audio sent through `@swamp/voxtype/speech-to-text`
is kept in the run's history. A method run and the transcript keep only the
audio's hash and size.

## Sample app

[`samples/`](samples/README.md) ships `@swamp/voxtype/samples`, a swamp app that
records clips in the dashboard (`useAudioRecorder`), transcribes them with this
extension, and lists the transcripts with playback. Start there when you add
speech to text to an app.

## Development

```bash
cd voxtype
deno task check && deno task lint && deno task fmt:check && deno task test
```

The tests fake the process boundary (`_lib/exec.ts`), so they need neither
voxtype nor ffmpeg.
