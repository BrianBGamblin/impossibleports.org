---
title: "DreamSNES"
description: "Early Snes9x port whose SH4 CPU core was reused by later Dreamcast SNES emulators."
updated: 2002-10-31
emulates: ["Super Nintendo"]
target: "dreamcast"
authors: ["Marcus Comstedt", "Peter Bortas", "Per Hedbor"]
stage: released
status: "0.9.8, final release"
technique: "Interpreter with the CPU core in SH4 assembly since 0.9.5"
basedOn: "Snes9x"
bios: none
website: "http://mc.pp.se/dc/dreamsnes/"
image: /images/emulators/dreamsnes-dreamcast.jpg
imageCredit:
  name: "Peter Bortas / DreamSNES"
  url: "http://mc.pp.se/dc/dreamsnes/"
---

DreamSNES runs directly on the Dreamcast without Sega or Microsoft libraries. Version 0.9.5 moved the CPU emulation core to SH4 assembly, and 0.9.8 added C4 chip emulation and fixed SA-1. Its CPU core was later used in Super Famicast and improved for SNES4ALL.

dreamcast.wiki says it is not completely full speed but can run near full speed with some tweaking.
