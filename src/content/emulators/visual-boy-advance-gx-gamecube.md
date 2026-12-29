---
title: "Visual Boy Advance GX"
description: "Game Boy family emulator for GameCube and Wii, with a new GBA recompiler since 2026."
updated: 2026-12-25
emulates: ["Game Boy Advance", "Game Boy", "Game Boy Color"]
target: "gamecube"
authors: ["Daryl Borth (dborth / Tantric)", "libertyernie", "Carl Kenner", "SoftDev", "emukidid"]
stage: released
status: "Active (3.1.0); GameCube JIT is optional"
technique: "Dynamic recompilation for GBA, with an interpreter fallback and ARAM/SD memory paging"
basedOn: "VBA-M / Visual Boy Advance"
source: "https://github.com/dborth/vbagx"
website: "https://wiibrew.org/wiki/Visual_Boy_Advance_GX"
---

Version 3.0.1 added a recompiler written for this project that turns GBA code into native PowerPC code. On GameCube, game data is paged from SD card into the console's audio memory and main memory, which allows 32 MB games. The recompiler is offered as an option on GameCube and is considered more mature on Wii.

The developer said in a 2026 GitHub issue that they build and test the GameCube side in the Dolphin emulator.
