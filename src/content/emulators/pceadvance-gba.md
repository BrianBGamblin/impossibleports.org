---
title: "PCEAdvance"
description: "PC Engine emulator for the Game Boy Advance that can also run some CD-ROM games."
updated: 2022-06-05
emulates: ["PC Engine / TurboGrafx-16", "PC Engine CD"]
target: "gba"
authors:
  - fredrik-ahlstrom
  - id: patters
    role: "EZ-Flash IV version"
stage: released
status: "v7.5, with a 2022 EZ-Flash IV build"
technique: "ARM assembly interpreter with optional use of flash cart RAM"
bios: optional
source: "https://github.com/patters-match/pceadvance"
website: "https://www.gamebrew.org/wiki/PCEAdvance_GBA"
image: /images/emulators/pceadvance-gba.jpg
imageCredit:
  name: "GameBrew"
  url: "https://www.gamebrew.org/wiki/PCEAdvance_GBA"
---

PCEAdvance runs HuCard games and, with a CD system card dump, the data track of CD-ROM2 games without their CD audio. Super CD-ROM2 games need 192KB more memory than the GBA can spare, which the emulator borrows from the RAM on SuperCard and some EZ-Flash cartridges. The 2022 version by patters made this work on the EZ-Flash IV and 3in1.

The README calls it mostly slow but lists games that are enjoyable, with R-Type, Image Fight and Pac-Land at good speed and Darius at very good speed. Rainbow Islands CD and Double Dragon II are listed as very slow.
