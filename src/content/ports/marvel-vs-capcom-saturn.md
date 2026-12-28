---
title: "Marvel vs. Capcom"
description: "Capcom's CPS2 tag fighter, translated from the arcade code to run natively on the Saturn."
updated: 2026-12-28
game: "Marvel vs. Capcom: Clash of Super Heroes (Capcom, 1998)"
platform: "Arcade"
target: saturn
authors: ["lamb2k"]
stage: "upcoming"
status: "M10 test build, plays start to finish in Ymir; not yet tested on a real Saturn"
basedOn: "Arcade 68000 code translated to C (lamb2k's cps2saturn kit), checked against MAME"
ownFiles: true
source: "https://github.com/lamb2k/mvcsaturn"
website: "https://github.com/lamb2k/mvcsaturn/releases/tag/early-demos-1"
image: /images/ports/marvel-vs-capcom-saturn.jpg
imageCredit:
  name: "lamb2k"
  url: "https://github.com/lamb2k/mvcsaturn"
---

The arcade game's 68000 program is translated to C and compiled for the SH-2. Sprites go through VDP1, backgrounds through VDP2, sound through the SCSP, and the 4 MB cartridge holds graphics and code. A Windows tool in the repo builds the test disc from your own MvC ROM set. It adds a practice mode, a pause menu with move lists, and versus options.
