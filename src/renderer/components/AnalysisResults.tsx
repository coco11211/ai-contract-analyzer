import React from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
  Stack,
  Chip,
  Divider,
  List,
  ListItem,
  ListItemText,
  Alert,
  IconButton,
  Menu,
  MenuItem
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  Download as DownloadIcon,
  Warning as WarningIcon,
  Error as ErrorIcon,
  CheckCircle as CheckCircleIcon,
  MoreVert as MoreVertIcon
} from '@mui/icons-material';

interface AnalysisResultsProps {
  analysis: any;
  onBack: () => void;
}

const AnalysisResults: React.FC<AnalysisResultsProps> = ({ analysis, onBack }) => {
  const [exportAnchor, setExportAnchor] = React.useState<null | HTMLElement>(null);

  const getRiskColor = (risk: string) => {
    switch (risk.toLowerCase()) {
      case 'high':
        return 'error';
      case 'medium':
        return 'warning';
      case 'low':
        return 'success';
      default:
        return 'default';
    }
  };

  const getRiskIcon = (risk: string) => {
    switch (risk.toLowerCase()) {
      case 'high':
        return <ErrorIcon />;
      case 'medium':
        return <WarningIcon />;
      case 'low':
        return <CheckCircleIcon />;
      default:
        return null;
    }
  };

  const handleExport = async (format: string) => {
    try {
      await window.electronAPI.exportAnalysis(analysis, format);
      setExportAnchor(null);
    } catch (err) {
      console.error('Export failed:', err);
    }
  };

  return (
    <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
      <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 3 }}>
        <Button startIcon={<ArrowBackIcon />} onClick={onBack}>
          Back
        </Button>
        <Box sx={{ flexGrow: 1 }} />
        <Button
          startIcon={<DownloadIcon />}
          variant="outlined"
          onClick={(e) => setExportAnchor(e.currentTarget)}
        >
          Export
        </Button>
        <Menu
          anchorEl={exportAnchor}
          open={Boolean(exportAnchor)}
          onClose={() => setExportAnchor(null)}
        >
          <MenuItem onClick={() => handleExport('txt')}>Export as TXT</MenuItem>
          <MenuItem onClick={() => handleExport('json')}>Export as JSON</MenuItem>
        </Menu>
      </Stack>

      <Stack spacing={3}>
        {/* Header */}
        <Card>
          <CardContent>
            <Typography variant="h5" gutterBottom>
              {analysis.fileName}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Analyzed on {new Date(analysis.timestamp).toLocaleString()}
            </Typography>
          </CardContent>
        </Card>

        {/* Summary */}
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Executive Summary
            </Typography>
            <Typography variant="body1" paragraph>
              {analysis.summary}
            </Typography>
          </CardContent>
        </Card>

        {/* Risk Assessment */}
        <Card>
          <CardContent>
            <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 2 }}>
              <Typography variant="h6">
                Risk Assessment
              </Typography>
              <Chip
                icon={getRiskIcon(analysis.riskAssessment.overallRisk)}
                label={`Overall Risk: ${analysis.riskAssessment.overallRisk}`}
                color={getRiskColor(analysis.riskAssessment.overallRisk) as any}
              />
            </Stack>

            <Stack spacing={2}>
              {analysis.riskAssessment.risks.map((risk: any, index: number) => (
                <Alert
                  key={index}
                  severity={getRiskColor(risk.severity) as any}
                  icon={getRiskIcon(risk.severity)}
                >
                  <Typography variant="subtitle2" fontWeight="bold">
                    {risk.category} - {risk.severity} Risk
                  </Typography>
                  <Typography variant="body2" paragraph>
                    {risk.description}
                  </Typography>
                  <Typography variant="body2" fontWeight="medium">
                    Recommendation: {risk.recommendation}
                  </Typography>
                </Alert>
              ))}
            </Stack>
          </CardContent>
        </Card>

        {/* Key Terms */}
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Key Terms
            </Typography>
            <List>
              {analysis.keyTerms.map((term: any, index: number) => (
                <React.Fragment key={index}>
                  {index > 0 && <Divider />}
                  <ListItem>
                    <ListItemText
                      primary={<Typography fontWeight="bold">{term.term}</Typography>}
                      secondary={term.description}
                    />
                  </ListItem>
                </React.Fragment>
              ))}
            </List>
          </CardContent>
        </Card>

        {/* Clauses */}
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Clause Analysis
            </Typography>
            <Stack spacing={2} sx={{ mt: 2 }}>
              {analysis.clauses.map((clause: any, index: number) => (
                <Box key={index}>
                  <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                    {clause.title}
                  </Typography>
                  <Typography variant="body2" paragraph>
                    {clause.analysis}
                  </Typography>
                  {clause.concerns && (
                    <Alert severity="warning" icon={<WarningIcon />}>
                      {clause.concerns}
                    </Alert>
                  )}
                  {index < analysis.clauses.length - 1 && <Divider sx={{ mt: 2 }} />}
                </Box>
              ))}
            </Stack>
          </CardContent>
        </Card>

        {/* Recommendations */}
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Recommendations
            </Typography>
            <List>
              {analysis.recommendations.map((rec: string, index: number) => (
                <ListItem key={index}>
                  <ListItemText primary={`${index + 1}. ${rec}`} />
                </ListItem>
              ))}
            </List>
          </CardContent>
        </Card>
      </Stack>
    </Box>
  );
};

export default AnalysisResults;
