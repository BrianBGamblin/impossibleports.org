import type { Target } from './consts';

export interface Community {
  name: string;
  url: string;
  /** One line on what people find there. */
  note: string;
  consoles: Target[];
}

/** Where the people who make things for each console meet. The first one that has a console is its main one. */
export const COMMUNITIES: Community[] = [
  {
    name: 'Dreamcast-Talk',
    url: 'https://www.dreamcast-talk.com/forum/',
    note: 'The Dreamcast forum, where many new ports and emulators are first shown.',
    consoles: ['dreamcast'],
  },
  {
    name: 'SegaXtreme',
    url: 'https://segaxtreme.net/',
    note: 'The home of Saturn homebrew, with a busy development forum.',
    consoles: ['saturn'],
  },
  {
    name: 'N64brew',
    url: 'https://n64brew.dev/wiki/Main_Page',
    note: 'Community wiki on N64 hardware and homebrew, with a Discord.',
    consoles: ['n64', 'm64'],
  },
  {
    name: 'PSX.Dev',
    url: 'https://www.psx.dev/',
    note: 'PlayStation homebrew guides, tools and showcase, with a Discord.',
    consoles: ['ps1'],
  },
  {
    name: 'GC-Forever',
    url: 'https://www.gc-forever.com/forums/',
    note: 'GameCube forum and wiki on homebrew, hardware mods and support.',
    consoles: ['gamecube'],
  },
  {
    name: 'WiiBrew',
    url: 'https://wiibrew.org/wiki/Main_Page',
    note: 'The Wii homebrew wiki, with an application directory and technical docs.',
    consoles: ['wii'],
  },
  {
    name: 'ps2dev',
    url: 'https://ps2dev.github.io/',
    note: 'Home of the open source PS2 SDK, with links to its forums and chat.',
    consoles: ['ps2'],
  },
  {
    name: 'XboxDevWiki',
    url: 'https://xboxdevwiki.net/Main_Page',
    note: 'Wiki on original Xbox hardware and homebrew, tied to the XboxDev group and its chat.',
    consoles: ['xbox'],
  },
  {
    name: 'SpritesMind',
    url: 'https://gendev.spritesmind.net/forum/',
    note: 'Long-running Mega Drive development forum, with Sega CD and 32X sections.',
    consoles: ['megadrive', 'segacd', '32x'],
  },
  {
    name: 'NESdev',
    url: 'https://www.nesdev.org/',
    note: 'Wikis, forums and Discord for NES and Super Nintendo developers.',
    consoles: ['nes', 'snes'],
  },
  {
    name: 'gbadev',
    url: 'https://gbadev.net/',
    note: 'Game Boy Advance development resources, forum, Discord and game jams.',
    consoles: ['gba'],
  },
  {
    name: 'gbdev',
    url: 'https://gbdev.io/',
    note: 'The Game Boy development community behind Pan Docs and Homebrew Hub.',
    consoles: ['gameboy', 'chromatic'],
  },
  {
    name: 'DS-Homebrew',
    url: 'https://wiki.ds-homebrew.com/',
    note: 'Wiki on Nintendo DS homebrew and modding, with a Discord.',
    consoles: ['nds'],
  },
  {
    name: 'PSPDEV',
    url: 'https://pspdev.github.io/',
    note: 'Home of the open source PSP SDK, with guides, a homebrew database and a Discord.',
    consoles: ['psp'],
  },
  {
    name: 'Neo-Geo Forums',
    url: 'https://www.neo-geo.com/forums/index.php?forums/neo-geo-and-general-homebrew-centre.60/',
    note: 'The homebrew section of the long-running Neo Geo forum.',
    consoles: ['neogeo'],
  },
  {
    name: 'The PC Engine Forum',
    url: 'https://pcengine.proboards.com/board/5/homebrew-development',
    note: 'The homebrew and coding board of the PC Engine forum.',
    consoles: ['pcengine'],
  },
  {
    name: 'SMS Power!',
    url: 'https://www.smspower.org/Development/Index',
    note: 'Master System and Game Gear development docs, forum and yearly coding competition.',
    consoles: ['mastersystem', 'gamegear'],
  },
  {
    name: 'AtariAge',
    url: 'https://forums.atariage.com/',
    note: 'The classic Atari forums, with programming sections for each console, and ColecoVision too.',
    consoles: ['atari2600', 'atari7800', 'jaguar', 'colecovision'],
  },
  {
    name: '3DO Development Repo',
    url: 'https://3dodev.com/',
    note: 'Wiki on 3DO hardware, tools and homebrew development.',
    consoles: ['3do'],
  },
  {
    name: 'MiSTer FPGA Forum',
    url: 'https://misterfpga.org/',
    note: 'Where MiSTer users and core developers meet.',
    consoles: ['mister'],
  },
  {
    name: 'openFPGA Library',
    url: 'https://openfpga-library.github.io/analogue-pocket/',
    note: 'Community-run catalogue of openFPGA cores for the Analogue Pocket.',
    consoles: ['analoguepocket'],
  },
  {
    name: 'TangCore',
    url: 'https://github.com/nand2mario/tangcore',
    note: 'Open source gaming cores and menu for the Tang boards.',
    consoles: ['tangconsole'],
  },
];

export const communityOf = (target: Target) =>
  COMMUNITIES.find(({ consoles }) => consoles.includes(target));
