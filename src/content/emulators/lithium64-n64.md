---
title: "lithium64"
description: "A fork of the sodium64 SNES emulator aimed at the ModRetro M64."
updated: 2026-08-14
emulates: ["Super Nintendo"]
target: "n64"
authors:
  - usarandom
  - id: hydr8gon
    role: "Original sodium64"
stage: released
status: "Released, v1.0"
technique: "Hand-written assembly, RSP rendering, HLE DSP-1"
basedOn: "sodium64 by Hydr8gon"
bios: none
source: "https://github.com/UsaRandom/lithium64"
website: "https://github.com/UsaRandom/lithium64/releases"
---

It keeps sodium64's assembly core and RSP rendering, and adds a command ring in RDRAM that fixes background corruption, plus a ROM cache sized to the memory present. Original N64 consoles are listed as supported, but with 4 MB the cache is smaller and large games run slower. Users supply their own SNES ROMs, which start from N64FlashcartMenu or an EverDrive, or are converted to N64 ROMs with a script.

The author states that on the ModRetro M64 typical games hold 60fps and the heaviest run at about 40fps in-game. No figures are given for an original N64.
