# Contribute a tale

Start with a moment and a verb: follow the rabbit, feed the koi, signal a boat.
Open an issue first if you're planning a new tale or changing the player.
Tell us the moment, its source, what the player does, and what changes on screen.

## Local setup

Open `index.html` in a browser to play. For the checks use Node 22 or newer:

```sh
npm ci
npx playwright install chromium --only-shell
npm test
```

On a minimal Linux installation use `npx playwright install --with-deps chromium --only-shell`.
If you already have Chromium, set `CHROMIUM_PATH` to its executable instead.

## Add a moment

- **Illustrated story:** add an entry in `assets/classics.js`. Each choice contains
  a label, a middle beat, a second action and an ending. Add opening and final
  panoramas in `assets/art/` as `<id>.webp` and `<id>-end.webp` (21:9). Keep
  the subject visible in narrow crops. Link the story in `assets/gallery.js`.
- **Diorama:** put a self-contained HTML scene in `scenes/`, with an illustrated
  cover in `assets/art/`. Use a short stable ID, a relative link, and a genre in
  `assets/gallery.js`. Keep `window.__renderAt(seconds)`, `__hover(on,x,z)`
  and `__poke(x,z,seconds,type)` available for the render harness. Avoid
  external requests, dependencies and tracking.
- Keep keyboard actions equivalent to taps, start audio muted, respect reduced
  motion and check the result at 320px as well as desktop width. Include a way
  to get back to the gallery.

Use your own work, public-domain material, or assets with compatible permission.
Credit the source, author, license and any generative tools in your PR. A
public-domain story does not put a recent screen adaptation, its characters'
visual designs, its soundtrack or a game sprite into the public domain.
Don't submit copied frames, ripped assets or unlicensed likenesses.

## Send a pull request

Branch from `main`. Keep unrelated formatting and generated `dist/`, `frames/`
and development screenshots out of the commit. Include a screenshot or a short
recording, how to reach the moment, and the checks you ran. For a changed
diorama, also run the full render scenario and inspect the frames:

```sh
npm run render -- scenes/koi-garden.html frames full
```

Be constructive in reviews and keep discussion about the work. By contributing
you agree to license your contributions under the project's MIT license, except
for separately licensed assets identified in your submission.
