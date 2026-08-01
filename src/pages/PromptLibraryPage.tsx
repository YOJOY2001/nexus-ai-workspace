import React, { useState } from 'react';
import {
  Grid,
  Box,
  Typography,
  Card,
  CardContent,
  Stack,
  Button,
  TextField,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  MenuItem,
  InputAdornment,
  Paper,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';

import { PageHeader } from '../components/common/PageHeader';
import { useWorkspaceStore } from '../store/useWorkspaceStore';
import { AIPrompt } from '../types';

const CATEGORIES = ['All', 'Engineering', 'Product', 'Marketing', 'HR', 'Executive', 'Sales'];

export const PromptLibraryPage: React.FC = () => {
  const {
    prompts,
    toggleFavoritePrompt,
    createPrompt,
    deletePrompt,
    createNewChat,
    addMessageToChat,
    showSnackbar,
  } = useWorkspaceStore();

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  // Run Prompt Modal State
  const [runModalOpen, setRunModalOpen] = useState(false);
  const [selectedPrompt, setSelectedPrompt] = useState<AIPrompt | null>(null);
  const [variableInputs, setVariableInputs] = useState<Record<string, string>>({});

  // Create Prompt Dialog State
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newTemplate, setNewTemplate] = useState('');
  const [newCategory, setNewCategory] = useState<'Engineering' | 'Product' | 'Marketing' | 'HR' | 'Executive' | 'Sales'>('Engineering');
  const [newTags, setNewTags] = useState('TypeScript, AI, Refactor');

  const filteredPrompts = prompts.filter((p) => {
    const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesFav = !showFavoritesOnly || p.favorite;
    return matchesCat && matchesSearch && matchesFav;
  });

  const handleOpenRunModal = (prompt: AIPrompt) => {
    setSelectedPrompt(prompt);
    const matches = prompt.template.match(/\{\{([^}]+)\}\}/g) || [];
    const vars: Record<string, string> = {};
    matches.forEach((m: string) => {
      const key = m.replace('{{', '').replace('}}', '').trim();
      vars[key] = '';
    });
    setVariableInputs(vars);
    setRunModalOpen(true);
  };

  const handleExecutePromptInChat = () => {
    if (!selectedPrompt) return;

    let finalPromptText = selectedPrompt.template;
    Object.keys(variableInputs).forEach((key) => {
      finalPromptText = finalPromptText.replace(new RegExp(`\\{\\{${key}\\}\\}`, 'g'), variableInputs[key] || `[${key}]`);
    });

    const newChatId = createNewChat();
    addMessageToChat(newChatId, {
      id: `m_user_prompt_${Date.now()}`,
      sender: 'user',
      content: finalPromptText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });

    setRunModalOpen(false);
    showSnackbar('Prompt launched in AI Chat Workspace!', 'success');
  };

  const handleCreatePromptSubmit = () => {
    if (!newTitle || !newTemplate) return;

    createPrompt({
      title: newTitle,
      description: newDesc,
      template: newTemplate,
      category: newCategory,
      tags: newTags.split(',').map((t) => t.trim()),
      favorite: false,
      author: 'Alex Morgan',
    });

    setCreateDialogOpen(false);
    setNewTitle('');
    setNewDesc('');
    setNewTemplate('');
  };

  return (
    <Box>
      <PageHeader
        title="Prompt Library"
        subtitle="Reusable enterprise prompt templates for engineering, executive summaries, marketing copy, and architecture RFCs."
        actions={
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => setCreateDialogOpen(true)}>
            Create New Prompt
          </Button>
        }
      />

      {/* FILTER & SEARCH BAR */}
      <Paper sx={{ p: 2, mb: 3, borderRadius: 3 }}>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
          <TextField
            placeholder="Search prompts by title, tag, or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            size="small"
            sx={{ width: { xs: '100%', md: 360 } }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" sx={{ color: 'text.secondary' }} />
                  </InputAdornment>
                ),
              },
            }}
          />

          <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap' }}>
            {CATEGORIES.map((cat) => (
              <Chip
                key={cat}
                label={cat}
                onClick={() => setSelectedCategory(cat)}
                color={selectedCategory === cat ? 'primary' : 'default'}
                variant={selectedCategory === cat ? 'filled' : 'outlined'}
                sx={{ fontWeight: 600, cursor: 'pointer' }}
              />
            ))}

            <Chip
              icon={<StarIcon fontSize="small" />}
              label="Favorites"
              onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
              color={showFavoritesOnly ? 'warning' : 'default'}
              variant={showFavoritesOnly ? 'filled' : 'outlined'}
              sx={{ fontWeight: 600, cursor: 'pointer' }}
            />
          </Stack>
        </Stack>
      </Paper>

      {/* PROMPT GRID */}
      <Grid container spacing={2.5}>
        {filteredPrompts.map((prompt) => (
          <Grid key={prompt.id} size={{ xs: 12, sm: 6, md: 4 }}>
            <Card
              sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                borderRadius: 3,
                transition: 'transform 0.2s, box-shadow 0.2s',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: '0 12px 24px -10px rgba(0, 0, 0, 0.4)',
                },
              }}
            >
              <CardContent sx={{ p: 2.5, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                <Stack direction="row" sx={{ mb: 1.5, justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <Chip label={prompt.category} size="small" color="secondary" variant="outlined" sx={{ height: 22, fontWeight: 700 }} />

                  <Stack direction="row" spacing={0.5}>
                    <IconButton size="small" onClick={() => toggleFavoritePrompt(prompt.id)}>
                      {prompt.favorite ? <StarIcon sx={{ color: '#F59E0B' }} fontSize="small" /> : <StarBorderIcon fontSize="small" />}
                    </IconButton>
                    <IconButton size="small" onClick={() => deletePrompt(prompt.id)} color="error">
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Stack>
                </Stack>

                <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, fontSize: '1.05rem' }}>
                  {prompt.title}
                </Typography>

                <Typography variant="body2" color="text.secondary" sx={{ mb: 2, flexGrow: 1 }}>
                  {prompt.description}
                </Typography>

                <Stack direction="row" spacing={0.5} sx={{ mb: 2, flexWrap: 'wrap' }}>
                  {prompt.tags.map((tag) => (
                    <Chip key={tag} label={`#${tag}`} size="small" sx={{ fontSize: '0.72rem', height: 20 }} />
                  ))}
                </Stack>

                <Paper
                  sx={{
                    p: 1.5,
                    mb: 2,
                    backgroundColor: 'rgba(15, 23, 42, 0.6)',
                    fontSize: '0.8rem',
                    fontFamily: 'monospace',
                    color: '#94A3B8',
                    maxHeight: 70,
                    overflow: 'hidden',
                  }}
                >
                  {prompt.template}
                </Paper>

                <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="caption" color="text.secondary">
                    Used {prompt.usedCount} times • {prompt.author}
                  </Typography>

                  <Button
                    variant="contained"
                    size="small"
                    startIcon={<PlayArrowIcon />}
                    onClick={() => handleOpenRunModal(prompt)}
                  >
                    Run Prompt
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* RUN PROMPT MODAL */}
      <Dialog open={runModalOpen} onClose={() => setRunModalOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle sx={{ fontWeight: 700 }}>
          Execute Prompt: {selectedPrompt?.title}
        </DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Fill in template variables below to generate your customized prompt input for Gemini 2.5.
          </Typography>

          <Stack spacing={2} sx={{ mt: 1 }}>
            {Object.keys(variableInputs).map((varKey) => (
              <TextField
                key={varKey}
                fullWidth
                label={`Variable: ${varKey}`}
                placeholder={`Enter content for {{${varKey}}}`}
                value={variableInputs[varKey]}
                onChange={(e) =>
                  setVariableInputs({ ...variableInputs, [varKey]: e.target.value })
                }
                multiline
                rows={2}
              />
            ))}
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setRunModalOpen(false)}>Cancel</Button>
          <Button variant="contained" startIcon={<AutoAwesomeIcon />} onClick={handleExecutePromptInChat}>
            Launch in AI Chat
          </Button>
        </DialogActions>
      </Dialog>

      {/* CREATE PROMPT DIALOG */}
      <Dialog open={createDialogOpen} onClose={() => setCreateDialogOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle sx={{ fontWeight: 700 }}>Add New Enterprise Prompt</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              fullWidth
              label="Prompt Title"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
            />
            <TextField
              fullWidth
              label="Description"
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
            />
            <TextField
              fullWidth
              select
              label="Category"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value as any)}
            >
              {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                <MenuItem key={c} value={c}>
                  {c}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              fullWidth
              label="Prompt Template (Use {{variableName}} for inputs)"
              value={newTemplate}
              onChange={(e) => setNewTemplate(e.target.value)}
              multiline
              rows={4}
            />
            <TextField
              fullWidth
              label="Tags (Comma separated)"
              value={newTags}
              onChange={(e) => setNewTags(e.target.value)}
            />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setCreateDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleCreatePromptSubmit}>
            Save Prompt
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
