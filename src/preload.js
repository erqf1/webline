'use strict';

const { contextBridge, ipcRenderer, webUtils } = require('electron');

contextBridge.exposeInMainWorld('launcher', {
  platform: process.platform,
  getState: () => ipcRenderer.invoke('state:get'),
  pick: () => ipcRenderer.invoke('library:pick'),
  addUrl: (url) => ipcRenderer.invoke('library:add-url', url),
  shortcut: (id) => ipcRenderer.invoke('app:shortcut', id),
  remove: (id) => ipcRenderer.invoke('library:remove', id),
  rename: (id, name) => ipcRenderer.invoke('library:rename', id, name),
  launch: (id) => ipcRenderer.invoke('app:launch', id),
  icon: (id, mode) => ipcRenderer.invoke('library:icon', id, mode),
  reveal: (id) => ipcRenderer.invoke('app:reveal', id),
  onState: (callback) => ipcRenderer.on('state:changed', (_event, state) => callback(state)),
  onToast: (callback) => ipcRenderer.on('toast', (_event, toast) => callback(toast)),

  getDownloads: () => ipcRenderer.invoke('downloads:get'),
  downloadAction: (id, action) => ipcRenderer.invoke('downloads:action', id, action),
  removeDownload: (id, deleteFile) => ipcRenderer.invoke('downloads:remove', id, deleteFile),
  clearDownloads: (deleteFiles) => ipcRenderer.invoke('downloads:clear', deleteFiles),
  onDownloads: (callback) => ipcRenderer.on('downloads:changed', (_event, state) => callback(state)),
  onShowDownloads: (callback) => ipcRenderer.on('downloads:show', () => callback()),

  getSettings: () => ipcRenderer.invoke('settings:get'),
  setSettings: (patch) => ipcRenderer.invoke('settings:set', patch),
  onSettings: (callback) => ipcRenderer.on('settings:changed', (_event, state) => callback(state)),

  passwords: {
    get: () => ipcRenderer.invoke('passwords:get'),
    remove: (id) => ipcRenderer.invoke('passwords:remove', id),
    allow: (programId, site) => ipcRenderer.invoke('passwords:allow', programId, site),
    onChange: (callback) => ipcRenderer.on('passwords:changed', () => callback()),
  },

  updates: {
    get: () => ipcRenderer.invoke('updates:get'),
    check: () => ipcRenderer.invoke('updates:check'),
    install: () => ipcRenderer.invoke('updates:install'),
    setAuto: (on) => ipcRenderer.invoke('updates:auto', on),
    onState: (callback) => {
      const f = (_event, state) => callback(state);
      ipcRenderer.on('updates:state', f);
      return () => ipcRenderer.removeListener('updates:state', f);
    },
  },

  defaults: {
    info: (lang) => ipcRenderer.invoke('defaults:info', lang),
    state: () => ipcRenderer.invoke('defaults:state'),
    apply: (ids) => ipcRenderer.invoke('defaults:apply', ids),
  },
});

// Drag & Drop: Nur hier lässt sich der Dateipfad einer abgelegten Datei ermitteln.
window.addEventListener('dragover', (event) => event.preventDefault());
window.addEventListener('drop', (event) => {
  event.preventDefault();
  const paths = [...(event.dataTransfer?.files ?? [])].map((file) => webUtils.getPathForFile(file)).filter(Boolean);
  if (paths.length) ipcRenderer.invoke('library:add-paths', paths);
});
