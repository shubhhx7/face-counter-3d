/* -------------------------------------------------------
   Sprite coordinates measured from pixel samples.
   Sheet size: 1536 × 1024 px (both sheets).
------------------------------------------------------- */

export const SHEET_W   = 1536;
export const SHEET_H   = 1024;
export const SHEET_URL = '/assets/UI%20Buttons.png';

export const STARS_W   = 1536;
export const STARS_H   = 1024;
export const STARS_URL = '/assets/Stars.Confetti.Decorations.png';

export const SPRITES = {
  // ── Pill buttons (top row) ──────────────────────────
  START:      { x: 130,  y: 100, w: 540, h: 215 },
  PLAY_AGAIN: { x: 842,  y: 100, w: 533, h: 215 },

  // ── Round icon buttons (middle row) ─────────────────
  HOME_ROUND: { x: 530,  y: 425, w: 212, h: 200 },
  SOUND_ON:   { x: 793,  y: 425, w: 207, h: 200 },
  MUTE:       { x: 1035, y: 425, w: 207, h: 200 },

  // ── Number answer buttons (bottom row) ───────────────
  NUM_1:      { x: 525,  y: 650, w: 213, h: 220 },
  NUM_2:      { x: 778,  y: 650, w: 210, h: 220 },
  NUM_3:      { x: 1038, y: 650, w: 210, h: 220 },
  NUM_6:      { x: 1248, y: 650, w: 245, h: 220 },
};

// Gold star from Stars/Confetti sheet
export const GOLD_STAR = { x: 10, y: 10, w: 230, h: 250 };
