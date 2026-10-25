# Small plays

Ten single-file WebGL dioramas in a shared retro style: **big-pixel orthographic
raymarching** (one fragment shader per scene, per-"big-pixel" cell snapping),
a **16-colour palette** with **8×8 ordered Bayer dithering** between the two
nearest palette entries, and dithered-alpha edges dissolving into the page.

Built and refined with ZCode + GLM-5.3 subagents; every refinement pass was
verified by a headless render harness (real GLSL compile + deterministic frames).

## Scenes

| Scene | File | Interactions |
|---|---|---|
| Predators: Jungle Hunt | `predators-fight.html` | hover laser sight, click plasma, `V` thermal vision |
| Fish Pond (the original) | `dither-component.html` | hover fish follow, click cast |
| High Noon Duel | `scenes/cowboy-duel.html` | click to draw |
| Rain Duel | `scenes/samurai-rain.html` | poke the duel, `V` vision |
| Lighthouse | `scenes/lighthouse-storm.html` | beam sweep, storm pulses |
| Neon Rooftop | `scenes/neon-rain.html` | sign buzz, rain |
| Koi Garden | `scenes/koi-garden.html` | hover koi follow, click feeds, dragonfly darter |
| The Wreck | `scenes/deep-sea.html` | hover steers the lamp, click sputter, `V` biolum |
| Old Bones | `scenes/bronto-swamp.html` | mist, neck sweep |
| Blue Hour Run | `scenes/arctic-sled.html` | aurora bands |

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

```sh
node scenes/tools/harness.mjs scenes/koi-garden.html /tmp/frames full
```
