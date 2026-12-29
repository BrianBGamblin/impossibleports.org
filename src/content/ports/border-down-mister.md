---
title: "Border Down"
description: "G.rev's NAOMI shooter decompiled and run natively on the MiSTer."
updated: 2026-12-23
game: "Border Down"
platform: "Arcade"
target: "mister"
authors:
  - id: "hust"
    role: "MiSTer port"
stage: released
status: "v0.1"
ownFiles: true
source: "https://archive.org/details/borderdown-mister"
website: "https://github.com/pinedra-collection/collection/tree/main/ports/borderdown"
---

The arcade program was decompiled to C and runs on the ARM processor without emulating the board, while an FPGA graphics core draws it. About half of the routines had been checked against the original in this release. You need your own arcade files.
