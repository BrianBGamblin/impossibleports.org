---
title: "BigMig"
description: "An Amiga for MiSTer with its processor on the ARM chip and a 3D card in the FPGA."
updated: 2026-12-27
emulates: ["Amiga"]
target: mister
authors: ["Ruben Aparicio (raparici)"]
stage: released
status: "Released and updated often"
basedOn: "Minimig for MiSTer, Emu68, RasterIX"
technique: "Hybrid: Emu68 ported to the Cortex-A9 and run bare-metal"
bios: required
source: "https://github.com/raparici/BigMig-Emu68A9"
youtube:
  - url: https://www.youtube.com/watch?v=ubCwd3SUtWs
    title: "The Ultimate Amiga? Testing the Hybrid FPGA Core"
    channel: "Proteque-CBN"
---

BigMig keeps the Amiga chipset from the Minimig core in the FPGA and runs the 68k processor as a recompiler on the board's second ARM core. The author measures about 840 MIPS, against about 12 for Minimig's own processor. It also adds a 3D graphics card of its own design, and the author credits Mark Watson's Minimig Hybrid as the first attempt at the idea.
