---
title: "TempGBA"
description: "A standalone Game Boy Advance emulator for the PlayStation 2, derived from gpSP."
updated: 2026-10-03
emulates: ["Game Boy Advance"]
target: "ps2"
authors: ["belek666", "andymcca", "Nebuleon", "Normmatt", "BassAceGold", "Exophase"]
stage: released
status: "Released, updated in 2026"
technique: "Dynamic recompiler (ARM to MIPS)"
basedOn: "TempGBA / ReGBA, derived from gpSP by Exophase"
bios: optional
source: "https://github.com/andymcca/TempGBA-PS2"
website: "https://retrododo.com/the-playstation-2-can-now-emulate-game-boy-advance-games/"
image: /images/emulators/tempgba-ps2.jpg
imageCredit:
  name: "Retro Dodo"
  url: "https://retrododo.com/the-playstation-2-can-now-emulate-game-boy-advance-games/"
---

belek666 ported TempGBA to the PS2 in 2017, and andymcca's 2026 version fixes pacing, sound, hard disk launching and loading a second game. It translates the Game Boy Advance's ARM code to MIPS code at run time. An open-source BIOS is built in, though an original BIOS file is recommended.

andymcca says sound still gets choppy when frames are dropped, and that 32 MB games loaded from USB or memory card adapters can lag while data is read. A photo published by Retro Dodo shows Pokemon Unbound's title screen with a 60/60 counter on a PS2 setup.
