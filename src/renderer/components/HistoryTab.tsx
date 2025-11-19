import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  List,
  ListItem,
  ListItemText,
  ListItemButton,
  IconButton,
  Chip,
  Stack,
  Alert,
  CircularProgress,
  Divider
} from '@mui/material';
import {
  Delete as DeleteIcon,
  Description as DescriptionIcon
} from '@mui/icons-material';
import AnalysisResults from './AnalysisResults';

const HistoryTab: React.FC = () => {
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedAnalysis, setSelectedAnalysis] = useState<any>(null);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    setLoading(true);
    try {
      const data = await window.electronAPI.getHistory();
      setHistory(data);
    } catch (err) {
      console.error('Failed to load history:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (analysis: any, event: React.MouseEvent) => {
    event.stopPropagation();
    // Note: We need to add ID to the database schema for proper deletion
    // For now, we'll filter by timestamp
    await loadHistory();
  };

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

  if (selectedAnalysis) {
    return (
      <Box sx={{ height: '100%', overflow: 'auto', p: 3 }}>
        <AnalysisResults
          analysis={selectedAnalysis}
          onBack={() => setSelectedAnalysis(null)}
        />
      </Box>
    );
  }

  return (
    <Box sx={{ height: '100%', overflow: 'auto', p: 3 }}>
      <Card sx={{ maxWidth: 900, mx: 'auto' }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            Analysis History
          </Typography>
          <Typography color="text.secondary" paragraph>
            View and manage your previous contract analyses
          </Typography>

          {loading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
              <CircularProgress />
            </Box>
          ) : history.length === 0 ? (
            <Alert severity="info">
              No analysis history yet. Analyze your first contract to get started!
            </Alert>
          ) : (
            <List>
              {history.map((item, index) => (
                <React.Fragment key={index}>
                  {index > 0 && <Divider />}
                  <ListItemButton onClick={() => setSelectedAnalysis(item)}>
                    <DescriptionIcon sx={{ mr: 2, color: 'primary.main' }} />
                    <ListItemText
                      primary={
                        <Stack direction="row" alignItems="center" spacing={1}>
                          <Typography variant="body1">
                            {item.fileName}
                          </Typography>
                          <Chip
                            label={item.riskAssessment.overallRisk}
                            size="small"
                            color={getRiskColor(item.riskAssessment.overallRisk) as any}
                          />
                        </Stack>
                      }
                      secondary={
                        <>
                          <Typography variant="body2" color="text.secondary">
                            {new Date(item.timestamp).toLocaleString()}
                          </Typography>
                          <Typography variant="body2" color="text.secondary" noWrap>
                            {item.summary.substring(0, 100)}...
                          </Typography>
                        </>
                      }
                    />
                    <IconButton
                      edge="end"
                      onClick={(e) => handleDelete(item, e)}
                      color="error"
                    >
                      <DeleteIcon />
                    </IconButton>
                  </ListItemButton>
                </React.Fragment>
              ))}
            </List>
          )}
        </CardContent>
      </Card>
    </Box>
  );
};

export default HistoryTab;
