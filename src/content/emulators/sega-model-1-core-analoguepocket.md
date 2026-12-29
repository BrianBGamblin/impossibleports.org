---
title: "Sega Model 1 Core"
description: "Sega's Model 1 3D arcade board recreated as a core for the Analogue Pocket."
updated: 2026-12-06
emulates: ["Arcade"]
target: analoguepocket
authors: ["Chainy (dennisbohn)"]
stage: released
status: "v1.0.0"
basedOn: "alphanu1's Sega Model 1 core for MiSTer, with MAME as the reference"
technique: "FPGA core with a microprogrammed V60 CPU, two floating-point geometry engines and rows drawn just ahead of the display"
bios: none
source: "https://github.com/dennisbohn/openfpga-model1"
---

The core runs Virtua Racing, Virtua Formula, Virtua Fighter, Star Wars Arcade and Wing War with sound, and implements the board's 3D pipeline in the FPGA. The author says it is not a 1:1 replica, was checked against MAME rather than a real board, and was written largely by an AI coding assistant. NetMerc is not supported, and a heavy corridor scene in Star Wars Arcade stutters.
