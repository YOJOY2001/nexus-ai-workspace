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
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  List,
} from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import AddIcon from '@mui/icons-material/Add';

import { PageHeader } from '../components/common/PageHeader';
import { useWorkspaceStore } from '../store/useWorkspaceStore';
import { CalendarEvent } from '../types';

export const CalendarPage: React.FC = () => {
  const { calendarEvents, addCalendarEvent } = useWorkspaceStore();

  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [type, setType] = useState<CalendarEvent['type']>('Meeting');
  const [date, setDate] = useState('2026-07-26');
  const [time, setTime] = useState('02:00 PM');
  const [agenda, setAgenda] = useState('');

  const handleGenerateAgenda = () => {
    setAgenda(`AI Generated Agenda:\n1. Review quarterly token consumption\n2. Approve SOC2 compliance checklist\n3. Assign Q3 engineering tasks.`);
  };

  const handleCreate = () => {
    if (!title.trim()) return;

    addCalendarEvent({
      title,
      type,
      date,
      time,
      aiAgenda: agenda,
    });

    setAddDialogOpen(false);
    setTitle('');
    setAgenda('');
  };

  const daysInMonth = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <Box>
      <PageHeader
        title="Calendar & AI Reminders"
        subtitle="Schedule workspace meetings, track SOC2 submission deadlines, and generate AI meeting agendas."
        actions={
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => setAddDialogOpen(true)}>
            Schedule Meeting
          </Button>
        }
      />

      <Grid container spacing={3}>
        {/* CALENDAR MONTHLY GRID */}
        <Grid size={{ xs: 12, lg: 8 }}>
          <Paper sx={{ p: 3, borderRadius: 3 }}>
            <Stack direction="row" sx={{ mb: 3, justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                July 2026
              </Typography>
              <Stack direction="row" spacing={1}>
                <Chip label="Monthly View" color="primary" size="small" />
                <Chip label="Weekly View" variant="outlined" size="small" />
              </Stack>
            </Stack>

            {/* Days Header */}
            <Grid container spacing={1} sx={{ mb: 1, textAlign: 'center' }}>
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                <Grid key={day} size={{ xs: 1.71 }}>
                  <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary' }}>
                    {day}
                  </Typography>
                </Grid>
              ))}
            </Grid>

            {/* Calendar Cells */}
            <Grid container spacing={1}>
              {daysInMonth.map((day) => {
                const isToday = day === 22;
                const hasEvent = day === 22 || day === 25;
                return (
                  <Grid key={day} size={{ xs: 1.71 }}>
                    <Paper
                      sx={{
                        p: 1,
                        height: 70,
                        backgroundColor: isToday ? 'rgba(37, 99, 235, 0.15)' : 'rgba(15, 23, 42, 0.4)',
                        border: '1px solid',
                        borderColor: isToday ? 'primary.main' : 'divider',
                        borderRadius: 2,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                      }}
                    >
                      <Typography
                        variant="caption"
                        sx={{ fontWeight: isToday ? 700 : 500, color: isToday ? 'primary.main' : 'text.primary' }}
                      >
                        {day}
                      </Typography>

                      {hasEvent && (
                        <Chip
                          label={day === 22 ? 'Sync' : 'Audit'}
                          size="small"
                          color={day === 22 ? 'primary' : 'warning'}
                          sx={{ height: 18, fontSize: '0.65rem', fontWeight: 700 }}
                        />
                      )}
                    </Paper>
                  </Grid>
                );
              })}
            </Grid>
          </Paper>
        </Grid>

        {/* UPCOMING EVENTS & AI DEADLINES */}
        <Grid size={{ xs: 12, lg: 4 }}>
          <Card sx={{ borderRadius: 3, height: '100%' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                Upcoming Schedule & Deadlines
              </Typography>

              <List disablePadding>
                {calendarEvents.map((evt) => (
                  <Paper key={evt.id} sx={{ p: 2, mb: 2, borderRadius: 2, backgroundColor: 'rgba(15, 23, 42, 0.5)' }}>
                    <Stack direction="row" sx={{ mb: 1, justifyContent: 'space-between', alignItems: 'center' }}>
                      <Chip label={evt.type} color={evt.type === 'Meeting' ? 'primary' : 'warning'} size="small" />
                      <Typography variant="caption" color="text.secondary">
                        {evt.time}
                      </Typography>
                    </Stack>

                    <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 0.5 }}>
                      {evt.title}
                    </Typography>

                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
                      Date: {evt.date}
                    </Typography>

                    {evt.aiAgenda && (
                      <Paper sx={{ p: 1, backgroundColor: 'rgba(37, 99, 235, 0.08)', fontSize: '0.78rem' }}>
                        <strong>Agenda:</strong> {evt.aiAgenda}
                      </Paper>
                    )}
                  </Paper>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* SCHEDULE MODAL */}
      <Dialog open={addDialogOpen} onClose={() => setAddDialogOpen(false)} fullWidth maxWidth="xs">
        <DialogTitle sx={{ fontWeight: 700 }}>Schedule Meeting / Event</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField fullWidth label="Event Title" value={title} onChange={(e) => setTitle(e.target.value)} />
            <TextField fullWidth select label="Event Type" value={type} onChange={(e) => setType(e.target.value as any)}>
              <MenuItem value="Meeting">Meeting</MenuItem>
              <MenuItem value="AI Deadline">AI Deadline</MenuItem>
              <MenuItem value="Reminder">Reminder</MenuItem>
            </TextField>
            <TextField fullWidth label="Date" value={date} onChange={(e) => setDate(e.target.value)} />
            <TextField fullWidth label="Time" value={time} onChange={(e) => setTime(e.target.value)} />

            <Box>
              <Stack direction="row" sx={{ mb: 1, justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="caption" sx={{ fontWeight: 600 }}>
                  AI Agenda Generator
                </Typography>
                <Button size="small" startIcon={<AutoAwesomeIcon />} onClick={handleGenerateAgenda}>
                  Auto-Generate
                </Button>
              </Stack>
              <TextField fullWidth multiline rows={3} value={agenda} onChange={(e) => setAgenda(e.target.value)} />
            </Box>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setAddDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleCreate}>
            Save Event
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
