# Pixel Chronicles

An AI agent skill that turns a reference video, image, or written description
into an interactive pixel art scene. The agent rebuilds the shapes, lighting,
and motion in WebGL and delivers a standalone HTML file. The scene runs without
the source media, a video player, or a build step.

## Use the skill

Open this repository in an agent that supports `.agents/skills`, or copy the
[pixel-chronicles folder](.agents/skills/pixel-chronicles/) into your project's
`.agents/skills/` directory. Attach your reference to the agent, not the gallery.
If your agent doesn't discover skills, point it to [SKILL.md](.agents/skills/pixel-chronicles/SKILL.md).

For example:

> $pixel-chronicles Recreate the ferry crossing in the attached clip, from
> 0:03 to 0:09. Keep the timing of the wake. Let me tap to light the cabin.

> $pixel-chronicles A windmill on a hill at sunset. Make the sails turn
> faster when I move the pointer across the sky.

The [gallery](index.html) shows ten examples. To browse them locally, run
`python3 -m http.server 8000` from the repository root and open
`http://localhost:8000/`. Select a scene and press `S` for sound.
The optional video sampling helper needs Python 3, FFmpeg, and ffprobe.

## Example scenes

Ten single-file WebGL dioramas in a shared retro style: **big-pixel orthographic
raymarching** (one fragment shader per scene, per-"big-pixel" cell snapping),
a **16-colour palette** with **8×8 ordered Bayer dithering** between the two
nearest palette entries, and dithered-alpha edges dissolving into the page.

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
