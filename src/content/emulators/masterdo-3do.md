---
title: "MasterDO"
description: "A Master System and Game Gear emulator for the 3DO that recompiles Z80 code to ARM while running."
updated: 2026-11-26
emulates: ["Master System", "Game Gear"]
target: "3do"
authors: ["Arch Stanton (stanton0arch)"]
stage: released
status: "v0.9, build from source"
technique: "Dynamic recompiler (Z80 to ARM60) with an interpreter for cold code; CEL engine rendering"
bios: none
source: "https://github.com/stanton0arch/MasterDO"
youtube:
  - url: https://www.youtube.com/watch?v=oiTg0YGS2Z8
    title: "MasterDO Demo - Master System / Game Gear for 3DO"
    channel: "Arch Stanton"
image: /images/emulators/masterdo-3do.jpg
imageCredit:
  name: "Arch Stanton"
  url: "https://www.youtube.com/watch?v=oiTg0YGS2Z8"
---

A dynamic recompiler written in ARM assembly translates Z80 code for the 12.5 MHz ARM60, with an interpreter for rarely used code. The 3DO's CEL engine draws the picture and its DSP plays the sound. The user builds a disc image with 3do-devkit and their own cartridge dumps.

The author claims 60 frames per second without frame skipping on most games, and about 47 fps in Road Rash's races. The compatibility list's speed figures are estimates from the author's ARM60 cycle model, not console measurements.
