---
title: "SNESticle / SNESticle Revive"
description: "A Super Nintendo emulator from about 2004, revived for the PlayStation 2 in 2026 with NES support added."
updated: 2026-12-27
emulates: ["Super Nintendo", "NES"]
target: "ps2"
authors: ["Icer Addis", "ReyFxck"]
stage: released
status: "Released, in active development"
technique: "Assembly-language 65816 CPU core; an experimental R5900 dynamic recompiler for the Super FX chip exists in test builds"
basedOn: "SNESticle by Icer Addis; NES support from MesenCE"
bios: none
source: "https://github.com/ReyFxck/SNESticleRevive"
youtube:
  - url: https://www.youtube.com/watch?v=RtIyKoNsg-E
    title: "SNESTICLE REVIVE - NOVO EMULADOR DE SUPER NINTENDO E NINTENDINHO PARA O PS2! FUNCIONA MUITO BEM!"
    channel: "Lima112"
  - url: https://www.youtube.com/watch?v=r6rivG194lc
    title: "SNESTicle Revive 1.1.1 - Nova versão do melhor emulador de SNES para PS2! Essa versão ficou devendo!"
    channel: "HardLevel"
---

The original emulator by Icer Addis has a 65816 processor core written in assembly, and its source was published in 2022. ReyFxck's Revive version adds several cartridge chips, save states, cover art and wider storage support, and uses MesenCE for NES games. The user supplies the games.

The maintainer says 60 fps is not guaranteed in all games, and reported NES games peaking at about 10 fps in v1.1.1. HardLevel found v1.1.1 slower than earlier versions in some SNES games.
