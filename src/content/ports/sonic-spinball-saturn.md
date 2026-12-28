---
title: "Sonic Spinball"
description: "Sega's pinball platformer, rebuilt from a C decompilation to run natively on the Saturn."
updated: 2026-11-29
game: "Sonic the Hedgehog Spinball (Sega Technical Institute, 1993)"
platform: "Mega Drive / Genesis"
target: saturn
authors: ["jnmartin84"]
stage: "released"
status: "Source release; build it yourself with Yaul and your own ROM"
basedOn: "The author's matching C decompilation of the Mega Drive ROM (336 routines), translated for the SH-2"
ownFiles: true
source: "https://github.com/jnmartin84/spinball-research"
website: "https://github.com/jnmartin84/spinball-research/blob/main/port/saturn/README.md"
youtube:
  - url: https://www.youtube.com/watch?v=CfMl_Ziay-M
    title: "RELEASED - Sonic Spinball - Genesis C code and Saturn port 2026/11/29"
    channel: "jnmartin84"
image: /images/ports/sonic-spinball-saturn.jpg
imageCredit:
  name: "jnmartin84"
  url: "https://www.youtube.com/watch?v=CfMl_Ziay-M"
---

The decompiled Genesis C is translated for the SH-2 and built with Yaul, and none of its 68000 or Z80 code runs. VDP2 draws the tile planes and VDP1 the sprites. The GEMS sound driver is rewritten in C on the SCSP's own FM. It needs your own US ROM and a 1 MB or 4 MB RAM cartridge.
