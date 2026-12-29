---
title: "3DO Core"
description: "A 3DO core that works around the FPGA's shortage of internal memory."
updated: 2026-07-17
emulates: ["3DO"]
target: mister
authors: ["Sergiy Dvodnenko (srg320)"]
stage: released
status: "Work in progress / beta"
technique: "FPGA recreation. About a third of VRAM is in FPGA memory, placed where the framebuffers are"
bios: required
source: "https://github.com/MiSTer-devel/3DO_MiSTer"
youtube:
  - url: https://www.youtube.com/watch?v=rEoBPgfd17M
    title: "3DO FPGA WIP"
    channel: "Sergiy Dvodnenko"
  - url: https://www.youtube.com/watch?v=s5GQkE7UmFk
    title: "3DO FPGA. Progress update."
    channel: "Sergiy Dvodnenko"
  - url: https://www.youtube.com/watch?v=fctlASHtNzI
    title: "3DO MiSTer FPGA Core is Out Now! ITS HERE"
    channel: "Video Game Esoterica"
image: /images/emulators/3do-core-mister.jpg
imageCredit:
  name: "Sergiy Dvodnenko"
  url: "https://www.youtube.com/watch?v=rEoBPgfd17M"
---

Sergiy Dvodnenko showed the first footage in January 2025 and released a public test build on 21 March 2026. The FPGA's internal memory holds only about a third of the 3DO's VRAM, so the rest sits in slower external memory, and the author says the core cannot be fully accurate on MiSTer. It is still marked as a beta.
