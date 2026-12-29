---
title: "Wolfenstein 3D"
description: "id's Wolfenstein 3D, rebuilt as a native raycaster in C for the stock Mega Drive."
updated: 2026-11-14
game: "Wolfenstein 3D (id Software, 1992)"
platform: "PC"
target: "megadrive"
authors: ["Haroldo Pinheiro (haroldo-ok)"]
stage: released
status: "v0.1.1, work in progress"
basedOn: "Native SGDK raycaster in C that loads converted id data files"
ownFiles: false
youtube:
  - url: https://www.youtube.com/watch?v=DexC5rdJH2E
    title: "Wolfenstein 3D for Sega Genesis / Mega Drive v0.1.1: reduce size of the full version to 5 Megabytes."
    channel: "Haroldo Pinheiro"
  - url: https://www.youtube.com/watch?v=KTdvLmuCNKw
    title: "Wolfenstein 3D for Sega Genesis v0.1.0: now with support for the full version."
    channel: "Haroldo Pinheiro"
image: /images/ports/wolfenstein-3d-megadrive.jpg
imageCredit:
  name: "Haroldo Pinheiro"
  url: "https://www.youtube.com/watch?v=DexC5rdJH2E"
---

The game is rewritten in C on SGDK for the 68000. The id data files are converted into the ROM at build time, so the ROM needs no extra hardware. It plays the shareware episode or the full six-episode game, and the full build fits in a ROM under 5 MB.
