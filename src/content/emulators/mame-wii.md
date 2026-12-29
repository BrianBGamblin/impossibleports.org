---
title: "MAME Wii"
description: "A Wii port of the MAME arcade emulator, based on SDLMAME 0.134u4."
updated: 2026-12-24
emulates: ["Arcade"]
target: "wii"
authors:
  - toad-king
  - id: saulfabreg
    role: "Unofficial continuation, Wii VC Edition"
  - mame-team
stage: released
status: "Original 1.0 (2011); unofficial continuation at 2.0-RC1"
basedOn: "SDLMAME 0.134u4"
bios: optional
source: "https://github.com/saulfabregwiivc/MAME-Wii"
website: "https://wiibrew.org/wiki/MAME_Wii"
youtube:
  - url: https://www.youtube.com/watch?v=oHazZxfAuYc
    title: "SDL MAME Wii v0.6 www.nintendomax.com"
    channel: "Cid2Mizard"
  - url: https://www.youtube.com/watch?v=W-XN-KFClWM
    title: "Mame Wii Compatible Games"
    channel: "TripleDBros"
image: /images/emulators/mame-wii.jpg
imageCredit:
  name: "GameBrew"
  url: "https://www.gamebrew.org/wiki/MAME_Wii"
---

Toad King's port runs many early arcade games, with limited RAM stopping others from loading. An unofficial continuation by saulfabreg fixes memory-related crashes, uses both of the Wii's memory banks and adds an experimental page file on NAND or SD. Users supply their own ROM sets, and some arcade systems also need their BIOS set.

WiiBrew says some games are slow and that frameskip is on by default to make games playable; no measured figures.
