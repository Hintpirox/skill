// detail.js — environment detail: market/house/school like sample still.
// Foreground + midground + background layers in every scene = depth.

export const MARKET = [
  "striped stall awnings (red-yellow, green-white)", "wooden crates: oranges, apples, bananas, bread",
  "hanging lanterns lit", "bunting flags across street", "cobblestone street with cracks + shadows",
  "brick buildings, windows, signs", "barrels, jars, watermelons", "blocky trees, blocky clouds, birds",
];
export const HOUSE = [
  "outside: garden, fence, warm lit windows, roof tiles, path",
  "inside: bed, table with food plates, posters, family photos, rug, lamp, clothes on chair",
];
export const SCHOOL = [
  "gate + sign, classroom board with writing, desks, clock, windows with sky + flyers outside",
];
export const LIGHT = "soft sun, warm highlights, cool shadows, saturated colours, " +
  "contact shadows under every character/prop, slight bloom on lanterns/windows";
// Reject frame if: empty street, flat ground no texture, stalls without goods,
// no shadows, background blank sky/wall.
