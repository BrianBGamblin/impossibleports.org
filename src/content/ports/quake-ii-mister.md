---
title: "Quake II"
description: "Quake II and its mission packs on MiSTer, with 3D drawn by an FPGA GPU."
updated: 2026-11-08
game: "Quake II"
platform: "PC"
target: mister
authors:
  - id: pinedra-collection
    role: "GPU version"
  - id: itsdanik
    role: "Software-rendered version"
  - id: yamagi-quake-ii-team
    role: "Engine"
stage: released
status: "Released"
basedOn: "Yamagi Quake II"
ownFiles: true
source: "https://github.com/pinedra-collection/collection/tree/main/ports/quake2"
website: "https://github.com/ItsDanik/YQuake2_MiSTer"
youtube:
  - url: https://www.youtube.com/watch?v=Q0nDAHU_fKA
    title: "Pinedra GPU 1st Public Beta: Quake I+II on MiSTer FPGA"
    channel: "Pinedra GPU"
  - url: https://www.youtube.com/watch?v=yG-7oizkdrY
    title: "Q2 Reckoning 1024x768 on MiSTer FPGA using Pinedra GPU Core"
    channel: "Pinedra GPU"
  - url: https://www.youtube.com/watch?v=gcXBdhinTCE
    title: "Q2 Ground Zero 800x600 on MiSTer FPGA using Pinedra GPU Core"
    channel: "Pinedra GPU"
image: /images/ports/quake-ii-mister.jpg
imageCredit:
  name: "ItsDanik"
  url: "https://github.com/ItsDanik/YQuake2_MiSTer"
---

Pinedra's port runs Yamagi Quake II on the MiSTer's ARM processor with 3D graphics drawn by its GPU core, and has been shown at up to 1024x768. ItsDanik released a separate software-rendered version with native 15 kHz video at 320x200 or 320x240. Both support The Reckoning and Ground Zero, and both can play the free demo.
