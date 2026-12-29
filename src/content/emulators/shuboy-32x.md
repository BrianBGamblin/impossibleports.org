---
title: "Shuboy"
description: "A Game Boy emulator for the 32X written entirely in SH-2 assembly."
updated: 2009-02-24
emulates: ["Game Boy"]
target: "32x"
authors: ["mic"]
stage: released
status: "Source only, no longer developed"
technique: "Interpreter in SH-2 assembly, split across both SH-2s"
basedOn: "The author's own unreleased Windows emulator, rewritten"
bios: none
website: "https://web.archive.org/web/20170422085950/http://jiggawatt.org/badc0de/shuboy.htm"
image: /images/emulators/shuboy-32x.jpg
imageCredit:
  name: "mic"
  url: "https://web.archive.org/web/20170422085950/http://jiggawatt.org/badc0de/shuboy.htm"
---

The master SH-2 emulates the Game Boy CPU and the slave SH-2 emulates its graphics, with the two synchronised every few scanlines. Half of each SH-2's cache is used as directly addressed fast memory. The user builds it from source with their own Game Boy ROM included.

The author writes that the speed 'barely reaches playable levels'.
