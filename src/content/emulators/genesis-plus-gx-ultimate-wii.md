---
title: "Genesis Plus GX ULTIMATE"
description: "A Wii fork of Genesis Plus GX that adds 32X and Sega CD 32X games through PicoDrive."
updated: 2026-12-25
emulates: ["32X", "Sega CD", "Mega Drive / Genesis", "Master System", "Game Gear", "SG-1000"]
target: "wii"
authors:
  - vrepliroidv
  - id: eke-eke
    role: "Genesis Plus GX"
  - id: notaz
    role: "PicoDrive"
  - id: irixxxx
    role: "PicoDrive"
  - pav1388
stage: released
status: "Released, v1.3.1, in active development"
technique: "Dynamic recompilation for the 32X's SH-2 processors (PicoDrive)"
basedOn: "Genesis Plus GX 1.7.5, PicoDrive and Genesis Plus GX PUNCHiUM"
bios: optional
source: "https://github.com/VrepliroidV/Genesis-Plus-GX-ULTIMATE-for-Wii"
---

It builds PicoDrive into Genesis Plus GX to run 32X and Sega CD 32X games, and uses code from Genesis Plus GX PUNCHiUM to emulate the cartridge chip in Paprium. Wii-specific changes include a fix for loading 32X BIOS files on the big-endian CPU, background disc reading and automatic overclocking of the emulated processors. Sega CD games need a user-supplied BIOS; the 32X BIOS is optional.
