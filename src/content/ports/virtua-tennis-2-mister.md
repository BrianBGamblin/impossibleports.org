---
title: "Virtua Tennis 2"
description: "Sega's NAOMI tennis game translated to run natively on MiSTer."
updated: 2026-12-24
game: "Virtua Tennis 2"
platform: "Arcade"
target: mister
authors: ["Tourniquet (DecompRecomp)"]
stage: released
status: "Released, version 0.9.6"
basedOn: "The arcade program, translated by Tourniquet's tools"
ownFiles: true
source: "https://gitlab.com/DecompRecomp/vtennis2-recomp"
website: "https://gitlab.com/DecompRecomp/vtennis2-recomp/-/releases"
youtube:
  - url: https://www.youtube.com/watch?v=gFreVhjYryk
    title: "MiSTer FPGA - Pinedra GPU -Virtua Tennis 2"
    channel: "majisu"
image: /images/ports/virtua-tennis-2-mister.jpg
imageCredit:
  name: "majisu"
  url: "https://www.youtube.com/watch?v=gFreVhjYryk"
---

Tourniquet translated the 2001 arcade game's code into a native program for the MiSTer's ARM processor, with the Pinedra SPEC VR2 core drawing the picture. Its own package overclocks the ARM to 1000 MHz by default, which matches need for 60 frames a second and not every board tolerates. Even so, about 5 percent of match frames came late on the author's board.
