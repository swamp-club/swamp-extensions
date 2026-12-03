---
name: voxtype
description: >
  Turn speech into text with @swamp/voxtype: transcribe a WAV or other audio
  file, or base64 audio from a swamp app recording, and keep the text as swamp
  data; install a VoxType speech model; wire transcription into another
  extension's workflow, behavior or app. Use when the user names
  @swamp/voxtype or VoxType, asks to transcribe audio or a voice memo, wants
  speech-to-text in a workflow or app, or asks which transcription model to
  use.
---

# Speech to text with @swamp/voxtype

VoxType runs locally. This extension wraps its one-shot `voxtype transcribe` and
stores the result as swamp data. It does not use VoxType's dictation daemon,
hotkey or typing.

- `@swamp/voxtype/transcribe` with methods `transcribe` (a file path or base64)
  and `transcribe_audio` (base64 only, for apps). Instance `voxtype` by
  convention; the workflow uses that name.
- `@swamp/voxtype/setup` with methods `check`, `models` and `install_model`.
  Instance `voxtype-setup` by convention.
- Workflow `@swamp/voxtype/speech-to-text`, which runs `install_model` and then
  `transcribe`.

## Transcribe something

```bash
swamp workflow run @swamp/voxtype/speech-to-text --input audioPath=<file>
```

Add `--input model=<name>` for a different model (default `base.en`),
`--input name=<data name>` to choose where it lands, and `--input language=` and
`--input prompt=` as needed. Then show the user the text:

```bash
swamp data query 'behavior("voxtype") && name == "<name>"' --select content
```

Without `name`, a file is stored under its base name, lowercased with spaces
turned into `-` (`Fox Clip.wav` becomes `fox-clip`). Base64 audio is stored as
`audio-<first 12 hex of sha256>`. If you need the name, it is in the run output.

Audio that is not WAV needs ffmpeg. Base64 audio that is not WAV needs a
`mimeType` of a recording type (webm, ogg, opus, mpeg, mp4, aac, flac); other
types are refused, so ffmpeg never guesses at untrusted bytes. An empty `text`
means VoxType heard no speech. That is not an error unless `requireSpeech: true`
was passed.

## Models

- Run `swamp behavior run @swamp/voxtype/setup models voxtype-setup` and read
  the `catalog` data to see what is installed and what can be downloaded.
- `install_model --input model=<name>` downloads a model and does nothing if it
  is already there. It does not change VoxType's configured model unless
  `activate=true` is passed. Pass `activate` only when the user asks, because it
  changes their dictation setup too.
- For a recommendation: `base.en` is fast English, `small.en` is better English,
  `large-v3-turbo` is accurate and multilingual. VoxType's default for Parakeet
  (`parakeet-ultra-Q8_0.gguf`) is another fast, accurate option.

## When it fails

- "voxtype is not installed": installing it is up to the user. Point them to
  https://voxtype.io (on Arch, the `voxtype-bin` AUR package). Don't install it
  for them unless asked.
- "Download with: voxtype setup --download --model X": the model is missing. Run
  `install_model` with that model.
- Anything else: run `@swamp/voxtype/setup check` and read `doctor.checks` with
  severity `error` in the `installation` data. Each check has a `fix`.

## Wiring it into another extension

The README's "Using it from other extensions" section has full examples. In
short:

- **Workflow**: a `transcribe` step with an explicit `name`, then
  `${{ data.latest("voxtype", "<name>").attributes.text }}` in later steps.
- **Behavior**: `ctx.readModelData("voxtype", "transcript")`, find the record by
  `name`, then read `attributes.text`.
- **Swamp app**: `useAudioRecorder` → `blobToBase64(blob)` →
  `useMethodRun().run({ modelIdOrName: "voxtype", methodName: "transcribe_audio",
  inputs: { audioBase64, mimeType, name } })`.
  Pin only `transcribe_audio` under `methods:` in `app.yaml`. Never grant an app
  `transcribe`: its `audioPath` with `keepAudio` would copy any host file into
  data the app can read. Call the method, not the workflow, so the audio is not
  kept in workflow run history. Add `keepAudio: true` to keep the clip as
  `<name>-audio` for playback. The sample app `@swamp/voxtype/samples`
  (`voxtype/samples/` in the source) is the working reference.
- Add `"@swamp/voxtype"` to the extension's `dependencies:`.
