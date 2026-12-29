---
title: "RetroArch"
description: "The libretro multi-system emulator suite, with official builds for Wii and GameCube."
updated: 2025-11-20
emulates: ["Arcade", "Neo Geo", "32X", "Mega Drive / Genesis", "Sega CD", "Super Nintendo", "NES", "Game Boy Advance", "PC Engine / TurboGrafx-16"]
target: "wii"
authors:
  - libretro
  - id: superrsonic
    role: "RA-SS and RA-GCN forks"
stage: released
status: "Active; official Wii build in 1.22.2"
basedOn: "libretro cores, including FinalBurn Alpha / Neo, PicoDrive, Genesis Plus GX and Snes9x"
bios: optional
source: "https://github.com/libretro/RetroArch"
website: "https://www.retroarch.com/"
youtube:
  - url: https://www.youtube.com/watch?v=R0ACWmwlAUg
    title: "I compiled EVERY emulator for the GameCube!"
    channel: "SuperrSonic"
image: /images/emulators/retroarch-wii.jpg
imageCredit:
  name: "SuperrSonic"
  url: "https://github.com/SuperrSonic/RA-SS"
---

RetroArch loads separate emulator cores, including FinalBurn arcade cores and PicoDrive for the Sega 32X. SuperrSonic maintains a simplified Wii fork, known as Hexaeco, and a separate GameCube fork, RA-GCN, based on a 2015 RetroArch build with over 20 cores. Users supply their own games, and some systems, such as Neo Geo and Neo Geo CD, also need BIOS files.

WiiBrew's page says some GBA games do not run at full speed on Wii, and that the largest Neo Geo ROMs that load are around 23 MB. No measured figures found.
