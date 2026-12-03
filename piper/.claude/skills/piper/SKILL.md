---
name: piper
description: >
  Turn text into speech with @swamp/piper: synthesize text with a local Piper
  voice and keep the WAV as swamp data; check whether piper is installed;
  list and install Piper voices; wire speech into another extension's
  workflow, behavior or app. Use when the user names @swamp/piper or Piper,
  asks for text to speech, TTS, a spoken or audio version of some text, or
  asks which voice to use.
---

# Text to speech with @swamp/piper

Piper runs locally. This extension wraps the `piper` CLI and stores what it says
as swamp data. It never calls a cloud API, and it never installs piper.

- `@swamp/piper/speak` with method `synthesize`. Instance `piper` by convention;
  the workflow uses that name.
- `@swamp/piper/setup` with methods `check`, `voices` and `install_voice`.
  Instance `piper-setup` by convention.
- Workflow `@swamp/piper/text-to-speech`, which runs `install_voice` and then
  `synthesize`.

## Say something

```bash
swamp workflow run @swamp/piper/text-to-speech \
  --input text="Deploy finished." --input name=deploy-done
```

Each run stores the `speech` record `<name>` and the WAV as the `audio` file
`<name>-audio`. Always pass a `name` when something else will read the result.

## Picking a voice

Run `@swamp/piper/setup voices` (optionally with `language: en` or `en_US`) and
read the `catalog` data. Voices are `<language>-<name>-<quality>`.
`en_US-lessac-medium` is the default and a good general choice. `medium` quality
sounds natural on a CPU; `low` and `x_low` are smaller and faster. Multi-speaker
voices list `speakerIds` in their `voice` record; pass one as `speaker`.

## When it fails

- "piper is not installed": installing it is up to the user. Tell them to run
  `uv tool install piper-tts` (or `pipx install piper-tts`), or set `binary` to
  where it is. Don't install it for them unless asked.
- "voice X is not installed": run `@swamp/piper/setup install_voice` with that
  voice.
- Anything else: run `@swamp/piper/setup check` and read the `installation` data
  (binary path, version, installed voices).

## Wiring it into another extension

- **Workflow**: a `synthesize` step with an explicit `name`, then
  `${{ data.latest("piper", "<name>").attributes.audioName }}` (and
  `audioSeconds`, `sampleRate`...) in later steps.
- **Behavior**: `ctx.readModelData("piper", "speech")`, find the record by
  `name`.
