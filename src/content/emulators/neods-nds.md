---
title: "NeoDS"
description: "A Neo Geo emulator for the Nintendo DS."
updated: 2020-08-26
emulates: ["Neo Geo"]
target: "nds"
authors: ["Ben Ingram (Ingramb)"]
stage: released
status: "Original at 0.2.0; community builds up to 0.2.1b, source fork still maintained"
technique: "Graphics are mostly drawn as textured quads on the DS 3D hardware"
basedOn: "Cyclone 68000 and DrZ80 processor cores"
bios: required
source: "https://github.com/DS-Homebrew/NeoDS"
website: "https://www.gamebrew.org/wiki/NeoDS"
image: /images/emulators/neods-nds.jpg
imageCredit:
  name: "GameBrew"
  url: "https://www.gamebrew.org/wiki/NeoDS"
---

NeoDS emulates the Neo Geo home and arcade systems, including their cartridge protection, with ADPCM and PSG sound. FM sound, raster effects and multiplayer are not emulated. Users convert their own ROM sets and a Neo Geo BIOS on a PC first, and extra memory in the GBA slot is optional.

No measured figures found. The readme says that disabling sound or underclocking the emulated processor can improve speed in some games.
