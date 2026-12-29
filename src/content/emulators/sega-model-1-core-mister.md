---
title: "Sega Model 1 Core"
description: "FPGA core for Sega's first polygon-based Model arcade board."
updated: 2026-11-12
emulates: ["Arcade"]
target: mister
authors: ["alphanu1"]
stage: released
status: "Playable"
basedOn: "V60 CPU from meathax's s32 project; uses fx68k and jt12"
technique: "FPGA only: NEC V60 CPU, one of the board's three MB86233 geometry processors, a flat-shaded polygon renderer"
bios: required
source: "https://github.com/alphanu1/sega-model1-mister"
website: "https://misterfpga.org/viewtopic.php?t=10778"
youtube:
  - url: https://www.youtube.com/watch?v=UDBXz8fiERo
    title: "Sega Model 1 on MiSTer: every game now plays and at full speed!"
    channel: "Alphanu1"
  - url: https://www.youtube.com/watch?v=UrMHqg4anEw
    title: "Sega Model 1 MiSTer - Sound Added"
    channel: "Alphanu1"
image: /images/emulators/sega-model-1-core-mister.jpg
imageCredit:
  name: "Alphanu1"
  url: "https://www.youtube.com/watch?v=UDBXz8fiERo"
---

The core first appeared in September 2026 with only Virtua Racing and no sound. By the end of October the author reported all six titles playing at the correct frame rate with sound: Virtua Racing, Virtua Formula, Virtua Fighter, Wing War, Star Wars Arcade and NetMerc. NetMerc is almost silent because one of its sample ROMs is a bad dump in every known set.
