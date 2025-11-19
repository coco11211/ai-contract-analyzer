import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Stack,
  Divider,
  Chip,
  List,
  ListItem,
  ListItemIcon,
  ListItemText
} from '@mui/material';
import {
  Description as DescriptionIcon,
  Security as SecurityIcon,
  Speed as SpeedIcon,
  CloudQueue as CloudQueueIcon,
  CheckCircle as CheckCircleIcon
} from '@mui/icons-material';

const AboutTab: React.FC = () => {
  return (
    <Box sx={{ height: '100%', overflow: 'auto', p: 3 }}>
      <Card sx={{ maxWidth: 800, mx: 'auto' }}>
        <CardContent>
          <Stack spacing={3}>
            {/* Header */}
            <Box sx={{ textAlign: 'center' }}>
              <DescriptionIcon sx={{ fontSize: 64, color: 'primary.main', mb: 2 }} />
              <Typography variant="h4" gutterBottom>
                AI Contract Analyzer
              </Typography>
              <Typography variant="h6" color="text.secondary" gutterBottom>
                Version 1.0.0
              </Typography>
              <Stack direction="row" spacing={1} justifyContent="center" sx={{ mt: 2 }}>
                <Chip label="Windows 11" color="primary" />
                <Chip label="Production Ready" color="success" />
                <Chip label="AI Powered" color="secondary" />
              </Stack>
            </Box>

            <Divider />

            {/* Description */}
            <Box>
              <Typography variant="h6" gutterBottom>
                About This Application
              </Typography>
              <Typography variant="body1" paragraph>
                AI Contract Analyzer is a professional-grade Windows 11 application that leverages
                advanced AI technology to analyze legal contracts and provide comprehensive insights.
              </Typography>
              <Typography variant="body1" paragraph>
                Built with Electron, React, and TypeScript, this application provides a modern,
                intuitive interface for contract analysis while maintaining enterprise-level
                security and performance standards.
              </Typography>
            </Box>

            <Divider />

            {/* Features */}
            <Box>
              <Typography variant="h6" gutterBottom>
                Key Features
              </Typography>
              <List>
                <ListItem>
                  <ListItemIcon>
                    <CheckCircleIcon color="success" />
                  </ListItemIcon>
                  <ListItemText
                    primary="AI-Powered Analysis"
                    secondary="Leverages Claude 3.5 Sonnet for deep contract understanding"
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <SecurityIcon color="primary" />
                  </ListItemIcon>
                  <ListItemText
                    primary="Comprehensive Risk Assessment"
                    secondary="Identifies potential risks and provides actionable recommendations"
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <SpeedIcon color="primary" />
                  </ListItemIcon>
                  <ListItemText
                    primary="Fast & Efficient"
                    secondary="Analyze contracts in seconds with optimized performance"
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <CloudQueueIcon color="primary" />
                  </ListItemIcon>
                  <ListItemText
                    primary="Local Storage"
                    secondary="All analyses are stored locally with SQLite database"
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <DescriptionIcon color="primary" />
                  </ListItemIcon>
                  <ListItemText
                    primary="Multiple Format Support"
                    secondary="Supports PDF, DOCX, and TXT document formats"
                  />
                </ListItem>
              </List>
            </Box>

            <Divider />

            {/* Technology Stack */}
            <Box>
              <Typography variant="h6" gutterBottom>
                Technology Stack
              </Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                <Chip label="Electron" variant="outlined" />
                <Chip label="React" variant="outlined" />
                <Chip label="TypeScript" variant="outlined" />
                <Chip label="Material-UI" variant="outlined" />
                <Chip label="SQLite" variant="outlined" />
                <Chip label="Claude AI" variant="outlined" />
              </Stack>
            </Box>

            <Divider />

            {/* License */}
            <Box>
              <Typography variant="h6" gutterBottom>
                License
              </Typography>
              <Typography variant="body2" color="text.secondary">
                MIT License - Copyright (c) 2024 AI Contract Analyzer Team
              </Typography>
            </Box>

            {/* Footer */}
            <Box sx={{ textAlign: 'center', pt: 2 }}>
              <Typography variant="body2" color="text.secondary">
                Built for Windows 11 | Optimized for Professional Use
              </Typography>
            </Box>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default AboutTab;
