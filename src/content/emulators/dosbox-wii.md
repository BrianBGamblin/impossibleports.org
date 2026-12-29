---
title: "DOSBox Wii"
description: "A port of the DOSBox MS-DOS PC emulator, rebuilt in 2026 with a PowerPC recompiler."
updated: 2026-11-18
emulates: ["DOS PC"]
target: "wii"
authors: ["dborth (Tantric)", "Carl Kenner", "DOSBox team"]
stage: released
status: "Released, v2.1, maintained again"
technique: "Dynamic recompilation (PowerPC dynarec by jmarsh, updated by retro100), with an interpreter core available"
basedOn: "DOSBox SVN r4301"
bios: none
source: "https://github.com/dborth/dosbox-wii"
website: "https://wiibrew.org/wiki/DOSBox_Wii"
youtube:
  - url: https://www.youtube.com/watch?v=-7s3u5IZQ4c
    title: "DOSBox Wii v1.4 www.nintendomax.com"
    channel: "Cid2Mizard"
image: /images/emulators/dosbox-wii.jpg
imageCredit:
  name: "GameBrew"
  url: "https://www.gamebrew.org/wiki/DOSBox_Wii"
---

First released in 2009, DOSBox Wii was rebuilt for version 2.0 in October 2026 on the DOSBox SVN r4301 core with a PowerPC dynamic recompiler and a new menu system. It supports USB keyboards and mice, the Wii Remote pointer and saved per-game settings. Users supply their own DOS programs; no BIOS file is needed.

No measured figures. The changelog describes the recompiler as much faster than the interpreter.
