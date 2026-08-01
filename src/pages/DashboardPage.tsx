import React from 'react';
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
  Divider,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Paper,
} from '@mui/material';
import ChatIcon from '@mui/icons-material/Chat';
import DescriptionIcon from '@mui/icons-material/Description';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import GroupIcon from '@mui/icons-material/Group';
import SpeedIcon from '@mui/icons-material/Speed';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import AddIcon from '@mui/icons-material/Add';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import ImageIcon from '@mui/icons-material/Image';
import CodeIcon from '@mui/icons-material/Code';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import ShieldIcon from '@mui/icons-material/Shield';

import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

import { PageHeader } from '../components/common/PageHeader';
import { KPICard } from '../components/common/KPICard';
import { useWorkspaceStore } from '../store/useWorkspaceStore';

const usageData = [
  { day: 'Mon', tokens: 12400, chats: 42 },
  { day: 'Tue', tokens: 18900, chats: 68 },
  { day: 'Wed', tokens: 24100, chats: 89 },
  { day: 'Thu', tokens: 19800, chats: 74 },
  { day: 'Fri', tokens: 31000, chats: 112 },
  { day: 'Sat', tokens: 9400, chats: 28 },
  { day: 'Sun', tokens: 15200, chats: 51 },
];

export const DashboardPage: React.FC = () => {
  const {
    user,
    conversations,
    documents,
    prompts,
    adminUsers,
    setPage,
    createNewChat,
    setActiveConversationId,
  } = useWorkspaceStore();

  return (
    <Box>
      <PageHeader
        title={`Welcome back, ${user?.name || 'Alex'}`}
        subtitle="Here is your enterprise AI workspace overview, token allocation, and active team activity."
        actions={
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => createNewChat()}
            sx={{ px: 2.5 }}
          >
            New AI Conversation
          </Button>
        }
      />

      {/* KPI CARDS GRID */}
      <Grid container spacing={2.5} sx={{ mb: 3.5 }}>
        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }}>
          <KPICard
            title="Total AI Chats"
            value={conversations.length + 18}
            change="+14%"
            isPositive
            icon={<ChatIcon fontSize="small" />}
            color="#2563EB"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }}>
          <KPICard
            title="Total Documents"
            value={documents.length + 12}
            change="+8%"
            isPositive
            icon={<DescriptionIcon fontSize="small" />}
            color="#7C3AED"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }}>
          <KPICard
            title="Saved Prompts"
            value={prompts.length + 24}
            change="+22%"
            isPositive
            icon={<AutoAwesomeIcon fontSize="small" />}
            color="#22C55E"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }}>
          <KPICard
            title="Team Members"
            value={adminUsers.length}
            subtitle="Active now: 3"
            icon={<GroupIcon fontSize="small" />}
            color="#F59E0B"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }}>
          <KPICard
            title="AI Efficiency"
            value="98.4%"
            change="+2.1%"
            isPositive
            icon={<SpeedIcon fontSize="small" />}
            color="#06B6D4"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }}>
          <KPICard
            title="Remaining Credits"
            value="84.2K"
            progress={84}
            icon={<AccountBalanceWalletIcon fontSize="small" />}
            color="#EC4899"
          />
        </Grid>
      </Grid>

      {/* QUICK ACTIONS ROW */}
      <Paper sx={{ p: 2, mb: 3.5, backgroundColor: 'background.paper', borderRadius: 3 }}>
        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.5, color: 'text.secondary' }}>
          QUICK ACTIONS
        </Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ flexWrap: 'wrap' }}>
          <Button
            variant="outlined"
            startIcon={<ChatIcon />}
            onClick={() => createNewChat()}
            sx={{ borderRadius: 2 }}
          >
            Start New AI Chat
          </Button>
          <Button
            variant="outlined"
            startIcon={<UploadFileIcon />}
            onClick={() => setPage('documents')}
            sx={{ borderRadius: 2 }}
          >
            Upload Workspace Document
          </Button>
          <Button
            variant="outlined"
            startIcon={<AutoAwesomeIcon />}
            onClick={() => setPage('prompts')}
            sx={{ borderRadius: 2 }}
          >
            Use Prompt Template
          </Button>
          <Button
            variant="outlined"
            startIcon={<ImageIcon />}
            onClick={() => setPage('image-gen')}
            sx={{ borderRadius: 2 }}
          >
            Generate AI Image
          </Button>
          <Button
            variant="outlined"
            startIcon={<CodeIcon />}
            onClick={() => setPage('code-assistant')}
            sx={{ borderRadius: 2 }}
          >
            Launch Code Assistant
          </Button>
        </Stack>
      </Paper>

      {/* CHARTS GRID */}
      <Grid container spacing={3} sx={{ mb: 3.5 }}>
        {/* Token Consumption Area Chart */}
        <Grid size={{ xs: 12, lg: 8 }}>
          <Card sx={{ height: '100%', borderRadius: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Stack direction="row" sx={{ mb: 2, justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    Token Consumption & Model Usage
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Weekly token consumption across Gemini 2.5 Flash and Pro models
                  </Typography>
                </Box>
                <Chip label="Live Metrics" color="primary" size="small" />
              </Stack>

              <Box sx={{ width: '100%', height: 280, mt: 2 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={usageData}>
                    <defs>
                      <linearGradient id="tokenGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2563EB" stopOpacity={0.8} />
                        <stop offset="95%" stopColor="#2563EB" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                    <XAxis dataKey="day" stroke="#94A3B8" fontSize={12} />
                    <YAxis stroke="#94A3B8" fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1E293B',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: 8,
                        color: '#F8FAFC',
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="tokens"
                      stroke="#2563EB"
                      strokeWidth={3}
                      fillOpacity={1}
                      fill="url(#tokenGradient)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Weekly Conversations Bar Chart */}
        <Grid size={{ xs: 12, lg: 4 }}>
          <Card sx={{ height: '100%', borderRadius: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                Weekly AI Conversations
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Total queries answered per day
              </Typography>

              <Box sx={{ width: '100%', height: 280, mt: 2 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={usageData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                    <XAxis dataKey="day" stroke="#94A3B8" fontSize={12} />
                    <YAxis stroke="#94A3B8" fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1E293B',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: 8,
                        color: '#F8FAFC',
                      }}
                    />
                    <Bar dataKey="chats" fill="#7C3AED" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* BOTTOM SECTION: RECENT CHATS & ACTIVITY TIMELINE */}
      <Grid container spacing={3}>
        {/* Recently Opened Chats */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card sx={{ height: '100%', borderRadius: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Stack direction="row" sx={{ mb: 2, justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  Recently Opened Chats
                </Typography>
                <Button
                  size="small"
                  endIcon={<ArrowForwardIcon />}
                  onClick={() => setPage('chat')}
                >
                  View All
                </Button>
              </Stack>

              <List disablePadding>
                {conversations.map((chat) => (
                  <ListItem
                    key={chat.id}
                    disablePadding
                    sx={{
                      mb: 1.5,
                      p: 1.5,
                      borderRadius: 2,
                      border: '1px solid rgba(255,255,255,0.06)',
                      backgroundColor: 'rgba(15, 23, 42, 0.4)',
                      cursor: 'pointer',
                      '&:hover': {
                        backgroundColor: 'rgba(37, 99, 235, 0.1)',
                        borderColor: 'primary.main',
                      },
                    }}
                    onClick={() => {
                      setActiveConversationId(chat.id);
                      setPage('chat');
                    }}
                  >
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: 'rgba(37, 99, 235, 0.2)', color: 'primary.main' }}>
                        <ChatIcon fontSize="small" />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={chat.title}
                      secondary={`${chat.category} • Updated ${chat.updatedAt}`}
                      slotProps={{
                        primary: { sx: { fontWeight: 600, fontSize: '0.9rem' } },
                        secondary: { sx: { fontSize: '0.78rem' } },
                      }}
                    />
                    <Chip label={chat.model} size="small" variant="outlined" sx={{ height: 22, fontSize: '0.7rem' }} />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Activity Timeline */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card sx={{ height: '100%', borderRadius: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                Workspace Activity Timeline
              </Typography>

              <Stack spacing={2}>
                <Stack direction="row" spacing={2} sx={{ alignItems: 'flex-start' }}>
                  <Box
                    sx={{
                      p: 1,
                      borderRadius: '50%',
                      bgcolor: 'rgba(34, 197, 94, 0.15)',
                      color: 'success.main',
                    }}
                  >
                    <ShieldIcon fontSize="small" />
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      SOC2 Type II Audit Log Exported
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Security Team generated compliance certification report • 25 mins ago
                    </Typography>
                  </Box>
                </Stack>

                <Divider sx={{ opacity: 0.5 }} />

                <Stack direction="row" spacing={2} sx={{ alignItems: 'flex-start' }}>
                  <Box
                    sx={{
                      p: 1,
                      borderRadius: '50%',
                      bgcolor: 'rgba(124, 58, 237, 0.15)',
                      color: 'secondary.main',
                    }}
                  >
                    <DescriptionIcon fontSize="small" />
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      Document Vectorized: SOC2_Type2_Audit_Report.pdf
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Alex Morgan uploaded 2.4MB document for AI Q&A • 2 hours ago
                    </Typography>
                  </Box>
                </Stack>

                <Divider sx={{ opacity: 0.5 }} />

                <Stack direction="row" spacing={2} sx={{ alignItems: 'flex-start' }}>
                  <Box
                    sx={{
                      p: 1,
                      borderRadius: '50%',
                      bgcolor: 'rgba(245, 158, 11, 0.15)',
                      color: 'warning.main',
                    }}
                  >
                    <AccessTimeIcon fontSize="small" />
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      Task Completed: SAML SSO Integration
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      David Kim moved Okta configuration task to Completed • 1 day ago
                    </Typography>
                  </Box>
                </Stack>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};
