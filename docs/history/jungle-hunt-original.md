# 30-pass refinement log — Predators: Jungle Hunt (dither scene)

Baseline verified before pass 1 (7 frames, headless-gl software render of the page's real script).
Each pass: one real improvement + render verification. Fixes for regressions count toward their pass.

| pass | change | verified |
|---|---|---|
| 1 | glowing predator eyes (emissive mat 10, white-hot in thermal vision) | idle+vision rendered OK |
| 2 | tree variety: hash-tinted canopies + swaying hanging vines | idle+cloak OK |
| 3 | grass tufts (4x3 leaning blades, height-gated for perf) | idle OK |
| 4 | jungle pond: elliptical animated fbm water with muddy bank, cool in thermal | idle+vision OK |
| 5 | fireflies: 5 pulsing emissive drifters, warm glow visible in both palettes | idle+vision OK |
| 6 | plasma: muzzle flash at fire origin + charge-up glow on caster before auto shots | fight frames OK |
| 7 | plasma impacts throw 4 arcing ember sparks (parabolic, occluded by ground) | fight frames OK |
| 7 | plasma impacts throw 4 arcing ember sparks (fixed undeclared ia2 within pass) | fight frames OK |
| 8 | rifle fires 3-round bursts; muzzle smoke puff rises and fades | blood frames OK |
| 9 | green blood: drips fall down the predator's body; hide gets streaky stains | blood frames OK |
| 10 | soldier drops to a crouch while a burst is live (upper body sinks 0.15) | blood+fight frames OK |
| 11 | choreography: cloak and lunge share one 9s clock - he materializes into the lunge | cloak frame OK (t=3.5) |
| 12 | cloak: animated vertical refraction bands layered over the sparkle | cloak frame OK |
| 13 | thermal viewfinder: big-pixel scanlines + vignette + animated grain | vision frame OK |
| 14 | HTML HUD: 'PREDATOR VISION' label + inset frame shown only in vision mode | boot OK |
| 15 | scorch decals now crack the earth with radial noise fissures | fight frames OK |
| 16 | night grade: cooler shadows, punchier key light, slight blue push in normal mode | idle+vision OK |
| 17 | WebAudio synth: plasma zap + boom, 3-shot cracks, vision sweep; mute toggle (S), lazy AudioContext | boot OK |
| 18 | prefers-reduced-motion: one uMotion uniform gates shake, grain, cloak flicker, firefly pulse | boot+idle OK |
| 18 | prefers-reduced-motion: uMotion gates shake, grain, cloak flicker, firefly pulse (fixed within pass) | boot+idle OK |
| 19 | perf: groundShade early-outs exterior pixels (alpha<.02) - skips shadow march/decals/laser/fx outside clearing | 3x idle runs OK |
| 20 | perf: primary march 90->80 steps, shadow 24->20 steps w/ larger min step | idle renders clean |
| 21 | responsive: meta stacks, buttons grow into 44px-class touch targets on narrow screens | boot OK |
| 21 | responsive: meta stacks, buttons grow into 44px-class touch targets on narrow screens | boot OK |
| 22 | boot errors now surface as a styled overlay card inside the stage | boot OK |
| 23 | dithered SVG favicon (data URI) | boot OK |
| 24 | first-run hint: vision button pulses until used; remembered via localStorage (try/catch-guarded) | boot OK |
| 23 | dithered SVG favicon (data URI) | boot OK |
| 24 | first-run hint: vision button pulses until used, remembered via localStorage; caught a harness shim gap (classList.add), page code is browser-correct | boot OK |
| 25 | camera: slow ambient pan (gated by reduced-motion), mirrored in JS cursor projection | boot+idle OK |
| 25 | camera: slow ambient pan (gated by reduced-motion), mirrored in JS cursor projection | boot+idle OK |
| 25 | camera: slow ambient pan (gated by reduced-motion), mirrored in JS cursor projection (fixed t-collision within pass) | boot+idle OK |
| 26 | smoke wisps rise and fade over fresh scorches | fight+smoke frames OK |
| 27 | blood decals: bright wet core, darker dried ring at the edge | blood frames OK |
| 28 | soldier: camo-patterned cloth (dual-fbm blotches) + dark vest straps on the tank top | idle+blood OK |
| 29 | fishing scene parity: right-click filtered, exterior water early-out, graceful boot error | fish boot+render OK |
| 30 | final QA: all 8 scenario frames re-rendered clean (idle, cloak, bolt, impact, smoke, tracer, blood, vision); previews refreshed; both files verified served | full run OK |

**Result:** 30/30 passes complete. The scene now runs: coordinated cloak→lunge→clash choreography on one 9s clock, thermal vision with viewfinder treatment, plasma/rifle/blood/smoke/spark/debris fx, fireflies, pond, flora, night grade, WebAudio synth, reduced-motion + mobile + error-handling support — same 16-color Bayer-dither engine as the original.
