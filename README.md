# Cleanor Image Optimizer — Figma plugin

**Compress and convert the images in your Figma selection to WebP, JPEG or PNG — without leaving Figma.** Select layers, pick a format and quality, and download optimized assets. Everything runs locally in the plugin; nothing is uploaded.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Figma plugin](https://img.shields.io/badge/Figma-plugin-a259ff.svg)](https://www.figma.com/community)
[![Try on the web](https://img.shields.io/badge/or%20online-cleanor.app%2Ftools-0a7cff.svg)](https://cleanor.app/tools)

> 🔒 A design-handoff companion to the free tools at **[cleanor.app/tools](https://cleanor.app/tools)**. Optimize exports right where you design.

## Features

- **Optimize the selection** — select any frames, components or images; the plugin exports each and compresses it.
- **WebP / JPEG / PNG** with a quality slider (WebP is typically 25–35% smaller than PNG/JPEG at the same look).
- **See the savings** — per-layer and total before → after sizes.
- **Download** individual assets or all at once.
- **100% local** — uses the browser Canvas encoder inside the plugin UI. `networkAccess: none`; no uploads, no account, no tracking.

## Install (development / review)

Figma plugins are loaded from the desktop app:

1. In the **Figma desktop app**: menu → **Plugins → Development → New plugin…**
2. Choose **"Link existing plugin"** and select this repo's `manifest.json` (or create a new plugin, then replace its files with these).
3. Run it from **Plugins → Development → Cleanor Image Optimizer**.
4. Select some layers and go.

## How it works

The sandbox (`code.js`) reads `figma.currentPage.selection`, exports each node with `exportAsync({ format: 'PNG' })`, and posts the raw bytes to the UI iframe. The UI (`ui.html`) decodes each with `createImageBitmap()`, re-encodes via `canvas.toBlob(type, quality)`, shows the savings, and offers downloads. The plugin declares no network access — images never leave your machine.

## Roadmap

- AVIF output (bundled WASM codec, as in the [Cleanor Chrome extension](https://github.com/cleanor-app/cleanor-image-extension)).
- Replace-in-place: swap a layer's image fill with the optimized version to shrink the file.
- Export-scale control (1x/2x/3x).

## License

[MIT](LICENSE) © Cleanor Labs. More at [cleanor.app/tools](https://cleanor.app/tools) and open datasets at [cleanor.app/research](https://cleanor.app/research).
