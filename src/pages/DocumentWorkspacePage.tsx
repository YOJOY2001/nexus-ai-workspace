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
  IconButton,
  Drawer,
  TextField,
  List,
  ListItem,
  ListItemText,
  Divider,
  CircularProgress,
} from '@mui/material';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import DescriptionIcon from '@mui/icons-material/Description';
import DeleteIcon from '@mui/icons-material/Delete';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import QuestionAnswerIcon from '@mui/icons-material/QuestionAnswer';
import CloseIcon from '@mui/icons-material/Close';
import SendIcon from '@mui/icons-material/Send';

import { PageHeader } from '../components/common/PageHeader';
import { useWorkspaceStore } from '../store/useWorkspaceStore';
import { WorkspaceDocument } from '../types';
import { explainCodeAI } from '../services/geminiService';

export const DocumentWorkspacePage: React.FC = () => {
  const { documents, uploadDocument, deleteDocument, showSnackbar } = useWorkspaceStore();

  const [selectedDoc, setSelectedDoc] = useState<WorkspaceDocument | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [summary, setSummary] = useState<string | null>(null);
  const [isSummarizing, setIsSummarizing] = useState(false);

  // Document Q&A Messages
  const [qaMessages, setQaMessages] = useState<{ sender: 'user' | 'ai'; text: string }[]>([]);
  const [inputQuestion, setInputQuestion] = useState('');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    uploadDocument({
      name: file.name,
      size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
      type: file.name.endsWith('.pdf') ? 'pdf' : file.name.endsWith('.csv') ? 'csv' : 'docx',
      tokensExtracted: Math.floor(Math.random() * 8000) + 1200,
    });

    showSnackbar(`Uploaded and vectorized ${file.name}!`, 'success');
  };

  const handleOpenDocAssistant = async (doc: WorkspaceDocument) => {
    setSelectedDoc(doc);
    setDrawerOpen(true);
    setIsSummarizing(true);
    setQaMessages([]);

    try {
      const simulatedSummary = await explainCodeAI(
        `Document: ${doc.name}\nTokens: ${doc.tokensExtracted}\nType: ${doc.type}`,
        'document'
      );
      setSummary(simulatedSummary);
    } finally {
      setIsSummarizing(false);
    }
  };

  const handleSendQuestion = () => {
    if (!inputQuestion.trim()) return;

    const userQ = inputQuestion;
    setInputQuestion('');
    setQaMessages((prev) => [...prev, { sender: 'user', text: userQ }]);

    setTimeout(() => {
      setQaMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: `Based on **${selectedDoc?.name}**, section 4.2 confirms compliance requirements and automated logging policies.`,
        },
      ]);
    }, 1000);
  };

  return (
    <Box>
      <PageHeader
        title="Document Intelligence Workspace"
        subtitle="Drag and drop enterprise PDFs, CSVs, or SOC2 documentation for vectorization, automated summary generation, and contextual Q&A."
        actions={
          <Button
            variant="contained"
            component="label"
            startIcon={<UploadFileIcon />}
          >
            Upload Document
            <input type="file" hidden accept=".pdf,.doc,.docx,.csv,.txt" onChange={handleFileUpload} />
          </Button>
        }
      />

      {/* DROP ZONE */}
      <Paper
        sx={{
          p: 4,
          mb: 4,
          borderRadius: 3,
          border: '2px dashed',
          borderColor: 'primary.main',
          backgroundColor: 'rgba(37, 99, 235, 0.05)',
          textAlign: 'center',
          cursor: 'pointer',
          '&:hover': {
            backgroundColor: 'rgba(37, 99, 235, 0.1)',
          },
        }}
        component="label"
      >
        <input type="file" hidden accept=".pdf,.doc,.docx,.csv,.txt" onChange={handleFileUpload} />
        <UploadFileIcon sx={{ fontSize: 48, color: 'primary.main', mb: 1 }} />
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          Drag & Drop Enterprise Files Here
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Supports PDF, DOCX, CSV, TXT up to 50MB. Files are vectorized for instant Gemini 2.5 RAG context.
        </Typography>
      </Paper>

      {/* DOCUMENT LIST GRID */}
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
        Vectorized Documents ({documents.length})
      </Typography>

      <Grid container spacing={2.5}>
        {documents.map((doc) => (
          <Grid key={doc.id} size={{ xs: 12, sm: 6, md: 4 }}>
            <Card sx={{ borderRadius: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ p: 2.5, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                <Stack direction="row" spacing={2} sx={{ mb: 2, alignItems: 'center' }}>
                  <Box
                    sx={{
                      p: 1.5,
                      borderRadius: 2,
                      backgroundColor: 'rgba(37, 99, 235, 0.15)',
                      color: 'primary.main',
                    }}
                  >
                    <DescriptionIcon fontSize="medium" />
                  </Box>

                  <Box sx={{ flexGrow: 1, overflow: 'hidden' }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700 }} noWrap>
                      {doc.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {doc.size} • {doc.uploadedAt}
                    </Typography>
                  </Box>

                  <IconButton size="small" onClick={() => deleteDocument(doc.id)} color="error">
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                </Stack>

                <Stack direction="row" spacing={1} sx={{ mb: 2, justifyContent: 'space-between' }}>
                  <Chip label={`${(doc.tokensExtracted || 2400).toLocaleString()} Tokens`} size="small" variant="outlined" />
                  <Chip label={doc.type.toUpperCase()} size="small" color="primary" sx={{ fontWeight: 700 }} />
                </Stack>

                <Box sx={{ mt: 'auto' }}>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<AutoAwesomeIcon />}
                    onClick={() => handleOpenDocAssistant(doc)}
                  >
                    AI Summary & Q&A
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* AI ASSISTANT SIDE DRAWER */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        slotProps={{
          paper: {
            sx: { width: { xs: '100%', sm: 480 }, p: 3 },
          },
        }}
      >
        {selectedDoc && (
          <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Stack direction="row" spacing={2} sx={{ mb: 2, alignItems: 'center', justifyContent: 'space-between' }}>
              <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                <DescriptionIcon color="primary" />
                <Typography variant="h6" sx={{ fontWeight: 700 }} noWrap>
                  {selectedDoc.name}
                </Typography>
              </Stack>
              <IconButton onClick={() => setDrawerOpen(false)}>
                <CloseIcon />
              </IconButton>
            </Stack>

            <Divider sx={{ mb: 2 }} />

            {/* SUMMARY SECTION */}
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, color: 'primary.main' }}>
              AI EXECUTIVE SUMMARY
            </Typography>

            {isSummarizing ? (
              <Stack direction="row" spacing={2} sx={{ py: 3, alignItems: 'center' }}>
                <CircularProgress size={24} />
                <Typography variant="body2">Analyzing vector embeddings...</Typography>
              </Stack>
            ) : (
              <Paper sx={{ p: 2, mb: 3, backgroundColor: 'rgba(15, 23, 42, 0.6)', borderRadius: 2 }}>
                <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
                  {summary}
                </Typography>
              </Paper>
            )}

            <Divider sx={{ mb: 2 }} />

            {/* Q&A CHAT CONSOLE */}
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, color: 'primary.main' }}>
              CONTEXTUAL DOCUMENT Q&A
            </Typography>

            <Box sx={{ flexGrow: 1, overflowY: 'auto', mb: 2, pr: 1 }}>
              <List disablePadding>
                {qaMessages.map((msg, i) => (
                  <ListItem
                    key={i}
                    sx={{
                      justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                      px: 0,
                      py: 0.5,
                    }}
                  >
                    <Paper
                      sx={{
                        p: 1.5,
                        maxWidth: '85%',
                        borderRadius: 2,
                        backgroundColor: msg.sender === 'user' ? '#2563EB' : 'rgba(30, 41, 59, 0.8)',
                        color: '#FFFFFF',
                      }}
                    >
                      <ListItemText
                        primary={msg.text}
                        slotProps={{ primary: { sx: { fontSize: '0.85rem' } } }}
                      />
                    </Paper>
                  </ListItem>
                ))}
              </List>

              {qaMessages.length === 0 && (
                <Typography
                  variant="caption"
                  color="text.secondary"
                  align="center"
                  sx={{ display: 'block', py: 4 }}
                >
                  Ask any question regarding clause definitions, numbers, or policy details in this document.
                </Typography>
              )}
            </Box>

            {/* QUESTION INPUT */}
            <Stack direction="row" spacing={1}>
              <TextField
                fullWidth
                size="small"
                placeholder="Ask about this document..."
                value={inputQuestion}
                onChange={(e) => setInputQuestion(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendQuestion()}
              />
              <IconButton color="primary" onClick={handleSendQuestion}>
                <SendIcon />
              </IconButton>
            </Stack>
          </Box>
        )}
      </Drawer>
    </Box>
  );
};
