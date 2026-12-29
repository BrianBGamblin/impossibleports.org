---
title: "Animal Crossing"
description: "The GameCube version of Animal Crossing running natively on MiSTer's ARM."
updated: 2026-12-20
game: "Animal Crossing"
platform: "GameCube"
target: mister
authors:
  - id: kimchiman52
    role: "MiSTer port"
  - id: flyingmeta
    role: "Native port"
  - id: nookery-contributors
    role: "Native port"
  - id: acreteam
    role: "Decompilation"
stage: released
status: "Released, version 0.1.0"
basedOn: "Nookery (formerly ACGC-PC-Port), built on ACreTeam/ac-decomp"
ownFiles: true
source: "https://github.com/kimchiman52/animal-crossing-mister"
website: "https://github.com/pinedra-collection/collection/tree/main/ports/animalcrossing"
---

The port runs the decompiled GameCube game on the MiSTer's ARM and draws it through the Pinedra GPU core. The author reports 60 fps on the routes measured at the stock 800 MHz clock, where the GameCube runs at 30, with game speed unchanged. It outputs 480i or 240p to 15 kHz CRTs, and loading a new area can briefly hold the picture.
