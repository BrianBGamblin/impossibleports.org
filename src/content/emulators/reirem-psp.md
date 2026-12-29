---
title: "ReiREM"
description: "Emulator for Irem arcade boards, from Moon Patrol to the M92 and M107 games."
updated: 2026-10-30
emulates: ["Arcade"]
target: "psp"
authors: ["Reyanon", "FinalBurn Neo team"]
stage: released
status: "Released, early version"
technique: "Dynarecs for NEC V30, V33, V35 and Z80, with sound or rendering on the Media Engine"
basedOn: "FinalBurn Neo"
bios: none
source: "https://github.com/Reyanon/ReiREM"
website: "https://github.com/Reyanon/ReiREM/releases"
---

It uses FinalBurn Neo's Irem drivers and replaces the CPU cores with recompilers written for the PSP. The Media Engine handles sound or tile and sprite drawing depending on the board. It needs a PSP-3000 or PSP Go at 333 MHz and FinalBurn Neo ROM sets; a PS Vita version is also available.

The author's table for PSP-3000 and PSP Go at 333 MHz lists 60 fps for M92 games such as Ninja Baseball Bat Man and R-Type Leo, and 55 fps, the board's full rate, for R-Type. Entries marked '~' are estimates from other games on the same board. No independent measurements were found.
