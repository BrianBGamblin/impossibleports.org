---
title: "The Legend of Zelda: Ocarina of Time"
description: "A native PlayStation port of Ocarina of Time, built from your own N64 ROM."
updated: 2026-12-27
game: "The Legend of Zelda: Ocarina of Time (Nintendo, 1998)"
platform: "Nintendo 64"
target: "ps1"
authors: ["Bonnie Studios (EBonura / izzy88izzy)"]
stage: released
status: "v0.5.0, WIP (Deku Tree to Hyrule Field)"
basedOn: "zeldaret/oot decompilation (reference)"
ownFiles: true
source: "https://github.com/EBonura/oot-psx"
website: "https://bonnie-studios.itch.io/oot-psx"
youtube:
  - url: https://www.youtube.com/watch?v=gIw7K0gt2u0
    title: "This Fan-Made Zelda for PS1 Looks Amazing"
    channel: "PSX Homebrew Games"
image: /images/ports/the-legend-of-zelda-ocarina-of-time-ps1.jpg
imageCredit:
  name: "Bonnie Studios"
  url: "https://bonnie-studios.itch.io/oot-psx"
---

The game logic was rewritten in Rust on the PSoXide SDK by following the zeldaret/oot decompilation. The build converts your own NTSC 1.2 ROM into PS1 formats using the decomp's segment and asset tables. It is playable from Link's house through the Great Deku Tree and Gohma to Hyrule Field. The current build has mostly been tested in the PSoXide emulator.
