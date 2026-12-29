---
title: "Grand Theft Auto: Vice City"
description: "Vice City running from a GameCube mini-DVD, built from the reverse-engineered reVC engine."
updated: 2026-09-26
game: "Grand Theft Auto: Vice City"
platform: "PC"
target: "gamecube"
authors: ["Erasmo Bellumat (ebellumat)"]
stage: released
status: "Playable WIP (source only)"
basedOn: "reVC (mrxenginner/reVC) with a librw GX backend; techniques adapted from dca3"
ownFiles: true
source: "https://github.com/origami-ltd/gamecube-reVC"
youtube:
  - url: https://www.youtube.com/watch?v=KD_UBkGs0pQ
    title: "GTA Vice City no GameCube?! Conhecendo o projeto com o desenvolvedor 👀🔥"
    channel: "Bitsman"
  - url: https://www.youtube.com/watch?v=BEKcC1BhU3o
    title: "[Gamecube] GTA Vice City Gamecube !"
    channel: "Tralala"
image: /images/ports/grand-theft-auto-vice-city-gamecube.jpg
imageCredit:
  name: "Bitsman"
  url: "https://www.youtube.com/watch?v=KD_UBkGs0pQ"
---

A native GX backend for librw, textures paged in from ARAM and a custom disc streaming layer fit the game into the GameCube's memory. It boots from a mini-DVD ISO into free roam at about 30 fps. Missions past the opening and memory card saves are untested. You build the ISO from your own PC copy of the game.
