'use strict';
// In the desktop app, preload.js provides window.letsgo (progress saved to a file).
// In a plain browser (the GitHub Pages version) there is no preload, so progress lives in localStorage instead.
if (!window.letsgo) {
  const KEY = 'letsgo-progress';
  window.letsgo = {
    load: async () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } },
    save: async (data) => { try { localStorage.setItem(KEY, JSON.stringify(data)); return true; } catch { return false; } },
  };
}
