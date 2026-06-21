const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false, // Necessário para carregar ficheiros locais
    },
  });

  // Carrega o index.html gerado na pasta dist
  win.loadFile(path.join(__dirname, 'dist', 'index.html'));
  
  // Se houver erro, ajuda a ver no terminal
  win.webContents.on('did-fail-load', (e, code, desc) => {
    console.log(`Erro ao carregar: ${code} ${desc}`);
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});