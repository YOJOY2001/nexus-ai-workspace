import React, { useState } from 'react';
import {
  Grid,
  Box,
  Typography,
  Card,
  CardContent,
  Paper,
  Stack,
  Button,
  TextField,
  Switch,
  FormControlLabel,
  MenuItem,
  Slider,
  Divider,
  Chip,
} from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';

import { PageHeader } from '../components/common/PageHeader';
import { useWorkspaceStore } from '../store/useWorkspaceStore';

export const SettingsPage: React.FC = () => {
  const { activeWorkspace, setActiveWorkspace, showSnackbar } = useWorkspaceStore();

  const [wsName, setWsName] = useState(activeWorkspace);
  const [defaultModel, setDefaultModel] = useState('gemini-2.5-flash');
  const [temperature, setTemperature] = useState(0.3);

  const handleSave = () => {
    setActiveWorkspace(wsName);
    showSnackbar('Workspace settings saved!', 'success');
  };

  return (
    <Box>
      <PageHeader
        title="Workspace Settings & AI Controls"
        subtitle="Configure enterprise model default routing, safety thresholds, token limits, billing tiers, and single sign-on."
        actions={
          <Button variant="contained" startIcon={<SaveIcon />} onClick={handleSave}>
            Save Changes
          </Button>
        }
      />

      <Grid container spacing={3}>
        {/* CUSTOM GEMINI API KEY */}
        <Grid size={{ xs: 12 }}>
          <Card sx={{ borderRadius: 3, mb: 1 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                Custom Gemini API Key
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Override the workspace default key. Your key is stored securely in your browser's local storage and is never sent to our servers.
              </Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ alignItems: 'center' }}>
                <TextField
                  fullWidth
                  type="password"
                  label="Gemini API Key"
                  placeholder="AIzaSy..."
                  value={localStorage.getItem('nexus_custom_gemini_key') || ''}
                  onChange={(e) => {
                    if (e.target.value) {
                      localStorage.setItem('nexus_custom_gemini_key', e.target.value);
                    } else {
                      localStorage.removeItem('nexus_custom_gemini_key');
                    }
                    window.dispatchEvent(new Event('storage'));
                  }}
                  helperText="Leave empty to use the simulated demo mode or default environment key."
                />
                <Button 
                  variant="outlined" 
                  onClick={() => {
                    showSnackbar('Local API key setting refreshed! Reloading AI client...', 'info');
                    setTimeout(() => window.location.reload(), 800);
                  }}
                  sx={{ whiteSpace: 'nowrap', height: 56, mb: '23px !important' }}
                >
                  Apply & Reload
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        {/* WORKSPACE & AI MODEL PREFERENCES */}
        <Grid size={{ xs: 12, lg: 6 }}>
          <Card sx={{ borderRadius: 3, mb: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                General Workspace Configuration
              </Typography>

              <Stack spacing={2.5}>
                <TextField
                  fullWidth
                  label="Workspace Name"
                  value={wsName}
                  onChange={(e) => setWsName(e.target.value)}
                />

                <TextField
                  fullWidth
                  label="Custom Domain"
                  defaultValue="ai.acme-corp.io"
                  helperText="Configured via Cloud Run CNAME proxy"
                />

                <Divider sx={{ my: 1 }} />

                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                  AI Model Default Routing
                </Typography>

                <TextField
                  select
                  fullWidth
                  label="Default Workspace AI Model"
                  value={defaultModel}
                  onChange={(e) => setDefaultModel(e.target.value)}
                >
                  <MenuItem value="gemini-2.5-flash">Gemini 2.5 Flash (Fastest / Low Latency)</MenuItem>
                  <MenuItem value="gemini-2.5-pro">Gemini 2.5 Pro (Complex Reasoning)</MenuItem>
                  <MenuItem value="claude-3.5-sonnet">Claude 3.5 Sonnet</MenuItem>
                  <MenuItem value="gpt-4o-enterprise">GPT-4o Enterprise</MenuItem>
                </TextField>

                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                    Default Model Temperature: {temperature}
                  </Typography>
                  <Slider
                    value={temperature}
                    min={0.0}
                    max={1.0}
                    step={0.1}
                    onChange={(_, val) => setTemperature(val as number)}
                    valueLabelDisplay="auto"
                  />
                  <Typography variant="caption" color="text.secondary">
                    Lower values produce precise, deterministic responses suitable for code and legal analysis.
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        {/* BILLING & SUBSCRIPTION PLAN */}
        <Grid size={{ xs: 12, lg: 6 }}>
          <Card sx={{ borderRadius: 3, mb: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Stack direction="row" sx={{ mb: 2, justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  Billing Plan & Quota Limits
                </Typography>
                <Chip label="Enterprise Tier" color="primary" sx={{ fontWeight: 700 }} />
              </Stack>

              <Paper sx={{ p: 2.5, mb: 2.5, backgroundColor: 'rgba(37, 99, 235, 0.08)', borderRadius: 2 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'primary.main', mb: 0.5 }}>
                  100,000 Enterprise Token Quota / Month
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  84,200 tokens remaining in current billing cycle. Resets on Aug 01, 2026.
                </Typography>
              </Paper>

              <Stack spacing={2}>
                <FormControlLabel control={<Switch defaultChecked />} label="Auto-renew monthly token top-ups" />
                <FormControlLabel control={<Switch defaultChecked />} label="Send email alert at 80% quota consumption" />

                <Divider sx={{ my: 1 }} />

                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                  Security & SAML SSO
                </Typography>
                <FormControlLabel control={<Switch defaultChecked />} label="Enforce SAML 2.0 / Okta Single Sign-On" />
                <FormControlLabel control={<Switch defaultChecked />} label="Mandate 2FA for all Workspace Members" />
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};
