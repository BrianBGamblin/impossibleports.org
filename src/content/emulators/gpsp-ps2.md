---
title: "gpSP"
description: "The gpSP Game Boy Advance emulator, adapted for the PlayStation 2 as a RetroArch core."
updated: 2025-11-20
emulates: ["Game Boy Advance"]
target: "ps2"
authors: ["Exophase", "David Guillen Fandos (davidgfnet)", "Francisco Javier Trujillo Mata (fjtrujy)", "libretro"]
stage: released
status: "Released, included in RetroArch for PS2"
technique: "Dynamic recompiler (ARM to MIPS)"
basedOn: "gpSP by Exophase, via notaz's version"
bios: optional
source: "https://github.com/libretro/gpsp"
website: "https://www.libretro.com/index.php/retroarch-1-9-7-released/"
---

gpSP translates the Game Boy Advance's ARM code to MIPS code at run time, and in July 2021 that recompiler was adapted to the PS2. It runs inside RetroArch and includes an open-source BIOS replacement, though the maintainers recommend the original BIOS.

The RetroArch 1.9.7 release notes say it should run most games at full speed on PS2. No measured figures were found.
