---
name: video-obs
description: >
  Put the Swamp Club studio look (backdrop, framed screen share, round webcam,
  looping neon ring) into an OBS scene the user already records with, using
  @swamp/video/obs, or take it out again. Use when the user names
  @swamp/video/obs, add-stage or remove-stage, or asks to get the brand
  stage, webcam ring or webcam circle into OBS, or to turn the ring or the
  circle off.
---

# The brand stage in OBS with @swamp/video/obs

`add-stage` changes one scene in the scene collection OBS has open. It never
touches the profile. Everything it adds is named `swamp-video: ...`, and
`remove-stage` takes it all out again. Don't connect to the user's OBS yourself
unless they ask you to in this session. Hand them the commands instead.

## First time on someone's setup

Before any change, ask them to:

1. Export the scene collection and the profile (Scene Collection > Export,
   Profile > Export).
2. Duplicate the collection, switch to the copy, and export the copy as
   `before.json`.
3. Turn on Tools > WebSocket Server Settings, set a password and put it in a
   vault with `swamp vault put <vault> obs-password`. Leave the value out so
   swamp prompts for it. Never ask for the password in chat.

Then make sure the look is rendered (`swamp model method run video-brand stage`)
and an instance exists (`swamp model get obs`). If not:

```bash
swamp model create @swamp/video/obs obs \
  --global-arg 'password=${{ vault.get("<vault>", "obs-password") }}'
```

## Adding and changing it

Always dry-run first and show the user the listed changes:

```bash
swamp model method run obs add-stage --input "sceneName=<scene>" \
  --input "screenSource=<screen source>" --input "webcamSource=<webcam source>" \
  --input dryRun=true
```

Then run the same command without `dryRun`. If you don't know the source names,
ask: a refusal lists the sources in the scene.

- Ring off: `--input ring=false`. Circle off as well: `--input mask=false` (the
  webcam stays square).
- During a recording, the ring is shown or hidden with the eye on
  `swamp-video: ring`, or that item's Show/Hide hotkeys. Never re-run while
  recording: it refuses.

## Taking it out

```bash
swamp model method run obs remove-stage --input "sceneName=<scene>"
```

For the round-trip check, the user exports the copy again as `after.json` and
runs
`deno run --allow-read video/obs/scripts/compare_export.ts before.json after.json`.

Refusals name their fix. Recording or streaming: stop first. Missing scene or
source: a refusal lists what exists. Screen capture with no size: pick the
window in OBS. Stage items with no snapshot, or other sources than before: run
`remove-stage` first.
