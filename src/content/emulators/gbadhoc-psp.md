---
title: "GBAdhoc"
description: "GBA emulator for the PSP that renders on the second CPU and supports wireless link play."
updated: 2026-12-13
emulates: ["Game Boy Advance", "Game Boy", "Game Boy Color"]
target: "psp"
authors: ["ShoshinFauteux", "David Guillen Fandos (davidgfnet)", "gpSP contributors"]
stage: released
status: "Released, active"
technique: "MIPS dynarec, with the GBA renderer running on the PSP's Media Engine"
basedOn: "gpSP (GBA) and TGB Dual (Game Boy)"
bios: optional
source: "https://github.com/ShoshinFauteux/GBAdhoc"
website: "https://github.com/ShoshinFauteux/GBAdhoc/releases/latest"
image: /images/emulators/gbadhoc-psp.jpg
imageCredit:
  name: "ShoshinFauteux"
  url: "https://github.com/ShoshinFauteux/GBAdhoc"
---

The main CPU emulates one frame while the Media Engine draws the previous one. It emulates the GBA Link Cable and Wireless Adapter between two PSPs over ad-hoc Wi-Fi, with online play in beta. It needs custom firmware and runs on the PSP-1000, 2000, 3000 and Go; an open-source replacement GBA BIOS is built in.

The author's averages on real hardware for version 5.0.0, one saved scene per game: 59.6 to 59.9 fps for several games including Pokemon Emerald and Advance Wars 2, 57.6 to 58.1 for Hot Wheels: Stunt Track Challenge and about 55 for Top Gear Rally. A real GBA runs at about 59.7 fps.
