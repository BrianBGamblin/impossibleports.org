---
title: "segacd-dc"
description: "Sega CD emulator for Dreamcast, tuned for Snatcher."
updated: 2026-11-10
emulates: ["Sega CD"]
target: "dreamcast"
authors:
  - andruxaster
  - id: irixxxx
    role: "PicoDrive"
  - id: notaz
    role: "PicoDrive"
stage: released
status: "v0.1, one game reported on real hardware"
technique: "SH-4 assembler 68000 interpreter (FAME), PowerVR tile rendering, low-level BIOS"
basedOn: "PicoDrive, with the FAME SH4 68000 core"
bios: required
source: "https://github.com/andruxaster/segacd-dreamcast"
---

It runs both of the Sega CD's 68000 processors on an SH-4 assembler core and draws the picture as PowerVR tile rectangles. Disc data is read ahead by a background thread so the game does not stall. It needs a user-supplied Sega CD BIOS and a disc image converted with the included tool.

The author reports Snatcher on a Dreamcast at 4-6 ms per frame, 9-12 ms with FM music, with 118-120 of 120 frames shown. Other games may need more speed than the Dreamcast has, per the README.
