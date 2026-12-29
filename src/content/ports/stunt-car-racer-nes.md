---
title: "Stunt Car Racer"
description: "Geoff Crammond's filled-polygon stunt racer running on a stock NES."
updated: 2026-10-31
game: "Stunt Car Racer (Geoff Crammond / MicroStyle, 1989)"
platform: "Commodore 64"
target: "nes"
authors: ["cobbpg"]
stage: released
status: "v1.1"
basedOn: "Original C64 game code, rebanked for MMC3; art adapted from the Amiga version"
ownFiles: false
website: "https://cobbpg.github.io/articles/stunt-car-racer-nes-port.html"
youtube:
  - url: https://www.youtube.com/watch?v=z2HfxhEx6m8
    title: "Stunt Car Racer for NES v1.1"
    channel: "kaviolalainen"
  - url: https://www.youtube.com/watch?v=zkeXg8KPZAc
    title: "Stunt Car Racer for NES"
    channel: "kaviolalainen"
image: /images/ports/stunt-car-racer-nes.jpg
imageCredit:
  name: "cobbpg"
  url: "https://cobbpg.github.io/articles/stunt-car-racer-nes-port.html"
---

The C64 game's code is split across MMC3 banks with a dispatcher, and self-modifying routines run from RAM. The 3D view is drawn into a tile-based framebuffer in CHR-RAM. It needs MMC3 with 8K WRAM and 16K CHR-RAM, and comes in NTSC, PAL and Dendy builds.
