// detail.js — character detail so frames match sample still, not flat/simple.
// Apply to Leo + every named character; crowd gets light version.

export const LEO_DETAIL = {
  hair: "fade cut, hair strands on top, clean sides, cap normal size sitting on hair (not oversized)",
  face: "eyes with highlight dot, eyebrows move with emotion, nose shading, cheek blush when sad/embarrassed",
  hoodie: "red, white drawstrings, front pocket, sleeve folds, soft cloth shading (not flat colour)",
  jeans: "blue denim, fold lines at knees, cuffs, stitching",
  shoes: "red-white sneakers, sole + laces",
  backpack: "tan backpack, straps over shoulders, slight bounce while walking",
  skin: "soft shading, warm light side / cool shadow side, contact shadow under feet",
};

export const CROWD_DETAIL = {
  clothes: "each person different colour/style, simple folds, no plain flat blocks",
  hair: "different hair shapes/colours, girls ponytail/bun, boys short/fade",
  props: "school bags, grocery bag with bread+veg, balloon, books — hands actually hold them",
};

// Reject frame if: cap oversized, face flat no shading, clothes one flat colour,
// hands empty where prop should be, no shadow under character.
