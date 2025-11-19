import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Stack,
  Alert,
  Switch,
  FormControlLabel,
  Divider,
  Link
} from '@mui/material';
import {
  Save as SaveIcon,
  VpnKey as VpnKeyIcon
} from '@mui/icons-material';

interface SettingsTabProps {
  onSettingsChanged: () => void;
}

const SettingsTab: React.FC<SettingsTabProps> = ({ onSettingsChanged }) => {
  const [apiKey, setApiKey] = useState('');
  const [autoSave, setAutoSave] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    const settings = await window.electronAPI.getSettings();
    setApiKey(settings.apiKey || '');
    setAutoSave(settings.autoSave ?? true);
  };

  const handleSave = async () => {
    setSaving(true);
    setSuccess(false);

    try {
      await window.electronAPI.saveSettings({
        apiKey,
        autoSave,
        theme: 'dark'
      });
      setSuccess(true);
      onSettingsChanged();
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error('Failed to save settings:', err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Box sx={{ height: '100%', overflow: 'auto', p: 3 }}>
      <Card sx={{ maxWidth: 700, mx: 'auto' }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            Settings
          </Typography>
          <Typography color="text.secondary" paragraph>
            Configure your AI Contract Analyzer preferences
          </Typography>

          <Stack spacing={3} sx={{ mt: 3 }}>
            {/* API Key Section */}
            <Box>
              <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                <VpnKeyIcon color="primary" />
                <Typography variant="h6">
                  Anthropic API Key
                </Typography>
              </Stack>
              <TextField
                fullWidth
                type="password"
                label="API Key"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="sk-ant-..."
                helperText={
                  <>
                    Get your API key from{' '}
                    <Link href="https://console.anthropic.com" target="_blank" rel="noopener">
                      console.anthropic.com
                    </Link>
                  </>
                }
              />
              {!apiKey && (
                <Alert severity="warning" sx={{ mt: 2 }}>
                  An API key is required to analyze contracts. The app will not function without it.
                </Alert>
              )}
            </Box>

            <Divider />

            {/* App Settings */}
            <Box>
              <Typography variant="h6" gutterBottom>
                Application Settings
              </Typography>
              <FormControlLabel
                control={
                  <Switch
                    checked={autoSave}
                    onChange={(e) => setAutoSave(e.target.checked)}
                  />
                }
                label="Automatically save analyses to history"
              />
            </Box>

            <Divider />

            {/* Save Button */}
            <Box>
              <Button
                variant="contained"
                startIcon={<SaveIcon />}
                onClick={handleSave}
                disabled={saving}
                size="large"
                fullWidth
              >
                {saving ? 'Saving...' : 'Save Settings'}
              </Button>
              {success && (
                <Alert severity="success" sx={{ mt: 2 }}>
                  Settings saved successfully!
                </Alert>
              )}
            </Box>

            {/* Information */}
            <Alert severity="info">
              <Typography variant="body2">
                <strong>Privacy Note:</strong> Your API key is stored locally on your computer
                and is never transmitted except directly to Anthropic's API for contract analysis.
              </Typography>
            </Alert>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default SettingsTab;
