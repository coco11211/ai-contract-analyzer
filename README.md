# AI Contract Analyzer

> Professional AI-powered contract analysis tool for Windows 11

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![Platform](https://img.shields.io/badge/platform-Windows%2011-0078D4)
![License](https://img.shields.io/badge/license-MIT-green)

## Overview

AI Contract Analyzer is a production-ready Windows 11 desktop application that leverages advanced AI technology (Claude 3.5 Sonnet) to analyze legal contracts and provide comprehensive insights including risk assessment, key terms identification, and actionable recommendations.

## Features

- **AI-Powered Analysis**: Utilizes Claude 3.5 Sonnet for deep contract understanding
- **Comprehensive Risk Assessment**: Identifies potential risks with severity levels
- **Key Terms Extraction**: Automatically identifies and explains important contract terms
- **Clause Analysis**: Detailed breakdown of contract clauses with concerns flagged
- **Analysis History**: SQLite database stores all previous analyses locally
- **Export Functionality**: Export analyses as TXT or JSON formats
- **Modern UI**: Beautiful, intuitive interface built with Material-UI
- **Privacy-Focused**: All data stored locally, API key never leaves your machine
- **Multi-Format Support**: Supports PDF, DOCX, and TXT documents

## System Requirements

- **Operating System**: Windows 11 (64-bit)
- **RAM**: 4GB minimum, 8GB recommended
- **Storage**: 500MB free space
- **Internet**: Required for AI analysis (Anthropic API)

## Installation

### Pre-built Installer

1. Download the latest `.exe` installer from the releases page
2. Run the installer and follow the installation wizard
3. Launch "AI Contract Analyzer" from Start Menu or Desktop

### Build from Source

```bash
# Clone the repository
git clone https://github.com/yourusername/ai-contract-analyzer.git
cd ai-contract-analyzer

# Install dependencies
npm install

# Build the application
npm run build

# Create Windows installer
npm run make
```

The installer will be created in the `out/make/squirrel.windows/x64/` directory.

## Configuration

### API Key Setup

1. Get your Anthropic API key from [console.anthropic.com](https://console.anthropic.com)
2. Open AI Contract Analyzer
3. Navigate to **Settings** tab
4. Enter your API key in the "Anthropic API Key" field
5. Click **Save Settings**

**Important**: Your API key is stored securely in your local application data folder and is never transmitted except directly to Anthropic's API.

## Usage

### Analyzing a Contract

1. **Open the Application**: Launch AI Contract Analyzer
2. **Select File**: Click "Select File" and choose a contract (PDF, DOCX, or TXT)
3. **Analyze**: Click "Analyze Contract" to start the AI analysis
4. **Review Results**: View the comprehensive analysis including:
   - Executive summary
   - Risk assessment with severity levels
   - Key terms and definitions
   - Detailed clause analysis
   - Actionable recommendations
5. **Export**: Click "Export" to save the analysis as TXT or JSON

### Viewing History

- Navigate to the **History** tab to view all previous analyses
- Click on any analysis to view its full details
- Delete analyses you no longer need

### Settings

Configure the application in the **Settings** tab:
- **API Key**: Set your Anthropic API key
- **Auto Save**: Toggle automatic saving of analyses

## Technology Stack

- **Frontend**: React 18 + TypeScript
- **Desktop Framework**: Electron 28
- **UI Library**: Material-UI (MUI) 5
- **AI Engine**: Anthropic Claude API
- **Database**: SQLite (better-sqlite3)
- **Document Processing**: pdf-parse
- **Build Tool**: Webpack 5
- **Package Manager**: npm

## Project Structure

```
ai-contract-analyzer/
├── src/
│   ├── main.ts                 # Electron main process
│   ├── preload.ts             # Preload script for IPC
│   ├── services/
│   │   ├── ContractAnalyzer.ts # AI analysis logic
│   │   └── DatabaseService.ts  # SQLite database operations
│   └── renderer/
│       ├── index.html         # HTML template
│       ├── index.tsx          # React entry point
│       ├── App.tsx            # Main app component
│       └── components/        # React components
├── assets/                    # Application assets
├── dist/                      # Compiled output
├── out/                       # Built installers
├── package.json              # Dependencies
├── tsconfig.json             # TypeScript config
├── webpack.config.js         # Webpack config
└── forge.config.js           # Electron Forge config
```

## Development

### Development Mode

```bash
# Install dependencies
npm install

# Start in development mode (with hot reload)
npm run watch

# In another terminal
npm start
```

### Building

```bash
# Compile TypeScript and bundle
npm run build

# Create production build
npm run package

# Create installer
npm run make
```

### Linting

```bash
npm run lint
```

## Security & Privacy

- **Local Storage**: All analyses are stored in a local SQLite database on your machine
- **API Key Security**: API keys are encrypted and stored in Electron's secure storage
- **No Telemetry**: No usage data is collected or transmitted
- **Direct API Communication**: Your documents are sent directly to Anthropic's API (not to any intermediary servers)

## Troubleshooting

### "API key not configured" Error

- Ensure you've set your Anthropic API key in the Settings tab
- Verify the API key is valid and active at console.anthropic.com

### Document Analysis Fails

- Verify your internet connection
- Check that the document is not password-protected
- Ensure the document contains extractable text (not scanned images)

### Application Won't Start

- Verify Windows 11 is up to date
- Check that you have the Visual C++ Redistributable installed
- Try running as Administrator

## License

MIT License - see [LICENSE](LICENSE) file for details

## Support

For issues, questions, or contributions:
- **Issues**: Open an issue on GitHub
- **Discussions**: Use GitHub Discussions
- **Email**: support@aicontractanalyzer.com

## Changelog

### Version 1.0.0 (2024)
- Initial release
- AI-powered contract analysis with Claude 3.5 Sonnet
- Risk assessment and recommendations
- Analysis history with SQLite
- Export functionality (TXT, JSON)
- Windows 11 optimized installer

## Roadmap

- [ ] Support for more document formats (DOC, RTF)
- [ ] Batch processing for multiple contracts
- [ ] Custom analysis templates
- [ ] Comparison mode for contract versions
- [ ] Advanced search and filtering in history
- [ ] Dark/Light theme toggle
- [ ] Multi-language support

## Contributing

Contributions are welcome! Please read our [Contributing Guidelines](CONTRIBUTING.md) before submitting PRs.

## Acknowledgments

- Built with [Electron](https://www.electronjs.org/)
- Powered by [Anthropic Claude](https://www.anthropic.com/)
- UI components from [Material-UI](https://mui.com/)

---

**Made with ❤️ for legal professionals and contract reviewers**
