import React, { useState } from 'react';
import {
  Grid,
  Box,
  Typography,
  Card,
  CardContent,
  Stack,
  Button,
  Chip,
  List,
  Avatar,
  Switch,
  FormControlLabel,
  Paper,
} from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import GroupIcon from '@mui/icons-material/Group';
import CheckIcon from '@mui/icons-material/Check';
import DeleteSweepIcon from '@mui/icons-material/DeleteSweep';

import { PageHeader } from '../components/common/PageHeader';
import { useWorkspaceStore } from '../store/useWorkspaceStore';

export const NotificationsPage: React.FC = () => {
  const {
    notifications,
    markNotificationAsRead,
    markAllNotificationsRead,
    clearNotifications,
  } = useWorkspaceStore();

  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const filtered = notifications.filter((n) => (filter === 'unread' ? !n.read : true));

  return (
    <Box>
      <PageHeader
        title="Notifications Center"
        subtitle="Stay updated on AI model latency upgrades, token expenditure alerts, and team invitation activity."
        actions={
          <Stack direction="row" spacing={1}>
            <Button variant="outlined" startIcon={<CheckIcon />} onClick={markAllNotificationsRead}>
              Mark All Read
            </Button>
            <Button variant="outlined" color="error" startIcon={<DeleteSweepIcon />} onClick={clearNotifications}>
              Clear All
            </Button>
          </Stack>
        }
      />

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, lg: 8 }}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                <Chip
                  label={`All (${notifications.length})`}
                  color={filter === 'all' ? 'primary' : 'default'}
                  onClick={() => setFilter('all')}
                  sx={{ cursor: 'pointer', fontWeight: 600 }}
                />
                <Chip
                  label={`Unread (${notifications.filter((n) => !n.read).length})`}
                  color={filter === 'unread' ? 'primary' : 'default'}
                  onClick={() => setFilter('unread')}
                  sx={{ cursor: 'pointer', fontWeight: 600 }}
                />
              </Stack>

              <List disablePadding>
                {filtered.map((n) => (
                  <Paper
                    key={n.id}
                    sx={{
                      p: 2,
                      mb: 1.5,
                      borderRadius: 2,
                      backgroundColor: n.read ? 'rgba(15, 23, 42, 0.3)' : 'rgba(37, 99, 235, 0.1)',
                      border: '1px solid',
                      borderColor: n.read ? 'divider' : 'primary.main',
                      cursor: 'pointer',
                    }}
                    onClick={() => markNotificationAsRead(n.id)}
                  >
                    <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
                      <Avatar
                        sx={{
                          bgcolor:
                            n.type === 'ai'
                              ? '#2563EB'
                              : n.type === 'billing'
                              ? '#F59E0B'
                              : '#7C3AED',
                        }}
                      >
                        {n.type === 'ai' ? (
                          <AutoAwesomeIcon fontSize="small" />
                        ) : n.type === 'billing' ? (
                          <CreditCardIcon fontSize="small" />
                        ) : (
                          <GroupIcon fontSize="small" />
                        )}
                      </Avatar>

                      <Box sx={{ flexGrow: 1 }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                          {n.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {n.message}
                        </Typography>
                      </Box>

                      <Typography variant="caption" color="text.secondary">
                        {n.timestamp}
                      </Typography>
                    </Stack>
                  </Paper>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, lg: 4 }}>
          <Paper sx={{ p: 3, borderRadius: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
              Notification Preferences
            </Typography>

            <Stack spacing={2}>
              <FormControlLabel control={<Switch defaultChecked />} label="AI Model Upgrades" />
              <FormControlLabel control={<Switch defaultChecked />} label="Token Quota Low Balance Warnings" />
              <FormControlLabel control={<Switch defaultChecked />} label="Team Member Task Assignments" />
              <FormControlLabel control={<Switch />} label="Marketing & Product Updates" />
            </Stack>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};
