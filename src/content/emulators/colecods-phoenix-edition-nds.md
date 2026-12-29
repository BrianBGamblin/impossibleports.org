---
title: "ColecoDS Phoenix Edition"
description: "A ColecoVision emulator for the DS that also covers a dozen related 8-bit machines."
updated: 2026-12-11
emulates: ["ColecoVision", "Coleco ADAM", "MSX", "SG-1000", "SC-3000", "Sord M5", "Memotech MTX", "Spectravideo SVI", "CreatiVision", "Tatung Einstein", "Casio PV-1000", "Casio PV-2000", "Hanimex Pencil II"]
target: "nds"
authors: ["Alekmaul", "Dave Bernazzani (wavemotion-dave)"]
stage: released
status: "Released, active, v11.2"
technique: "Interpreter; Screen 1 and Screen 2 drawing in ARM9 assembly since v11.2"
basedOn: "ColecoDS by Alekmaul, itself based on ColEm by Marat Fayzullin"
bios: required
---

The Phoenix Edition extends Alekmaul's ColecoDS to other systems built from similar chips, including MSX1, SG-1000 and Coleco ADAM. ColecoVision games need a user-supplied BIOS, as do several of the other machines; MSX can use the open-source C-BIOS. It runs on DS, DS Lite and DSi.

The author says a DSi should run everything at full frame rate with no frameskip, while the DS and DS Lite need light frameskip only on the more complex bank-switched games.
