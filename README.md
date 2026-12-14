# Pixel Chronicles

**Turn a video, image, or written idea into interactive WebGL pixel art.**

![Animated Pixel Chronicles demo showing all ten WebGL scenes, from Jungle Hunt to Blue Hour Run](docs/media/pixel-chronicles-demo.gif)

[Install the skill](#install-the-skill) · [Quick start](#quick-start) · [Explore the examples](#example-scenes)

## Overview

Pixel Chronicles is a skill for AI coding agents. Give the agent a reference
and it recreates the scene’s shapes, lighting, and motion in WebGL. It writes
a standalone HTML file you can open in a WebGL-capable browser, offline.

| Give the agent | What to include |
| --- | --- |
| **Video clip** | Attach the clip and name the shot or time range. Call out the motion or timing that matters. |
| **Still image** | Attach the image and say what should move or respond to a tap. |
| **Written idea** | Describe the setting, focal subject, and one interaction. No media is needed. |
| **Existing WebGL scene** | Point to the HTML file and say what to improve. The skill can compare matched frames and refine visual clarity, story beats, and sound. |

The agent rebuilds the reference in code. It does not apply a filter to a
video or embed the source frames. The gallery is a collection of examples,
not an upload or conversion service.

## Install the skill

Clone the repository with a GitHub account that has access:

```sh
git clone https://github.com/puri-adityakumar/pixels-chronicle.git
cd pixels-chronicle
```

If you found the skill on a branch other than the default, check out that
branch before opening the repo in your agent.

- **Capy and agents that read `.agents/skills`:** Open the repository in
  your agent. The skill is already in
  [`.agents/skills/pixel-chronicles/`](.agents/skills/pixel-chronicles/).
  To use it in another project, copy the entire `pixel-chronicles` folder
  into that project’s `.agents/skills/` directory, including `scripts/`.
- **Claude Code:** Copy the same folder into your project’s
  `.claude/skills/` directory, so it contains
  `.claude/skills/pixel-chronicles/SKILL.md`.
- **Other coding agents:** If the agent does not discover skills, ask it to
  read and follow [SKILL.md](.agents/skills/pixel-chronicles/SKILL.md).

The skill and examples require no package install. The optional video sampler
uses Python 3, FFmpeg, and `ffprobe`; the optional frame-capture helper uses
Python 3, Playwright, and Chromium. See [the development guide](docs/development.md)
for browser setup.

## Quick start

Select `pixel-chronicles` in your agent’s skill picker, or ask the agent to
use it by name. Attach your reference to the agent and give it a prompt:

> $pixel-chronicles Recreate the ferry crossing in the attached clip, from
> 0:03 to 0:09. Keep the timing of the wake. Let me tap to light the cabin.

> $pixel-chronicles A windmill on a hill at sunset. Make the sails turn
> faster when I move the pointer across the sky.

Open the resulting `.html` file in a browser. Use its on-screen hints to
interact with the scene. If the scene has sound, it starts muted; use the
sound button or press `S` to turn it on.

## Example scenes

The ten examples use a shared style: chunky pixels, a 16-colour palette, and
ordered dithering. To play them, open `index.html` from your local checkout,
or serve the repository with `python3 -m http.server 8000 --bind 127.0.0.1`
and open `http://127.0.0.1:8000/`. The GIF above is silent; the scenes have
their own sound controls.

| Example | Try it |
|---|---|
| [Jungle Hunt](examples/jungle-hunt/index.html) | Tap the clearing, `V` vision, `R` rain |
| [Fish Pond](examples/fish-pond/index.html) | Tap the frog to make it dive and resurface |
| [High Noon Duel](examples/high-noon-duel/index.html) | Tap when the bell rings |
| [Rain Duel](examples/rain-duel/index.html) | Tap to drop the leaf, `V` focus |
| [Lighthouse](examples/lighthouse/index.html) | Steer the beam or send an SOS and wait for a reply |
| [Neon Rooftop](examples/neon-rooftop/index.html) | Tap or press `C` to cycle the colours and tones |
| [Koi Garden](examples/koi-garden/index.html) | Move to attract the koi, tap to feed them |
| [The Wreck](examples/the-wreck/index.html) | Dim the lamp to hear the jellyfish reply; `V` for glow |
| [Old Bones](examples/old-bones/index.html) | Tap the head to drink or the back to stir the birds |
| [Blue Hour Run](examples/blue-hour-run/index.html) | Move to brighten the sky, tap for a gust |

## Repo layout

- [`.agents/skills/pixel-chronicles/`](.agents/skills/pixel-chronicles/) — the installable skill and its optional video and browser helpers
- [`examples/`](examples/) — one folder per example, with a standalone `index.html` and its gallery `preview.png`
- [`index.html`](index.html) — the static gallery; no build step
- [`docs/development.md`](docs/development.md) — how to add or verify an example

The old scene URLs forward to `examples/`. New links should point directly to the example.
