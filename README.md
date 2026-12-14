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

Built and refined with ZCode + GLM-5.3 subagents; every refinement pass was
verified by a headless render harness (real GLSL compile + deterministic frames).

| Scene | File | Interactions |
|---|---|---|
| Jungle Hunt | `predators-fight.html` | tap the clearing, `V` vision, `R` rain |
| Fish Pond | `dither-component.html` | hover fish follow, tap for ripples |
| High Noon Duel | `scenes/cowboy-duel.html` | click to draw |
| Rain Duel | `scenes/samurai-rain.html` | tap to start, `V` focus |
| Lighthouse | `scenes/lighthouse-storm.html` | move to guide the beam, tap for SOS |
| Neon Rooftop | `scenes/neon-rain.html` | tap or press `C` to change the signs |
| Koi Garden | `scenes/koi-garden.html` | hover koi follow, click feeds, dragonfly darter |
| The Wreck | `scenes/deep-sea.html` | hover steers the lamp, click sputter, `V` biolum |
| Old Bones | `scenes/bronto-swamp.html` | tap the head to drink or the back to stir the birds |
| Blue Hour Run | `scenes/arctic-sled.html` | move to brighten the sky, tap for a gust |

Each scene keeps the same engine contract: `prefers-reduced-motion` gating,
muted-by-default WebAudio synth, boot error card, favicon, deterministic test
hooks (`__renderAt`, `__hover`, `__poke`, `__vision`, …).

## Repo layout

- `index.html` — the landing page (dither UI)
- `predators-fight.html`, `dither-component.html` — the two originals
- `scenes/*.html` — the eight later scenes
- `scenes/previews/<id>/*.png` — harness-rendered proof frames
- `scenes/tools/harness.mjs` — headless render gate (node + headless-gl + pngjs)
- `scenes/PASSLOG-*.md` — per-scene refinement logs (10 passes for the originals, 25 each for the rest)

## Verify a scene locally

The optional Node harness expects `gl` and `pngjs` in `/tmp/gltest/node_modules`.

```sh
node scenes/tools/harness.mjs scenes/koi-garden.html /tmp/frames full
```
