---
title: "Nintendo DS Core"
description: "A Nintendo DS core for the Analogue Pocket."
updated: 2026-12-24
emulates: ["Nintendo DS"]
plays: all
target: analoguepocket
authors: [guardiansoul]
stage: released
status: "v0.6.0 added save states, sleep and cheats"
technique: "An FPGA design timed against a real DS, with several layouts to show two screens on the Pocket's single display"
bios: required
source: "https://github.com/GuardianSoul/openfpga-NintendoDS"
website: "https://guardiansoul.github.io/openfpga-NintendoDS/compatibility.html"
---

The author says both processors, the 2D and 3D engines and the sound hardware were written from scratch using measurements of a real DS. Many games boot and play, but some still show missing lines in busy 3D scenes. Touch input uses a cursor moved with the D-pad, and the player supplies DS BIOS and firmware files.
