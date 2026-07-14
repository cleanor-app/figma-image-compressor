# Figma Image Compressor: compress and convert images inside Figma

**Compress and convert images in your Figma selection to WebP, JPEG or PNG. Everything runs locally inside the plugin: no uploads, no account, no tracking.**

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Figma plugin](https://img.shields.io/badge/Figma-plugin-a259ff.svg)](https://www.figma.com/community/plugin/1655873835526075014)
[![Try on the web](https://img.shields.io/badge/or%20online-cleanor.app%2Ftools-0a7cff.svg)](https://cleanor.app/tools)

**Cleanor Image Optimizer** is an open source Figma plugin for designers who need production-ready image assets. Select any frames, components or images, pick a format and a quality level, and download smaller files. The plugin exports your selection, re-encodes it with the browser's own image encoder inside the plugin iframe, and shows you exactly how many bytes each layer saved.

It is the Figma companion to the free browser tools at [cleanor.app/tools](https://cleanor.app/tools) and the plugin page at [cleanor.app/figma](https://cleanor.app/figma).

## Install

**From the Figma Community:** open the plugin page and press Install.

- Figma Community: https://www.figma.com/community/plugin/1655873835526075014 (plugin id `1655873835526075014`, as declared in [`manifest.json`](manifest.json))

**Run it from source (development):** Figma loads local plugins from the desktop app.

1. Clone this repo: `git clone https://github.com/cleanor-app/figma-image-compressor.git`
2. In the **Figma desktop app**, open any design file and go to **Plugins → Development → Import plugin from manifest…**
3. Select this repo's `manifest.json`.
4. Run it from **Plugins → Development → Cleanor Image Optimizer**.

There is no build step. The plugin is plain `code.js` (sandbox) plus `ui.html` (UI iframe), so an edit to either file is live on the next run.

## Quick start

1. Select one or more layers on the canvas. Frames, components, groups and image fills all work.
2. The plugin reads the selection as soon as it opens, and re-reads it every time you select something else.
3. Choose **Convert to**: WebP, JPEG or PNG.
4. Drag the **Quality** slider (40 to 100, default 80). It applies to WebP and JPEG; the control is hidden for PNG, which is lossless.
5. Read the savings, then press **Save** on a single row or **Download all**.

## Compress images in Figma without leaving the canvas

The plugin exports every selected node to PNG bytes inside Figma, then re-encodes those bytes in the plugin's UI iframe with `createImageBitmap()` and `canvas.toBlob(type, quality)`. You never open a second app, upload to a compression website, or round-trip through your Downloads folder.

The selection is re-scanned automatically on `selectionchange`, so you can click through layers and watch the numbers update. A **Rescan** button forces a re-read if you changed the artwork itself.

## Convert Figma exports to WebP, JPEG or PNG

Figma's own export dialog does not offer WebP. This plugin does:

- **WebP**, the smallest of the three at a comparable quality setting, with transparency preserved.
- **JPEG**, for photographic content. Transparent pixels are flattened onto a **white** background before encoding, because JPEG has no alpha channel.
- **PNG**, lossless. The quality slider is hidden for PNG because it does not apply.

Output files are named after the layer: a layer called `hero` becomes `hero.webp`, `hero.jpg` or `hero.png`.

## See how much each layer saves

Every row shows the exported size, the optimized size, and the change as a percentage. A saving is green with a minus sign; a file that got *bigger* is red with a plus sign, which does happen when you re-encode an already-compressed asset as lossless PNG. The header line totals the whole selection, for example `6 images · 71% saved (2.10 MB → 620 KB)`.

## Batch optimize a whole selection

Select many layers at once and the plugin optimizes all of them with the same format and quality. **Download all** then saves each result in turn. It triggers one browser download per file (there is no zip archive), so your browser may ask for permission to download multiple files.

## Private by design: no network access

The manifest declares `"networkAccess": { "allowedDomains": ["none"] }`. The plugin cannot make an HTTP request even if it wanted to: all compression happens in the plugin's own iframe using the Canvas API that ships with the browser. Your images never leave your machine, and Figma enforces this, not just our word.

## Does it modify my Figma file?

No. `code.js` only *reads* `figma.currentPage.selection` and calls `exportAsync()`. It never writes a node, a fill or a style, so running it cannot damage your document.

## Known limits

Stated plainly, because they matter when you pick a tool:

- **Exports at 1x only.** The constraint is hardcoded to `{ type: 'SCALE', value: 1 }`, so there is no 2x/3x control yet.
- **No AVIF output.** WebP, JPEG and PNG only.
- **No replace-in-place.** The plugin cannot yet swap a layer's image fill with the optimized version, so it does not shrink the `.fig` file on its own. See [docs/figma-file-too-large.md](docs/figma-file-too-large.md) for the manual workflow.
- **No zip.** "Download all" saves the files one by one.
- **Figma design files only.** `editorType` is `["figma"]`, so it does not run in FigJam.

## Docs

| Guide | What it answers |
| --- | --- |
| [How do you compress images in Figma?](docs/compress-images-in-figma.md) | The full compression workflow, format choice, and what the quality slider actually changes. |
| [Why is my Figma file too large?](docs/figma-file-too-large.md) | What makes a `.fig` heavy, how to find the heavy layers, and how to replace a fill with a compressed version. |
| [How do you export WebP from Figma?](docs/export-webp-from-figma.md) | Figma has no native WebP export. Here is how to get one, with transparency intact. |

## FAQ

### Does this Figma plugin upload my images to a server?

No. The plugin declares `networkAccess.allowedDomains: ["none"]` in its manifest, which means Figma blocks it from making any network request at all. Compression runs in the plugin's UI iframe with the browser's Canvas encoder. There is no account, no API key and no telemetry.

### Can Figma export WebP natively?

Figma's export dialog does not include WebP, so you need a plugin or a converter. This plugin adds WebP by re-encoding the PNG that Figma exports, entirely on your machine. Transparency survives the conversion. If you would rather not install anything, the same conversion runs in a browser tab at [cleanor.app/tools](https://cleanor.app/tools).

### Will the plugin change or break my Figma file?

No. It only reads the current selection and exports copies of those nodes; it never writes back to the document. Compressed images are handed to you as downloads, and it is up to you whether to place them back in the file.

### What quality setting should I use?

The default is 80, which is a good starting point for WebP and JPEG on UI screenshots and photography. The slider runs from 40 to 100; below about 60 you will usually start seeing artifacts on gradients and flat brand colors. PNG ignores the slider entirely, because PNG compression is lossless.

### Why did my PNG get bigger instead of smaller?

Because re-encoding an already-optimized image as lossless PNG can add bytes rather than remove them. The plugin is honest about this and shows the increase in red with a plus sign. If a layer grows, switch the format to WebP, which almost always wins on the same artwork.

### At what resolution does it export?

At 1x. The export constraint is fixed to `{ type: 'SCALE', value: 1 }`, so the output matches the layer's dimensions in the canvas. If you need 2x assets for retina screens, export from Figma at 2x and compress the files with [cleanor.app/tools](https://cleanor.app/tools) instead.

### Does it work in FigJam?

No. The manifest sets `editorType: ["figma"]`, so the plugin appears only in Figma design files.

### Is it free?

Yes, and it is open source under the MIT license. You can read every line of `code.js` and `ui.html` in this repo, which is the point: a tool that claims your images stay local should let you verify it.

## How it works

The sandbox (`code.js`) reads `figma.currentPage.selection`, exports each node with `exportAsync({ format: 'PNG', constraint: { type: 'SCALE', value: 1 } })`, and posts the raw bytes to the UI iframe. Nodes that cannot be exported, for example an empty group, are skipped silently.

The UI (`ui.html`) wraps each byte array in a `Blob`, decodes it with `createImageBitmap()`, draws it to a `<canvas>` at its native size, and re-encodes it with `canvas.toBlob(type, quality)`. JPEG gets a white `fillRect()` underneath first, so transparency does not turn black. Sizes, deltas and thumbnails are rendered from the resulting blobs, and downloads are object URLs.

## Roadmap

- AVIF output via a bundled WASM codec, as in the [Cleanor image compressor Chrome extension](https://github.com/cleanor-app/image-compressor-chrome-extension).
- Replace-in-place: swap a layer's image fill with the optimized version to shrink the file itself.
- Export-scale control (1x, 2x, 3x).

## Related projects

Cleanor Labs builds the same local-first image tooling for every place designers and developers work:

- [browser-image-tools](https://github.com/cleanor-app/browser-image-tools), the in-browser compression and conversion engine behind cleanor.app.
- [image-compressor-chrome-extension](https://github.com/cleanor-app/image-compressor-chrome-extension), compress, convert and screenshot from any web page.
- [gif-compressor-chrome-extension](https://github.com/cleanor-app/gif-compressor-chrome-extension), GIF compression and conversion in the browser.
- [qr-code-generator-chrome-extension](https://github.com/cleanor-app/qr-code-generator-chrome-extension), QR codes for the current page, WiFi and vCards.
- [wordpress-image-optimizer](https://github.com/cleanor-app/wordpress-image-optimizer), the Cleanor WordPress plugin for bulk WebP and AVIF conversion.
- [cleanor-mcp](https://github.com/cleanor-app/cleanor-mcp), the Model Context Protocol server that gives AI agents image optimization tools.
- [cleanor-storage-lab](https://github.com/cleanor-app/cleanor-storage-lab), open datasets and benchmarks on storage and image formats.

## License

[MIT](LICENSE) © Cleanor Labs. More tools at [cleanor.app/tools](https://cleanor.app/tools), the plugin page at [cleanor.app/figma](https://cleanor.app/figma), and open datasets at [cleanor.app/research](https://cleanor.app/research).
