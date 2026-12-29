---
title: "Zero Gunner 2"
description: "Psikyo's NAOMI helicopter shooter run natively on MiSTer."
updated: 2026-12-22
game: "Zero Gunner 2"
platform: "Arcade"
target: mister
authors: ["Tourniquet (DecompRecomp)"]
stage: released
status: "Released, version 1.0.0"
basedOn: "Tourniquet's own decompilation of the arcade program"
ownFiles: true
source: "https://gitlab.com/DecompRecomp/zerogunner2-recomp"
website: "https://gitlab.com/DecompRecomp/zerogunner2-recomp/-/releases"
youtube:
  - url: https://www.youtube.com/watch?v=KhKF_ccPn7E
    title: "MiSTer FPGA - Pinedra GPU - Zero Gunner 2"
    channel: "majisu"
image: /images/ports/zero-gunner-2-mister.jpg
imageCredit:
  name: "majisu"
  url: "https://www.youtube.com/watch?v=KhKF_ccPn7E"
---

Tourniquet rebuilt the 2001 arcade game as a native program for the MiSTer's ARM processor, with the Pinedra SPEC VR2 core drawing the picture. Its own package overclocks the ARM from 800 to 1000 MHz by default, which not every board tolerates. About 2 percent of stage 7's frames came late on the author's board.
