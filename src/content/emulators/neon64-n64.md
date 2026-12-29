---
title: "Neon64"
description: "A NES emulator for the N64, written in MIPS assembly."
updated: 2025-01-06
emulates: ["NES"]
target: "n64"
authors: ["Adam Gashlin (hcs, Halley's Comet Software)"]
stage: released
status: "Released; 2.0 is a work in progress"
technique: "Assembly interpreter with RSP graphics and audio tasks"
bios: none
source: "https://github.com/hcs64/neon64v2"
website: "https://hcs64.com/neon64.html"
---

Version 2.0 is a rewrite that keeps 6502 emulation on the CPU and uses RSP tasks for background conversion and audio synthesis, with the RDP drawing the picture. It runs from a flashcart or backup device with your own NES ROMs. The January 2025 build added the Sunsoft FME-7 mapper, without the extra 5B sound channels.

The author says version 2.0 has a smooth frame rate and better accuracy than v1.2. No measured figures were found.
