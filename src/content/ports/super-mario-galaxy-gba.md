---
title: "Super Mario Galaxy"
description: "A demake of Super Mario Galaxy for the Game Boy Advance."
updated: 2026-10-18
game: "Super Mario Galaxy"
platform: "Wii"
target: "gba"
authors: ["Tobias Friedly (Game of Tobi)"]
stage: released
status: "Released (source, build from own ISO)"
basedOn: "SM64-GBA engine (zesterer) + Petari decompilation"
ownFiles: true
source: "https://github.com/TobiasFriedly/smg-gba"
youtube:
  - url: https://www.youtube.com/watch?v=stBuXV07sCY
    title: "I'm Releasing Mario Galaxy GBA!"
    channel: "Game of Tobi"
image: /images/ports/super-mario-galaxy-gba.jpg
imageCredit:
  name: "Game of Tobi"
  url: "https://hackaday.com/2026/10/20/super-mario-galaxy-now-runs-on-the-gba/"
---

It is built on Joshua Barretto's SM64-GBA engine with code from the Petari Super Mario Galaxy decompilation. It has planetary gravity, domes, galaxy select, enemies, bosses and power-ups. The repository contains only code: you build the ROM with devkitPro from your own USA Wii ISO, and the build script generates simplified models and audio from that disc.
