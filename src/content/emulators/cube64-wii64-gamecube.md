---
title: "Cube64 / Wii64"
description: "Nintendo 64 emulator for GameCube and Wii with a PowerPC dynamic recompiler."
updated: 2026-09-23
emulates: ["Nintendo 64"]
target: "gamecube"
authors: ["tehpola", "sepp256", "emu_kidid"]
stage: released
status: "Released, active (1.5.0)"
technique: "Dynamic recompiler (MIPS to PowerPC) with an interpreter option; glN64 and Rice graphics plugins ported to GX"
basedOn: "Mupen64 (Hacktarux), with later fixes from mupen64plus and GLideN64"
bios: none
source: "https://github.com/emukidid/Wii64"
website: "https://wiibrew.org/wiki/Wii64"
youtube:
  - url: https://www.youtube.com/watch?v=CuUaGuMYp50
    title: "Cube64 (N64 on GameCube) - Rice Plugin WIP Testing 2026"
    channel: "emu_kidid"
  - url: https://www.youtube.com/watch?v=TvreFa7G4FY
    title: "Mupen64GC svn 315"
    channel: "emu_kidid"
image: /images/emulators/cube64-wii64-gamecube.jpg
imageCredit:
  name: "emu_kidid, Wii64/Cube64 1.5.0 release notes"
  url: "https://github.com/emukidid/Wii64/releases/tag/1.5.0"
---

It recompiles N64 code to PowerPC and draws through the console's GX graphics hardware, with a choice of glN64 or Rice graphics plugins. The GameCube build has less memory, so it pages ROM data from storage through a small cache in ARAM into main memory. Separate GameCube executables are provided for games that need the N64 Expansion Pak.

The WiiBrew and GC-Forever wiki pages say it can run many N64 ROMs at full speed in most cases; neither gives GameCube measurements. The project README says the GameCube version has tighter memory limits and less CPU power than the Wii version, and that the Expansion Pak builds are likely to slow down more.
