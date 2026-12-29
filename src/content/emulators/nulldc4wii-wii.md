---
title: "nullDC4Wii"
description: "A Dreamcast emulator for the Wii, revived in 2026 from old nullDC code."
updated: 2026-12-20
emulates: ["Dreamcast"]
target: "wii"
authors:
  - benoit-adam
  - id: skmp
    role: "Original nullDC and nullDCe"
  - nulldc-contributors
stage: released
status: "Alpha 0.807, active"
technique: "dynarec (SH-4 to PowerPC), fastmem, GX rendering"
basedOn: "nullDCe by skmp"
bios: required
source: "https://github.com/BenoitAdam/nullDC4Wii"
website: "https://benoitadam.github.io/nullDC4Wii/"
youtube:
  - url: https://www.youtube.com/watch?v=NYOS3xpikvo
    title: "Dreamcast Emulator for Wii (NullDC4Wii - alpha0.78)"
    channel: "Xale00"
  - url: https://www.youtube.com/watch?v=dhk0KgLAIM4
    title: "Magforce Racing (Killer Loop) on Wii !! NullDC4Wii alpha 0.803"
    channel: "Xale00"
  - url: https://www.youtube.com/watch?v=A-WoWYap1vM
    title: "Dreamcast Emulation on the Wii Is Getting A LOT Better!"
    channel: "Below Average Gaming"
image: /images/emulators/nulldc4wii-wii.jpg
imageCredit:
  name: "Xale00"
  url: "https://www.youtube.com/watch?v=NYOS3xpikvo"
---

It translates the Dreamcast's SH-4 code to PowerPC with a dynamic recompiler and draws through the Wii's GX graphics hardware. Many games need per-game presets, which can be loaded automatically or changed in game. You must supply the Dreamcast BIOS and flash files and your own GDI or CDI images on SD or USB.

The author's readme says some 2D and some 3D games reach 100% speed, but 'we are mostly around 60 or 80% of speed'.
