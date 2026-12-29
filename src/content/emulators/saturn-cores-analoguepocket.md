---
title: "Saturn Cores"
description: "Two independent ports of the MiSTer Sega Saturn core, cut down to fit the Analogue Pocket."
updated: 2026-12-26
emulates: ["Saturn"]
target: analoguepocket
authors:
  - defgenx
  - akoaysigod
  - id: sergiy-dvodnenko
    role: "Original MiSTer core"
stage: released
status: "Early versions: defgenx v0.1.12 and akoaysigod v0.1.6"
basedOn: "Saturn_MiSTer by Sergiy Dvodnenko (srg320) and contributors"
technique: "Parts of the Saturn hardware were rewritten or trimmed for area"
bios: required
source: "https://github.com/defgenx/openfpga-Saturn"
---

defgenx and akoaysigod each reduced the MiSTer Saturn core to fit the Pocket, which has 18,480 logic modules against 41,910 on MiSTer. The defgenx version boots discs from the SD card with CD audio and working VDP1 and VDP2 graphics. The akoaysigod version added multiplayer support in v0.1.6.
