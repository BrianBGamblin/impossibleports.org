---
title: "FamiDrive-MD"
description: "A NES emulator for the Mega Drive that can recompile games to 68000 code."
updated: 2026-12-08
emulates: ["NES"]
target: "megadrive"
authors: ["GamingFanboy365", "GenesisFan64", "Mairtrus"]
stage: released
status: "Source only, in active development"
technique: "interpreter, with optional ahead-of-time 6502-to-68000 recompilation"
basedOn: "GenesisFan64's FamiDrive-MD, itself a modification of Mairtrus's Nemul"
bios: none
source: "https://github.com/GamingFanboy365/FamiDrive-MD"
---

FamiDrive-MD builds a Mega Drive ROM from your own NES ROM and either interprets the game's 6502 code or translates it to 68000 code at build time, using the interpreter for anything it misses. NES sound is played on the PSG and YM2612, without the sample channel. It supports several common mappers, including MMC1, MMC3 and part of MMC5.

No measurements on an original Mega Drive. The project's README says recompiled Super Mario Bros. and Excitebike run at 60 game frames per second, and Super Mario Bros. 3 World 1-1 at about 55 to 60; its testing was done in the Genesis Plus GX emulator. Without recompiling, demanding games run far below full speed.
