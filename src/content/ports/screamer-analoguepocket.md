---
title: "Screamer"
description: "The 1995 DOS racing game running on the Analogue Pocket as a dedicated core."
updated: 2026-11-08
game: "Screamer"
platform: "PC"
target: analoguepocket
authors: ["Chainy (Dennis Bohn)"]
stage: released
status: "v1.1.1"
basedOn: "OpenScreamer, as the reference for game logic and file formats"
ownFiles: true
source: "https://github.com/dennisbohn/openfpga-screamer"
youtube:
  - url: https://www.youtube.com/watch?v=lczQRB2F0cM
    title: "Screamer (1995) running on the Analogue Pocket"
    channel: "Chainy"
image: /images/ports/screamer-analoguepocket.jpg
imageCredit:
  name: "Chainy"
  url: "https://github.com/dennisbohn/openfpga-screamer"
---

Game logic runs as C firmware on a RISC-V soft CPU, and custom hardware units handle the 3D work. It runs at 50 fps at 320x200 with all six tracks and draws twice as far as the original by default. It has been tested only with the GOG release of the game.
