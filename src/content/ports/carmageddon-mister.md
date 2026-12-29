---
title: "Carmageddon"
description: "Carmageddon and the Splat Pack running on the MiSTer's ARM processor."
updated: 2026-10-28
game: "Carmageddon"
platform: "PC"
target: mister
authors:
  - id: itsdanik
    role: "MiSTer port"
  - id: dethrace-labs
    role: "Reimplementation"
stage: released
status: "Released as a beta"
basedOn: "dethrace"
ownFiles: true
source: "https://github.com/ItsDanik/Dethrace_MiSTer"
image: /images/ports/carmageddon-mister.jpg
imageCredit:
  name: "ItsDanik"
  url: "https://github.com/ItsDanik/Dethrace_MiSTer"
---

ItsDanik's port runs the dethrace reimplementation on the MiSTer's ARM processor, with an FPGA core for 15 kHz video, audio and input. In the author's full-detail benchmark the original renderer reached 35.7 fps, the default optimised one 44.1 and a simplified one 54.0. The Splat Pack expansion is also supported.
