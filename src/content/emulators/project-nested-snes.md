---
title: "Project Nested"
description: "A NES emulator for the SNES that recompiles 6502 code as the game runs."
updated: 2023-07-28
emulates: ["NES"]
target: "snes"
authors:
  - myself086
  - id: memblers
    role: "SPC700 sound code"
stage: released
status: "Released, v1.8.1"
technique: "JIT and ahead-of-time recompilation"
bios: none
source: "https://github.com/Myself086/Project-Nested"
website: "https://www.retrorgb.com/project-nested-play-nes-games-on-snes.html"
youtube:
  - url: https://www.youtube.com/watch?v=z33soUZgCXg
    title: "How I made a NES emulator for SNES (Project Nested)."
    channel: "Myself086"
  - url: https://www.youtube.com/watch?v=Uv-EWT_WWZY
    title: "Testing Project Nested - NES roms on SNES"
    channel: "RetroRGB"
  - url: https://www.youtube.com/watch?v=TthFh27Mx5k
    title: "Yes You Can Play NES Games on the SNES! (But Not All of Them Yet…)"
    channel: "Sharopolis"
image: /images/emulators/project-nested-snes.jpg
imageCredit:
  name: "Myself086"
  url: "https://www.youtube.com/watch?v=z33soUZgCXg"
---

A Windows program combines your NES game dump with the emulator and writes a SNES ROM to run from a flash cart. On the console, a just-in-time compiler translates the game's 6502 code, helped by code compiled ahead of time on the PC. It uses no co-processor but needs up to 8 megabits of fast ROM and 16 KB of SRAM, and supports mappers 0, 1, 2, 3, 4, 7 and 69.

The author says it runs 'at roughly full speed depending on the game, 60 fps'. RetroRGB notes that compatibility is not perfect.
