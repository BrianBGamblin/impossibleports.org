---
title: "Alien vs. Predator"
description: "Capcom's 1994 CPS2 brawler, running natively on the Saturn."
updated: 2026-11-23
game: "Alien vs. Predator (Capcom, 1994, arcade)"
platform: "Arcade"
target: saturn
authors: ["lamb2k (Steven Lamb)"]
stage: "released"
status: "Beta (v0.1.3)"
basedOn: "The arcade's 68000 code translated to C and checked against MAME, using lamb2k's CPS2-to-Saturn porting kit"
ownFiles: false
youtube:
  - url: https://www.youtube.com/watch?v=XiuJPDqkJPA
    title: "Alien vs. Predator - Saturn Gameplay - Full Game - So This WAS Possible!"
    channel: "Robo Space Kitty"
  - url: https://www.youtube.com/watch?v=IPVP32d61PY
    title: "Alien vs. Predator Longplay Arcade (Sega Saturn) CPS2 Native Port Saroo Predator  4K"
    channel: "By Urien84 Longplays"
  - url: https://www.youtube.com/watch?v=u9DeXVYuy0Q
    title: "ALIEN VS PREDATOR | O CL\u00c1SSICO DOS ARCADES CHEGOU AO SATURN"
    channel: "SEGA SATURN MANIA BR"
image: /images/ports/alien-vs-predator-saturn.jpg
imageCredit:
  name: "lamb2k"
  url: "https://github.com/lamb2k"
---

The arcade game's 68000 logic was translated to C and checked function by function against MAME. Sprites go through VDP1, backgrounds through VDP2 and sound through the SCSP, with music as CD audio. It needs the 4 MB RAM cart, which holds graphics. The whole game plays for one or two players, but crowded fights slow down on a real Saturn.
