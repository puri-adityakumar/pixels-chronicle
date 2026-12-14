---
name: pixel-chronicles
description: Use when turning a video, image, or description into standalone WebGL pixel art, or refining existing pixel scenes with matched screenshots, story beats, and synchronized sound.
license: MIT
---

# Pixel Chronicles

Rebuild the reference in code. Deliver a working HTML file, not a plan, video
filter, embedded clip, or sequence of captured frames. The reference is for
observation only. The finished scene must run offline without it.

For an existing scene, start with [the review pass](#review-pass) before
editing. Preserve the UI, controls, and reference timing unless asked to change
them. Treat the scene's code and its actual rendered frames as the source of
truth, not the gallery thumbnail.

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
   `examples/lighthouse/index.html` for lighting and water,
   `examples/blue-hour-run/index.html` for layered movement, or
   `examples/koi-garden/index.html` for pointer interaction.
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

## Review pass

1. **Capture before changing anything.** Save the opening frame, a few idle
   frames across a whole cycle, the least legible moment, and the action and
   recovery after a tap. Repeat the same sequence, viewport, and inputs after
   each edit. Short clips need timestamps within their own duration.

   The optional `scripts/capture.py` uses Python 3, Playwright and Chromium
   (`python3 -m pip install playwright` and `python3 -m playwright install chromium`
   in a scratch environment). From the skill directory, for example:

   ```sh
   python3 scripts/capture.py ../../../examples/lighthouse/index.html /tmp/harbour-before --times 0 4 5 7 9 12 --poke 4 1.4 1
   ```

   `--poke` takes seconds and the scene's **world** X/Z coordinates, not screen
   pixels. It runs before the capture at that timestamp. Use a new output
   directory for the next pass. Omit `--poke` for an idle sequence. For scenes
   without test hooks, use live browser screenshots and record the actions.
2. **Check the silhouette at card size.** Can you identify the subject and
   the action without a caption? Check the darkest lighting state too. Give
   the subject a stable value or rim light before brightening the entire
   scene. Reduce water glints and rain over small subjects. Compare two-
   and three-pixel cells at the same viewport; keep the coarsest grid that
   preserves the details that matter. Check palette length against the GLSL
   uniform count. Test reduced motion with the subject already in view.
3. **Give the action a consequence.** Write one sentence with a setup, a
   trigger, and a visible answer. For example, the boat signals, the beacon
   turns to find it, and then the sweep resumes. Watch for empty stretches,
   obscured subjects and overlapping responses on a second tap. Avoid adding
   unrelated movement. Put the setup in the gallery caption and the action
   in the scene hint. Don't give away the ending.
4. **Score the event, not the button.** Use the same timeline for motion and
   audio. A splash belongs at contact; a distant reply can come later.
   Trigger each sound once when crossing a beat, skip stale cues after a long
   pause, and cancel replaced sequences. Use short gain ramps to avoid clicks.
   Keep ambience below the effects and route every sound through the mute
   control. The story must still read with the sound off.
5. **Compare and iterate.** Inspect before/after pairs at full size and
   thumbnail size. Replay rapid taps and a mute/unmute cycle in a live
   browser. Confirm audio is absent before opt-in, present after activation,
   silent after the fade, and restored on reactivation. Frame captures alone
   do not verify audio. When updating examples, regenerate the gallery's
   linked thumbnails from the accepted renders, not from a separate drawing.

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
For a refinement, include matched before/after frames and describe the
observed problem, the fix, and how you verified it.
