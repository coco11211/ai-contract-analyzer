import { app, BrowserWindow, ipcMain, dialog } from 'electron';
import * as path from 'path';
import * as fs from 'fs';
import Store from 'electron-store';
import { ContractAnalyzer } from './services/ContractAnalyzer';
import { DatabaseService } from './services/DatabaseService';

const store = new Store();
let mainWindow: BrowserWindow | null = null;
let contractAnalyzer: ContractAnalyzer;
let dbService: DatabaseService;

function createWindow(): void {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1000,
    minHeight: 700,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    },
    icon: path.join(__dirname, '../assets/icon.png'),
    title: 'AI Contract Analyzer',
    backgroundColor: '#1e1e1e',
    autoHideMenuBar: true
  });

  // Load the renderer
  if (process.env.NODE_ENV === 'development') {
    mainWindow.loadURL('http://localhost:8080');
  } else {
    mainWindow.loadFile(path.join(__dirname, 'renderer/index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  // Initialize services
  const dbPath = path.join(app.getPath('userData'), 'contracts.db');
  dbService = new DatabaseService(dbPath);
  contractAnalyzer = new ContractAnalyzer(store);

  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// IPC Handlers
ipcMain.handle('select-file', async () => {
  const result = await dialog.showOpenDialog(mainWindow!, {
    properties: ['openFile'],
    filters: [
      { name: 'Documents', extensions: ['pdf', 'docx', 'txt'] },
      { name: 'All Files', extensions: ['*'] }
    ]
  });

  if (!result.canceled && result.filePaths.length > 0) {
    return result.filePaths[0];
  }
  return null;
});

ipcMain.handle('analyze-contract', async (_event, filePath: string) => {
  try {
    const fileBuffer = fs.readFileSync(filePath);
    const result = await contractAnalyzer.analyzeContract(fileBuffer, path.basename(filePath));

    // Save to database
    await dbService.saveAnalysis(result);

    return result;
  } catch (error: any) {
    console.error('Analysis error:', error);
    throw new Error(error.message || 'Failed to analyze contract');
  }
});

ipcMain.handle('get-history', async () => {
  try {
    return await dbService.getAnalysisHistory();
  } catch (error: any) {
    console.error('Error fetching history:', error);
    return [];
  }
});

ipcMain.handle('delete-analysis', async (_event, id: number) => {
  try {
    await dbService.deleteAnalysis(id);
    return true;
  } catch (error: any) {
    console.error('Error deleting analysis:', error);
    return false;
  }
});

ipcMain.handle('get-settings', async () => {
  return {
    apiKey: store.get('apiKey', ''),
    theme: store.get('theme', 'dark'),
    autoSave: store.get('autoSave', true)
  };
});

ipcMain.handle('save-settings', async (_event, settings: any) => {
  store.set('apiKey', settings.apiKey);
  store.set('theme', settings.theme);
  store.set('autoSave', settings.autoSave);

  // Reinitialize analyzer with new API key
  contractAnalyzer = new ContractAnalyzer(store);

  return true;
});

ipcMain.handle('export-analysis', async (_event, analysis: any, format: string) => {
  const result = await dialog.showSaveDialog(mainWindow!, {
    defaultPath: `contract-analysis-${Date.now()}.${format}`,
    filters: [
      { name: 'Text File', extensions: ['txt'] },
      { name: 'JSON File', extensions: ['json'] }
    ]
  });

  if (!result.canceled && result.filePath) {
    let content: string;
    if (format === 'json') {
      content = JSON.stringify(analysis, null, 2);
    } else {
      content = formatAnalysisAsText(analysis);
    }
    fs.writeFileSync(result.filePath, content);
    return result.filePath;
  }
  return null;
});

function formatAnalysisAsText(analysis: any): string {
  return `
AI CONTRACT ANALYSIS REPORT
===========================

File: ${analysis.fileName}
Date: ${new Date(analysis.timestamp).toLocaleString()}

SUMMARY
-------
${analysis.summary}

KEY TERMS
---------
${analysis.keyTerms.map((term: any) => `• ${term.term}: ${term.description}`).join('\n')}

RISK ASSESSMENT
---------------
Overall Risk Level: ${analysis.riskAssessment.overallRisk}

Identified Risks:
${analysis.riskAssessment.risks.map((risk: any) => `
• ${risk.category} - ${risk.severity}
  ${risk.description}
  Recommendation: ${risk.recommendation}
`).join('\n')}

CLAUSES ANALYSIS
----------------
${analysis.clauses.map((clause: any) => `
${clause.title}
${clause.analysis}
${clause.concerns ? `⚠ Concerns: ${clause.concerns}` : ''}
`).join('\n')}

RECOMMENDATIONS
---------------
${analysis.recommendations.join('\n• ')}
`;
}
