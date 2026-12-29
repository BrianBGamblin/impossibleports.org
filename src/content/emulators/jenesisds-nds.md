---
title: "jEnesisDS"
description: "A 2007-2008 Mega Drive emulator for the DS with working sound."
updated: 2008-07-13
emulates: ["Mega Drive / Genesis"]
target: "nds"
authors: ["Lordus (Stephan Dittrich)"]
stage: released
status: "Finished, last version 0.7.4"
technique: "Interpreter with an assembly CPU core; optional DS hardware renderer"
basedOn: "jEnesis, the author's own Java emulator"
bios: none
website: "https://web.archive.org/web/20100430021440/http://www.workingdesign.de/projects/jenesisds.php"
image: /images/emulators/jenesisds-nds.jpg
imageCredit:
  name: "GameBrew"
  url: "https://www.gamebrew.org/wiki/JEnesisDS"
---

jEnesisDS began as a C port of the author's Java emulator and was then largely rewritten around an assembly CPU core. It offers software and hardware renderers, and from 0.7.4 it plays each FM, PSG and DAC channel on its own DS sound channel. It needs a DLDI-compatible flashcart and per-game settings, and GameBrew says games of 3 MB and larger do not work.

The author wrote in 2007 that playable frame rates were not quite possible with a C core, and that he was satisfied with the speed of his assembly one. The GBAtemp compatibility list reports many games playable, some only after changing settings to avoid slowdown.
