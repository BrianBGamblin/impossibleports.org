---
title: "PocketVT"
description: "Runs games from enhanced NES-on-a-chip plug-and-play consoles on the Game Boy Advance."
updated: 2026-12-07
emulates: ["Famiclones", "NES"]
target: "gba"
authors: ["GamingFanboy365"]
stage: released
status: "in active development"
technique: "ARM assembly interpreter; graphics mapped onto GBA tile hardware, high-level emulation of the VT369 sound CPU"
basedOn: "PocketNES by Loopy, FluBBa and Dwedit"
bios: none
source: "https://github.com/GamingFanboy365/pocketvt"
---

PocketVT extends PocketNES to the VT series of famiclone chips, which add 16-colour tiles, extra banking and, on some models, scrambled opcodes and a faster CPU. Raster splits are drawn by giving each band of the screen its own GBA tile block. A Python script packs your own .nes dumps onto the emulator; some of the chips' sampled sound is still missing, and the maintainer builds the project with AI assistance.

The author's figures come from mGBA, not a real GBA: most listed carts run at 60 NES fps, while Soccer 2009 matches run at 42 to 44. Flash carts too slow for the fast cartridge timing run some games slower, for example Time Pilot at 45 instead of 59.
