// Cleanor Image Optimizer — Figma plugin (sandbox side).
// Reads the current selection, exports each node to PNG bytes, and hands them to the
// UI iframe, which does all compression/conversion locally with the Canvas API.
// No network access (see manifest networkAccess).

figma.showUI(__html__, { width: 380, height: 560, themeColors: true });

// Export every selected node at 1x PNG and send the raw bytes to the UI.
async function collectSelection() {
  const nodes = figma.currentPage.selection;
  if (!nodes.length) {
    figma.ui.postMessage({ type: 'empty' });
    return;
  }
  figma.ui.postMessage({ type: 'loading', count: nodes.length });

  const items = [];
  for (const node of nodes) {
    if (typeof node.exportAsync !== 'function') continue;
    try {
      const bytes = await node.exportAsync({
        format: 'PNG',
        constraint: { type: 'SCALE', value: 1 },
      });
      items.push({ id: node.id, name: node.name || 'layer', bytes });
    } catch (e) {
      // Skip nodes that cannot be exported (e.g. empty groups).
    }
  }
  figma.ui.postMessage({ type: 'images', items });
}

collectSelection();
figma.on('selectionchange', collectSelection);

figma.ui.onmessage = (msg) => {
  if (!msg) return;
  if (msg.type === 'notify') {
    figma.notify(msg.text || '');
  } else if (msg.type === 'rescan') {
    collectSelection();
  } else if (msg.type === 'close') {
    figma.closePlugin();
  }
};
