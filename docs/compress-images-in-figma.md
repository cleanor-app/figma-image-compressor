# How do you compress images in Figma?

Figma has no built-in image compressor, so you compress images with a plugin. Install [Cleanor Image Optimizer](https://www.figma.com/community/plugin/1655873835526075014), select the layers you want, choose WebP, JPEG or PNG, set a quality level, and download the optimized files. The whole process runs locally inside Figma, and your images are never uploaded anywhere.

## The workflow, step by step

1. **Select the layers.** Frames, components, groups and image fills all work. You can select one layer or dozens.
2. **Run the plugin** from **Plugins → Cleanor Image Optimizer**. It reads the selection the moment it opens, and re-reads it automatically whenever you select something else, so you can click around the canvas and watch the numbers follow you.
3. **Pick a format** in the *Convert to* dropdown: WebP, JPEG or PNG.
4. **Set the quality**, from 40 to 100. The default is 80.
5. **Read the savings.** Each row shows the exported size, the compressed size and the percentage change. The header totals the whole selection.
6. **Download.** Press *Save* on one row, or *Download all* to save every result in turn.

## Which format should you choose?

**WebP** is the right default for almost everything you ship to the web. It is lossy at any quality below 100, it keeps transparency, and on the same artwork at the same visual quality it produces the smallest file of the three formats the plugin offers. This is why the dropdown labels it "smallest".

**JPEG** suits photographic content and nothing else. It has no alpha channel, so the plugin flattens transparent pixels onto a **white** background before encoding. If your layer has a transparent corner radius or a drop shadow that fades to nothing, JPEG will fill that with white. Use WebP instead.

**PNG** is lossless. The quality slider is hidden when you select it, because there is nothing for the slider to do. Choose PNG when you need pixel-exact output, for example a logo with hard edges going into a design system, and accept that the file will be larger.

## What the quality slider actually changes

The slider maps directly onto the browser's canvas encoder: a value of 80 becomes a `quality` of `0.8` passed to `canvas.toBlob('image/webp', 0.8)`. Lower values throw away more high-frequency detail and produce a smaller file.

In practice:

- **90 to 100** is near-transparent quality, useful for hero images and marketing assets where the file size matters less than the look.
- **75 to 85** is the sweet spot for UI screenshots and product photography. The default of 80 lives here.
- **Below 60** you will usually start to see visible artifacts, especially banding on gradients and mush around flat brand colors.

Because the plugin re-encodes on every slider move, you can drag it, watch the byte counts, and stop where the saving stops being worth it. That feedback loop is the fastest way to find the right number for a specific image.

## Why some layers get bigger, not smaller

If a row turns red with a plus sign, the output is larger than the input. This is normal in one specific case: you asked for lossless PNG on artwork that was already efficiently compressed. Re-encoding cannot invent a better lossless representation, and it can easily produce a worse one.

The fix is to switch the format to WebP. If a WebP output is somehow still larger, the source is likely a tiny flat-color layer where the format's overhead outweighs its compression, and it is not worth optimizing at all.

## What it exports, precisely

The plugin calls Figma's `exportAsync({ format: 'PNG', constraint: { type: 'SCALE', value: 1 } })` on each selected node. Two consequences are worth knowing:

- The bytes it compresses are a **1x PNG render of the layer as it appears on the canvas**, not the original bitmap file you dragged into Figma. If you placed a 4000px photo into a 400px frame, the plugin sees 400px.
- The "before" size in the UI is therefore the size of that PNG export, which is the honest baseline for "what would I have shipped if I exported this from Figma normally".

There is no 2x or 3x control yet. If you need retina assets, export them from Figma's own export panel at 2x and compress the resulting files with the browser tools at [cleanor.app/tools](https://cleanor.app/tools), which accept any file you drop on them.

## Privacy

The plugin's manifest declares `networkAccess.allowedDomains: ["none"]`, and Figma enforces it: the plugin is structurally incapable of sending your artwork anywhere. Every byte is processed by the Canvas API inside the plugin's own iframe.

## Related

- [How do you export WebP from Figma?](export-webp-from-figma.md)
- [Why is my Figma file too large?](figma-file-too-large.md)
- [Cleanor Image Optimizer for Figma](https://cleanor.app/figma) and the free browser tools at [cleanor.app/tools](https://cleanor.app/tools).
