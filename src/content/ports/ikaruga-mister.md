---
title: "Ikaruga"
description: "Treasure's arcade shooter decompiled and run natively on MiSTer's ARM, with an FPGA core drawing it."
updated: 2026-12-23
game: "Ikaruga"
platform: "Arcade"
target: mister
authors: ["hust"]
stage: released
status: "Released, version 0.5"
basedOn: "hust's own decompilation of the arcade version"
ownFiles: true
source: "https://archive.org/details/ikaruga-mister"
website: "https://github.com/pinedra-collection/collection/tree/main/ports/ikaruga"
---

The arcade version was turned back into C and runs natively on the DE10-Nano's ARM without emulating the NAOMI board. It is drawn by the Pinedra SPEC VR2 core, or by the Pinedra GPU core in a second build. The port supports 15 kHz CRTs and screen rotation, and can start through the arcade board's own BIOS if the player supplies it.
