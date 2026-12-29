---
title: "Namco System 11 Core"
description: "Namco's PlayStation-based System 11 arcade board running on the Analogue Pocket."
updated: 2026-12-23
emulates: ["Arcade"]
target: analoguepocket
authors: ["McNast13", "XelaNotPu"]
stage: released
status: "v1.0.0"
basedOn: "SYSTEM11_MiSTer by XelaNotPu, PSX_MiSTer by Robert Peip, and GuardianSoul's PlayStation core for the Pocket"
technique: "FPGA core port, with area reduction and video memory placed in the Pocket's PSRAM"
bios: required
source: "https://github.com/McNast13/NamcoSystem11-Pocket"
---

This port of the MiSTer System 11 core runs Tekken, Tekken 2, Soul Edge, Xevious 3D/G, Point Blank 2 and other games. The author says every game was tested on a real Pocket and that the design uses about 99% of the FPGA. Light guns are not supported, and changing game requires quitting the core.
