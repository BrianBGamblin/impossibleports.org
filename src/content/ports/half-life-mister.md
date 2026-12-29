---
title: "Half-Life"
description: "Half-Life and its two expansions running on MiSTer's ARM with a dedicated FPGA core for video, audio and input."
updated: 2026-10-28
game: "Half-Life"
platform: "PC"
target: mister
authors:
  - id: itsdanik
    role: "MiSTer port"
  - id: fwgs
    role: "Xash3D engine"
  - id: uncle-mike
    role: "Xash3D engine"
stage: released
status: "Beta"
basedOn: "Xash3D FWGS and hlsdk-portable"
ownFiles: true
source: "https://github.com/ItsDanik/Xash3D_MiSTer"
website: "https://www.patreon.com/itsdanik"
image: /images/ports/half-life-mister.jpg
imageCredit:
  name: "ItsDanik"
  url: "https://github.com/ItsDanik/Xash3D_MiSTer"
---

The Xash3D FWGS engine runs on the MiSTer's ARM with its software renderer. A dedicated FPGA core handles native 15 kHz video at 320x200 or 320x240, 44.1 kHz audio and controls. Opposing Force and Blue Shift are also supported. The author labels it a beta and discloses extensive use of AI.
