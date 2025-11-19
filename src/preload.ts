import { contextBridge, ipcRenderer } from 'electron';

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  selectFile: () => ipcRenderer.invoke('select-file'),
  analyzeContract: (filePath: string) => ipcRenderer.invoke('analyze-contract', filePath),
  getHistory: () => ipcRenderer.invoke('get-history'),
  deleteAnalysis: (id: number) => ipcRenderer.invoke('delete-analysis', id),
  getSettings: () => ipcRenderer.invoke('get-settings'),
  saveSettings: (settings: any) => ipcRenderer.invoke('save-settings', settings),
  exportAnalysis: (analysis: any, format: string) => ipcRenderer.invoke('export-analysis', analysis, format)
});

// Type definitions for TypeScript
declare global {
  interface Window {
    electronAPI: {
      selectFile: () => Promise<string | null>;
      analyzeContract: (filePath: string) => Promise<any>;
      getHistory: () => Promise<any[]>;
      deleteAnalysis: (id: number) => Promise<boolean>;
      getSettings: () => Promise<any>;
      saveSettings: (settings: any) => Promise<boolean>;
      exportAnalysis: (analysis: any, format: string) => Promise<string | null>;
    };
  }
}
