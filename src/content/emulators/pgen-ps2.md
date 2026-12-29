---
title: "PGEN"
description: "Mega Drive / Genesis emulator for the PlayStation 2, first released in 2002."
updated: 2007-03-18
emulates: ["Mega Drive / Genesis"]
target: "ps2"
authors:
  - nick-van-veen
  - id: james-ponder
    role: "Original Generator emulator"
  - id: akuhak
    role: "Later readaptation"
stage: released
status: "Released, no longer developed"
basedOn: "Generator by James Ponder"
bios: none
source: "https://github.com/ps2homebrew/pgen"
---

PGEN began as a port of James Ponder's Generator, and most of its PS2-specific code was rewritten for v1.1 in 2003. It loads games from CD, USB, hard disk or memory card and supports save states and the multitap for four players. It needs a PS2 that can run homebrew.

The readme calls the speed "practically perfect with stereo sound", but its to-do list still includes rewriting the renderer "to get 100% speed in ALL games". No measured frame rates were found.
