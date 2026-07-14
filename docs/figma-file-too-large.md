# Why is my Figma file too large?

A Figma file is almost always large because of the raster images inside it, not the vectors, text or components, which are tiny by comparison. Every screenshot you paste and every full-resolution photo you drag in is stored in the file at its original weight, even when it is displayed in a small frame. Shrinking the file means finding those heavy bitmaps and replacing them with compressed versions.

## First, be clear about what this plugin does and does not do

[Cleanor Image Optimizer](https://www.figma.com/community/plugin/1655873835526075014) **does not modify your Figma document.** Its sandbox code only reads `figma.currentPage.selection` and calls `exportAsync()`; it never writes a node, a fill or a style. Replace-in-place is on the roadmap, not in the current version.

So it will not shrink your `.fig` by itself. What it does give you is the two things you actually need to do the job:

1. **A per-layer byte count**, so you can see which layers are heavy instead of guessing.
2. **A compressed version of each layer**, which you can place back into the file by hand.

Being straight about this matters more than a marketing claim. A plugin that promised to compress your file in one click, and quietly re-uploaded your artwork to do it, would be a worse deal.

## Find the heavy layers

Select a page's top-level frames, run the plugin, and read the list. Each row shows the size of that layer exported at 1x, and the header totals the selection. The heaviest rows are where your file weight is concentrated, and it is usually a very short list: one or two hero images, a pasted screenshot, a stock photo nobody cropped.

One honest caveat. The number the plugin shows is the size of a **1x PNG render of the layer as it appears on the canvas**, not the size of the original bitmap stored in the file. If you dropped a 5000px photo into a 400px frame, the file is carrying the 5000px original while the plugin reports the 400px render. The ranking is still a good guide to which layers to attack, but the real saving on those layers is usually *bigger* than the plugin's "before" number suggests.

## Replace a heavy fill with a compressed one

For each offending layer:

1. Select the layer and run the plugin.
2. Choose **WebP** (or **PNG** if you need lossless), set the quality, and press **Save**.
3. Back in Figma, select the layer, open the **Fill** section in the right sidebar, and click the image swatch.
4. Choose the compressed file you just downloaded to replace the image.

Now the file carries the small bitmap instead of the large one.

**Watch the resolution.** The plugin exports at 1x, so the replacement is exactly as many pixels as the layer is wide on the canvas. That is fine for a fill you never scale up and never export at 2x. If you do need retina output from that layer later, keep a higher-resolution source: export from Figma's own panel at 2x, compress the result at [cleanor.app/tools](https://cleanor.app/tools), and place that back instead.

## The rest of the hygiene checklist

Compression is the biggest lever, but not the only one:

- **Delete hidden and abandoned layers.** A hidden layer with an image fill still weighs what it weighs. So do the three rejected versions of the hero section parked off-canvas.
- **Never paste raw screenshots.** A full-screen retina screenshot is a very large PNG. Crop it to what you actually need before it enters the file.
- **Crop images properly**, rather than masking a huge photo down to a thumbnail. The masked-away pixels are still in the file.
- **Split a sprawling file into several files.** Figma performance is a per-file problem: an archive page holding two years of explorations slows down everyone who opens the file today. Move it to its own file.
- **Use components** instead of pasting copies of image-heavy frames.

## Why file size is worth your time

A heavy file is slow to open, slow to scroll, and slow for every teammate on the project, not just you. It is also the file your developers open on a worse machine than yours. Fifteen minutes spent compressing five hero images is usually the highest-leverage performance work available in a design file, and unlike most performance work, you can measure it before and after in the plugin.

## Related

- [How do you compress images in Figma?](compress-images-in-figma.md)
- [How do you export WebP from Figma?](export-webp-from-figma.md)
- [Cleanor Image Optimizer for Figma](https://cleanor.app/figma) and the browser tools at [cleanor.app/tools](https://cleanor.app/tools).
