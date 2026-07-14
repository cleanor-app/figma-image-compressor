# How do you export WebP from Figma?

Figma's export panel offers PNG, JPG, SVG and PDF, but not WebP, so you need a plugin to get a WebP file out of Figma. Install [Cleanor Image Optimizer](https://www.figma.com/community/plugin/1655873835526075014), select your layers, choose **WebP** in the *Convert to* dropdown, set a quality, and press *Save* or *Download all*. The conversion happens locally inside the plugin, with transparency preserved.

## Steps

1. Select the frames, components or images you want as WebP.
2. Run **Plugins → Cleanor Image Optimizer**.
3. In **Convert to**, pick **WebP (smallest)**. It is the first option.
4. Set **Quality**. The default is 80; the slider runs from 40 to 100.
5. Check the per-layer savings, then press **Save** on a row, or **Download all** for the whole selection.

Each file is named after its layer, so a layer called `hero-banner` downloads as `hero-banner.webp`.

## Does WebP keep transparency?

Yes. WebP supports an alpha channel, and the plugin does not flatten it. A rounded card with a soft shadow, an icon on a transparent background, or a frame with a see-through corner all survive the conversion intact.

This is the main reason to choose WebP over JPEG in this plugin. JPEG has no alpha channel at all, so before encoding a JPEG the plugin paints a **white** rectangle behind your artwork. That is the correct thing to do (the alternative is black or garbage), but it means JPEG is only ever right for fully opaque, photographic layers. WebP is the safe default.

## Why WebP instead of PNG?

Because PNG is lossless, and lossless is usually the wrong trade for anything you put on a web page. A PNG has to store every pixel exactly; a WebP at quality 80 is allowed to discard detail the eye does not miss, which is where the size reduction comes from.

The plugin makes the comparison concrete instead of theoretical. Select a layer, switch the dropdown between PNG and WebP, and read the two byte counts. That is your real answer for that specific image, not a rule of thumb from a blog post.

## How the conversion works

Figma exports the selected node to PNG bytes inside the plugin sandbox. The plugin's UI iframe then:

1. Wraps those bytes in a `Blob`.
2. Decodes it with `createImageBitmap()`.
3. Draws it onto a `<canvas>` at its native pixel dimensions.
4. Re-encodes it with `canvas.toBlob('image/webp', quality)`.

Step 4 is the WebP encoder that ships with the browser engine Figma runs on. No WASM codec is bundled, no server is called, and the manifest declares `networkAccess.allowedDomains: ["none"]`, so no network request is even possible.

## What resolution do you get?

1x. The plugin exports each node with `constraint: { type: 'SCALE', value: 1 }`, so the WebP matches the layer's size on the canvas. A 600 by 400 frame gives you a 600 by 400 WebP.

There is no 2x or 3x option yet. If you need a retina WebP, export the layer from Figma's own export panel at 2x as PNG, then convert that PNG at [cleanor.app/tools](https://cleanor.app/tools), which runs the same local conversion in a browser tab and accepts any file you drop on it.

## Downloading several WebP files at once

**Download all** saves every optimized file in the selection. It fires one download per file, in sequence, with a short pause between them. There is no zip archive, so your browser may show a "download multiple files?" prompt the first time. Allow it, and the files land in your normal downloads folder.

## Common questions

**Can I export a whole page as WebP?** Select the page's top-level frames and the plugin will process each one as a separate WebP. It works on whatever is in your selection.

**Will the WebP look different from what I see in Figma?** At quality 90 and up, essentially no. At the default 80, differences are hard to see on photographs and UI screenshots. Below 60, gradients start to band. Drag the slider and watch the thumbnail and the numbers.

**Do I need an account?** No. There is no account, no API key, no sign-in and no tracking anywhere in this plugin.

**Is AVIF supported?** Not yet. WebP, JPEG and PNG are the three formats today. AVIF output is on the roadmap; in the meantime, the [Cleanor image compressor Chrome extension](https://github.com/cleanor-app/image-compressor-chrome-extension) and [cleanor.app/tools](https://cleanor.app/tools) both produce AVIF.

## Related

- [How do you compress images in Figma?](compress-images-in-figma.md)
- [Why is my Figma file too large?](figma-file-too-large.md)
- [Cleanor Image Optimizer for Figma](https://cleanor.app/figma)
