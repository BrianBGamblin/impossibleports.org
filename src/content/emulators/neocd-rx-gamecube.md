---
title: "NeoCD-RX"
description: "Neo Geo CD emulator for GameCube and Wii that continues NEO-CD REDUX."
updated: 2023-04-03
emulates: ["Neo Geo CD"]
target: "gamecube"
authors:
  - niuus
  - id: softdev
    role: "NEO-CD REDUX"
  - id: infact
    role: "NeoGeo CD Redux"
  - id: wiimpathy
    role: "NeoCD-Wii"
  - id: jacobeian
    role: "NeoCD-Wii"
  - id: megalomaniac
    role: "NeoCD Redux Unofficial"
stage: released
status: "Released, no updates since April 2023"
technique: "Interpreter (Musashi 68000 core and MAME Z80 core)"
basedOn: "NEO-CD REDUX, itself based on NeoCD/SDL (Foster), NeoGeo CDZ (NJ) and NeoCD (Fabrice Martinez)"
bios: required
source: "https://github.com/niuus/NeoCDRX"
youtube:
  - url: https://www.youtube.com/watch?v=ZkSDrehXjJY
    title: "Neo CD On Gamecube"
    channel: "Jacky Chan"
image: /images/emulators/neocd-rx-gamecube.jpg
imageCredit:
  name: "Jacky Chan"
  url: "https://www.youtube.com/watch?v=ZkSDrehXjJY"
---

It interprets the Neo Geo CD's 68000 and Z80 processors and loads game files from SD, USB or DVD. Music tracks must be converted to MP3. It needs the user's own Neo Geo CDZ BIOS dump.

The README says loading is much faster than on the original console. No frame rate measurements were found. GitHub issues report that games are not found on GC Loader, CubeODE or SD Gecko.
