---
title: "MDK"
description: "Shiny's third-person shooter with 3D drawn by an FPGA GPU core."
updated: 2026-12-21
game: "MDK"
platform: "PC"
target: mister
authors:
  - id: andrea-bogazzi
    role: "MiSTer port"
  - id: nautilusbits
    role: "MDK SDL engine"
stage: released
status: "Released as part of Pinedra Collection, port version 0.1.1"
basedOn: "MDK SDL"
ownFiles: true
source: "https://github.com/asturur/mdk-mister"
website: "https://github.com/pinedra-collection/collection/tree/main/ports/mdk"
---

Andrea Bogazzi's port runs MDK SDL on the MiSTer's ARM processor while the Pinedra GPU core draws the 3D picture. In short 800x600 tests the openings of all six missions averaged just under 60 frames a second, and demanding scenes can run slower. It also supports 480i output for CRT screens.
