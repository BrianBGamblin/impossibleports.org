---
title: "Celeste"
description: "The original 2018 Celeste running on the MiSTer's ARM processor and drawn by an FPGA graphics core."
updated: 2026-12-27
game: "Celeste"
platform: "PC"
target: mister
authors:
  - id: gmcnaught
    role: "MiSTer port"
  - id: johnnyonflame
    role: "Fnapatches"
  - id: catallo
    role: "Pinedra GPU"
stage: upcoming
status: "Public build v0.2.0"
basedOn: "The game's itch.io Linux build (C# on FNA) with JohnnyonFlame's fnapatches, Mono 6.12 and FNA3D 21.03"
ownFiles: true
source: "https://github.com/gmcnaught/celeste-mister"
website: "https://github.com/pinedra-collection/collection/pull/219"
---

This port runs the game's own Linux build on Mono, with Pinedra GPU's OpenGL ES 2 core drawing it at 320x240. The author measured 13.0 and 15.5 ms per frame in two test rooms, and about 59 frames per second in the prologue's first room and 33 on the title screen with the released build. Version 0.2.0 is public but needs scripts from a Pinedra Collection pull request that is still a draft, and later chapters have not been retested on this release.
