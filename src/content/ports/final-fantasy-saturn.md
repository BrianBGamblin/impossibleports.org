---
title: "Final Fantasy"
description: "Square's NES original, converted from its disassembly to native Saturn code."
updated: 2026-10-27
game: "Final Fantasy (Square, 1987, NES)"
platform: "NES"
target: saturn
authors: ["TrekkiesUnite118"]
stage: "released"
status: "Released (v1.2.1)"
basedOn: "Entroper's FF1 disassembly, converted to C on SBL (Sega Basic Library), partly with Claude"
ownFiles: true
source: "https://github.com/TrekkiesUnite118/FinalFantasySaturn"
website: "https://segaxtreme.net/resources/final-fantasy-nes-port.72/"
youtube:
  - url: https://www.youtube.com/watch?v=SRu3j8TCPoY
    title: "Final Fantasy for Sega Saturn - AVAILABLE NOW!"
    channel: "TrekkiesUnite"
  - url: https://www.youtube.com/watch?v=0K6DGm5TUDg
    title: "Sega Saturn Final Fantasy Port: MSX Graphics Mode Test"
    channel: "TrekkiesUnite"
image: /images/ports/final-fantasy-saturn.jpg
imageCredit:
  name: "TrekkiesUnite"
  url: "https://www.youtube.com/watch?v=SRu3j8TCPoY"
---

The game logic was converted from the NES disassembly to C. It runs on SBL and reads its data from the user's own NES ROM (US or Japanese). Music plays through a reimplementation of the original sound driver feeding an NES APU layer on the SCSP. It has save slots for internal RAM, cartridge or floppy, optional bug fixes, and optional MSX2 graphics and sound.
