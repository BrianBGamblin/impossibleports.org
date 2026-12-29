---
title: "Castle Crashers"
description: "The Xbox 360 XBLA game Castle Crashers recompiled to run on the original Xbox."
updated: 2026-10-22
game: "Castle Crashers (Xbox 360 XBLA, 2008)"
platform: "Xbox 360"
target: "xbox"
authors: ["GTTeancum"]
stage: released
status: "v0.9.0"
basedOn: "Static recompilation of the Xbox 360 executable (ReXGlue), nxdk"
ownFiles: true
image: /images/ports/castle-crashers-xbox.jpg
imageCredit:
  name: "GTTeancum"
  url: "https://github.com/GTTeancum/Castle-Crashers-X"
---

The Xbox 360 executable is statically recompiled with ReXGlue, and the Flash VM, renderer, audio and file access are replaced with native code built with nxdk. A Windows installer builds the game from your own Xbox LIVE package. All 58 levels and 4-player play run at about 30 fps on a stock 64 MB Xbox, with Live features removed.
