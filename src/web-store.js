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

// Web version only: offer the Windows app (works offline, keeps progress in a file).
if (location.protocol.startsWith('http')) { // the desktop app loads from file:
  const nav = document.querySelector('nav.actions');
  if (nav) {
    const a = document.createElement('a');
    a.className = 'btn ghost';
    a.href = 'https://github.com/ForrestLasiter/letsgo/releases/latest';
    a.textContent = '⬇ Descargar para Windows';
    a.title = 'Instala Let\'s Go en tu computadora con Windows (funciona sin internet)';
    nav.appendChild(a);
  }
}
