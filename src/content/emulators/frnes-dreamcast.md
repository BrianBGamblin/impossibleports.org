---
title: "FrNES"
description: "Cycle-accurate NES emulator for Dreamcast, rewritten from scratch for version 1.0."
updated: 2026-11-27
emulates: ["NES", "Famicom Disk System", "Vs. System"]
target: "dreamcast"
authors: ["Matt Slevinsky"]
stage: released
status: "1.0.0 released"
technique: "Cycle-accurate interpreter in SH-4 assembly, MMU-based memory mapping"
basedOn: "Complete rewrite; versions before 1.0 were based on pNesX by Racoon"
bios: optional
source: "https://github.com/maslevin/FrNES"
image: /images/emulators/frnes-dreamcast.jpg
imageCredit:
  name: "Matt Slevinsky"
  url: "https://github.com/maslevin/FrNES"
---

The 6502 core is written in SH-4 assembly, and NES memory is managed through the Dreamcast's MMU. It supports most licensed boards, Famicom Disk System and Vs. System games, light guns and SD card loading. The user supplies ROMs, plus an FDS BIOS for disk games, and the author says Claude was used to complete and optimise the cores.

The author states 60 fps with no frame skipping and 44.1 kHz sound, and 143 of 147 AccuracyCoin tests passed on a real Dreamcast.
