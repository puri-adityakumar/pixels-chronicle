# Pixel Tale

**Classic moments, retold in interactive pixel art.** Try to draw Arthur’s
sword, follow a rabbit with a pocket watch, or row into Hokusai’s Great Wave.

![A golden sword set in a stone overlooking a castle at sunset](assets/art/sword.webp)

## Play

Download or clone the repository and open **`index.html`** in a modern
browser. No account, install, build or server needed. Keep the folders together.

- **Classics:** pick a path, see how it ends, then replay to try another.
- **Dioramas:** tap the artwork or use the buttons below it. These ten small
  scenes run live in WebGL; the gallery pictures are illustrated covers.
- Press **S** to toggle sound. Use **Tab** and **Enter** to choose actions.
  Use the bookmark to keep a shelf of favorites in this browser.

| Classic | Source | What happens |
| --- | --- | --- |
| The Sword in the Stone | Arthurian legend | A missing sword on tournament day. |
| The Great Wave | Katsushika Hokusai, *Under the Wave off Kanagawa*, c. 1831 | Three crews face a wall of water. |
| The White Rabbit | Lewis Carroll, *Alice’s Adventures in Wonderland*, 1865 | A visitor is running terribly late. |

The dioramas range from a quiet koi pond to a duel in the rain. Each runs its
own fragment shader, with an orthographic camera, a 16-color palette, and
ordered Bayer dithering. Sound and ambience are synthesized with Web Audio.

## Develop

The site is HTML, CSS and JavaScript. Node 22+ is only needed for development
checks and producing a smaller deployment folder.

```sh
npm ci
npx playwright install chromium --only-shell
npm test
```

The tests load the built gallery from a nested directory, play both paths of
each classic, and check every WebGL scene in Chromium with software rendering.
To inspect a scene at specific times, generate a set of PNGs:

```sh
npm run render -- scenes/koi-garden.html frames full
```

For static hosting, run `npm run build` and publish **only `dist/`**. The site
uses relative URLs, so it works at a domain root or a path like `/pixel-tale/`.
To preview that folder locally, run `python3 -m http.server --directory dist`.

## Project map

| Path | Purpose |
| --- | --- |
| `index.html`, `assets/gallery.js` | Gallery, featured carousel, genre filters and bookmarks |
| `tale.html`, `assets/classics.js`, `assets/tale.js` | Branching stories and their player |
| `assets/art/` | Illustrated covers and ending frames |
| `scenes/*.html` | Eight self-contained WebGL dioramas |
| `dither-component.html`, `predators-fight.html` | Fish Pond and Jungle Hunt, kept at their original URLs |
| `scenes/tools/`, `tools/` | Frame capture, tests and static export |
| `docs/history/` | Original shader development notes and reference renders |

## Contribute

Have a classic moment in mind? [Start with a scene proposal](CONTRIBUTING.md).
Please include its source, what the player can do, and how the moment changes.
For private vulnerability reports see [SECURITY.md](SECURITY.md).

## Credits and license

Created by [Aditya](https://x.com/adityawaslost). The original dioramas were
developed with ZCode and GLM-5.3. The gallery covers and new story illustrations
were generated with Gemini Nano Banana 3 for Pixel Tale. The stories retell
public-domain sources; the artwork is not taken from film stills or games.

Project code, writing and original artwork are available under the
[MIT License](LICENSE) to the extent the contributors hold rights. This
does not grant rights in third-party names, characters or trademarks.
The locally bundled [Jersey 10](assets/fonts/jersey-10-OFL.txt) and
[DM Sans](assets/fonts/dm-sans-OFL.txt) fonts are distributed under their
respective SIL Open Font Licenses.
