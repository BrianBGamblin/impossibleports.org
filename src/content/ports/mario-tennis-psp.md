---
title: "Mario Tennis"
description: "N64 Mario Tennis recompiled to run natively on the PSP, with ad hoc multiplayer."
updated: 2026-12-16
game: "Mario Tennis"
platform: "Nintendo 64"
target: "psp"
authors: ["Sanabrea"]
stage: released
status: "v1.0.0"
basedOn: "N64Recomp static recompilation"
ownFiles: true
source: "https://github.com/Sanabrea/PSP_MTennis64_MultiplayerAdHoc_Recomp"
---

The game code is statically recompiled to C with N64Recomp and compiled for the PSP, with graphics on the GE and the game's own audio microcode recompiled to run on the Media Engine. All modes are included, plus two-player ad hoc play between two PSPs. Frame skip keeps game speed close to the N64. Place your own Mario Tennis (USA) ROM next to the EBOOT; it was tested on a PSP-3000 with custom firmware.
