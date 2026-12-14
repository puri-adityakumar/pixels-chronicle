---
name: pixel-chronicles
description: Use when asked to turn a reference video, still image, or description into animated, interactive pixel art rendered entirely in WebGL as a standalone HTML scene.
---

# Pixel Chronicles

Rebuild the reference in code. Deliver a working HTML file, not a plan, video
filter, embedded clip, or sequence of captured frames. The reference is for
observation only. The finished scene must run offline without it.

## Read the reference

- **Video:** Identify the requested shot and time range. Watch it and inspect
  frames at the start, turns, impacts, and end. If you need stills, run the
  helper relative to this skill folder with Python 3, FFmpeg and ffprobe:

  ```sh
  python3 scripts/sample.py "/path/to/ferry.mp4" "/path/to/new-scratch-folder" --start 3 --end 9
  ```

  Times are seconds. Omit both flags for the full clip. Open the numbered
  PNGs in order. Narrow the interval around fast actions or cuts as needed.
  Keep all frames outside the deliverable. If you cannot inspect the video,
  ask for keyframes and timing rather than inventing the action.
- **Image:** Inspect the framing, relative sizes, light direction, and depth
  layers. Preserve the defining pose. Animate a secondary detail such as
  reflected light or drifting clouds unless a particular motion was requested.
- **Description:** Choose a viewpoint, a focal subject, a repeating action,
  and a small environmental response. Start from these choices without
  requiring an upload.

Make a short beat sheet before coding: for each key time, record the subject's
position as a fraction of frame width and height, pose, camera movement, and
light or effects. Preserve the order and duration of the supplied action.
For example, if a boat slows to a stop, ease its position between key poses
and let the wake continue after the hull stops. Don't loop a one-way action
with a visible jump; hold the final pose and offer replay instead.

## Build the scene

1. Create a new HTML file containing its CSS, a canvas, inline JavaScript,
   and GLSL. Keep the reference aspect ratio unless directed otherwise.
   If the examples are available in this repository, inspect
   `scenes/lighthouse-storm.html` for lighting and water, `scenes/arctic-sled.html`
   for layered movement, or `scenes/koi-garden.html` for pointer interaction.
   Reuse their rendering patterns, not unrelated subjects or controls.
2. Draw a full-screen triangle or quad in WebGL. In the fragment shader, snap
   screen coordinates to the centre of each logical pixel before computing
   rays or masks. Block out silhouettes first. Use an orthographic camera
   and signed distance shapes for volume, or layered procedural shapes for
   flat shots. Keep the main action readable at thumbnail size.
3. Drive motion with elapsed seconds, not frame counts. Interpolate the beat
   sheet, separating camera motion from subject motion. Add shadows,
   reflections, and particles only where they help match the reference.
4. Choose 16 colours from the reference's dominant hues, shadows and accents.
   Find the two closest palette entries for each shaded pixel. Project the
   colour onto the line between them and compare the fraction to an 8×8
   Bayer threshold indexed by logical pixel. Keep the pattern anchored to
   the grid. Use a dithered outer edge for a floating diorama.
5. Add a meaningful tap or pointer response and a short hint. Label the
   scene **Pixel Chronicles — [scene name]**. Respect reduced motion, show a
   useful error if WebGL fails, and keep any synthesized sound muted until
   the user enables it with a button or `S`. Do not change the gallery or
   existing examples unless asked.

## Check and deliver

Expose `window.__renderAt(seconds)` to stop autoplay and draw a deterministic
frame. Open the file in a WebGL browser, check for shader errors, and compare
frames at the same times as the beat sheet. Check framing, silhouettes, palette,
direction of travel and timing, including any loop seam. Correct visible
mismatches and render again. Reload to test live playback, pointer and touch
controls, reduced motion, and a narrow viewport. Verify that no media or
external scripts are requested.

Return the HTML and a representative screenshot. State which part of the
reference was used, how to interact, and what was simplified or not verified.
