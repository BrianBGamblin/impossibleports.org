---
title: "Paprium Core"
description: "A single-game Analogue Pocket core for WaterMelon's Mega Drive game Paprium."
updated: 2026-11-02
emulates: ["Mega Drive / Genesis"]
target: analoguepocket
authors: ["thekoalakoa (Koala_Koa)", "MisterPezz82", "drizzt"]
stage: released
status: "v0.3.0 with Little-Man Firmware 1.0"
basedOn: "drizzt's openFPGA-MegaDrive, Paprium_MegaDrive_MiSTer by MisterPezz82, Nuked-MD-FPGA, and krikzz's mega-ppm"
technique: "FPGA core with a NEORV32 soft CPU running replacement cartridge firmware"
bios: none
source: "https://github.com/thekoalakoa/paprium-pocket"
---

The core recreates the Mega Drive together with the custom chip inside the Paprium cartridge, using a RISC-V soft CPU, newly written firmware, a sprite decoder and a synthesiser. Since v0.3.0 it generates the music from the player's own copy of the game instead of a separate soundtrack file. It runs only this game.
