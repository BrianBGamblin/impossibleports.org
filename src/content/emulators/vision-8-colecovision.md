---
title: "Vision-8"
description: "A CHIP-8 emulator for the ColecoVision that fits in a 2 KB ROM."
updated: 1997-06-12
emulates: ["CHIP-8"]
target: "colecovision"
authors: ["Marcel de Kogel"]
stage: released
status: "1.0, final"
technique: "Z80 assembly engine"
basedOn: "The author's portable Vision-8, with a different engine"
website: "https://www.komkon.org/~dekogel/vision8.html"
---

The ColecoVision version uses its own engine written in Z80 assembly, because the portable C version did not suit the console's limits. The emulator takes one 2 KB ROM, and a supplied tool packs CHIP-8 programs into a second one. It needs an EPROM programmer and the user's own CHIP-8 programs.
