import React from 'react';
import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Stack,
  Chip,
  Divider,
  Avatar,
  IconButton,
  Tooltip,
  Badge,
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import ChatIcon from '@mui/icons-material/Chat';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import DescriptionIcon from '@mui/icons-material/Description';
import ImageIcon from '@mui/icons-material/Image';
import CodeIcon from '@mui/icons-material/Code';
import TaskAltIcon from '@mui/icons-material/TaskAlt';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import NotificationsIcon from '@mui/icons-material/Notifications';
import PersonIcon from '@mui/icons-material/Person';
import SettingsIcon from '@mui/icons-material/Settings';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import UnfoldMoreIcon from '@mui/icons-material/UnfoldMore';
import AddIcon from '@mui/icons-material/Add';
import LogoutIcon from '@mui/icons-material/Logout';

import { useWorkspaceStore } from '../../store/useWorkspaceStore';
import { PageRoute } from '../../types';

const FULL_SIDEBAR_WIDTH = 260;
const COLLAPSED_SIDEBAR_WIDTH = 72;

interface SidebarProps {
  mobileOpen: boolean;
  onMobileClose: () => void;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  mobileOpen,
  onMobileClose,
  collapsed = false,
  onToggleCollapse,
}) => {
  const { currentPage, setPage, user, notifications, createNewChat, logout, activeWorkspace } =
    useWorkspaceStore();

  const unreadCount = notifications.filter((n) => !n.read).length;

  const navItems: { label: string; page: PageRoute; icon: React.ReactNode; badge?: number }[] = [
    { label: 'Dashboard', page: 'dashboard', icon: <DashboardIcon fontSize="small" /> },
    { label: 'AI Chat', page: 'chat', icon: <ChatIcon fontSize="small" /> },
    { label: 'Prompt Library', page: 'prompts', icon: <AutoAwesomeIcon fontSize="small" /> },
    { label: 'Documents', page: 'documents', icon: <DescriptionIcon fontSize="small" /> },
    { label: 'Image Generator', page: 'image-gen', icon: <ImageIcon fontSize="small" /> },
    { label: 'Code Assistant', page: 'code-assistant', icon: <CodeIcon fontSize="small" /> },
    { label: 'Tasks', page: 'tasks', icon: <TaskAltIcon fontSize="small" /> },
    { label: 'Calendar', page: 'calendar', icon: <CalendarMonthIcon fontSize="small" /> },
    { label: 'Notifications', page: 'notifications', icon: <NotificationsIcon fontSize="small" />, badge: unreadCount },
    { label: 'Profile', page: 'profile', icon: <PersonIcon fontSize="small" /> },
    { label: 'Settings', page: 'settings', icon: <SettingsIcon fontSize="small" /> },
    { label: 'Admin Panel', page: 'admin', icon: <AdminPanelSettingsIcon fontSize="small" /> },
  ];

  const currentSidebarWidth = collapsed ? COLLAPSED_SIDEBAR_WIDTH : FULL_SIDEBAR_WIDTH;

  const sidebarContent = (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Workspace Brand Header */}
      <Box sx={{ p: collapsed ? 1.5 : 2, pb: 1.5, transition: 'padding 0.2s' }}>
        <Stack
          direction={collapsed ? 'column' : 'row'}
          spacing={collapsed ? 1.5 : 1}
          sx={{ alignItems: 'center', justifyContent: collapsed ? 'center' : 'space-between' }}
        >
          <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
            <Box
              sx={{
                width: 38,
                height: 38,
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #2563EB 0%, #7C3AED 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                boxShadow: '0 4px 12px rgba(37, 99, 235, 0.4)',
                flexShrink: 0,
              }}
            >
              <AutoAwesomeIcon fontSize="small" />
            </Box>
            {!collapsed && (
              <Box sx={{ overflow: 'hidden' }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, lineHeight: 1.2 }} noWrap>
                  NexusAI
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.75rem' }} noWrap>
                  {activeWorkspace}
                </Typography>
              </Box>
            )}
          </Stack>

          {/* Sidebar Collapse / Expand Toggle Button */}
          {onToggleCollapse && (
            <Tooltip title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} placement={collapsed ? 'right' : 'bottom'}>
              <IconButton
                size="small"
                onClick={onToggleCollapse}
                sx={{
                  color: 'text.secondary',
                  borderRadius: 2,
                  p: 0.75,
                  border: '1px solid',
                  borderColor: 'divider',
                  backgroundColor: 'rgba(255, 255, 255, 0.03)',
                  '&:hover': {
                    color: 'primary.main',
                    borderColor: 'primary.main',
                    backgroundColor: 'rgba(37, 99, 235, 0.1)',
                  },
                }}
              >
                {collapsed ? <ChevronRightIcon fontSize="small" /> : <ChevronLeftIcon fontSize="small" />}
              </IconButton>
            </Tooltip>
          )}
        </Stack>

        {/* Quick New Chat Button */}
        {collapsed ? (
          <Tooltip title="Create New AI Chat" placement="right">
            <IconButton
              onClick={() => {
                createNewChat();
                if (mobileOpen) onMobileClose();
              }}
              sx={{
                mt: 2,
                width: 42,
                height: 42,
                borderRadius: 2.5,
                backgroundColor: 'primary.main',
                color: '#FFFFFF',
                mx: 'auto',
                display: 'flex',
                '&:hover': {
                  backgroundColor: 'primary.dark',
                },
              }}
            >
              <AddIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        ) : (
          <ListItemButton
            onClick={() => {
              createNewChat();
              if (mobileOpen) onMobileClose();
            }}
            sx={{
              mt: 2,
              borderRadius: 2,
              backgroundColor: 'primary.main',
              color: '#FFFFFF',
              py: 1,
              justifyContent: 'center',
              '&:hover': {
                backgroundColor: 'primary.dark',
              },
            }}
          >
            <AddIcon fontSize="small" sx={{ mr: 1 }} />
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              New AI Chat
            </Typography>
          </ListItemButton>
        )}
      </Box>

      <Divider sx={{ my: 1, opacity: 0.5 }} />

      {/* Main Navigation List */}
      <Box sx={{ flexGrow: 1, overflowY: 'auto', px: collapsed ? 1 : 1.5 }}>
        {!collapsed && (
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ px: 1.5, py: 0.5, fontWeight: 700, fontSize: '0.7rem', letterSpacing: '0.05em', display: 'block' }}
          >
            WORKSPACE MODULES
          </Typography>
        )}

        <List disablePadding sx={{ mt: 0.5 }}>
          {navItems.map((item) => {
            const isActive = currentPage === item.page;

            const buttonContent = (
              <ListItemButton
                key={item.page}
                selected={isActive}
                onClick={() => {
                  setPage(item.page);
                  if (mobileOpen) onMobileClose();
                }}
                sx={{
                  borderRadius: 2,
                  mb: 0.5,
                  py: 1,
                  px: collapsed ? 0 : 1.5,
                  justifyContent: collapsed ? 'center' : 'flex-start',
                  color: isActive ? 'primary.main' : 'text.secondary',
                  backgroundColor: isActive ? 'rgba(37, 99, 235, 0.12)' : 'transparent',
                  '&:hover': {
                    backgroundColor: isActive ? 'rgba(37, 99, 235, 0.18)' : 'rgba(255, 255, 255, 0.04)',
                    color: isActive ? 'primary.main' : 'text.primary',
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: collapsed ? 0 : 32,
                    justifyContent: 'center',
                    color: isActive ? 'primary.main' : 'text.secondary',
                  }}
                >
                  {item.badge && collapsed ? (
                    <Badge badgeContent={item.badge} color="primary" variant="dot">
                      {item.icon}
                    </Badge>
                  ) : (
                    item.icon
                  )}
                </ListItemIcon>
                {!collapsed && (
                  <ListItemText
                    primary={item.label}
                    slotProps={{
                      primary: { sx: { fontSize: '0.875rem', fontWeight: isActive ? 600 : 500 } },
                    }}
                  />
                )}
                {!collapsed && item.badge ? (
                  <Chip
                    label={item.badge}
                    size="small"
                    color="primary"
                    sx={{ height: 20, fontSize: '0.7rem', fontWeight: 700, px: 0.5 }}
                  />
                ) : null}
              </ListItemButton>
            );

            if (collapsed) {
              return (
                <React.Fragment key={item.page}>
                  <Tooltip title={item.label} placement="right">
                    <Box component="span">{buttonContent}</Box>
                  </Tooltip>
                </React.Fragment>
              );
            }

            return <React.Fragment key={item.page}>{buttonContent}</React.Fragment>;
          })}
        </List>
      </Box>

      <Divider sx={{ my: 1, opacity: 0.5 }} />

      {/* User Footer Profile */}
      <Box sx={{ p: collapsed ? 1 : 2 }}>
        {collapsed ? (
          <Tooltip title={`${user?.name} (${user?.role})`} placement="right">
            <Box
              onClick={() => setPage('profile')}
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                cursor: 'pointer',
                p: 0.5,
                borderRadius: 2,
                '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.05)' },
              }}
            >
              <Avatar src={user?.avatar} sx={{ width: 34, height: 34, border: '2px solid #2563EB' }} />
            </Box>
          </Tooltip>
        ) : (
          <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
            <Stack
              direction="row"
              spacing={1.5}
              sx={{ alignItems: 'center', cursor: 'pointer' }}
              onClick={() => setPage('profile')}
            >
              <Avatar src={user?.avatar} sx={{ width: 36, height: 36, border: '2px solid #2563EB' }} />
              <Box sx={{ overflow: 'hidden', maxWidth: 120 }}>
                <Typography variant="body2" sx={{ fontWeight: 600 }} noWrap>
                  {user?.name}
                </Typography>
                <Typography variant="caption" color="text.secondary" noWrap sx={{ display: 'block' }}>
                  {user?.role}
                </Typography>
              </Box>
            </Stack>
            <Tooltip title="Sign Out">
              <IconButton size="small" onClick={logout} sx={{ color: 'text.secondary' }}>
                <LogoutIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Stack>
        )}
      </Box>
    </Box>
  );

  return (
    <>
      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onMobileClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            width: FULL_SIDEBAR_WIDTH,
            boxSizing: 'border-box',
            borderRadius: 0,
          },
        }}
      >
        {sidebarContent}
      </Drawer>

      {/* Desktop Persistent Sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', md: 'block' },
          width: currentSidebarWidth,
          flexShrink: 0,
          transition: 'width 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
          '& .MuiDrawer-paper': {
            width: currentSidebarWidth,
            boxSizing: 'border-box',
            borderRadius: 0,
            transition: 'width 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
            overflowX: 'hidden',
          },
        }}
        open
      >
        {sidebarContent}
      </Drawer>
    </>
  );
};
