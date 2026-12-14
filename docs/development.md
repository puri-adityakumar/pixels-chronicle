# Developing Pixel Chronicles

## Add an example

1. Use the [Pixel Chronicles skill](../.agents/skills/pixel-chronicles/SKILL.md)
   to create a self-contained WebGL page at `examples/<scene-name>/index.html`.
   Keep page styles, shaders, and sound in that file so it can be opened by
   itself, offline.
2. Render the scene in a browser and save one representative frame as
   `examples/<scene-name>/preview.png`. Keep intermediate renders out of
   the repository.
3. Add a card to the root `index.html` with relative URLs to the page and
   preview. Relative URLs let the gallery work at a domain root, under a
   project path, and when opened directly from disk. Keep example pages
   under `examples/`, not at the repository root.

## Verify a scene

Serve the repository root with `python3 -m http.server 8000 --bind 127.0.0.1`
and open `http://127.0.0.1:8000/`. Click the gallery card and check rendering,
pointer or tap input, fullscreen, `S` sound controls, and reduced motion.

For matched WebGL frames, install the optional Playwright dependency in a
virtual environment. From the repository root:

```sh
python3 -m venv .venv
. .venv/bin/activate
python -m pip install playwright
python -m playwright install chromium
python .agents/skills/pixel-chronicles/scripts/capture.py \
  examples/the-wreck/index.html /tmp/wreck-frames \
  --times 0 1.5 2 2.5 4 --poke 1 0 0
```

Use a new output folder for each run. The helper captures frames using the
scene’s `__renderAt` hook; an optional tap uses `__poke`. Test sound separately
in a live browser. See the skill’s [review pass](../.agents/skills/pixel-chronicles/SKILL.md#review-pass)
for how to compare frames and check sound timing.

The older render harness, pass logs, and proof images are preserved in the
[pre-cleanup Git snapshot](https://github.com/puri-adityakumar/pixels-chronicle/tree/beb14a7e2c1efeb5b111a3b73ceba2e210c72df2).

## Publish the gallery

In **Settings → Pages**, choose **Deploy from a branch**, then select `main`
and `/ (root)`. The gallery uses relative paths and the root `.nojekyll` file
lets GitHub Pages serve it as plain HTML.
