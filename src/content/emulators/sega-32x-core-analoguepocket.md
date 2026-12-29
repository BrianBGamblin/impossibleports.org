---
title: "Sega 32X Core"
description: "Sega 32X and Mega Drive games running on the Analogue Pocket."
updated: 2026-12-28
emulates: ["32X", "Mega Drive / Genesis"]
target: analoguepocket
authors: ["armyofgnomes", "srg320 (Sergey Dvodnenko)"]
stage: released
status: "v0.4.4, work in progress"
basedOn: "S32X_MiSTer"
technique: "FPGA core port adapted to the Pocket's memories, clocks and video"
bios: required
source: "https://github.com/armyofgnomes/analogue-pocket-32x"
---

This port of the MiSTer 32X core fits the Mega Drive and its 32X add-on into the Pocket's FPGA. The author reports that every 32X game tested so far is playable, including Doom, Virtua Fighter and Knuckles' Chaotix, though much of the library is untested and Chaotix slows down in one stage. Save states and Sega CD 32X games are left out because they do not fit. The author says all of the code was written with an AI assistant and tested on real Pockets.
