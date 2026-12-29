---
title: "Road Blaster"
description: "Data East's laserdisc arcade game running on a Super Nintendo with MSU-1 video streaming."
updated: 2012-08-31
game: "Road Blaster (Data East, 1985)"
platform: "Arcade"
target: "snes"
authors: ["d4s (Matthias Nagler)"]
stage: released
status: "v1.2"
basedOn: "Original 65816 engine; video taken from the iPhone release"
ownFiles: false
source: "https://github.com/snesdev0815/SNES-SuperRoadBlaster"
youtube:
  - url: https://www.youtube.com/watch?v=BvIXUOr4yxU
    title: "Super Road Blaster (SNES) Playthrough - NintendoComplete"
    channel: "NintendoComplete"
  - url: https://www.youtube.com/watch?v=1SLifXglq-8
    title: "Super Road Blaster v1.1 (Snes Homebrew) Gameplay"
    channel: "CuppaKofe"
image: /images/ports/road-blaster-snes.jpg
imageCredit:
  name: "NintendoComplete"
  url: "https://www.youtube.com/watch?v=BvIXUOr4yxU"
---

A 65816 assembly engine plays the game's full-motion video and audio from MSU-1 storage and handles the timed inputs. It needs an MSU-1 setup such as an sd2snes/FXPAK flash cart or a compatible emulator. The open-source code builds only the ROM; the MSU video and PCM files come from the separate full release.
