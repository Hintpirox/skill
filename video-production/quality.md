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
