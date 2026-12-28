# Quality bar — match the sample still, not simple/flat

Sample stills (e.g. market balloon frame) are the target. Video frames must
look like the sample, only moving. Simple/flat render = reject, fix, re-render.

## Before render
1. Storyboard stills first, same quality as sample: detailed faces, cloth
   texture/folds, soft light + shadows, saturated colours, depth layers,
   background detail (stalls, crates, lanterns, bunting, cobblestone).
2. Compare each still side-by-side with sample. Flat/simple still = do not render.
3. Pick camera angle per scene from animation/camera-angles.js on purpose.

## Reject list (any one = fix before delivery)
- Face flat, no shading/highlight; cap oversized; clothes one flat colour
- Flyers frozen, clumped, overlapping, hanging in air (mom/dad at home)
- Empty/flat background, no shadows, blank sky/wall, stalls without goods
- Face cut by frame edge or hidden behind captions; jump cuts
- Blur, washed colours, dark unclear scene

## Check
- video-production/frame-check.py on extracted frames before showing Harman.
- Highest quality 1080x1920 file only, never phone preview/compressed.

## Environment checklist (famous-video bar, 2026-12-27)
Every scene has 3 layers — empty background = reject:
- [ ] Background: mountains and/or buildings skyline far, sky not blank
- [ ] Midground: shops/buildings with signs+windows, road with markings, vehicles moving (cars/buses, train if town wide shot)
- [ ] Foreground: walkway, grass, trees/bushes/flowers, street lights, benches
- [ ] Life: people walking/crossing/sitting/playing, shopkeeper, crowd moving — nobody frozen
- [ ] Light: shadows visible; sunset/night = window lights + street glow + headlights
Use environment/world.js + vehicles.js + crowd-life.js + lighting-detail.js.
