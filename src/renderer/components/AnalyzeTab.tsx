import React, { useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
  LinearProgress,
  Alert,
  Stack,
  Chip,
  Divider,
  Paper,
  Grid
} from '@mui/material';
import {
  CloudUpload as CloudUploadIcon,
  Description as DescriptionIcon,
  CheckCircle as CheckCircleIcon,
  Warning as WarningIcon,
  Error as ErrorIcon
} from '@mui/icons-material';
import AnalysisResults from './AnalysisResults';

interface AnalyzeTabProps {
  settings: any;
}

const AnalyzeTab: React.FC<AnalyzeTabProps> = ({ settings }) => {
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSelectFile = async () => {
    try {
      const filePath = await window.electronAPI.selectFile();
      if (filePath) {
        setSelectedFile(filePath);
        setAnalysis(null);
        setError(null);
      }
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;

    if (!settings?.apiKey) {
      setError('Please configure your Anthropic API key in Settings first.');
      return;
    }

    setAnalyzing(true);
    setError(null);

    try {
      const result = await window.electronAPI.analyzeContract(selectedFile);
      setAnalysis(result);
    } catch (err: any) {
      setError(err.message || 'Failed to analyze contract');
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <Box sx={{ height: '100%', overflow: 'auto', p: 3 }}>
      {!analysis ? (
        <Stack spacing={3} sx={{ maxWidth: 800, mx: 'auto' }}>
          <Card>
            <CardContent>
              <Typography variant="h5" gutterBottom>
                Upload Contract for Analysis
              </Typography>
              <Typography color="text.secondary" paragraph>
                Select a contract document (PDF, DOCX, or TXT) to analyze with AI-powered insights.
              </Typography>

              <Stack spacing={2} sx={{ mt: 3 }}>
                {selectedFile && (
                  <Paper variant="outlined" sx={{ p: 2 }}>
                    <Stack direction="row" alignItems="center" spacing={2}>
                      <DescriptionIcon color="primary" />
                      <Box sx={{ flexGrow: 1 }}>
                        <Typography variant="body2" fontWeight="medium">
                          {selectedFile.split(/[\\/]/).pop()}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {selectedFile}
                        </Typography>
                      </Box>
                      <CheckCircleIcon color="success" />
                    </Stack>
                  </Paper>
                )}

                <Button
                  variant="outlined"
                  startIcon={<CloudUploadIcon />}
                  onClick={handleSelectFile}
                  size="large"
                >
                  {selectedFile ? 'Change File' : 'Select File'}
                </Button>

                {selectedFile && (
                  <Button
                    variant="contained"
                    onClick={handleAnalyze}
                    disabled={analyzing}
                    size="large"
                    fullWidth
                  >
                    {analyzing ? 'Analyzing...' : 'Analyze Contract'}
                  </Button>
                )}
              </Stack>

              {analyzing && (
                <Box sx={{ mt: 3 }}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Analyzing contract with AI...
                  </Typography>
                  <LinearProgress />
                </Box>
              )}

              {error && (
                <Alert severity="error" sx={{ mt: 2 }}>
                  {error}
                </Alert>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                What We Analyze
              </Typography>
              <Grid container spacing={2} sx={{ mt: 1 }}>
                <Grid item xs={12} sm={6}>
                  <Stack spacing={1}>
                    <Chip icon={<CheckCircleIcon />} label="Payment Terms" color="primary" variant="outlined" />
                    <Chip icon={<CheckCircleIcon />} label="Termination Clauses" color="primary" variant="outlined" />
                    <Chip icon={<CheckCircleIcon />} label="Liability & Indemnification" color="primary" variant="outlined" />
                  </Stack>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Stack spacing={1}>
                    <Chip icon={<CheckCircleIcon />} label="IP Rights" color="primary" variant="outlined" />
                    <Chip icon={<CheckCircleIcon />} label="Confidentiality" color="primary" variant="outlined" />
                    <Chip icon={<CheckCircleIcon />} label="Risk Assessment" color="primary" variant="outlined" />
                  </Stack>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Stack>
      ) : (
        <AnalysisResults analysis={analysis} onBack={() => setAnalysis(null)} />
      )}
    </Box>
  );
};

export default AnalyzeTab;
