# @swamp/video/obs

OBS for [@swamp/video](../README.md). It puts
[@swamp/video/brand](../brand/README.md)'s studio look into an OBS scene you
already record with: the backdrop behind everything, your screen share framed
in the middle, your webcam cut to a circle at the bottom right, and a looping
neon ring around it.

```bash
swamp model method run obs add-stage \
  --input "sceneName=Product Demo" \
  --input "screenSource=Screen" --input "webcamSource=Webcam"
```

OBS records the screen and webcam already composited, so the look has to be
in the scene before you record. It can't be added afterwards.

The ring and the circle are optional. The ring is its own item, so you can
show or hide it while recording. Running `add-stage` again changes nothing
new, and `remove-stage` takes it all out and puts your screen and webcam back
where they were.

It talks to OBS over obs-websocket v5, which is built into OBS 28 and later.
It has been tested on Linux. Nothing in it is Linux-specific: it uses only
the standard image, media and image-mask sources and your own capture
sources, so it should work the same on macOS and Windows.

## What it changes, and what it leaves alone

It changes one scene, the one you name, in the scene collection OBS has open:

- **Adds** an image source `swamp-video: backdrop` at the bottom of the scene,
  and a looping media source `swamp-video: ring` around the webcam.
- **Moves** your screen item to the middle of the stage, fitted by scale.
  Positions are per scene, so the screen stays where it was in your other
  scenes.
- **Hides** your webcam item, without moving it, and adds a nested scene
  `swamp-video: webcam (<scene>)` in its place at the camera spot. The nested
  scene holds the webcam, keeps the crop and flip you gave it, and carries
  the circle mask `swamp-video: mask`. OBS filters belong to a source, so a
  mask on the webcam itself would make it round in every scene. On the
  wrapper, it is round only here.
- Puts the wrapper and the ring just above the higher of your screen and
  webcam items. Everything else in the scene keeps its place and order.

It leaves alone your other scenes, the profile (canvas, encoder, recording
settings), audio, hotkeys and every source it didn't add. The nested scene
shows up in your Scenes list. Scene items can't be grouped over the websocket,
so the wrapper has to be a nested scene rather than a group.

The backdrop and ring sources belong to the whole scene collection, so a
second scene you add the stage to shares them. Adding it again from a
different `video-brand` instance points both scenes at that instance's
files.

Positions come from the `stage` resource's 1920x1080 layout, scaled to your
canvas. A 2560x1440 or 3840x2160 canvas scales everything evenly. A canvas
that isn't 16:9 is centred, so the circle stays round.

## Before you try it on your own setup

Work on a copy, so your real setup is never at risk:

1. **Export** both layers with OBS's own backup: Scene Collection > Export
   (a JSON file) and Profile > Export (a folder). Those two restore
   everything, whatever happens.
2. **Duplicate** the scene collection (Scene Collection > Duplicate) and
   switch to the copy. Everything below runs on the copy. The profile is
   shared between collections, but nothing here touches it.
3. **Export the copy** too, as `before.json`, for the round-trip check at the
   end.

## Setup

1. In OBS, open Tools > WebSocket Server Settings, turn on the server and
   set a password.
2. Put that password in a vault. Leaving the value out makes swamp prompt
   for it, so it never lands in your shell history:

   ```bash
   swamp vault create local_encryption obs-secrets
   swamp vault put obs-secrets obs-password
   ```

3. Render the studio look, if you haven't already (see @swamp/video/brand):

   ```bash
   swamp model method run video-brand stage
   ```

4. Create the instance. The password comes from the vault each time a method
   runs, and is never written to a file or a log:

   ```bash
   swamp model create @swamp/video/obs obs \
     --global-arg 'password=${{ vault.get("obs-secrets", "obs-password") }}'
   ```

## Adding the stage

