---
title: "Goomba Color / Jagoomba Color"
description: "Runs Game Boy and Game Boy Color games from a Game Boy Advance flash cart."
updated: 2022-06-08
emulates: ["Game Boy", "Game Boy Color"]
target: "gba"
authors: ["Fredrik Ahlström (FluBBa)", "Dan Weiss (Dwedit)", "Jaga (EvilJagaGenius)"]
stage: released
status: "Jagoomba Color v0.5"
technique: "ARM assembly interpreter; graphics mapped onto GBA tile hardware"
basedOn: "Goomba by FluBBa"
bios: none
source: "https://github.com/EvilJagaGenius/jagoombacolor"
website: "https://www.dwedit.org/gba/goombacolor.php"
image: /images/emulators/goomba-color-jagoomba-color-gba.jpg
imageCredit:
  name: "GameBrew"
  url: "https://www.gamebrew.org/wiki/Jagoomba_Color_GBA"
---

The GBA can play original Game Boy cartridges, but games stored on a GBA flash cart need an emulator. FluBBa's Goomba handled Game Boy games, Dwedit's Goomba Color added Game Boy Color support, and Jagoomba Color fixed titles such as Pokemon Crystal and Metal Gear Solid. It also works on the Game Boy Micro and Nintendo DS, which cannot run Game Boy cartridges.
