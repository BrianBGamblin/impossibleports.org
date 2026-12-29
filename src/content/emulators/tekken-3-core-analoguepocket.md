---
title: "Tekken 3 Core"
description: "A single-game Analogue Pocket core for the arcade version of Tekken 3."
updated: 2026-12-09
emulates: ["Arcade"]
target: analoguepocket
authors: ["McNast13"]
stage: released
status: "v0.0.3 preview"
basedOn: "The author's Namco System 11 Pocket core, itself from SYSTEM11_MiSTer and PSX_MiSTer"
technique: "FPGA core limited to one game, with unused graphics features removed and CPU waits shortened"
bios: none
source: "https://github.com/McNast13/Tekken3-Pocket-Core"
---

The core runs Tekken 3 with sound and working controls on a cut-down recreation of Namco's System 12 board. The author reports 58-60 fps in most fights, with momentary drops to about 40 fps and some slowdown or missing graphics in heavy frames. Its main CPU runs at 33.9 MHz instead of about 50 MHz, with shortened waits and a data cache to compensate. Most of the code was written with an AI assistant under the author's direction.
