---
title: "Traders: The Intergalactic Trading Game"
description: "The 1992 DOS trading game recompiled to C for a RISC-V processor in the FPGA."
updated: 2026-12-02
game: "Traders: The Intergalactic Trading Game"
platform: "PC"
target: "analoguepocket"
authors:
  - id: "bertrandom"
    role: "Decompilation and Pocket core"
stage: released
status: "v0.1.2"
basedOn: "The DOS version, statically recompiled"
ownFiles: false
image: /images/ports/traders-the-intergalactic-trading-game-analoguepocket.jpg
imageCredit:
  name: "bertrandom"
  url: "https://github.com/bertrandom"
---

The DOS programs were statically recompiled to C and built for a small RISC-V computer inside the FPGA, based on the same author's SkyRoads core. The firmware contains the converted game code, so the author does not ship it with the releases.
