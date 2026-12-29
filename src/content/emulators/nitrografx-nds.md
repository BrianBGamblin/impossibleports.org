---
title: "NitroGrafx"
description: "A PC Engine emulator for the DS that also runs some CD-ROM2 games."
updated: 2026-12-10
emulates: ["PC Engine / TurboGrafx-16", "PC Engine CD"]
target: "nds"
authors: ["Fredrik Ahlström (FluBBa)"]
stage: released
status: "Released, active, v0.9.2"
technique: "Interpreter written in ARM assembly"
basedOn: "PCEAdvance, the author's GBA emulator"
bios: optional
source: "https://github.com/FluBBaOfWard/NitroGrafx"
website: "https://www.gamebrew.org/wiki/NitroGrafx"
youtube:
  - url: https://www.youtube.com/watch?v=9VzqQUgtYHo
    title: "Akumajou Dracula X - Chi no Rondo, NDS"
    channel: "Fredrik Ahlström"
image: /images/emulators/nitrografx-nds.jpg
imageCredit:
  name: "GameBrew"
  url: "https://www.gamebrew.org/wiki/NitroGrafx"
---

NitroGrafx emulates the PC Engine in ARM assembly and grew out of the author's GBA emulator, with a first DS release in March 2010. It also runs some CD-ROM2, Super CD-ROM2 and Arcade Card games, and version 0.9.1 added ADPCM sound. HuCard games need no BIOS, but CD games need a user-supplied system card image.

No measured figures found. The author's README says not all games are perfect.
