---
title: "NooDS-Wii"
description: "A Wii port of the NooDS Nintendo DS emulator with a recompiler and GX-based 3D rendering."
updated: 2026-12-20
emulates: ["Nintendo DS", "Game Boy Advance"]
target: "wii"
authors:
  - radicalten
  - cmyksoda
  - quatric
  - id: hydr8gon
    role: "Original NooDS"
stage: released
status: "Released, v3.1, in active development"
technique: "Dynamic recompilation (JIT) with an interpreter, and GX hardware rendering"
basedOn: "NooDS by Hydr8gon (GPLv3)"
bios: required
source: "https://github.com/radicalten/NooDS-Wii"
---

NooDS-Wii ports Hydr8gon's NooDS to the Wii and adds a JIT for the DS's ARM processors, along with rendering through the Wii's GX graphics hardware. It supports the Wii Remote, Classic Controller and GameCube controller. Its README requires BIOS and firmware dumps from an original DS, not a DSi or 3DS.

The v3.0 release notes say Mario Kart DS went from 12.7 to 34.5 FPS on a real Wii. The README claims 20-60 fps in 3D games and 40-60 fps in 2D games. These are the developers' own figures.
