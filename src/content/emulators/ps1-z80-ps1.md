---
title: "ps1-z80"
description: "A Z80 recompiler for the PlayStation, running a Master System and a 48K ZX Spectrum."
updated: 2026-12-22
emulates: ["Master System", "ZX Spectrum"]
target: "ps1"
authors: ["Rix (rixnobis)"]
stage: released
status: "Source only; limited to 48K games"
technique: "Z80 to MIPS dynamic recompilation, with an interpreter"
bios: none
source: "https://github.com/rixnobis/ps1-z80"
---

Z80 code is translated to MIPS as it runs, while the GPU draws the picture and the SPU plays the sound. It has to be compiled from source; the build fetches one MIT-licensed homebrew game for each system. Master System bank switching is not supported, and Spectrum games that depend on the original ROM do not work.

The author reports the recompiler running at 17 MHz equivalent on a Z80 test suite and 27 MHz on a game-like workload on a SCPH-1001, against 3.4 and 5 MHz interpreted. A commit note says a round of the Master System game Scorched runs at 59.3 to 60 frames per second on a console.
