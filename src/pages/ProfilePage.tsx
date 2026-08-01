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
  Avatar,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tooltip,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import GitHubIcon from '@mui/icons-material/GitHub';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

import { PageHeader } from '../components/common/PageHeader';
import { useWorkspaceStore } from '../store/useWorkspaceStore';

export const ProfilePage: React.FC = () => {
  const { user, updateUserProfile, apiKeys, createApiKey, revokeApiKey, showSnackbar } =
    useWorkspaceStore();

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [department, setDepartment] = useState(user?.department || '');

  const [newKeyDialogOpen, setNewKeyDialogOpen] = useState(false);
  const [keyName, setKeyName] = useState('');

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({ name, email, department });
    showSnackbar('Profile information updated successfully!', 'success');
  };

  const handleCreateKey = () => {
    if (!keyName.trim()) return;
    createApiKey(keyName);
    setNewKeyDialogOpen(false);
    setKeyName('');
  };

  return (
    <Box>
      <PageHeader
        title="User Profile & API Credentials"
        subtitle="Manage your personal identity, enterprise role, connected Workspace tools, and active API secret keys."
      />

      <Grid container spacing={3}>
        {/* PERSONAL INFO & AVATAR */}
        <Grid size={{ xs: 12, lg: 6 }}>
          <Card sx={{ borderRadius: 3, mb: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                Personal Information
              </Typography>

              <form onSubmit={handleSaveProfile}>
                <Stack spacing={2.5}>
                  <Stack direction="row" spacing={2.5} sx={{ alignItems: 'center' }}>
                    <Avatar src={user?.avatar} sx={{ width: 64, height: 64, border: '3px solid #2563EB' }} />
                    <Box>
                      <Button variant="outlined" size="small">
                        Change Avatar
                      </Button>
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
                        JPG, PNG up to 5MB
                      </Typography>
                    </Box>
                  </Stack>

                  <TextField fullWidth label="Full Name" value={name} onChange={(e) => setName(e.target.value)} />
                  <TextField fullWidth label="Work Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                  <TextField fullWidth label="Department" value={department} onChange={(e) => setDepartment(e.target.value)} />

                  <Button type="submit" variant="contained" sx={{ width: 160 }}>
                    Save Changes
                  </Button>
                </Stack>
              </form>
            </CardContent>
          </Card>
        </Grid>

        {/* CONNECTED ACCOUNTS */}
        <Grid size={{ xs: 12, lg: 6 }}>
          <Card sx={{ borderRadius: 3, mb: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                Connected Accounts & Integrations
              </Typography>

              <Stack spacing={2}>
                <Paper sx={{ p: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: 2 }}>
                  <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
                    <GitHubIcon />
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                        GitHub Organization
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Connected as @acme-corp-org
                      </Typography>
                    </Box>
                  </Stack>
                  <Chip icon={<CheckCircleIcon />} label="Connected" color="success" size="small" />
                </Paper>

                <Paper sx={{ p: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: 2 }}>
                  <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
                    <Box sx={{ color: '#E01E5A', fontWeight: 700 }}>Slack</Box>
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                        Slack Workspace
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        #nexus-ai-notifications
                      </Typography>
                    </Box>
                  </Stack>
                  <Chip icon={<CheckCircleIcon />} label="Connected" color="success" size="small" />
                </Paper>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        {/* API KEY MANAGEMENT TABLE */}
        <Grid size={12}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Stack direction="row" sx={{ mb: 2, justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    Workspace Secret API Keys
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    API keys used by backend pipelines to authenticate against NexusAI model proxies
                  </Typography>
                </Box>
                <Button variant="contained" startIcon={<AddIcon />} onClick={() => setNewKeyDialogOpen(true)}>
                  Create New API Key
                </Button>
              </Stack>

              <Table sx={{ minWidth: 650 }}>
                <TableHead>
                  <TableRow>
                    <TableCell>Key Name</TableCell>
                    <TableCell>Key Secret Mask</TableCell>
                    <TableCell>Created Date</TableCell>
                    <TableCell>Last Used</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {apiKeys.map((k) => (
                    <TableRow key={k.id}>
                      <TableCell sx={{ fontWeight: 600 }}>{k.name}</TableCell>
                      <TableCell sx={{ fontFamily: 'monospace' }}>{k.keyMasked}</TableCell>
                      <TableCell>{k.created}</TableCell>
                      <TableCell>{k.lastUsed}</TableCell>
                      <TableCell>
                        <Chip
                          label={k.status}
                          color={k.status === 'Active' ? 'success' : 'error'}
                          size="small"
                          sx={{ height: 20, fontWeight: 700 }}
                        />
                      </TableCell>
                      <TableCell align="right">
                        <Stack direction="row" spacing={1} sx={{ justifyContent: 'flex-end' }}>
                          <Tooltip title="Copy Key">
                            <IconButton size="small" onClick={() => showSnackbar('Copied API key token!', 'success')}>
                              <ContentCopyIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>

                          {k.status === 'Active' && (
                            <Button size="small" color="error" onClick={() => revokeApiKey(k.id)}>
                              Revoke
                            </Button>
                          )}
                        </Stack>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* NEW API KEY MODAL */}
      <Dialog open={newKeyDialogOpen} onClose={() => setNewKeyDialogOpen(false)} fullWidth maxWidth="xs">
        <DialogTitle sx={{ fontWeight: 700 }}>Generate Secret API Key</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            fullWidth
            label="API Key Description Name"
            placeholder="e.g. Staging Server Key"
            value={keyName}
            onChange={(e) => setKeyName(e.target.value)}
            sx={{ mt: 1 }}
          />
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setNewKeyDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleCreateKey}>
            Generate Key
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
