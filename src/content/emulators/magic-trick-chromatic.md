---
title: "Magic Trick"
description: "Chromatic firmware that adds NES, Atari Lynx, Master System and other systems to the Game Boy Color handheld."
updated: 2026-12-28
emulates: ["Game Boy", "Game Boy Color", "Game Gear", "Master System", "SG-1000", "NES", "Atari Lynx", "Atari 2600", "Atari 5200", "Atari 7800", "Arduboy", "CHIP-8"]
target: chromatic
authors: ["Ryan Sag", "CursedToast (ChroMagic)", "MiSTer core authors"]
stage: released
status: "Public beta (1.0.0-beta.40)"
basedOn: "ChroMagic and MiSTer cores"
technique: "FPGA cores adapted mostly from MiSTer, with automatic core switching and save states"
bios: none
source: "https://github.com/agentichunter-blip/magic-trick"
website: "https://ryansag.com/magic-trick/"
youtube:
  - url: https://www.youtube.com/watch?v=VEkyGg_jkhU
    title: "NES and Master System on the ModRetro Chromatic: Six Systems, One Handheld (Magic Trick beta.17)"
    channel: "Ryan Sag"
  - url: https://www.youtube.com/watch?v=R5gaDdh7icE
    title: "The Cat's Out of the Bag: Atari Lynx on the ModRetro Chromatic (Magic Trick beta.10)"
    channel: "Ryan Sag"
  - url: https://www.youtube.com/watch?v=N9oXW40xtks
    title: "Magic Trick: Game Gear, save states and more on the ModRetro Chromatic (free mod)"
    channel: "Ryan Sag"
image: /images/emulators/magic-trick-chromatic.jpg
imageCredit:
  name: "Ryan Sag"
  url: "https://ryansag.com/magic-trick/"
---

Magic Trick is a free firmware mod for the ModRetro Chromatic that runs twelve systems on six FPGA cores and loads the right core when a game is opened. The flash holds five of the six cores at a time, and larger pictures are scaled to the 160x144 screen. It is in public beta and includes no games.
