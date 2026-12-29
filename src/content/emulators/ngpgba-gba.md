---
title: "NGPGBA"
description: "Neo Geo Pocket and Neo Geo Pocket Color emulator for Game Boy Advance."
updated: 2026-08-19
emulates: ["Neo Geo Pocket", "Neo Geo Pocket Color"]
target: "gba"
authors: ["Fredrik Ahlström (FluBBa)"]
stage: released
status: "Released, active (v0.6.0)"
technique: "High-level BIOS replacement; CPU emulation method not stated"
basedOn: "Original code; the author credits PocketNES by Loopy"
bios: optional
source: "https://github.com/FluBBaOfWard/NGPGBA"
website: "https://www.gamebrew.org/wiki/NGPAdvance_GBA"
image: /images/emulators/ngpgba-gba.jpg
imageCredit:
  name: "GameBrew"
  url: "https://www.gamebrew.org/wiki/NGPAdvance_GBA"
---

It emulates the Neo Geo Pocket's main processor and its Z80 sound processor, whose clock can be lowered to gain speed. It has built-in replacement BIOS code, and users can add a real BIOS along with their games. The README says games that must save in order to work do not work correctly.

The README says that for maximum speed users should turn off sound, set the Z80 to 1/16 speed and perhaps enable the EWRAM overclock, which it says gains around 10% but may damage the console. No frame rate measurements were found.
