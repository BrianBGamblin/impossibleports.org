---
title: "Super Famicast"
description: "Snes9x port using the DreamSNES CPU core, with themes and VMU saves."
updated: 2004-01-30
emulates: ["Super Nintendo"]
target: "dreamcast"
authors: ["Scherzo", "Snes9x Team"]
stage: released
status: "2.0, final release"
technique: "Interpreter with an SH4 assembly CPU core"
basedOn: "Snes9x 1.42, with the DreamSNES SH4 CPU core"
bios: none
source: "https://github.com/sega-dreamcast/super-famicast"
website: "https://dreamcast.wiki/Super_Famicast"
---

Super Famicast is Scherzo's KallistiOS port of Snes9x 1.42, using the SH4 assembly CPU core from DreamSNES. It loads ROMs from CD with disc swapping, saves SRAM to the VMU and has a theme system. The user supplies ROMs.

The readme says many games emulate at full speed with frame skipping. It warns that enabling sound slows games to nearly unplayable; dreamcast.wiki says v1 is fastest with sound off and v2 has the best sound.
