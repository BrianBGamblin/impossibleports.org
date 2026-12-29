---
title: "Konami Firebeat Core"
description: "A MiSTer core for Konami's Firebeat rhythm-game arcade board."
updated: 2026-12-12
emulates: ["Arcade"]
target: mister
authors: ["PsikyoFan (ppriest)"]
stage: released
status: "Released"
basedOn: "Written from MAME's Firebeat emulation, reusing the PowerPC 403 CPU from the same author's Konami Hornet core"
technique: "FPGA core with a separate build for each game family"
bios: required
source: "https://github.com/ppriest/Arcade-Firebeat_MiSTer"
website: "https://misterfpga.org/viewtopic.php?t=11176"
youtube:
  - url: https://www.youtube.com/watch?v=K9GNm9RTH0M
    title: "(AC) beatmania III - THE FINAL on Mister FPGA! In Progress Core!"
    channel: "xybur"
  - url: https://www.youtube.com/watch?v=3UsX7zcmONw
    title: "2nd Revision of beatmania III - THE FINAL on Mister FPGA! Stream VOD 11/29/26"
    channel: "xybur"
  - url: https://www.youtube.com/watch?v=N3_y1ugjCZ8
    title: "VIEWER VOTED STREAM: beatmania III - THE FINAL on Mister FPGA! (Stream VOD 12/08/26)"
    channel: "xybur"
image: /images/emulators/konami-firebeat-core-mister.jpg
imageCredit:
  name: "ppriest"
  url: "https://github.com/ppriest/Arcade-Firebeat_MiSTer"
---

This core runs games from Konami's Firebeat board: ParaParaParadise, Pop'n Music 4 to 8 and spin-offs, Keyboardmania and Beatmania III. It supports MIDI keyboards for Keyboardmania and the PlayStation Pop'n Music controller. Keyboardmania is currently limited to showing one of its two screens, and the core needs a 128 MB SDRAM module.
