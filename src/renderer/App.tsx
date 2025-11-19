import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  AppBar,
  Toolbar,
  Typography,
  Tab,
  Tabs,
  IconButton,
  Tooltip
} from '@mui/material';
import {
  Description as DescriptionIcon,
  History as HistoryIcon,
  Settings as SettingsIcon,
  Info as InfoIcon
} from '@mui/icons-material';
import AnalyzeTab from './components/AnalyzeTab';
import HistoryTab from './components/HistoryTab';
import SettingsTab from './components/SettingsTab';
import AboutTab from './components/AboutTab';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`tabpanel-${index}`}
      aria-labelledby={`tab-${index}`}
      {...other}
      style={{ height: '100%' }}
    >
      {value === index && <Box sx={{ height: '100%' }}>{children}</Box>}
    </div>
  );
}

const App: React.FC = () => {
  const [currentTab, setCurrentTab] = useState(0);
  const [settings, setSettings] = useState<any>(null);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    const settingsData = await window.electronAPI.getSettings();
    setSettings(settingsData);
  };

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setCurrentTab(newValue);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="static" elevation={0} sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Toolbar>
          <DescriptionIcon sx={{ mr: 2 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            AI Contract Analyzer
          </Typography>
          <Typography variant="body2" color="text.secondary">
            v1.0.0
          </Typography>
        </Toolbar>
      </AppBar>

      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={currentTab} onChange={handleTabChange} centered>
          <Tab icon={<DescriptionIcon />} label="Analyze" />
          <Tab icon={<HistoryIcon />} label="History" />
          <Tab icon={<SettingsIcon />} label="Settings" />
          <Tab icon={<InfoIcon />} label="About" />
        </Tabs>
      </Box>

      <Box sx={{ flexGrow: 1, overflow: 'hidden' }}>
        <TabPanel value={currentTab} index={0}>
          <AnalyzeTab settings={settings} />
        </TabPanel>
        <TabPanel value={currentTab} index={1}>
          <HistoryTab />
        </TabPanel>
        <TabPanel value={currentTab} index={2}>
          <SettingsTab onSettingsChanged={loadSettings} />
        </TabPanel>
        <TabPanel value={currentTab} index={3}>
          <AboutTab />
        </TabPanel>
      </Box>
    </Box>
  );
};

export default App;
