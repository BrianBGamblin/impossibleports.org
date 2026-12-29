---
title: "DSx86"
description: "A PC emulator that runs DOS games on the Nintendo DS and DSi."
updated: 2012-07-01
emulates: ["DOS PC"]
target: "nds"
authors: ["Patrick Aalto"]
stage: released
status: "0.43 beta, development ended"
basedOn: "Own code; the AdLib emulation is loosely based on DOSBox's fmopl.c, rewritten in assembly"
bios: none
website: "https://dsx86.patrickaalto.com/"
youtube:
  - url: https://www.youtube.com/watch?v=GCq5-qF6r_w
    title: "master of Orion dsx86"
    channel: "Roger Carillion"
image: /images/emulators/dsx86-nds.jpg
imageCredit:
  name: "GameBrew"
  url: "https://www.gamebrew.org/wiki/DSx86"
---

DSx86 emulates an 80286 PC with CGA, EGA, MCGA and VGA graphics, SoundBlaster and AdLib sound, a keyboard and a mouse. It needs the freeware 4DOS command shell and the user's own DOS programs. A separate version, DS2x86, emulates an 80386 using the processor in the SuperCard DSTwo cartridge.

The author states that it runs like an 80286 at around 10 MHz in DS mode or 20 MHz in DSi mode, and that DS2x86 on the DSTwo runs like a 40 MHz 80386.
