const { contextBridge, ipcRenderer } = require('electron');

const electronAPI = {
  saveCard: async (card) => {
    try {
      return await ipcRenderer.invoke('save-card', card);
    } catch (err) {
      console.error('saveCard error:', err);
      throw err;
    }
  },

  getCards: async () => {
    try {
      return await ipcRenderer.invoke('get-cards');
    } catch (err) {
      console.error('getCards error:', err);
      throw err;
    }
  },

  getCard: async (id) => {
    try {
      if (!id) {
        throw new Error('Card ID is required');
      }

      return await ipcRenderer.invoke('get-card', id);
    } catch (err) {
      console.error('getCard error:', err);
      throw err;
    }
  },

  deleteCard: async (id) => {
    try {
      if (!id) {
        throw new Error('Card ID is required');
      }

      return await ipcRenderer.invoke('delete-card', id);
    } catch (err) {
      console.error('deleteCard error:', err);
      throw err;
    }
  },

  getScanCount: async (cardId) => {
    try {
      if (!cardId) {
        throw new Error('Card ID is required');
      }

      return await ipcRenderer.invoke('get-scan-count', cardId);
    } catch (err) {
      console.error('getScanCount error:', err);
      throw err;
    }
  },
};

contextBridge.exposeInMainWorld(
  'electronAPI',
  Object.freeze(electronAPI)
);