---
title: "Pocket Beeb"
description: "BBC Micro Model B emulator for the GBA, first conceived to run only Exile."
updated: 2005-04-12
emulates: ["BBC Micro"]
target: "gba"
authors: ["Quirky"]
stage: released
status: "v1.01a, no longer updated"
basedOn: "Modified PocketNES 6502 core; BBC-specific emulation informed by BeebEm"
bios: none
---

Pocket Beeb loads single-sided SSD disk images and BeebEm UEF save states, which a PC tool appends to the emulator ROM. Low-resolution modes, sound and multi-load games work. High-resolution modes and teletext are drawn incorrectly, and games that reprogram the video registers, such as Elite and Uridium, do not work well.
