# Figma Community — listing copy & submission checklist

Ready to paste into Figma when publishing (Figma desktop → Plugins → Development → your plugin → **Publish**).

## Basics

- **Name:** Cleanor Image Optimizer
- **Tagline (≤ ~50 chars):** Compress & convert images to WebP/JPEG/PNG
- **Tags:** image, optimize, compress, webp, export, assets, handoff, performance

## Description

Optimize the images in your Figma selection without leaving Figma. Select any frames, components or images, choose a format (WebP, JPEG or PNG) and quality, and download smaller, production-ready assets.

Why designers use it
• Smaller exports — WebP is typically 25–35% smaller than PNG or JPEG at the same visual quality, so pages and prototypes load faster.
• See the savings — per-layer and total before → after sizes, instantly.
• Batch — optimize your whole selection at once and download all.
• Private by design — everything runs locally inside the plugin. No uploads, no account, no tracking (the plugin declares no network access).

Made by Cleanor Labs. Prefer to work on the web, or need more tools? Visit cleanor.app/tools.

## Permissions / network

- **Network access:** none (declared in manifest as `networkAccess.allowedDomains: ["none"]`). All processing is local.

## Assets checklist

- [x] Plugin icon 128×128 (`store-listing/icon-128.png`)
- [x] Cover art (`store-listing/cover.png`, 1920×960)
- [x] Screenshot (`store-listing/screenshot.png`)
- Support contact: hello@cleanor.app

## Submission steps

1. Open the plugin in the **Figma desktop app** (Plugins → Development → link `manifest.json`).
2. Right-click the plugin → **Publish…** (or Plugins → Development → Publish).
3. Fill name, tagline, description (above), tags, icon and cover art.
4. Set the support contact and confirm it collects no data.
5. **Submit for review.** Figma review typically takes a few days.
