---
title: "Screamer 2"
description: "The 1996 DOS racing game running on the Analogue Pocket as a dedicated core."
updated: 2026-11-14
game: "Screamer 2"
platform: "PC"
target: analoguepocket
authors: ["Chainy (Dennis Bohn)"]
stage: released
status: "v1.1.1"
basedOn: "OpenScreamer, as the reference for game logic and file formats"
ownFiles: true
source: "https://github.com/dennisbohn/openfpga-screamer2"
youtube:
  - url: https://www.youtube.com/watch?v=-rqBaXkycxU
    title: "Screamer 2 (1996) running on the Analogue Pocket"
    channel: "Chainy"
image: /images/ports/screamer-2-analoguepocket.jpg
imageCredit:
  name: "Chainy"
  url: "https://github.com/dennisbohn/openfpga-screamer2"
---

Game logic runs as C firmware on a RISC-V soft CPU, and custom hardware units handle geometry, triangle setup and drawing. It runs at up to 50 fps at 320x200 with all seven tracks, and supports two-player split screen in the Dock. Weather, the SVGA mode and network play are not supported.
