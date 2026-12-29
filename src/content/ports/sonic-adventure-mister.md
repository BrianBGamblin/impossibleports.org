---
title: "Sonic Adventure"
description: "The decompiled Dreamcast game built for MiSTer's ARM, with an FPGA core drawing its graphics."
updated: 2026-12-25
game: "Sonic Adventure"
platform: "Dreamcast"
target: mister
authors:
  - id: lerstifug
    role: "MiSTer port"
  - id: reshaped
    role: "Decompilation"
  - id: catallo
    role: "SPEC VR2 core"
stage: released
status: "Source only"
basedOn: "reshaped/sonic-adventure, a matching decompilation of the Dreamcast release"
ownFiles: true
source: "https://github.com/lerstifug/sonic-adventure-mister"
---

The port compiles the decompiled Dreamcast game for the MiSTer's ARM and draws it through the Pinedra SPEC VR2 core at 640x480, at up to 30 fps according to the author. Players build it themselves from their own Japanese or US disc. The author says that nobody has played it from start to finish yet, and that echo and reverb are missing.
