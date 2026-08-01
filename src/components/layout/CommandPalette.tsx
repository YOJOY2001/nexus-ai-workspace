import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  InputBase,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Box,
  Divider,
  Chip,
  Stack,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import DashboardIcon from '@mui/icons-material/Dashboard';
import ChatIcon from '@mui/icons-material/Chat';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import DescriptionIcon from '@mui/icons-material/Description';
import ImageIcon from '@mui/icons-material/Image';
import CodeIcon from '@mui/icons-material/Code';
import TaskAltIcon from '@mui/icons-material/TaskAlt';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import SettingsIcon from '@mui/icons-material/Settings';
import AddIcon from '@mui/icons-material/Add';

import { useWorkspaceStore } from '../../store/useWorkspaceStore';
import { PageRoute } from '../../types';

export const CommandPalette: React.FC = () => {
  const { commandPaletteOpen, setCommandPaletteOpen, setPage, createNewChat, prompts, documents } =
    useWorkspaceStore();

  const [query, setQuery] = useState('');

  // Keyboard shortcut listener for Cmd+K or Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCommandPaletteOpen(!commandPaletteOpen);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [commandPaletteOpen, setCommandPaletteOpen]);

  const navigationCommands: { title: string; page: PageRoute; icon: React.ReactNode; category: string }[] = [
    { title: 'Go to Dashboard', page: 'dashboard', icon: <DashboardIcon fontSize="small" />, category: 'Navigation' },
    { title: 'Open AI Chat Workspace', page: 'chat', icon: <ChatIcon fontSize="small" />, category: 'Navigation' },
    { title: 'Browse Prompt Library', page: 'prompts', icon: <AutoAwesomeIcon fontSize="small" />, category: 'Navigation' },
    { title: 'Access Document Workspace', page: 'documents', icon: <DescriptionIcon fontSize="small" />, category: 'Navigation' },
    { title: 'AI Image Generator', page: 'image-gen', icon: <ImageIcon fontSize="small" />, category: 'Navigation' },
    { title: 'Launch Code Assistant', page: 'code-assistant', icon: <CodeIcon fontSize="small" />, category: 'Navigation' },
    { title: 'View Kanban Tasks Board', page: 'tasks', icon: <TaskAltIcon fontSize="small" />, category: 'Navigation' },
    { title: 'Open Calendar & AI Deadlines', page: 'calendar', icon: <CalendarMonthIcon fontSize="small" />, category: 'Navigation' },
    { title: 'Workspace Settings', page: 'settings', icon: <SettingsIcon fontSize="small" />, category: 'Navigation' },
  ];

  const filteredNav = navigationCommands.filter((c) =>
    c.title.toLowerCase().includes(query.toLowerCase())
  );

  const filteredPrompts = prompts.filter((p) =>
    p.title.toLowerCase().includes(query.toLowerCase()) || p.category.toLowerCase().includes(query.toLowerCase())
  );

  const filteredDocs = documents.filter((d) =>
    d.name.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelectPage = (page: PageRoute) => {
    setPage(page);
    setCommandPaletteOpen(false);
    setQuery('');
  };

  const handleCreateNewChat = () => {
    createNewChat();
    setCommandPaletteOpen(false);
    setQuery('');
  };

  return (
    <Dialog
      open={commandPaletteOpen}
      onClose={() => setCommandPaletteOpen(false)}
      fullWidth
      maxWidth="sm"
      slotProps={{
        paper: {
          sx: {
            borderRadius: 3,
            backgroundColor: 'background.paper',
            border: '1px solid',
            borderColor: 'divider',
            boxShadow: '0 24px 48px rgba(0,0,0,0.5)',
            overflow: 'hidden',
            top: -80,
          },
        },
      }}
    >
      <Box sx={{ p: 2, display: 'flex', alignItems: 'center', borderBottom: '1px solid', borderColor: 'divider' }}>
        <SearchIcon sx={{ color: 'text.secondary', mr: 1.5 }} />
        <InputBase
          autoFocus
          placeholder="Type a command or search workspace..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          fullWidth
          sx={{ fontSize: '1rem' }}
        />
        <Chip label="ESC" size="small" variant="outlined" sx={{ height: 20, fontSize: '0.7rem' }} />
      </Box>

      <DialogContent sx={{ p: 1, maxHeight: 420, overflowY: 'auto' }}>
        {/* Actions */}
        <Typography variant="caption" color="text.secondary" sx={{ px: 1.5, pt: 1, pb: 0.5, fontWeight: 700, display: 'block' }}>
          ACTIONS
        </Typography>
        <List disablePadding>
          <ListItemButton
            onClick={handleCreateNewChat}
            sx={{ borderRadius: 2, py: 1, color: 'primary.main' }}
          >
            <ListItemIcon sx={{ minWidth: 36, color: 'primary.main' }}>
              <AddIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText
              primary="Create New AI Conversation"
              secondary="Start fresh chat with Gemini 2.5 Flash"
              slotProps={{
                primary: { sx: { fontWeight: 600, fontSize: '0.875rem' } },
                secondary: { sx: { fontSize: '0.75rem' } },
              }}
            />
          </ListItemButton>
        </List>

        <Divider sx={{ my: 1 }} />

        {/* Navigation */}
        <Typography variant="caption" color="text.secondary" sx={{ px: 1.5, py: 0.5, fontWeight: 700, display: 'block' }}>
          NAVIGATION
        </Typography>
        <List disablePadding>
          {filteredNav.map((item) => (
            <ListItemButton
              key={item.page}
              onClick={() => handleSelectPage(item.page)}
              sx={{ borderRadius: 2, py: 0.75 }}
            >
              <ListItemIcon sx={{ minWidth: 36 }}>{item.icon}</ListItemIcon>
              <ListItemText
                primary={item.title}
                slotProps={{ primary: { sx: { fontSize: '0.875rem' } } }}
              />
            </ListItemButton>
          ))}
        </List>

        {filteredPrompts.length > 0 && (
          <>
            <Divider sx={{ my: 1 }} />
            <Typography variant="caption" color="text.secondary" sx={{ px: 1.5, py: 0.5, fontWeight: 700, display: 'block' }}>
              PROMPTS
            </Typography>
            <List disablePadding>
              {filteredPrompts.slice(0, 3).map((p) => (
                <ListItemButton
                  key={p.id}
                  onClick={() => handleSelectPage('prompts')}
                  sx={{ borderRadius: 2, py: 0.75 }}
                >
                  <ListItemIcon sx={{ minWidth: 36, color: 'secondary.main' }}>
                    <AutoAwesomeIcon fontSize="small" />
                  </ListItemIcon>
                  <ListItemText
                    primary={p.title}
                    secondary={`${p.category} • Used ${p.usedCount} times`}
                    slotProps={{
                      primary: { sx: { fontSize: '0.875rem' } },
                      secondary: { sx: { fontSize: '0.75rem' } },
                    }}
                  />
                </ListItemButton>
              ))}
            </List>
          </>
        )}

        {filteredDocs.length > 0 && (
          <>
            <Divider sx={{ my: 1 }} />
            <Typography variant="caption" color="text.secondary" sx={{ px: 1.5, py: 0.5, fontWeight: 700, display: 'block' }}>
              DOCUMENTS
            </Typography>
            <List disablePadding>
              {filteredDocs.slice(0, 3).map((d) => (
                <ListItemButton
                  key={d.id}
                  onClick={() => handleSelectPage('documents')}
                  sx={{ borderRadius: 2, py: 0.75 }}
                >
                  <ListItemIcon sx={{ minWidth: 36, color: 'info.main' }}>
                    <DescriptionIcon fontSize="small" />
                  </ListItemIcon>
                  <ListItemText
                    primary={d.name}
                    secondary={`${d.size} • Uploaded by ${d.uploadedBy}`}
                    slotProps={{
                      primary: { sx: { fontSize: '0.875rem' } },
                      secondary: { sx: { fontSize: '0.75rem' } },
                    }}
                  />
                </ListItemButton>
              ))}
            </List>
          </>
        )}
      </DialogContent>

      <Box sx={{ p: 1.5, backgroundColor: 'rgba(15, 23, 42, 0.4)', borderTop: '1px solid', borderColor: 'divider' }}>
        <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="caption" color="text.secondary">
            Tip: Press <Box component="span" sx={{ fontWeight: 700 }}>↑</Box> <Box component="span" sx={{ fontWeight: 700 }}>↓</Box> to navigate, <Box component="span" sx={{ fontWeight: 700 }}>↵</Box> to select
          </Typography>
          <Chip label="NexusAI Enterprise v2.5" size="small" variant="outlined" sx={{ height: 20, fontSize: '0.65rem' }} />
        </Stack>
      </Box>
    </Dialog>
  );
};
