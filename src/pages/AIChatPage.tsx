import React, { useState, useRef, useEffect } from 'react';
import {
  Box,
  Typography,
  Paper,
  Stack,
  TextField,
  IconButton,
  Button,
  Avatar,
  Tooltip,
  List,
  ListItem,
  ListItemText,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
} from '@mui/material';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

import SendIcon from '@mui/icons-material/Send';
import StopIcon from '@mui/icons-material/Stop';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import RefreshIcon from '@mui/icons-material/Refresh';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import ThumbDownIcon from '@mui/icons-material/ThumbDown';
import ThumbUpOutlinedIcon from '@mui/icons-material/ThumbUpOutlined';
import ThumbDownOutlinedIcon from '@mui/icons-material/ThumbDownOutlined';
import PushPinIcon from '@mui/icons-material/PushPin';
import PushPinOutlinedIcon from '@mui/icons-material/PushPinOutlined';
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import MicIcon from '@mui/icons-material/Mic';
import CheckIcon from '@mui/icons-material/Check';
import VolumeUpIcon from '@mui/icons-material/VolumeUp';
import VolumeOffIcon from '@mui/icons-material/VolumeOff';

import { useWorkspaceStore } from '../store/useWorkspaceStore';
import { generateAIChatResponse } from '../services/geminiService';
import { ChatMessage } from '../types';

