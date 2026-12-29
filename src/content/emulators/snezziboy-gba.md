---
title: "Snezziboy"
description: "Open source Super Nintendo emulator for the Game Boy Advance."
updated: 2006-08-15
emulates: ["Super Nintendo"]
target: "gba"
authors: ["bubble2k"]
stage: released
status: "v0.26 beta, inactive"
technique: "ARM assembly interpreter with per-game speed hacks; graphics mapped onto GBA tile hardware"
bios: none
source: "https://sourceforge.net/projects/snezziboy/"
website: "https://www.gamebrew.org/wiki/Snezziboy_GBA"
---

Snezziboy uses the GBA's graphics hardware to speed up SNES drawing and lets the player set layer priorities by hand when a game displays wrongly. A command line builder joins the emulator to one SNES game dump, applying speed hacks from a patch file in the SNESAdvance format. HDMA effects can be switched on, but the readme warns they may slow games down.

In the 2006 readme the author says it runs some games at fairly decent speed, though not at full speed. The author lists Mega Man X, Mega Man 7, Gradius III, Darius Twin and Tetris Attack among those working fairly well, Super Mario World with garbled or missing graphics, and Super Castlevania IV without Mode 7.
