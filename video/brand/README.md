# @swamp/video/brand

The Swamp Club look for [@swamp/video](../README.md). One command turns a
screen recording into a finished video with:

- a synthwave **intro**: the sun rises over a neon grid, the SWAMP CLUB
  wordmark flickers on, then the episode, title, subtitle and the presenter;
- the presenter's **lower third**, sliding in beside the webcam;
- an animated **FAST FORWARD** badge over every fast-forward;
- an **outro** with the presenter's contact, a QR code to their campaign page
  and their call to action, fading to black; or, for one video, its own
  headline, numbered next steps and call to action.

It also renders the **OBS studio look**: the backdrop behind a centred screen
share, a looping neon ring around the webcam and a circular webcam mask.

```bash
swamp workflow run @swamp/video/brand/video-edit \
  --input recordingPath=~/Videos/demo.mkv \
  --input "title=Ship a data pipeline in ten minutes" \
  --input "episode=Tutorial 3"
```

The workflow renders the brand cards for the take, then runs @swamp/video's
`video-edit` with `cards: brand`, so you get everything `video-edit` makes
(`demo.polished.mp4`, captions, thumbnail, `edit.txt`) in this look. The
cards themselves land in `demo.video/brand/`, with `thumbnail.png`, the
settled intro, for a custom thumbnail.

Needs @swamp/video 2026.10.30.1 or later (it plays the animated lower third
and badge, and cold opens), `chromium` (any Chromium or Chrome, headless) and `ffmpeg` with
the `libx264`, `qtrle` and `libvpx-vp9` encoders.

## Who is on screen

Nothing personal lives in the code: every name, handle, email, link and call
to action comes from your @swamp/video/presenter instance, and an empty field
drops its line (no CTA line without `cta`, no QR code without
`campaignUrl`).

```bash
swamp model create @swamp/video/presenter presenter \
  --global-arg "name=Your Name" --global-arg "title=Your Role" \
  --global-arg 'handle=\@you' --global-arg email=you@example.com \
  --global-arg campaignUrl=https://swamp-club.com/campaign/you \
  --global-arg "cta=Book 30 minutes with me"
swamp model method run presenter show
```

The QR code encodes `campaignUrl` exactly as given; one code holds at most
2331 bytes, so a longer link is refused, naming `campaignUrl`. Pass `--input
presenter=<instance>` to use another one.

`video-edit` inputs: `recordingPath`, `title` (both required), `subtitle`,
`episode` (the label above the title, `Demo` by default), `presenter`,
`media`, `retakeMarkers`, `coldOpenUntil`, `pixelate`, `burn`, and the outro
inputs below.

