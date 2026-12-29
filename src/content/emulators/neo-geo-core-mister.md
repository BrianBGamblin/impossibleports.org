---
title: "Neo Geo Core"
description: "The Neo Geo for MiSTer: arcade board, home console and CD system."
updated: 2026-06-03
emulates: ["Neo Geo", "Neo Geo CD"]
plays: all
target: mister
authors: [furrtek, sorgelig]
stage: released
status: "Official MiSTer core"
technique: "FPGA recreation"
bios: required
source: "https://github.com/MiSTer-devel/NeoGeo_MiSTer"
youtube:
  - url: https://www.youtube.com/watch?v=LZOj3maMHVc
    title: "MiSTer NeoGeo core 2019-01-25"
    channel: "furrtek"
  - url: https://www.youtube.com/watch?v=eH9jFUFl5o4
    title: "MiSTer FPGA - Hypernoid  / Neo Geo"
    channel: "MiSTer Walrus FPGA"
image: /images/emulators/neo-geo-core-mister.jpg
imageCredit:
  name: "MiSTer Walrus FPGA"
  url: "https://www.youtube.com/watch?v=eH9jFUFl5o4"
---

Furrtek's core covers the MVS, AES and CD systems. Neo Geo games are large, so the biggest ones need more memory than the smallest SDRAM module has.
