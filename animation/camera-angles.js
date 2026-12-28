// camera-angles.js — shot list so video matches sample-still quality.
// Rule: every scene picks ONE angle on purpose. Faces never cut.
// No jump cuts: move camera smoothly or cut on action/movement.

export const SHOTS = {
  // 1. Wide establishing: whole town/market/school, hero small in frame.
  // Use at scene start (2-3s) so viewer knows the place. Zoom OUT reveal:
  // start close on hero face, pull back until full town + flying crowd visible.
  wideEstablishing: { fov: 55, dist: 18, height: 6, lookAt: "hero", move: "zoom-out-reveal" },
  // 2. Medium: hero waist-up, background alive behind him. Default story shot.
  medium:           { fov: 45, dist: 7,  height: 2.2, lookAt: "heroFace", move: "slow-push-in" },
  // 3. Close-up face: emotion beat (sad, shocked, whisper). Eyes in upper third.
  closeUpFace:      { fov: 35, dist: 3,  height: 1.8, lookAt: "eyes", move: "very-slow-push-in" },
  // 4. Low angle: camera near ground looking up — flying crowd fills sky,
  // hero grounded below. Makes flying feel big, hero feel small/alone.
  lowAngleFlying:   { fov: 60, dist: 9,  height: 0.6, lookAt: "skyCrowd", move: "pan-follow-flying" },
  // 5. High angle: camera above looking down — Leo alone small on street/roof,
  // empty space around him. Loneliness shot.
  highAngleAlone:   { fov: 50, dist: 14, height: 12, lookAt: "hero", move: "slow-dolly-back" },
  // 6. Over-shoulder: behind Leo, see what he sees (balloon kid, old man, town).
  overShoulder:     { fov: 45, dist: 2.5, height: 2, lookAt: "heroGaze", move: "handheld-slight" },
  // 7. Dolly / tracking: camera moves beside hero walking/cycling, background
  // parallax (stalls, houses pass at different speeds = depth like sample).
  dollyTrack:       { fov: 45, dist: 6,  height: 2, lookAt: "hero", move: "track-side" },
  // 8. Pan follow flying: camera pans with a flyer across sky, then settles
  // back down on Leo. Connects sky world to ground world in one move.
  panFollowFlying:  { fov: 55, dist: 10, height: 3, lookAt: "flyer", move: "pan-then-tilt-down-to-hero" },
};

// Safety: keep head + cap fully in frame, captions zone (bottom 18%) clear of faces.
export function frameCheck(heroScreenY, captionZone = 0.82) {
  return heroScreenY > 0.08 && heroScreenY < captionZone; // false = reframe, do not render
}

// Scene order example (fly story): wide -> medium -> lowAngle -> closeUp ->
// overShoulder -> highAngleAlone -> closeUp (whisper) -> zoom-out reveal end.
