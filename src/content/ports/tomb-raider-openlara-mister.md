---
title: "Tomb Raider (OpenLara)"
description: "The OpenLara engine with 3D drawn by a GPU core on the FPGA."
updated: 2026-12-06
game: "Tomb Raider (OpenLara)"
platform: "PC"
target: mister
authors:
  - id: pinedra-collection
    role: "MiSTer port"
  - id: turbochop
    role: "Later improvements"
  - id: xproger
    role: "OpenLara engine"
stage: released
status: "Released as part of Pinedra Collection, port version 0.4.2"
basedOn: "OpenLara"
ownFiles: true
source: "https://github.com/pinedra-collection/collection/tree/main/ports/openlara"
website: "https://github.com/pinedra-collection/collection/releases"
youtube:
  - url: https://www.youtube.com/watch?v=SDRzowVpbcY
    title: "Tomb Raider on MiSTer FPGA outputting 100 FPS via FreeSync using Pinedra GPU Core"
    channel: "Pinedra GPU"
image: /images/ports/tomb-raider-openlara-mister.jpg
imageCredit:
  name: "Pinedra GPU"
  url: "https://www.youtube.com/watch?v=SDRzowVpbcY"
---

This port runs XProger's OpenLara engine on the MiSTer's ARM processor while the Pinedra GPU core draws the 3D picture. Patches restore lighting, fog and water effects that OpenLara's simpler graphics path lacked. A Pinedra video shows it sending a fixed 100 FPS signal to a FreeSync television.
