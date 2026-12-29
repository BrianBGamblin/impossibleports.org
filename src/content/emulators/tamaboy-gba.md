---
title: "tamaboy"
description: "Runs the original 1996 Tamagotchi on a Game Boy Advance."
updated: 2022-01-18
emulates: ["Tamagotchi"]
target: "gba"
authors: ["Jeffrey Aylesworth"]
stage: released
status: "Release candidate 2"
basedOn: "TamaLIB by jcrona"
bios: none
---

tamaboy uses the TamaLIB emulation library to run the first Tamagotchi's program on the GBA, with the LCD icons shown as an overlay. The Tamagotchi ROM is compiled into the program, so building it requires your own dump. Progress is lost when the console is switched off.
