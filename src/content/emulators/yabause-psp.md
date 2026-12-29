---
title: "Yabause"
description: "An experimental 2009 port of the Yabause Saturn emulator to the PSP."
updated: 2009-08-09
emulates: ["Saturn"]
target: "psp"
authors:
  - id: andrew-church
    role: "PSP port"
  - yabause-team
stage: released
status: "Experimental, discontinued"
technique: "Dynamic recompilation of SH-2 code, PSP hardware renderer, Media Engine support"
basedOn: "Yabause"
bios: required
source: "https://github.com/PSP-Archive/Yabause-PSP"
website: "https://yabause.org/2009/08/09/0-9-10-for-psp"
image: /images/emulators/yabause-psp.jpg
imageCredit:
  name: "GameBrew"
  url: "https://www.gamebrew.org/wiki/Yabause_PSP"
---

The port translates Saturn SH-2 code to native PSP code at run time, draws through a PSP-specific hardware renderer with a software fallback, and includes a module for the Media Engine, the PSP's second CPU. The 0.9.10 binary needs a PSP-2000 or later; the documentation in the later source tree says that version also works on the PSP-1000. It needs a Saturn BIOS image and a disc image supplied by the user.

No measured game speed found. The port's README says the hardware renderer can reach 60 fps on simple 2D graphics if the game program itself can be emulated quickly enough, and that some things may not work well or at all. A commenter on the 2009 release post called it "still too slow".
