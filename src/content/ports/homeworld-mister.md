---
title: "Homeworld"
description: "Relic's 1999 3D strategy game running natively on MiSTer with graphics drawn by the Pinedra GPU core."
updated: 2026-12-24
game: "Homeworld"
platform: "PC"
target: mister
authors:
  - pinedra-collection
  - id: gardens-of-kadesh
    role: "Engine"
stage: released
status: "Released in Pinedra Collection, version 0.1.2"
basedOn: "Gardens of Kadesh, the HomeworldSDL fork of Relic's released source"
ownFiles: true
source: "https://github.com/pinedra-collection/collection/tree/main/ports/homeworld"
website: "https://gitlab.com/gardens-of-kadesh/gardens-of-kadesh"
---

The port builds the Gardens of Kadesh engine for the MiSTer's ARM and draws through the Pinedra GPU core. The project measured 60 fps at 640x480 with up to 67 ships and the ARM at 1000 MHz, with lower rates in larger battles. It supports gamepads and widescreen resolutions.
