# Installation Guide

## AI Contract Analyzer - Windows 11

### Quick Installation (Recommended)

1. **Download the Installer**
   - Download `AI-Contract-Analyzer-Setup-1.0.0.exe` from the releases page

2. **Run the Installer**
   - Double-click the downloaded `.exe` file
   - If Windows SmartScreen appears, click "More info" then "Run anyway"
   - This is normal for newly released applications

3. **Installation Wizard**
   - Choose installation location (default: `C:\Program Files\AI Contract Analyzer`)
   - Select whether to create desktop shortcut
   - Select whether to create Start Menu entry
   - Click "Install"

4. **First Launch**
   - The application will launch automatically after installation
   - Or find it in Start Menu or Desktop

### Post-Installation Setup

1. **Configure API Key** (Required)
   - Open the application
   - Navigate to the **Settings** tab
   - Enter your Anthropic API key
   - Click "Save Settings"

2. **Get an API Key**
   - Visit [console.anthropic.com](https://console.anthropic.com)
   - Sign up or log in
   - Navigate to API Keys section
   - Create a new API key
   - Copy and paste into the application settings

### Advanced Installation

#### Building from Source

**Prerequisites:**
- Node.js 18 or higher
- npm 9 or higher
- Git
- Windows 11 SDK (for native modules)

**Build Steps:**

```bash
# Clone repository
git clone https://github.com/yourusername/ai-contract-analyzer.git
cd ai-contract-analyzer

# Install dependencies
npm install

# Rebuild native modules for Electron
npm rebuild

# Build the application
npm run build

# Create installer
npm run make
```

The installer will be located at:
`out/make/squirrel.windows/x64/AI-Contract-Analyzer-Setup-1.0.0.exe`

### Troubleshooting Installation

#### Installation Fails

**Problem**: Installer shows error or fails to complete

**Solutions**:
1. Run installer as Administrator (right-click → "Run as administrator")
2. Disable antivirus temporarily
3. Ensure you have at least 500MB free disk space
4. Check Windows Update is current

#### Missing DLL Errors

**Problem**: Application won't start, missing `VCRUNTIME140.dll` or similar

**Solution**:
Install Visual C++ Redistributable:
- Download from: https://aka.ms/vs/17/release/vc_redist.x64.exe
- Install and restart

#### SQLite Database Errors

**Problem**: Error creating or accessing database

**Solutions**:
1. Ensure you have write permissions to `%APPDATA%`
2. Check antivirus isn't blocking database creation
3. Try running application as Administrator

#### Network/API Errors

**Problem**: Cannot connect to Anthropic API

**Solutions**:
1. Check internet connection
2. Verify firewall allows outbound HTTPS connections
3. Check if corporate proxy is blocking connections
4. Verify API key is correctly entered in Settings

### Uninstallation

#### Method 1: Windows Settings
1. Open Settings → Apps → Installed apps
2. Search for "AI Contract Analyzer"
3. Click three dots → Uninstall
4. Confirm uninstallation

#### Method 2: Control Panel
1. Open Control Panel → Programs → Programs and Features
2. Find "AI Contract Analyzer"
3. Click Uninstall
4. Follow prompts

**Note**: Uninstalling will NOT delete your analysis history. To completely remove all data:
- Delete `%APPDATA%\ai-contract-analyzer`

### Data Location

Application data is stored at:
```
C:\Users\[YourUsername]\AppData\Roaming\ai-contract-analyzer\
├── config.json          # Settings and preferences
├── contracts.db         # Analysis history database
└── logs/               # Application logs
```

### Updating

When a new version is released:

1. **Manual Update**
   - Download latest installer
   - Run it (will replace old version)
   - Your settings and history are preserved

2. **Automatic Updates** (coming soon)
   - Application will notify when updates available
   - Click "Update" to download and install

### Silent Installation (IT Administrators)

For enterprise deployment:

```cmd
AI-Contract-Analyzer-Setup-1.0.0.exe /S /D=C:\Program Files\AI Contract Analyzer
```

Parameters:
- `/S` - Silent installation
- `/D=path` - Installation directory (must be last parameter)

### System Requirements

**Minimum**:
- OS: Windows 11 (64-bit)
- RAM: 4GB
- Storage: 500MB
- Display: 1024x768

**Recommended**:
- OS: Windows 11 22H2 or later
- RAM: 8GB
- Storage: 1GB
- Display: 1920x1080 or higher

### Firewall Configuration

The application requires outbound HTTPS access to:
- `api.anthropic.com` (port 443) - For AI analysis

Configure your firewall to allow these connections.

### Corporate Environment

For organizations deploying to multiple machines:

1. **Group Policy Deployment**
   - Use GPO software installation
   - Deploy MSI package (create with electron-builder)

2. **Centralized Configuration**
   - Pre-configure API key via registry:
     ```
     HKEY_CURRENT_USER\Software\ai-contract-analyzer
     Value: apiKey
     ```

3. **Network Requirements**
   - Ensure proxy settings allow Anthropic API access
   - Configure SSL inspection to allow API communication

### Support

For installation issues:
- Check [Troubleshooting Guide](TROUBLESHOOTING.md)
- Open issue on GitHub
- Email: support@aicontractanalyzer.com
