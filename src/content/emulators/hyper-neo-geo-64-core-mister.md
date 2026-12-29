---
title: "Hyper Neo Geo 64 Core"
description: "SNK's 3D arcade board on MiSTer, using the N64 core's processor."
updated: 2026-12-12
emulates: ["Arcade"]
target: mister
authors: ["Paul Priest (PsikyoFan)"]
stage: released
status: "In development, described by the author as just about playable"
basedOn: "MiSTer N64 core (CPU), SpinalVoodoo (rasteriser parts), MAME"
technique: "Hybrid: main CPU, 2D and 3D graphics in the FPGA, with sound emulated on the ARM by a separate sound server"
bios: required
source: "https://github.com/ppriest/Arcade-HyperNG64_MiSTer"
image: /images/emulators/hyper-neo-geo-64-core-mister.jpg
imageCredit:
  name: "Paul Priest"
  url: "https://github.com/ppriest/Arcade-HyperNG64_MiSTer"
---

This core recreates SNK's Hyper Neo Geo 64 arcade board, and all seven of its games reach play with graphical glitches and slowdown in places. The main processor is adapted from the MiSTer Nintendo 64 core, while sound is emulated on the ARM side. It outputs over HDMI or to 31 kHz monitors only.
