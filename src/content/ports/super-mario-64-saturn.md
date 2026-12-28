---
title: "Super Mario 64"
description: "Experimental port of the Super Mario 64 decompilation to the Saturn."
updated: 2026-12-07
game: "Super Mario 64 (Nintendo, 1996)"
platform: "Nintendo 64"
target: saturn
authors: ["Berius129"]
stage: "released"
status: "v0.1.0 (2026-12-07). Castle Grounds, the castle, Bob-omb Battlefield and Whomp's Fortress (all acts) are playable in Mednafen with the 4 MB cart, at about 24 to 30 fps. Not tested on real hardware."
basedOn: "n64decomp/sm64; libyaul"
ownFiles: true
source: "https://github.com/Berius129/sm64-saturn"
website: "https://github.com/Berius129/sm64-saturn/releases/tag/v0.1.0"
---

The n64decomp game logic runs unchanged on the master SH-2. The slave SH-2 turns the display lists into VDP1 polygons, using fixed-point matrices and native static meshes. Music and sound are rendered from your own ROM by the game's audio engine. It needs the 4 MB RAM cartridge.
