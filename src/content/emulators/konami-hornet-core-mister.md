---
title: "Konami Hornet Core"
description: "Gradius IV's arcade board on MiSTer, including its 3dfx Voodoo graphics chip."
updated: 2026-12-12
emulates: ["Arcade"]
target: mister
authors: ["Paul Priest (PsikyoFan)"]
stage: released
status: "Beta"
basedOn: "MAME"
technique: "Hybrid: PowerPC 403GA, SHARC and a Voodoo 1 subset in the FPGA, with sound on the ARM through a separate sound server"
bios: none
source: "https://github.com/ppriest/Arcade-KonamiHornet_MiSTer"
image: /images/emulators/konami-hornet-core-mister.jpg
imageCredit:
  name: "Paul Priest"
  url: "https://github.com/ppriest/Arcade-KonamiHornet_MiSTer"
---

This core recreates the Konami Hornet arcade board for one game, Gradius IV. The PowerPC processor, SHARC geometry chip and the parts of the 3dfx Voodoo the game uses are in the FPGA, with sound emulated on the ARM side. The game is playable but does not hold full speed on many levels.