`coldOpenUntil` opens cold: the words that end the hook (or a time like
`0:07`) play before the intro, which then comes in with its music (see
@swamp/video's README, Cold open). The lower third keeps its take time, so
the presenter's name shows during the hook and finishes after the intro when
the hook is shorter than `lowerThirdAt` plus `lowerThirdSeconds`.

## A video's own outro

By default the outro says "It's time to build" and "Thanks for watching.",
then shows the presenter's contact and their call to action. A tutorial can
tell viewers what to do next instead:

```bash
swamp workflow run @swamp/video/brand/video-edit \
  --input recordingPath=~/Videos/getting-started.mkv \
  --input "title=Getting Started with Swamp" \
  --input 'outroSteps:json=["Install swamp","Create an account at https://swamp-club.com","`swamp auth login`","`swamp start`"]' \
  --input "cta=Join us on Discord" \
  --input campaignUrl=https://discord.gg/swamp-club
```

| Input           | Default (empty)          | What                                                     |
| --------------- | ------------------------ | -------------------------------------------------------- |
| `outroHeadline` | `It's time to build`     | the headline (up to 80 characters); its last word glows like the wordmark |
| `outroThanks`   | `Thanks for watching.`   | the line under it (up to 120 characters)                 |
| `outroSteps`    | none                     | up to 6 numbered steps of up to 120 characters; text in backticks shows as code |
| `cta`           | the presenter's `cta`    | this video's call to action                              |
| `campaignUrl`   | the presenter's          | this video's QR code link: an http(s) URL of at most 2331 bytes |
| `outroContact`  | `true`                   | `false` drops the Email, Club and Web rows               |

Steps take the place of the Email, Club and Web rows; the presenter's name
and role stay. Only this video changes: the presenter instance keeps its
own `cta` and `campaignUrl`. Commands in backticks use the rendering
machine's monospace font. When a long headline or many long steps would run
off the card, the left panel shrinks to fit (six 120-character steps under a
three-line headline end up at about three quarters size). It shrinks no
further than half size: text that still runs off the card fails the render,
naming what to shorten. The same inputs are `cards` arguments.

To re-render after changing the cut, use @swamp/video's `video-recut` with
`--input cards=brand --input cardsFrom=video-brand`: the cards are already
rendered for the take.

## The OBS studio look

```bash
swamp model method run video-brand stage --input dir=video-stage
```

writes into `video-stage/`:

| File               | What                                                         |
| ------------------ | ------------------------------------------------------------ |
| `backdrop.png`     | the full canvas behind the screen share, framed in neon      |
| `camera-ring.webm` | a seamless 6s VP9-with-alpha loop of the ring around the webcam |
| `camera-mask.png`  | a white disc whose alpha cuts the webcam to a circle         |

and a `stage` resource with their paths and the layout (`screen`, `camera`
and `ring` rectangles on a 1920x1080 stage). @swamp/video/obs's `add-stage`
puts the look into an OBS scene you already have, from this resource: see
[@swamp/video/obs](../obs/README.md). The lower third and the badge line up with this layout:
`screenScale` (0.8) and `cameraSize` (300) on the instance move all of them
together.

## Settings

Global arguments on the `video-brand` instance (all optional):

| Argument      | Default    | What                                                    |
| ------------- | ---------- | ------------------------------------------------------- |
| `brandDir`    | (built in) | your own brand: `fonts/` (the six fonts below), `palm-silhouette.svg`, `sc-mark.svg` |
| `screenScale` | `0.8`      | screen share size on the OBS stage                      |
| `cameraSize`  | `300`      | webcam diameter in stage pixels                         |
| `width`, `height` | `1920`, `1080` | output size: exactly 16:9 and even, e.g. 1280x720 or 3840x2160 |
| `fps`         | `30`       | card frame rate                                         |
| `chromium`, `ffmpeg` | names on PATH | the binaries                                  |

`brandDir` holds `fonts/ChakraPetch-{400,500,600,700}-latin.woff2`,
`fonts/Orbitron-var-latin.woff2`, `fonts/Inter-var-latin.woff2`,
`palm-silhouette.svg` and `sc-mark.svg`.

## Behavior

| Type                 | Methods | Writes                                   |
| -------------------- | ------- | ---------------------------------------- |
| `@swamp/video/brand` | `cards` | `cards` per take, in @swamp/video's cards contract |
|                      | `stage` | `stage`                                  |

`cards` arguments: `recordingPath`, `title`, `subtitle`, `episode`,
`presenter`, `introSeconds` (5.5), `outroSeconds` (8), `lowerThirdSeconds`
(6), `lowerThirdAt` (1.5 seconds into the take), and the outro's
`outroHeadline`, `outroThanks`, `outroSteps`, `cta`, `campaignUrl` and
`outroContact` (see A video's own outro).

Each scene is an HTML page with CSS animations, captured frame by frame in
headless Chromium over the DevTools protocol and encoded with ffmpeg: the
intro and outro as H.264, the lower third and badge as QuickTime RLE with
alpha, the ring as VP9 with alpha. Rendering takes about five seconds per
second of card: a minute and a half or so for a default set.

## Development

```bash
deno check extensions/models/*.ts
deno lint extensions/models/ .claude/skills/ scripts/
deno fmt --check extensions/models/ .claude/skills/ scripts/
deno test --allow-read --allow-write --allow-env extensions/models/
```

Tests run with a fake browser and a fake ffmpeg (no Chromium or ffmpeg is
started), and pin brand's copies of the cards contract, the presenter and the
take naming to @swamp/video's own code in `../extensions/models/`.

The Swamp Club assets live in `assets/brand/` and ship embedded in
`extensions/models/_lib/brand_assets.ts`; after changing one, run
`deno task embed-assets`. The fonts are under the SIL Open Font License 1.1
(`FONTS-LICENSE.txt`).
