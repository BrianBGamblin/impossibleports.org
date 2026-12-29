---
title: "Plants vs. Zombies"
description: "Wii port of the Plants vs. Zombies GOTY decompilation using OpenGX."
updated: 2026-11-20
game: "Plants vs. Zombies GOTY Edition"
platform: "PC"
target: "wii"
authors:
  - optijuegos
  - id: headshot2017
    role: "Base fork"
  - id: patoke
    role: "Decompilation"
stage: released
status: "Source release, playable"
basedOn: "re-plants-vs-zombies decompilation (Patoke) via headshot2017's fork"
ownFiles: true
source: "https://github.com/OptiJuegos/pvz-ps2-wii"
youtube:
  - url: https://www.youtube.com/watch?v=8HaaxHgLCXQ
    title: "Plants vs Zombies running on Wii Real hardware"
    channel: "EGV"
  - url: https://www.youtube.com/watch?v=3r6LsN3YFXc
    title: "Plants vs. Zombies (Wii Port by OptiJuegos) - #2"
    channel: "TheGamingMasochist"
image: /images/ports/plants-vs-zombies-wii.jpg
imageCredit:
  name: "EGV"
  url: "https://www.youtube.com/watch?v=8HaaxHgLCXQ"
---

Ports Patoke's decompilation of Plants vs. Zombies GOTY, through headshot2017's SDL/OpenGL fork, to the Wii, using OpenGX to translate OpenGL calls to GX. It unloads and reloads assets to fit in memory, which can cause brief stutters. You build it from source and supply main.pak and the properties folder from your own copy.
