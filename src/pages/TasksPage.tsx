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
  Avatar,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Tooltip,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

import { PageHeader } from '../components/common/PageHeader';
import { useWorkspaceStore } from '../store/useWorkspaceStore';
import { TaskItem } from '../types';

const COLUMNS: TaskItem['status'][] = ['Todo', 'In Progress', 'Review', 'Completed'];

const PRIORITY_COLORS: Record<TaskItem['priority'], 'error' | 'warning' | 'info' | 'default'> = {
  Urgent: 'error',
  High: 'warning',
  Medium: 'info',
  Low: 'default',
};

export const TasksPage: React.FC = () => {
  const { tasks, addTask, updateTaskStatus, deleteTask, user } = useWorkspaceStore();

  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newPriority, setNewPriority] = useState<TaskItem['priority']>('High');
  const [newDueDate, setNewDueDate] = useState('Jul 29, 2026');

  const handleCreateTask = () => {
    if (!newTitle.trim()) return;

    addTask({
      title: newTitle,
      description: newDesc,
      status: 'Todo',
      priority: newPriority,
      assignee: { name: user?.name || 'Alex Morgan', avatar: user?.avatar || '' },
      dueDate: newDueDate,
      labels: ['Workspace', 'AI Task'],
      aiEstimatedHours: 3.5,
    });

    setAddDialogOpen(false);
    setNewTitle('');
    setNewDesc('');
  };

  const moveTask = (id: string, currentStatus: TaskItem['status'], direction: 'next' | 'prev') => {
    const currentIndex = COLUMNS.indexOf(currentStatus);
    const nextIndex = direction === 'next' ? currentIndex + 1 : currentIndex - 1;
    if (nextIndex >= 0 && nextIndex < COLUMNS.length) {
      updateTaskStatus(id, COLUMNS[nextIndex]);
    }
  };

  return (
    <Box>
      <PageHeader
        title="Tasks Kanban Board"
        subtitle="Manage engineering sprints, AI model fine-tuning tasks, and team deliverables with automated effort estimates."
        actions={
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => setAddDialogOpen(true)}>
            Add Task
          </Button>
        }
      />

      {/* KANBAN BOARD COLUMNS GRID */}
      <Grid container spacing={2.5}>
        {COLUMNS.map((column) => {
          const colTasks = tasks.filter((t) => t.status === column);
          return (
            <Grid key={column} size={{ xs: 12, sm: 6, md: 3 }}>
              <Box
                sx={{
                  p: 2,
                  borderRadius: 3,
                  backgroundColor: 'rgba(15, 23, 42, 0.4)',
                  border: '1px solid',
                  borderColor: 'divider',
                  minHeight: 520,
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <Stack direction="row" sx={{ mb: 2, justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                    {column}
                  </Typography>
                  <Chip label={colTasks.length} size="small" sx={{ fontWeight: 700, height: 22 }} />
                </Stack>

                <Stack spacing={2} sx={{ flexGrow: 1 }}>
                  {colTasks.map((task) => (
                    <Card
                      key={task.id}
                      sx={{
                        borderRadius: 2.5,
                        backgroundColor: 'background.paper',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                      }}
                    >
                      <CardContent sx={{ p: 2 }}>
                        <Stack direction="row" sx={{ mb: 1, justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <Chip
                            label={task.priority}
                            color={PRIORITY_COLORS[task.priority]}
                            size="small"
                            sx={{ height: 20, fontSize: '0.7rem', fontWeight: 700 }}
                          />
                          <IconButton size="small" onClick={() => deleteTask(task.id)} color="error">
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </Stack>

                        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                          {task.title}
                        </Typography>

                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2, fontSize: '0.825rem' }}>
                          {task.description}
                        </Typography>

                        <Stack direction="row" spacing={0.5} sx={{ mb: 2 }}>
                          {task.labels.map((l) => (
                            <Chip key={l} label={l} size="small" variant="outlined" sx={{ height: 18, fontSize: '0.65rem' }} />
                          ))}
                        </Stack>

                        <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
                          <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                            <Avatar src={task.assignee.avatar} sx={{ width: 24, height: 24 }} />
                            <Typography variant="caption" color="text.secondary">
                              {task.dueDate}
                            </Typography>
                          </Stack>

                          <Stack direction="row" spacing={0.5}>
                            {column !== 'Todo' && (
                              <Tooltip title="Move Left">
                                <IconButton size="small" onClick={() => moveTask(task.id, task.status, 'prev')}>
                                  <ArrowBackIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            )}
                            {column !== 'Completed' && (
                              <Tooltip title="Move Right">
                                <IconButton size="small" onClick={() => moveTask(task.id, task.status, 'next')}>
                                  <ArrowForwardIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            )}
                          </Stack>
                        </Stack>
                      </CardContent>
                    </Card>
                  ))}
                </Stack>
              </Box>
            </Grid>
          );
        })}
      </Grid>

      {/* ADD TASK DIALOG */}
      <Dialog open={addDialogOpen} onClose={() => setAddDialogOpen(false)} fullWidth maxWidth="xs">
        <DialogTitle sx={{ fontWeight: 700 }}>Add New Kanban Task</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField fullWidth label="Task Title" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} />
            <TextField fullWidth multiline rows={3} label="Task Description" value={newDesc} onChange={(e) => setNewDesc(e.target.value)} />
            <TextField fullWidth select label="Priority" value={newPriority} onChange={(e) => setNewPriority(e.target.value as any)}>
              <MenuItem value="Urgent">Urgent</MenuItem>
              <MenuItem value="High">High</MenuItem>
              <MenuItem value="Medium">Medium</MenuItem>
              <MenuItem value="Low">Low</MenuItem>
            </TextField>
            <TextField fullWidth label="Due Date" value={newDueDate} onChange={(e) => setNewDueDate(e.target.value)} />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setAddDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleCreateTask}>
            Create Task
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
