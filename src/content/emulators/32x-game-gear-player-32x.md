---
title: "32X Game Gear Player"
description: "A Game Gear emulator for the 32X, published by its author as a failed attempt at full speed."
updated: 2026-09-24
emulates: ["Game Gear"]
target: "32x"
authors: ["anarchysoftworks"]
stage: released
status: "Abandoned, source only"
technique: "Interpreter in SH-2 assembly, split across both SH-2s"
basedOn: "Parts of MEKA (Z80 core and Game Gear VDP work)"
bios: none
source: "https://github.com/anarchysoftworks-byte/32x-game-gear-player"
---

The master SH-2 runs a Z80 interpreter of about 9,500 lines of hand-written assembly while the slave SH-2 renders the video chip's scanlines. The 68000 handles the pads and passes sound data to the Mega Drive's own PSG. One Game Gear ROM, supplied by the user, is built into the .32x image.

The author reports, after measuring on real hardware, that demanding games such as Sonic the Hedgehog stay well below full speed and that some lighter titles may be playable. No frame rates are given.
