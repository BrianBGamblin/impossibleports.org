---
title: "saturNES"
description: "A new NES and Famicom Disk System emulator for the Saturn, distributed as source code."
updated: 2026-12-27
emulates: ["NES", "Famicom Disk System"]
target: "saturn"
authors: ["ben949"]
stage: released
status: "Source only, active"
technique: "SH-2 assembly 6502 core, with sound and picture work shared with the second SH-2"
bios: optional
source: "https://github.com/ben949/saturNES"
image: /images/emulators/saturnes-saturn.jpg
imageCredit:
  name: "ben949"
  url: "https://github.com/ben949/saturNES"
---

saturNES is built with the libyaul toolkit and supports a wide range of cartridge boards, including some bootleg ones, plus disk games, saves and save states. Users build their own disc image with their own ROMs; disk games also need the Famicom Disk System BIOS. The author says most of the code was written by AI models.

No frame rates published. The author says 61 games were tested, and that the only setup tried on a real Saturn is a SAROO cartridge with the 16 MB expansion. A user reported testing it on SAROO and Fenrir in December 2026.
