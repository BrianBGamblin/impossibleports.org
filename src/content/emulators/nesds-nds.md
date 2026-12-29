---
title: "nesDS"
description: "The long-running NES emulator for the DS, with an assembly core."
updated: 2025-12-25
emulates: ["NES", "Famicom Disk System"]
target: "nds"
authors: ["loopy", "FluBBa", "DS-Homebrew contributors"]
stage: released
status: "Released, v2.1"
technique: "Interpreter with an ARM assembly core"
bios: optional
source: "https://github.com/DS-Homebrew/NesDS"
website: "https://www.gamebrew.org/wiki/NesDS"
image: /images/emulators/nesds-nds.jpg
imageCredit:
  name: "GameBrew"
  url: "https://www.gamebrew.org/wiki/NesDS"
---

nesDS uses ARM assembly for the CPU, picture and mapper emulation, and plays NES audio through the DS's second processor. It supports Famicom Disk System games, expansion sound, NSF music files and local wireless multiplayer. Builds exist for flashcarts, DSi and 3DS.
