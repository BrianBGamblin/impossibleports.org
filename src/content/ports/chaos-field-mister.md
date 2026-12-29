---
title: "Chaos Field"
description: "MileStone's NAOMI shooter decompiled and run natively on the MiSTer."
updated: 2026-12-23
game: "Chaos Field"
platform: "Arcade"
target: "mister"
authors:
  - id: "hust"
    role: "MiSTer port"
stage: released
status: "v0.2"
ownFiles: true
source: "https://archive.org/details/chaosfield-mister"
website: "https://github.com/pinedra-collection/collection/tree/main/ports/chaosfield"
youtube:
  - url: "https://www.youtube.com/watch?v=Wsws1sLFBeo"
    title: "MiSTer FPGA - Pineda GPU - Chaos Field"
    channel: "majisu"
image: /images/ports/chaos-field-mister.jpg
imageCredit:
  name: "majisu"
  url: "https://www.youtube.com/watch?v=Wsws1sLFBeo"
---

The arcade program was decompiled to C and runs on the ARM processor without emulating the board, while an FPGA graphics core draws it. All 1,218 routines are in C. You need your own arcade files.
