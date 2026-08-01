import React, { useState } from 'react';
import {
  Grid,
  Box,
  Typography,
  Card,
  CardContent,
  Stack,
  Button,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  MenuItem,
  TextField,
  Avatar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import ToggleOnIcon from '@mui/icons-material/ToggleOn';
import ToggleOffIcon from '@mui/icons-material/ToggleOff';

import { PageHeader } from '../components/common/PageHeader';
import { useWorkspaceStore } from '../store/useWorkspaceStore';
import { AdminUser } from '../types';

export const AdminPanelPage: React.FC = () => {
  const { adminUsers, updateUserRole, toggleUserStatus, auditLogs, showSnackbar } =
    useWorkspaceStore();

  const [inviteDialogOpen, setInviteDialogOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<AdminUser['role']>('Member');

  const handleSendInvite = () => {
    if (!inviteEmail.trim()) return;
    showSnackbar(`Invitation sent to ${inviteEmail}!`, 'success');
    setInviteDialogOpen(false);
    setInviteEmail('');
  };

  return (
    <Box>
      <PageHeader
        title="Enterprise Admin Governance Panel"
        subtitle="Manage user roles, granular team permissions, SOC2 security audit logs, and organization-wide model distribution."
        actions={
          <Button variant="contained" startIcon={<PersonAddIcon />} onClick={() => setInviteDialogOpen(true)}>
            Invite New User
          </Button>
        }
      />

      <Grid container spacing={3}>
        {/* TEAM USERS & ROLES TABLE */}
        <Grid size={12}>
          <Card sx={{ borderRadius: 3, mb: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                Workspace User Members ({adminUsers.length})
              </Typography>

              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>User</TableCell>
                    <TableCell>Role</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Last Active</TableCell>
                    <TableCell>Token Consumption</TableCell>
                    <TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {adminUsers.map((u) => (
                    <TableRow key={u.id}>
                      <TableCell>
                        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                          <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main' }}>
                            {u.name.charAt(0)}
                          </Avatar>
                          <Box>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              {u.name}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {u.email}
                            </Typography>
                          </Box>
                        </Stack>
                      </TableCell>
                      <TableCell>
                        <TextField
                          select
                          size="small"
                          value={u.role}
                          onChange={(e) => updateUserRole(u.id, e.target.value as any)}
                          sx={{ width: 120, '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                        >
                          <MenuItem value="Owner">Owner</MenuItem>
                          <MenuItem value="Admin">Admin</MenuItem>
                          <MenuItem value="Member">Member</MenuItem>
                          <MenuItem value="Guest">Guest</MenuItem>
                        </TextField>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={u.status}
                          color={u.status === 'Active' ? 'success' : 'default'}
                          size="small"
                          sx={{ height: 20, fontWeight: 700 }}
                        />
                      </TableCell>
                      <TableCell>{u.lastActive}</TableCell>
                      <TableCell>{u.tokenUsage.toLocaleString()} tokens</TableCell>
                      <TableCell align="right">
                        <IconButton color={u.status === 'Active' ? 'success' : 'default'} onClick={() => toggleUserStatus(u.id)}>
                          {u.status === 'Active' ? <ToggleOnIcon fontSize="large" /> : <ToggleOffIcon fontSize="large" />}
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </Grid>

        {/* AUDIT & SECURITY LOGS */}
        <Grid size={12}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                SOC2 Audit & Security Logs
              </Typography>

              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Timestamp</TableCell>
                    <TableCell>User</TableCell>
                    <TableCell>Action Event</TableCell>
                    <TableCell>IP Address</TableCell>
                    <TableCell align="right">Status</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {auditLogs.map((log) => (
                    <TableRow key={log.id}>
                      <TableCell sx={{ fontFamily: 'monospace' }}>{log.timestamp}</TableCell>
                      <TableCell>{log.user}</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>{log.action}</TableCell>
                      <TableCell sx={{ fontFamily: 'monospace' }}>{log.ipAddress}</TableCell>
                      <TableCell align="right">
                        <Chip label={log.status} color="success" size="small" sx={{ height: 20, fontWeight: 700 }} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* INVITE USER DIALOG */}
      <Dialog open={inviteDialogOpen} onClose={() => setInviteDialogOpen(false)} fullWidth maxWidth="xs">
        <DialogTitle sx={{ fontWeight: 700 }}>Invite Workspace Member</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              fullWidth
              label="Member Work Email"
              value={inviteEmail}
              onChange={(e) => setInviteEmail(e.target.value)}
            />
            <TextField
              select
              fullWidth
              label="Assigned Role"
              value={inviteRole}
              onChange={(e) => setInviteRole(e.target.value as any)}
            >
              <MenuItem value="Admin">Admin</MenuItem>
              <MenuItem value="Member">Member</MenuItem>
              <MenuItem value="Guest">Guest</MenuItem>
            </TextField>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setInviteDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSendInvite}>
            Send Invite
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
