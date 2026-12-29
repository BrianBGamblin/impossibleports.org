---
title: "Street Fighter III: 3rd Strike"
description: "3rd Strike running as native ARM software on MiSTer, with the FPGA used for video and audio output."
updated: 2026-12-20
game: "Street Fighter III: 3rd Strike"
platform: "PlayStation 2"
target: mister
authors:
  - id: kimchiman52
    role: "MiSTer port"
  - id: gibletto
    role: "Renderer"
  - id: crowded-street
    role: "PS2 decompilation port"
stage: released
status: "Released, build v20261219"
basedOn: "crowded-street/3sx, built from a decompilation of the PlayStation 2 version"
ownFiles: true
source: "https://github.com/kimchiman52/3s-mister-arm"
---

All game logic and rendering run on the MiSTer's ARM, using a decompilation of the PlayStation 2 version, while the FPGA handles only video and audio output. Since November 2026 it takes its data from the player's arcade ROM set and offers rollback online play, replays and training modes. The author says it is independent of the 3sx team, and that the MiSTer layer was written with AI tools.
