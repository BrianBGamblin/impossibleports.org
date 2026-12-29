---
title: "ngcd-dc"
description: "A Neo Geo CD emulator for the Dreamcast that runs the original console BIOS."
updated: 2026-10-14
emulates: ["Neo Geo CD"]
target: "dreamcast"
authors: ["andruxaster"]
stage: released
status: "Experimental, source only"
technique: "Low-level emulation with SH-4 assembly CPU cores (FAME and RAZE) and PowerVR rendering"
basedOn: "Behaviour follows NeoCD / neocd_libretro; FAME SH4, RAZE SH4 and MAME YM2610 code"
bios: required
source: "https://github.com/andruxaster/NeoGeoCD-dreamcast"
---

It emulates the Neo Geo CD hardware at a low level, with SH-4 assembly cores for the 68000 and Z80 and the Dreamcast's PowerVR chip drawing the sprites. There are no per-game patches. The user must supply a Neo Geo CDZ BIOS and disc images, convert them with the included tool, and build the program with KallistiOS.

The author lists Metal Slug 1 and 2, Samurai Shodown I to III and Neo Turf Masters as running, tested on a Dreamcast or in Flycast. No frame rates are published. The author says the heaviest scenes may skip frames when the emulated 68000 is overclocked to 24 MHz.
