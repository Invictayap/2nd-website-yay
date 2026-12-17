import type { SectionId } from "@/lib/types";
import type { SpriteMap } from "@/components/ui/PixelSprite";
import { PALETTE, ROSE_PALETTE } from "@/components/scene/palette";

/** Framed photo with a cute avatar — opens "About me". 11 × 11 cells. */
export const WALL_PHOTO: SpriteMap = {
  palette: PALETTE,
  rows: [
    ".ooooooooo.",
    "oBBBBBBBBBo",
    "oBPPPPPPPBo",
    "oBPhhhhhPBo",
    "oBPhfffhPBo",
    "oBPfkfkfPBo",
    "oBPpfffpPBo",
    "oBPffrffPBo",
    "oBPPPPPPPBo",
    "oBBBBBBBBBo",
    ".ooooooooo.",
  ],
};

/** Wooden bookshelf packed with books — opens "Skills". 15 × 20 cells. */
export const BOOKSHELF: SpriteMap = {
  palette: PALETTE,
  rows: [
    ".ooooooooooooo.",
    "oBBBBBBBBBBBBBo",
    "oerreyyeggelleo",
    "oerreyyeggelleo",
    "oerreyyeggelleo",
    "oerreyyeggelleo",
    "oerreyyeggelleo",
    "oBBBBBBBBBBBBBo",
    "oeppewweyyeggeo",
    "oeppewweyyeggeo",
    "oeppewweyyeggeo",
    "oeppewweyyeggeo",
    "oeppewweyyeggeo",
    "oBBBBBBBBBBBBBo",
    "oesserreaaelleo",
    "oesserreaaelleo",
    "oesserreaaelleo",
    "oesserreaaelleo",
    "oesserreaaelleo",
    "oBBBBBBBBBBBBBo",
  ],
};

/** Desk with a retro computer showing a heart — opens "Games & ranks". 22 × 16 cells. */
export const DESK_GAMES: SpriteMap = {
  palette: PALETTE,
  rows: [
    "...ooooooooo..........",
    "..otttttttto..........",
    "..otLLLLLLLto.........",
    "..otLLwLLLLto.........",
    "..otLLrrrLLto.........",
    "..otLrrrrrLto.........",
    "..otLLrrrLLto.........",
    "..otttttttto..........",
    ".....otttto...........",
    "oBBBBBBBBBBBBBBBBBBBBo",
    "obbbbbbbbbbbbbbbbbbbbo",
    "oB..................Bo",
    "oB..oBBBBBBBBBBBBo..Bo",
    "oB..oBBBBByyBBBBBo..Bo",
    "oB..obbbbbbbbbbbbo..Bo",
    "oo..................oo",
  ],
};

/** Pink diary with a heart — opens "Q&A". 6 × 6 cells. */
export const DIARY: SpriteMap = {
  palette: PALETTE,
  rows: [".oooo.", "opPPPo", "oPrrPo", "oPrrPo", "oPyyPo", ".oooo."],
};

/** Potted plant — opens "Hobbies". 11 × 17 cells. */
export const PLANT: SpriteMap = {
  palette: PALETTE,
  rows: [
    "...GgggG...",
    "..GgggggG..",
    ".GgggggggG.",
    ".GggGGGggG.",
    ".GgGgggGgG.",
    "..GgggggG..",
    "...GgggG...",
    ".....G.....",
    ".....G.....",
    "...ggGgg...",
    "....gGg....",
    ".....G.....",
    ".ooooooooo.",
    "oaaaaaaaaao",
    ".oaaaaaaao.",
    "..oaaaaao..",
    "...ooooo...",
  ],
};

/** Wall-mounted mailbox with an envelope — opens "Contact". 11 × 10 cells. */
export const MAILBOX: SpriteMap = {
  palette: PALETTE,
  rows: [
    "wwww...pp..",
    "wrrw...op..",
    "wwwwoooooo.",
    "..ollllllo.",
    "..ollllllo.",
    "..ollllllo.",
    "..ollkkllo.",
    "..ollllllo.",
    "...oooooo..",
    "....oBBo...",
  ],
};

/** Oval rug lying on the floor behind the desk. 26 × 6 cells. */
export const RUG: SpriteMap = {
  palette: PALETTE,
  rows: [
    "......oooooooooooooo......",
    "....oopPPPPPPPPPPPPpoo....",
    "..oopppPPPPPPPPPPPPpppoo..",
    "..oopppPPPPPPPPPPPPpppoo..",
    "....oopPPPPPPPPPPPPpoo....",
    "......oooooooooooooo......",
  ],
};

/** Sprite drawn for each clickable section of the room. */
export const ROOM_SPRITES: Readonly<Record<SectionId, SpriteMap>> = {
  about: WALL_PHOTO,
  skills: BOOKSHELF,
  games: DESK_GAMES,
  qa: DIARY,
  hobbies: PLANT,
  contact: MAILBOX,
};

/** Every room sprite, keyed by name — used by tests to validate all grids. */
export const ALL_ROOM_SPRITES = {
  WALL_PHOTO,
  BOOKSHELF,
  DESK_GAMES,
  DIARY,
  PLANT,
  MAILBOX,
  RUG,
} as const;

/** Single pixel-art rose (15 × 26) shown in the intro before it burns away. */
export const ROSE_MAP: SpriteMap = {
  palette: ROSE_PALETTE,
  rows: [
    ".....ooooo.....",
    "...oohhhhhoo...",
    "..ohhrrrrrhho..",
    ".ohrrrrrrrrrho.",
    "ohrrrrrrrrrrrho",
    "orrrrRRhRRrrrro",
    "orrRRRrrrRRRrro",
    "orRRRhrrrrhRRRo",
    "orrRRrrrrrrrRro",
    ".orrrrRRRrrrro.",
    "..oorrrrrrrroo.",
    "...oorrrrroo...",
    ".....oorroo....",
    "....GGgggGG....",
    ".......G.......",
    ".......g.......",
    "...llggG.......",
    "..llgggG.......",
    "....ggGG.......",
    ".......G.......",
    ".......Ggg.....",
    ".......Gggggll.",
    ".......Gggll...",
    ".......Gg......",
    ".......G.......",
    ".......G.......",
  ],
};

export const ROSE_SPRITE = ROSE_MAP;
