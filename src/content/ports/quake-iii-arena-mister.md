---
title: "Quake III Arena"
description: "ioquake3 running natively on MiSTer's ARM with 3D graphics drawn by the Pinedra GPU FPGA core."
updated: 2026-12-07
game: "Quake III Arena"
platform: "PC"
target: mister
authors:
  - id: catallo
    role: "MiSTer port"
  - id: pinedra-collection
    role: "MiSTer port"
  - id: ioquake3-team
    role: "Engine"
stage: released
status: "Released"
basedOn: "ioquake3 (GPL 2)"
ownFiles: true
source: "https://github.com/pinedra-collection/collection/tree/main/ports/quake3"
website: "https://github.com/pinedra-collection/collection"
youtube:
  - url: https://www.youtube.com/watch?v=noVHKGFu0xE
    title: "Quake III Arena online 640x360 (16:9) using Pinedra GPU Core on MiSTer FPGA"
    channel: "Pinedra GPU"
  - url: https://www.youtube.com/watch?v=LO4jJNeDoJw
    title: "Quake III Arena (WIP) 640x480 on MiSTer FPGA using Pinedra GPU Core"
    channel: "Pinedra GPU"
image: /images/ports/quake-iii-arena-mister.jpg
imageCredit:
  name: "Pinedra GPU"
  url: "https://www.youtube.com/watch?v=noVHKGFu0xE"
---

This port runs ioquake3 and native game libraries on the MiSTer's ARM, while the Pinedra GPU core in the FPGA renders the 3D graphics. Online play at 640x360 is shown on video, where the author notes that the frame rate varies. Team Arena is supported, and Pinedra Collection can download the free demo.
