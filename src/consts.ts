export const SITE_TITLE = 'Impossible Ports Inc';
export const SITE_TAGLINE = "So you think what can't run where?";
export const SITE_DESCRIPTION = 'We are a community supporting quality ports to retro hardware';

/** Consoles we list ports to, in the order they appear on the home page. Consoles without ports are left out. */
export const TARGETS = {
  dreamcast: 'Dreamcast',
  saturn: 'Saturn',
  n64: 'Nintendo 64',
  ps1: 'PlayStation',
  gamecube: 'GameCube',
  wii: 'Wii',
  ps2: 'PlayStation 2',
  xbox: 'Xbox',
  megadrive: 'Mega Drive / Genesis',
  segacd: 'Sega CD',
  '32x': '32X',
  snes: 'Super Nintendo',
  nes: 'NES',
  gba: 'Game Boy Advance',
  gameboy: 'Game Boy',
  nds: 'Nintendo DS',
  psp: 'PSP',
  '3do': '3DO',
  jaguar: 'Jaguar',
  neogeo: 'Neo Geo',
  pcengine: 'PC Engine',
  mastersystem: 'Master System',
  gamegear: 'Game Gear',
  atari2600: 'Atari 2600',
  atari7800: 'Atari 7800',
  colecovision: 'ColecoVision',
} as const;

export type Target = keyof typeof TARGETS;

export const HOME_NEWS_COUNT = 3;
export const HOME_RELEASED_COUNT = 5;
export const HOME_UPCOMING_COUNT = 2;

export const LINKS = {
  discord: 'https://discord.gg/q4VMkcNJ39',
  x: 'https://x.com/impossibleports',
  github: 'https://github.com/Impossible-Ports-Inc',
};
