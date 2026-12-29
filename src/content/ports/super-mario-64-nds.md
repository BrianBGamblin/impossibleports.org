---
title: "Super Mario 64"
description: "The original N64 Super Mario 64 running on the original Nintendo DS, with local co-op."
updated: 2026-06-14
game: "Super Mario 64"
platform: "Nintendo 64"
target: "nds"
authors: [brendan-tobias-friedly, hydr8gon]
stage: released
status: "Released, build from source"
basedOn: "sm64 decompilation via Hydr8gon's DSi port"
ownFiles: true
source: "https://github.com/TobiasFriedly/sm64-nds"
youtube:
  - url: https://www.youtube.com/watch?v=3YzGcmDpstw
    title: "I'm Releasing the ORIGINAL Mario 64 on the NDS!"
    channel: "Game of Tobi"
  - url: https://www.youtube.com/watch?v=k1qQSgDAo0I
    title: "I made the ORIGINAL Mario 64 run on original DS"
    channel: "Game of Tobi"
image: /images/ports/super-mario-64-nds.jpg
imageCredit:
  name: "Game of Tobi"
  url: "https://www.youtube.com/watch?v=3YzGcmDpstw"
---

This builds on Hydr8gon's DSi port of the Super Mario 64 decompilation, which has renderer and audio code written for the DS hardware. It streams assets through NitroFS to fit the original DS's 4 MB of RAM and adds two-console local multiplayer. You build it from your own ROM with Docker and run it from a flashcart that supports NitroFS. Original DS models, the DSi, or melonDS all work.
