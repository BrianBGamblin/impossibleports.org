---
title: "WiiStation"
description: "A PlayStation emulator for Wii that adds the Lightrec recompiler to the WiiSXRX code base."
updated: 2024-03-20
emulates: ["PlayStation"]
target: "wii"
authors:
  - xjsxjs197
  - id: niuus
    role: "WiiSXRX"
  - id: paul-cercueil
    role: "Lightrec recompiler"
stage: released
status: "Released, v3.2; repo still active"
technique: "Dynamic recompilation (Lightrec, with an older PowerPC dynarec as an option)"
basedOn: "WiiSXRX by NiuuS (PCSX-Reloaded), with code from PCSX-ReARMed"
bios: optional
source: "https://github.com/xjsxjs197/WiiSXRX_2022"
website: "https://www.gamebrew.org/wiki/WiiStation"
image: /images/emulators/wiistation-wii.jpg
imageCredit:
  name: "GameBrew"
  url: "https://www.gamebrew.org/wiki/WiiStation"
---

WiiStation, formerly WiiSXRX_2022, brings newer CD-ROM, timing, sound and graphics code from PCSX-ReARMed to WiiSXRX and uses the Lightrec dynamic recompiler. It supports CHD images, 240p output, multitap, USB HID pads and light gun games using the Wii Remote.

The v2.0 release notes say many games can now run at full speed; no per-game measurements are given.
