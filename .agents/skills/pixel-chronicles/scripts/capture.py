import argparse
import base64
import math
import shutil
from pathlib import Path

from playwright.sync_api import sync_playwright


def main():
    parser = argparse.ArgumentParser(description="Capture matched WebGL frames from a local Pixel Chronicles scene.")
    parser.add_argument("scene", type=Path)
    parser.add_argument("output", type=Path, help="New directory for PNGs")
    parser.add_argument("--times", type=float, nargs="+", default=[0, 4, 8, 12, 20])
    parser.add_argument("--poke", type=float, nargs=3, metavar=("TIME", "X", "Z"))
    parser.add_argument("--reduced-motion", action="store_true")
    args = parser.parse_args()
    if not args.scene.is_file():
        parser.error("Provide a local scene HTML file.")
    if not all(math.isfinite(t) and t >= 0 for t in args.times):
        parser.error("Frame times must be finite, nonnegative seconds.")
    if args.poke and (not all(map(math.isfinite, args.poke)) or not 0 <= args.poke[0] <= max(args.times)):
        parser.error("Provide a time within the capture and finite world coordinates.")
    if args.output.exists():
        parser.error("Use a new directory to preserve earlier captures.")

    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=shutil.which("chromium"))
        page = browser.new_page(
            viewport={"width": 840, "height": 720},
            reduced_motion="reduce" if args.reduced_motion else "no-preference",
        )
        page.add_init_script("window.requestAnimationFrame = () => 0")
        page.goto(args.scene.resolve().as_uri())
        if not page.evaluate("typeof window.__renderAt === 'function'"):
            error = page.locator(".err").all_text_contents()
            parser.error(" ".join(error).strip() or "Scene must expose window.__renderAt(seconds).")
        if args.poke and not page.evaluate("typeof window.__poke === 'function'"):
            parser.error("This scene does not expose window.__poke(x, z, seconds).")

        args.output.mkdir(parents=True)
        poke = args.poke
        for index, t in enumerate(sorted(args.times), 1):
            if poke and poke[0] <= t:
                page.evaluate("([at,x,z]) => { window.__renderAt(at); window.__poke(x,z,at); }", poke)
                poke = None
            data = page.evaluate("""t => {
                window.__renderAt(t);
                const canvas = document.querySelector('canvas');
                const gl = canvas.getContext('webgl') || canvas.getContext('webgl2');
                if (!gl || gl.isContextLost() || gl.getError()) throw Error('WebGL render failed');
                return canvas.toDataURL('image/png').split(',')[1];
            }""", t)
            target = args.output / f"{index:02d}-{t:g}s.png"
            target.write_bytes(base64.b64decode(data))
            print(target)
        browser.close()


if __name__ == "__main__":
    main()
