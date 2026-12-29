---
title: "nullDC-PSP"
description: "Experimental Dreamcast emulator for the PSP, started in 2008 and restored in 2021."
updated: 2021-08-19
emulates: ["Dreamcast"]
target: "psp"
authors: ["drk||Raziel (skmp)", "xiro", "hlide"]
stage: released
status: "Experimental, inactive since 2021"
technique: "SH-4 dynarec, with an optional interpreter"
basedOn: "nullDC (nullDCe branch)"
bios: required
source: "https://github.com/PSP-Archive/nulldce-psp"
website: "https://psp-archive.github.io/nulldce-psp/"
youtube:
  - url: https://www.youtube.com/watch?v=DVeDWoP5U1s
    title: "nullDC on PSP"
    channel: "ExPsy"
image: /images/emulators/nulldc-psp.jpg
imageCredit:
  name: "nullDC-PSP compatibility report #83"
  url: "https://github.com/PSP-Archive/nulldce-psp/issues/83"
---

skmp wrote it in 2008; xiro and hlide got the source building again and improved it in 2021. It needs a 64 MB PSP (PSP-2000 or later), Dreamcast BIOS and flash files supplied by the user, and games in GDI format. There is no sound, and many games do not run.

User reports in the project's 2021 compatibility list include 6-7 fps in Virtua Fighter 3, 9-11 in Crazy Taxi, 10-11 in Super Magnetic Neo and 15-35 in ChuChu Rocket. Most reports do not say whether they used a real PSP or PPSSPP, and the readme warns that the on-screen counter does not always match the actual frame rate.
