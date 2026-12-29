---
title: "In the Hunt"
description: "A fan port of Irem's 1993 arcade submarine shooter to Neo Geo, rewritten in C."
updated: 2026-12-20
game: "In the Hunt (Irem, 1993)"
platform: "Arcade"
target: "neogeo"
authors: ["nicoklem"]
stage: released
status: "v1.5"
basedOn: "Rewritten in C from the reverse engineered arcade program"
ownFiles: false
website: "https://kanjinan.github.io/en/games/in-the-hunt-neo-geo/"
youtube:
  - url: "https://www.youtube.com/watch?v=zUE_06CKXho"
    title: "In The Hunt on NEO GEO! Arcade port (Portage / MiSTer FPGA)"
    channel: "Nico Klem"
image: /images/ports/in-the-hunt-neogeo.jpg
imageCredit:
  name: "NicoKlem"
  url: "https://kanjinan.github.io/en/games/in-the-hunt-neo-geo/"
---

NicoKlem rewrote the game in C by reading the arcade's V33 code and tracing it frame by frame in MAME. All six stages, the bosses and both endings are in, for one or two players. By default every other ordinary enemy is left out for smoother play, an arcade mode keeps them all, and busy sections still slow down.
