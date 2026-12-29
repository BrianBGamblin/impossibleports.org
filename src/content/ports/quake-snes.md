---
title: "Quake"
description: "id Software's Quake running on the SNES with the Super FX 3 chip and MSU-1."
updated: 2026-12-17
game: "Quake (id Software, 1996)"
platform: "PC"
target: "snes"
authors: ["pisiiki"]
stage: released
status: "v0.1.2, E1M1-E1M4, emulator only"
basedOn: "id Software's GPL Quake source and QuakeC"
ownFiles: false
source: "https://github.com/pisiiki/snes_quake"
image: /images/ports/quake-snes.jpg
imageCredit:
  name: "pisiiki"
  url: "https://github.com/pisiiki/snes_quake"
---

This is an MIT-licensed port built from id's GPL Quake source and its QuakeC. The Super FX 3 renders the levels at 128x100 or 85x67, monsters are drawn as sprites, MSU-1 streams data and audio, and you can aim with the SNES Mouse. v0.1.x has the start map and E1M1 to E1M4. You build the ROM yourself from the repo, which ships the freely redistributable Quake 1.06 shareware archive. It currently runs in MesenCE development builds, and FXPAK Pro / Mk. III hardware is untested.
