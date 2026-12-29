---
title: "Snes9x"
description: "A 2006 port of the Snes9x Super Nintendo emulator to the Saturn."
updated: 2006-07-29
emulates: ["Super Nintendo"]
target: "saturn"
authors:
  - id: rockin-b
    role: "Saturn port"
  - snes9x-team
stage: released
status: "Released 2006, no longer developed"
technique: "interpreter (SH assembler core or C core)"
basedOn: "Snes9x, with the SH-4 assembler CPU core from the Dreamcast version adapted to the Saturn's SH-2"
bios: none
---

It comes in two builds: a faster one with an assembler CPU core brought over from the Dreamcast version, and a slower, more compatible one in C. It needs the 4 MB RAM cartridge, loads uncompressed games of up to about 3.5 MB from CD, and has no sound or transparency effects. The second SH-2 is only used to transfer graphics.

The author's 2006 readme says some demos are playable with frameskip in the fast build but not at full speed, and that the C build, the one for commercial games, is 'not playable'.
