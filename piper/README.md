# @swamp/piper

Text to speech with [Piper](https://github.com/OHF-Voice/piper1-gpl), kept as
swamp data. Give it text and a voice, and it stores the spoken WAV as an `audio`
file plus a `speech` record describing it. Other behaviors, workflows and apps
then read the audio from swamp data. They don't need to know anything about
Piper.

```bash
swamp workflow run @swamp/piper/text-to-speech \
  --input text="The build is green." --input name=build-green
swamp data query 'behavior("piper") && name == "build-green"' --select content
```

Everything runs on this machine: Piper synthesizes locally on the CPU, and no
cloud API is called. The only network traffic is `install_voice` and `voices`
fetching from the public
[rhasspy/piper-voices](https://huggingface.co/rhasspy/piper-voices) repository.

## Requirements

- **piper**, installed outside swamp. This extension never installs it;
  `@swamp/piper/setup check` fails with how to when it is missing:

  ```bash
  uv tool install piper-tts   # or: pipx install piper-tts
  ```

  Any install that puts a `piper` command on `PATH` works. If it is somewhere
  else, set the `binary` global argument to its path.
- **A voice.** `@swamp/piper/setup install_voice` downloads one into the voice
  directory (default `~/.local/share/piper/voices`) when it is missing. The
  workflow does this for you.

## Behaviors

### `@swamp/piper/speak`

`synthesize` turns text into speech.

| Argument          | Meaning                                                                    |
| ----------------- | -------------------------------------------------------------------------- |
| `text`            | What to say. Piper reads it a line at a time, so line breaks become pauses |
| `voice`           | Voice for this run (`en_US-lessac-medium`, `en_GB-alan-low`, ...)          |
| `name`            | Data name (default `speech-<first 12 of the sha256 of voice and text>`)    |
| `speaker`         | For multi-speaker voices: an id, or a name from the voice's `speakerIds`   |
| `lengthScale`     | Pace: above 1 slower, below 1 faster                                       |
| `noiseScale`      | Generator noise (voice variation)                                          |
| `noiseWScale`     | Phoneme width noise (rhythm)                                               |
| `sentenceSilence` | Seconds of silence after each sentence                                     |
| `volume`          | Volume multiplier                                                          |
| `metadata`        | Your own string labels, stored with the speech as given                    |

Global arguments: `binary` (default `piper`), `voiceDir` (default
`~/.local/share/piper/voices`), `voice` (default `en_US-lessac-medium`) and
`cuda` (run on the GPU; needs `onnxruntime-gpu` in piper's environment).

Each run stores two items: the `speech` record `<name>` and the WAV as the
`audio` file `<name>-audio`. The default name depends only on the voice and the
text, so the same sentence spoken twice lands on the same name. Read the audio
back with `--select '{"content": content, "contentEncoding": contentEncoding}'`;
binary content comes back as base64.

#### The `speech` resource

```jsonc
{
  "name": "build-green",
  "text": "The build is green.",
  "wordCount": 4,
  "voice": "en_US-lessac-medium",
  "speaker": null, // the id used, for multi-speaker voices
  "audioName": "build-green-audio", // the audio file resource
  "contentType": "audio/wav",
  "audioSeconds": 1.42,
  "sampleRate": 22050,
  "channels": 1,
  "bytes": 62700,
  "sha256": "f6b2…", // of the WAV
  "settings": {
    "lengthScale": null,
    "noiseScale": null,
    "noiseWScale": null,
    "sentenceSilence": null,
    "volume": null
  },
  "piperVersion": "1.8.0", // null when piper's python cannot say
  "elapsedMs": 363,
  "metadata": {},
  "synthesizedAt": "2026-12-03T00:43:28.039Z"
}
```

Each run under the same name adds a version. The latest 10 versions of each are
kept.

### `@swamp/piper/setup`

| Method          | Does                                                                                                             | Resource                                                    |
| --------------- | ---------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| `check`         | Records the piper binary, its version and the installed voices; fails with how to install piper if it is missing | `installation`, named `piper`                               |
| `voices`        | Records the downloadable voice catalog and which voices are installed (`language` to filter: `en` or `en_US`)    | `catalog`, named `catalog`                                  |
| `install_voice` | Downloads `voice` (model and config) when it is not installed (`force` to download again)                        | `voice`, named after the voice (e.g. `en_US-lessac-medium`) |

Global arguments: `binary`, `voiceDir`, and `voiceBaseUrl` (default the
rhasspy/piper-voices repository; point it at a mirror with the same layout).

Voice names are `<language>-<name>-<quality>`. Quality is `x_low`, `low`,
`medium` or `high`: medium voices are about 60 MB and sound natural on a CPU.
Run `voices` for the full list. The `voice` record lists `speakerIds` for
multi-speaker voices such as `en_GB-vctk-medium`.

## Installing voices from Hugging Face

Piper's voices live on Hugging Face in
[rhasspy/piper-voices](https://huggingface.co/rhasspy/piper-voices). Each voice
is two files, `<voice>.onnx` (the model) and `<voice>.onnx.json` (its config),
stored under `<family>/<language>/<name>/<quality>/`. The voice name is the file
name without `.onnx`.

### Find a voice

- Listen first: <https://rhasspy.github.io/piper-samples/> has a sample of every
  voice.
- Browse the repository: the folder
  [`en/en_GB/alan/medium/`](https://huggingface.co/rhasspy/piper-voices/tree/main/en/en_GB/alan/medium)
  holds the voice `en_GB-alan-medium`.
- Or ask swamp, which reads the repository's `voices.json`:

  ```bash
  swamp behavior run @swamp/piper/setup voices piper-setup --input language=en_GB
  swamp data query 'behavior("piper-setup") && name == "catalog"' --select content
  ```

### Install it with swamp

`install_voice` takes the voice name, builds both URLs, downloads them into the
voice directory and records a `voice` resource. Running it again is a no-op
unless you pass `force`.

```bash
# a British English voice
swamp behavior run @swamp/piper/setup install_voice piper-setup \
  --input voice=en_GB-alan-medium

# a multi-speaker voice: its voice record lists the speaker names
swamp behavior run @swamp/piper/setup install_voice piper-setup \
  --input voice=en_GB-vctk-medium
swamp behavior run @swamp/piper/speak synthesize piper \
  --input voice=en_GB-vctk-medium --input speaker=p226 \
  --input text="Hello from speaker p226." --input name=vctk-hello

# a small (20 MB) German voice, then speak with it
swamp behavior run @swamp/piper/setup install_voice piper-setup \
  --input voice=de_DE-eva_k-x_low
swamp behavior run @swamp/piper/speak synthesize piper \
  --input voice=de_DE-eva_k-x_low --input text="Guten Tag!" --input name=hallo
```

For `en_GB-alan-medium` that downloads:

```text
https://huggingface.co/rhasspy/piper-voices/resolve/main/en/en_GB/alan/medium/en_GB-alan-medium.onnx.json
https://huggingface.co/rhasspy/piper-voices/resolve/main/en/en_GB/alan/medium/en_GB-alan-medium.onnx
```

### Pin a revision, or use a mirror

`voiceBaseUrl` is everything before `/<family>/...`, so it can name a fixed
commit of the repository instead of `main`, or a mirror with the same layout:

```yaml
# globalArguments of a @swamp/piper/setup instance
voiceBaseUrl: https://huggingface.co/rhasspy/piper-voices/resolve/<commit sha>
voiceDir: /srv/piper/voices # set the same voiceDir on the speak instance
```

### Install it by hand

Any `.onnx` and `.onnx.json` pair dropped into the voice directory counts as an
installed voice, which is how you use a voice that is not in piper-voices (one
you trained, say). With curl:

```bash
dir=~/.local/share/piper/voices
base=https://huggingface.co/rhasspy/piper-voices/resolve/main/en/en_GB/alan/medium
mkdir -p "$dir"
curl -L -o "$dir/en_GB-alan-medium.onnx.json" "$base/en_GB-alan-medium.onnx.json"
curl -L -o "$dir/en_GB-alan-medium.onnx" "$base/en_GB-alan-medium.onnx"
```

Or with piper's own downloader, through the uv tool install:

```bash
uv tool run --from piper-tts python -m piper.download_voices \
  en_GB-alan-medium --data-dir ~/.local/share/piper/voices
```

`@swamp/piper/setup check` then lists it under `voices`.

Each voice has its own license, in the `MODEL_CARD` file next to it in the
repository. Check it before you ship audio made with a voice.

## Workflow

`@swamp/piper/text-to-speech` runs `install_voice` on the instance `piper-setup`
(default voice `en_US-lessac-medium`), then `synthesize` on the instance
`piper`. Its inputs are `text`, `voice`, `name` and `lengthScale`.

## Using it from other extensions

Put `"@swamp/piper"` under `dependencies:` in your manifest, run a synthesize
step with a `name` you choose, and read the result from swamp data:

```yaml
- name: say
  task:
    type: behavior
    behaviorType: "@swamp/piper/speak"
    behaviorName: piper
    methodName: synthesize
    inputs:
      text: ${{ inputs.announcement }}
      name: announcement
- name: publish
  dependsOn:
    - step: say
      condition:
        type: succeeded
  task:
    type: behavior
    behaviorType: "@acme/podcast/feed"
    behaviorName: feed
    methodName: add_episode
    inputs:
      audioName: ${{ data.latest("piper", "announcement").attributes.audioName }}
      seconds: ${{ data.latest("piper", "announcement").attributes.audioSeconds }}
```

From a behavior, read the record with `ctx.readModelData("piper", "speech")` and
find it by `name`.

## Sample app

[`samples/`](samples/README.md) ships `@swamp/piper/samples`, a swamp app for
the dashboard: type text, pick a voice, speaker and pace, and hear it. It
installs voices from piper-voices with one click (or any voice by name), shows
whether piper is installed on the host, and keeps a list of what it has said
with playback. Start there when you add text to speech to an app.

## Development

```bash
deno task check
deno task lint
deno task fmt:check
deno task test
```

Tests never run piper or reach the network: the process boundary is a fake that
writes a WAV, and voice downloads come from a local `Deno.serve`.

## License

AGPL-3.0-or-later; see [LICENSE.txt](LICENSE.txt). Piper itself is
GPL-3.0-or-later and is installed separately; voices carry their own licenses,
listed in each voice's `MODEL_CARD` in the piper-voices repository.
