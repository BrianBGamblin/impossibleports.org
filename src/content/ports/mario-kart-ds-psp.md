---
title: "Mario Kart DS"
description: "Native PSP port of Mario Kart DS, built in the browser from your own cartridge dump."
updated: 2026-12-25
game: "Mario Kart DS"
platform: "Nintendo DS"
target: "psp"
authors: ["Memetrix"]
stage: released
status: "v0.3"
basedOn: "Static recompilation of the user's own dump (custom recompiler and PSP runtime)"
ownFiles: true
source: "https://github.com/Memetrix/portablekart"
website: "https://memetrix.github.io/portablekart/"
---

The game's program is recompiled to C from your own USA cartridge dump and linked with a PSP layer that replaces the DS hardware. The builder web page does this locally and can write the EBOOT straight to a PSP. All modes, music, saves and the 16:9 HUD work, along with up to 8-player online or ad hoc races. It runs on PSPs with custom firmware or PPSSPP and was tested mainly on a PSP Go.
