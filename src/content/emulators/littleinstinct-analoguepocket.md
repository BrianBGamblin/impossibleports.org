---
title: "LittleInstinct"
description: "The Killer Instinct arcade board running on the Analogue Pocket with a custom graphics accelerator."
updated: 2026-12-19
emulates: ["Arcade"]
target: analoguepocket
authors: ["DanimanX", "EmDav"]
stage: released
status: "v1.2.8"
basedOn: "Arcade-KillerInstinct_MiSTer by MiSTer-devel"
technique: "FPGA core port with a custom blitter and rasteriser and a smaller rewritten audio DSP"
bios: none
source: "https://github.com/DanimanX/LittleInstinct"
---

This port of the MiSTer core recreates Midway's board with its 64-bit R4600 CPU, DCS audio and hard disk. The author reports that Killer Instinct runs at full speed, up to 60 fps, helped by added hardware that takes over the game's heaviest software drawing routines. It is therefore not a pure recreation of the original board.
