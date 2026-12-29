---
title: "nullGC"
description: "An experimental GameCube emulator for MiSTer that recompiles the CPU on the ARM chip and renders in the FPGA."
updated: 2026-12-25
emulates: ["GameCube"]
target: "mister"
authors: ["skmp"]
stage: released
status: "Release r3, experimental"
technique: "Dynamic recompiler on the ARM, Flipper graphics in the FPGA"
bios: none
source: "https://github.com/skmp/nullgc"
website: "https://nulldc.emudev.org/lineage/"
youtube:
  - url: https://www.youtube.com/watch?v=cEMD1nNyd2U
    title: "GameCube on MiSTer FPGA UPDATE! nullGC Makes More Progress!"
    channel: "Pixel Cherry Ninja"
  - url: https://www.youtube.com/watch?v=sjKTeWVOuE4
    title: "GameCube on MiSTer FPGA?! TWO Different Projects | Bandmo & DreamSTer Developer"
    channel: "Pixel Cherry Ninja"
---

nullGC began in 2006 as a GameCube side branch of nullDC and was restarted in 2026. The ARM runs a dynamic recompiler while an FPGA implementation of the GameCube's Flipper draws the picture. Release r3 added the ARM recompiler and HDMI sound. Most games need DSP ROM files for sound.

The author says most games are still well below full speed.
