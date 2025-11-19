module.exports = {
  packagerConfig: {
    name: 'AI Contract Analyzer',
    executableName: 'ai-contract-analyzer',
    icon: './assets/icon',
    asar: true
  },
  rebuildConfig: {},
  makers: [
    {
      name: '@electron-forge/maker-squirrel',
      config: {
        name: 'ai_contract_analyzer',
        setupIcon: './assets/icon.ico',
        loadingGif: './assets/loading.gif'
      }
    },
    {
      name: '@electron-forge/maker-zip',
      platforms: ['darwin']
    },
    {
      name: '@electron-forge/maker-deb',
      config: {}
    },
    {
      name: '@electron-forge/maker-rpm',
      config: {}
    }
  ]
};
