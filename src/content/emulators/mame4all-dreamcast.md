---
title: "MAME4ALL"
description: "Dreamcast adaptation of the GP2X version of MAME, listing around 1000 games."
updated: 2011-04-07
emulates: ["Arcade"]
target: "dreamcast"
authors: [chui, fox68k, mame-team]
alsoOn: [naomi2]
stage: released
status: "Beta 2, final release"
technique: "FAME 68000 and FAZE Z80 cores, hardware-scaled blitter"
basedOn: "MAME GP2X (MAME 0.34/0.35 ROM set)"
bios: none
source: "https://github.com/0skarzer0/MAME4ALL"
website: "https://dreamcast.wiki/MAME4All"
youtube:
  - url: https://www.youtube.com/watch?v=jP7hKe8CPAU
    title: "Dreamcast MAME4ALL Beta-2"
    channel: "Chuisland"
image: /images/emulators/mame4all-dreamcast.jpg
imageCredit:
  name: "Chui's DC projects"
  url: "https://github.com/0skarzer0/Chui-s-Dreamcast-Projects."
---

MAME4ALL adapts the GP2X port of MAME and swaps in the FAME 68000 and FAZE Z80 cores. It is split into three programs, Aged, Classic and Gold, chosen from a menu. Beta 2 added SD card loading and a file cache; the user supplies ROMs from the matching set.

No frame rates published; dreamcast.wiki says hundreds of games work fine, using auto-frameskip.

0skarzer0's [NAOMI build](https://github.com/0skarzer0/mame4all-naomi/tree/naomi) runs on a NAOMI 2 arcade board, one game per image: Super Sprint at full speed, others slower.
