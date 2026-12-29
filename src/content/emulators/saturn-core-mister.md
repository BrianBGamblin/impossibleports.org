---
title: "Saturn Core"
description: "A Sega Saturn core that nearly fills the MiSTer's FPGA."
updated: 2025-10-03
emulates: ["Saturn", "Arcade"]
plays: all
playsNot: [sonic-cd-saturn, tomb-raider-saturn]
target: mister
authors: [sergiy-dvodnenko]
stage: released
status: "Official MiSTer core"
technique: "FPGA recreation, with separate single and dual SDRAM builds"
bios: required
source: "https://github.com/MiSTer-devel/Saturn_MiSTer"
youtube:
  - url: https://www.youtube.com/watch?v=dIWMjT4Fb5Y
    title: "Saturn FPGA. Sega Rally Championship, Nights into Dreams, Guardian Heroes..."
    channel: "Sergiy Dvodnenko"
  - url: https://www.youtube.com/watch?v=vvcDNKyuSUE
    title: "Saturn FPGA WIP. Virtua Fighter, Duke Nukem 3D, Pandemonium!, Megaman X4..."
    channel: "Sergiy Dvodnenko"
  - url: https://www.youtube.com/watch?v=K9mevLAqnnU
    title: "MiSTer FPGA Sega Saturn Core Has Become a Replacement Saturn!"
    channel: "Video Game Esoterica"
image: /images/emulators/saturn-core-mister.jpg
imageCredit:
  name: "Sergiy Dvodnenko"
  url: "https://www.youtube.com/watch?v=dIWMjT4Fb5Y"
---

Sergiy Dvodnenko's core recreates the Sega Saturn in the FPGA, and the same repository builds a core for the related ST-V arcade board. The first playable build came out in May 2022 and it joined the main MiSTer branch in October 2023. It needs a 128 MB SDRAM module, and a second module is recommended for better compatibility.