Dry-run it first. A dry run reads the scene (OBS's Get requests only), lists
every change request it would send, and sends none:

```bash
swamp model method run obs add-stage \
  --input "sceneName=Product Demo" \
  --input "screenSource=Screen" --input "webcamSource=Webcam" \
  --input dryRun=true
```

Then run the same command without `dryRun`. Screen capture sources only
report a size once they are pointed at something, so pick the screen or
window in OBS first. If you haven't, `add-stage` tells you.

- **Show or hide the ring while recording:** click the eye on
  `swamp-video: ring` in the Sources list. To use a key instead, open
  Settings > Hotkeys, find your scene, and bind "Show" and "Hide" for
  `swamp-video: ring`. OBS makes those hotkeys for every scene item.
- **No ring:** `--input ring=false`. This removes the ring item if it was
  added before.
- **No circle:** `--input mask=false`. The webcam stays a square at the camera
  spot, so the ring still fits around it if you turn the ring back on.
- **Re-running** sends only what differs from the stage. On a scene that
  already has it, the dry run lists no changes.

## Taking it out

```bash
swamp model method run obs remove-stage --input "sceneName=Product Demo"
```

This deletes everything named `swamp-video: ...` from the scene, along with
the nested scene. It deletes the backdrop and ring sources too, unless
another scene uses them. Then it puts your screen item and your webcam item
back as they were saved just before the first change. `dryRun=true` works
here too.

What remove can't do:

- If you move the screen or webcam by hand after adding the stage, remove
  puts them back where they were before the stage, not where you moved them.
- A screen or webcam item you've deleted or swapped since can't be put back.
  Remove says so and leaves it.
- Only the screen and webcam items are saved. Nothing else was changed, so
  nothing else needs saving.

### Round-trip check

Once you've added, re-added, turned the ring off and removed, export the copy
again as `after.json` and compare:

```bash
deno run --allow-read video/obs/scripts/compare_export.ts before.json after.json
```

It prints every difference as a JSON path, or says the two match. It ignores
the collection name and each scene's item id counter, which OBS raises by
itself and never lowers.

## Reference

### Global arguments

| Argument    | Default     | What                                                  |
| ----------- | ----------- | ----------------------------------------------------- |
| `password`  | (none)      | websocket password; sensitive, set from a vault       |
| `host`      | `127.0.0.1` | where OBS's websocket server listens (see below)      |
| `port`      | `4455`      | OBS's websocket port                                  |
| `timeoutMs` | `10000`     | how long to wait to connect, or for one answer        |

OBS opens the backdrop, ring and mask by their paths on the machine running
swamp. To reach an OBS on another machine, the stage files must exist at
the same paths there. `add-stage` warns when `host` isn't this machine.

### Methods

| Method         | Arguments | Writes |
| -------------- | --------- | ------ |
| `add-stage`    | `sceneName`, `screenSource`, `webcamSource`, `brand` (`video-brand`: the @swamp/video/brand instance whose latest `stage` to use), `ring` (true), `mask` (true), `dryRun` (false) | `snapshot` (once, before the first change), `run` |
| `remove-stage` | `sceneName`, `dryRun` (false) | `snapshot` (marked put back), `run` |

`snapshot` records where the screen and webcam items were: their position,
transform, order and whether they were shown. It is kept per scene collection
and scene, so a duplicated collection gets its own. `run` lists every change
request a run sent, or would have sent on a dry run.

### When it refuses

Both methods check everything before changing anything. They refuse:

- while OBS is recording or streaming;
- on OBS older than 28 (no obs-websocket v5);
- when the scene isn't in the current scene collection.

`add-stage` also refuses:

- when the screen or webcam source isn't in the scene, is in it twice, or
  both names are the same source;
- when the screen capture has no size yet;
- when OBS has no image source, media source, or (unless `mask=false`)
  Image Mask/Blend filter;
- when a stage file is missing, or brand's `stage` hasn't been rendered;
- when the scene already has `swamp-video: ...` items but no saved snapshot,
  or the stage was added with other sources. In either case run
  `remove-stage` first.

### For @swamp/video/obs's later methods

OBS recording control (#4105) builds on three pieces in
`extensions/models/_lib/`:

- `obs_client.ts`: the obs-websocket v5 client;
- `connection.ts`: the connection global arguments, including the
  vault-backed password, and `withObs`;
- `placement.ts`: the brand stage's rectangles as OBS transforms on any
  canvas.
