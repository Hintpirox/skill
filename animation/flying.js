// flying.js — natural flight, no frozen/clumped flyers (Fly Part 1 fix).
// Each flyer: own path, own height, own speed, body tilt, limb motion, wind swirls.

export function makeFlyer(seed = 0) {
  return {
    // Spread flyers: grid + jitter, min spacing so bodies never overlap/clump.
    lane: seed % 5, height: 4 + (seed % 4) * 1.6, speed: 1.6 + (seed % 3) * 0.5,
    phase: seed * 1.37, // different bob phase per flyer
  };
}

export function updateFlyer(f, t, dt) {
  f.x += f.speed * dt;
  f.y = f.height + Math.sin(t * 1.8 + f.phase) * 0.35;      // gentle bob, not frozen
  f.tilt = Math.sin(t * 1.2 + f.phase) * 0.18;              // body banks into turns
  f.armSwing = Math.sin(t * 2.4 + f.phase) * 0.5;           // arms paddle/swim slowly
  f.legKick = Math.sin(t * 3.0 + f.phase) * 0.4;            // legs kick like swimming
  f.windSwirl = 0.6 + Math.sin(t * 4 + f.phase) * 0.2;      // white swirl trails under feet
  return f;
}

// Takeoff: crouch -> jump -> tilt forward -> rise. Landing: slow, feet down,
// small dust puff, knees bend. Never pop in/out of air, never hang frozen
// (mom/dad at home: land and stand, or hover with bob + limb motion).
export const TAKEOFF = ["crouch", "jump", "tilt-forward", "rise-with-swirls"];
export const LANDING = ["slow-descent", "feet-down", "dust-puff", "stand"];
export const MIN_SPACING = 2.2; // metres between flyers, check every frame