export const AIChatPage: React.FC = () => {
  const {
    conversations,
    activeConversationId,
    setActiveConversationId,
    createNewChat,
    addMessageToChat,
    updateMessageInChat,
    toggleFavoriteChat,
    togglePinChat,
    renameChat,
    deleteChat,
    rateMessage,
    user,
    showSnackbar,
  } = useWorkspaceStore();

  const activeChat = conversations.find((c) => c.id === activeConversationId) || conversations[0];

  const [input, setInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedModel, setSelectedModel] = useState('gemini-2.5-flash');
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);

  // Rename Dialog State
  const [renameDialogOpen, setRenameDialogOpen] = useState(false);
  const [newTitleInput, setNewTitleInput] = useState('');
  const [chatToRename, setChatToRename] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [speakingMessageId, setSpeakingMessageId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeChat?.messages, isGenerating]);

  const handleSend = async () => {
    if (!input.trim() || isGenerating || !activeChat) return;

    const userText = input.trim();
    setInput('');

    const userMessage: ChatMessage = {
      id: `msg_${Date.now()}`,
      sender: 'user',
      content: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    addMessageToChat(activeChat.id, userMessage);

    // AI Placeholder Message
    const assistantMsgId = `msg_ai_${Date.now()}`;
    const assistantMessage: ChatMessage = {
      id: assistantMsgId,
      sender: 'assistant',
      content: '...',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      modelUsed: selectedModel,
    };

    addMessageToChat(activeChat.id, assistantMessage);
    setIsGenerating(true);

    const history = activeChat.messages.concat(userMessage).map((m) => ({
      role: m.sender,
      content: m.content,
    }));

    try {
      await generateAIChatResponse(history, selectedModel, (streamChunk) => {
        updateMessageInChat(activeChat.id, assistantMsgId, streamChunk);
      });
    } catch (err) {
      updateMessageInChat(activeChat.id, assistantMsgId, 'An error occurred while generating the AI response. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCodeId(id);
    showSnackbar('Copied response to clipboard!', 'success');
    setTimeout(() => setCopiedCodeId(null), 2000);
  };

  const handleRegenerate = async () => {
    if (!activeChat || isGenerating) return;

    const lastUserIndex = [...activeChat.messages].reverse().findIndex((m) => m.sender === 'user');
    if (lastUserIndex === -1) return;

    const assistantMsgId = `msg_ai_regen_${Date.now()}`;
    const assistantMessage: ChatMessage = {
      id: assistantMsgId,
      sender: 'assistant',
      content: '...',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      modelUsed: selectedModel,
    };

    addMessageToChat(activeChat.id, assistantMessage);
    setIsGenerating(true);

    const history = activeChat.messages.map((m) => ({
      role: m.sender,
      content: m.content,
    }));

    try {
      await generateAIChatResponse(history, selectedModel, (streamChunk) => {
        updateMessageInChat(activeChat.id, assistantMsgId, streamChunk);
      });
    } catch (err) {
      updateMessageInChat(activeChat.id, assistantMsgId, 'Failed to regenerate response.');
    } finally {
      setIsGenerating(false);
    }
  };

  const filteredConversations = conversations.filter((c) =>
    c.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Box sx={{ height: 'calc(100vh - 120px)', display: 'flex', gap: 2.5 }}>
      {/* CHAT HISTORY SIDEBAR */}
      <Paper
        sx={{
          width: { xs: '100%', md: 320 },
          display: { xs: activeChat ? 'none' : 'flex', md: 'flex' },
          flexDirection: 'column',
          borderRadius: 3,
          p: 2,
          border: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Stack direction="row" sx={{ mb: 2, justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            Conversations
          </Typography>
          <Button
            size="small"
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => createNewChat()}
            sx={{ borderRadius: 2 }}
          >
            New Chat
          </Button>
        </Stack>

        <Paper
          sx={{
            p: '2px 8px',
            display: 'flex',
            alignItems: 'center',
            mb: 2,
            backgroundColor: 'rgba(15, 23, 42, 0.4)',
          }}
        >
          <SearchIcon fontSize="small" sx={{ color: 'text.secondary', mr: 1 }} />
          <TextField
            placeholder="Search chat history..."
            variant="standard"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            fullWidth
            slotProps={{
              input: { disableUnderline: true, style: { fontSize: '0.85rem' } },
            }}
          />
        </Paper>

        <Box sx={{ flexGrow: 1, overflowY: 'auto' }}>
          <List disablePadding>
            {filteredConversations.map((chat) => {
              const isSelected = chat.id === activeChat?.id;
              return (
                <ListItem
                  key={chat.id}
                  onClick={() => setActiveConversationId(chat.id)}
                  sx={{
                    borderRadius: 2,
                    mb: 1,
                    p: 1.2,
                    cursor: 'pointer',
                    backgroundColor: isSelected ? 'rgba(37, 99, 235, 0.12)' : 'transparent',
                    border: '1px solid',
                    borderColor: isSelected ? 'primary.main' : 'transparent',
                    '&:hover': {
                      backgroundColor: isSelected ? 'rgba(37, 99, 235, 0.18)' : 'rgba(255, 255, 255, 0.04)',
                    },
                  }}
                >
                  <Box sx={{ mr: 1, color: chat.pinned ? 'primary.main' : 'text.secondary' }}>
                    {chat.pinned ? <PushPinIcon fontSize="small" /> : <AutoAwesomeIcon fontSize="small" />}
                  </Box>

                  <ListItemText
                    primary={chat.title}
                    secondary={chat.updatedAt}
                    slotProps={{
                      primary: { sx: { fontWeight: isSelected ? 700 : 500, fontSize: '0.875rem' }, noWrap: true },
                      secondary: { sx: { fontSize: '0.72rem' } },
                    }}
                  />

                  <Stack direction="row" spacing={0.5}>
                    <IconButton
                      size="small"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavoriteChat(chat.id);
                      }}
                      sx={{ color: chat.favorite ? '#F59E0B' : 'text.secondary' }}
                    >
                      {chat.favorite ? <StarIcon fontSize="small" /> : <StarBorderIcon fontSize="small" />}
                    </IconButton>

                    <IconButton
                      size="small"
                      onClick={(e) => {
                        e.stopPropagation();
                        setChatToRename(chat.id);
                        setNewTitleInput(chat.title);
                        setRenameDialogOpen(true);
                      }}
                    >
                      <EditIcon fontSize="small" />
                    </IconButton>
                  </Stack>
                </ListItem>
              );
            })}
          </List>
        </Box>
      </Paper>

      {/* MAIN CHAT WORKSPACE AREA */}
      <Paper
        sx={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          borderRadius: 3,
          border: '1px solid',
          borderColor: 'divider',
          overflow: 'hidden',
        }}
      >
        {/* Chat Header Bar */}
        <Box
          sx={{
            p: 2,
            borderBottom: '1px solid',
            borderColor: 'divider',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: 'rgba(15, 23, 42, 0.4)',
          }}
        >
          <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
            <Avatar sx={{ bgcolor: 'primary.main', width: 36, height: 36 }}>
              <AutoAwesomeIcon fontSize="small" />
            </Avatar>
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                {activeChat?.title || 'AI Assistant'}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Model: <strong style={{ color: '#60A5FA' }}>{selectedModel}</strong>
              </Typography>
            </Box>
          </Stack>

          <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
            <TextField
              select
              size="small"
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              sx={{ width: 170, '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
            >
              <MenuItem value="gemini-2.5-flash">Gemini 2.5 Flash</MenuItem>
              <MenuItem value="gemini-2.5-pro">Gemini 2.5 Pro</MenuItem>
              <MenuItem value="claude-3.5-sonnet">Claude 3.5 Sonnet</MenuItem>
              <MenuItem value="gpt-4o-enterprise">GPT-4o Enterprise</MenuItem>
            </TextField>

            <Tooltip title={activeChat?.pinned ? 'Unpin Chat' : 'Pin Chat'}>
              <IconButton onClick={() => activeChat && togglePinChat(activeChat.id)}>
                {activeChat?.pinned ? <PushPinIcon color="primary" /> : <PushPinOutlinedIcon />}
              </IconButton>
            </Tooltip>

            <Tooltip title="Delete Chat">
              <IconButton onClick={() => activeChat && deleteChat(activeChat.id)} color="error">
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Stack>
        </Box>

        {/* Messages Scroll Workspace */}
        <Box sx={{ flexGrow: 1, overflowY: 'auto', p: 3 }}>
          {activeChat?.messages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <Box
                key={msg.id}
                sx={{
                  display: 'flex',
                  flexDirection: isUser ? 'row-reverse' : 'row',
                  mb: 3,
                  gap: 2,
                }}
              >
                <Avatar
                  src={isUser ? user?.avatar : undefined}
                  sx={{
                    bgcolor: isUser ? '#2563EB' : '#7C3AED',
                    width: 38,
                    height: 38,
                  }}
                >
                  {!isUser && <AutoAwesomeIcon fontSize="small" />}
                </Avatar>

                <Box sx={{ maxWidth: '80%' }}>
                  <Paper
                    sx={{
                      p: 2.5,
                      borderRadius: isUser ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                      backgroundColor: isUser ? '#2563EB' : 'rgba(30, 41, 59, 0.8)',
                      border: isUser ? 'none' : '1px solid rgba(255, 255, 255, 0.08)',
                      color: '#F8FAFC',
                    }}
                  >
                    <Typography variant="caption" sx={{ opacity: 0.7, mb: 1, display: 'block' }}>
                      {isUser ? user?.name : `NexusAI (${msg.modelUsed || selectedModel})`} • {msg.timestamp}
                    </Typography>

                    {msg.content === '...' ? (
                      <Stack direction="row" spacing={1} sx={{ py: 1, alignItems: 'center' }}>
                        <CircularProgress size={18} color="inherit" />
                        <Typography variant="body2">AI is processing your query...</Typography>
                      </Stack>
                    ) : (
                      <Box
                        sx={{
                          '& p': { m: 0, mb: 1.5 },
                          '& code': {
                            backgroundColor: 'rgba(15, 23, 42, 0.8)',
                            padding: '2px 6px',
                            borderRadius: '4px',
                            fontFamily: 'monospace',
                            fontSize: '0.85rem',
                          },
                          '& pre': {
                            backgroundColor: '#0F172A',
                            padding: '12px',
                            borderRadius: '8px',
                            overflowX: 'auto',
                            border: '1px solid rgba(255,255,255,0.1)',
                          },
                        }}
                      >
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>{msg.content}</ReactMarkdown>
                      </Box>
                    )}
                  </Paper>

                  {/* Actions for Assistant Message */}
                  {!isUser && msg.content !== '...' && (
                    <Stack direction="row" spacing={0.5} sx={{ mt: 0.5 }}>
                      <Tooltip title="Copy Response">
                        <IconButton
                          size="small"
                          onClick={() => handleCopyText(msg.content, msg.id)}
                          sx={{ color: copiedCodeId === msg.id ? 'success.main' : 'text.secondary' }}
                        >
                          {copiedCodeId === msg.id ? <CheckIcon fontSize="small" /> : <ContentCopyIcon fontSize="small" />}
                        </IconButton>
                      </Tooltip>

                      <Tooltip title={speakingMessageId === msg.id ? "Stop Reading" : "Read Aloud"}>
                        <IconButton
                          size="small"
                          onClick={() => {
                            if ('speechSynthesis' in window) {
                              window.speechSynthesis.cancel();
                              if (speakingMessageId === msg.id) {
                                setSpeakingMessageId(null);
                              } else {
                                const utterance = new SpeechSynthesisUtterance(msg.content.replace(/[#*`_]/g, ''));
                                utterance.onend = () => setSpeakingMessageId(null);
                                utterance.onerror = () => setSpeakingMessageId(null);
                                setSpeakingMessageId(msg.id);
                                window.speechSynthesis.speak(utterance);
                              }
                            } else {
                              showSnackbar('Text-to-Speech is not supported in this browser.', 'warning');
                            }
                          }}
                          sx={{ color: speakingMessageId === msg.id ? 'error.main' : 'text.secondary' }}
                        >
                          {speakingMessageId === msg.id ? <VolumeOffIcon fontSize="small" /> : <VolumeUpIcon fontSize="small" />}
                        </IconButton>
                      </Tooltip>

                      <Tooltip title="Regenerate Response">
                        <IconButton size="small" onClick={handleRegenerate} sx={{ color: 'text.secondary' }}>
                          <RefreshIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>

                      <Tooltip title="Helpful">
                        <IconButton
                          size="small"
                          onClick={() => activeChat && rateMessage(activeChat.id, msg.id, true)}
                          sx={{ color: msg.liked === true ? 'success.main' : 'text.secondary' }}
                        >
                          {msg.liked === true ? <ThumbUpIcon fontSize="small" /> : <ThumbUpOutlinedIcon fontSize="small" />}
                        </IconButton>
                      </Tooltip>

                      <Tooltip title="Not Helpful">
                        <IconButton
                          size="small"
                          onClick={() => activeChat && rateMessage(activeChat.id, msg.id, false)}
                          sx={{ color: msg.liked === false ? 'error.main' : 'text.secondary' }}
                        >
                          {msg.liked === false ? <ThumbDownIcon fontSize="small" /> : <ThumbDownOutlinedIcon fontSize="small" />}
                        </IconButton>
                      </Tooltip>
                    </Stack>
                  )}
                </Box>
              </Box>
            );
          })}
          <div ref={messagesEndRef} />
        </Box>

        {/* Input Bar */}
        <Box sx={{ p: 2, borderTop: '1px solid', borderColor: 'divider', backgroundColor: 'rgba(15, 23, 42, 0.6)' }}>
          <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
            <IconButton color="inherit" size="small">
              <AttachFileIcon />
            </IconButton>

            <TextField
              fullWidth
              placeholder="Ask anything or request code, document summaries, or workflows..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              multiline
              maxRows={3}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 3,
                  backgroundColor: 'background.paper',
                },
              }}
            />

            <IconButton 
              color={isListening ? "error" : "inherit"} 
              size="small"
              onClick={() => {
                const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
                if (!SpeechRecognition) {
                  showSnackbar('Speech Recognition is not supported in this browser.', 'error');
                  return;
                }
                if (isListening) {
                  setIsListening(false);
                  return;
                }
                const recognition = new SpeechRecognition();
                recognition.lang = 'en-US';
                recognition.interimResults = false;
                recognition.maxAlternatives = 1;
                recognition.onstart = () => setIsListening(true);
                recognition.onresult = (event: any) => {
                  const transcript = event.results[0][0].transcript;
                  setInput(prev => prev ? prev + ' ' + transcript : transcript);
                  setIsListening(false);
                };
                recognition.onerror = (event: any) => {
                  console.error('Speech recognition error', event.error);
                  setIsListening(false);
                };
                recognition.onend = () => setIsListening(false);
                recognition.start();
              }}
            >
              <MicIcon sx={{ animation: isListening ? 'pulse 1.5s infinite' : 'none' }} />
            </IconButton>

            <Button
              variant="contained"
              color={isGenerating ? 'error' : 'primary'}
              onClick={isGenerating ? () => setIsGenerating(false) : handleSend}
              sx={{
                height: 48,
                px: 2.5,
                borderRadius: 3,
                minWidth: 48,
              }}
            >
              {isGenerating ? <StopIcon /> : <SendIcon />}
            </Button>
          </Stack>
        </Box>
      </Paper>

      {/* RENAME CHAT DIALOG */}
      <Dialog open={renameDialogOpen} onClose={() => setRenameDialogOpen(false)} fullWidth maxWidth="xs">
        <DialogTitle>Rename Conversation</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            fullWidth
            label="Chat Title"
            value={newTitleInput}
            onChange={(e) => setNewTitleInput(e.target.value)}
            sx={{ mt: 1 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setRenameDialogOpen(false)}>Cancel</Button>
          <Button
            onClick={() => {
              if (chatToRename && newTitleInput.trim()) {
                renameChat(chatToRename, newTitleInput.trim());
              }
              setRenameDialogOpen(false);
            }}
            variant="contained"
          >
            Save Title
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
