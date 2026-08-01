import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Box,
  Stack,
  Avatar,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Badge,
  Chip,
  Tooltip,
  Paper,
  InputBase,
  Divider,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import MenuOpenIcon from '@mui/icons-material/MenuOpen';
import SearchIcon from '@mui/icons-material/Search';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import NotificationsIcon from '@mui/icons-material/Notifications';
import PersonIcon from '@mui/icons-material/Person';
import SettingsIcon from '@mui/icons-material/Settings';
import LogoutIcon from '@mui/icons-material/Logout';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';

import { useWorkspaceStore } from '../../store/useWorkspaceStore';
import { isGeminiLive } from '../../services/geminiService';

interface TopbarProps {
  onMobileMenuToggle: () => void;
}

export const Topbar: React.FC<TopbarProps> = ({ onMobileMenuToggle }) => {
  const {
    themeMode,
    toggleTheme,
    setCommandPaletteOpen,
    notifications,
    user,
    setPage,
    logout,
  } = useWorkspaceStore();

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleOpenMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  return (
    <AppBar
      position="sticky"
      color="default"
      elevation={0}
      sx={{
        borderRadius: 0,
        borderBottom: '1px solid',
        borderColor: 'divider',
        backgroundColor: themeMode === 'dark' ? 'rgba(30, 41, 59, 0.85)' : 'rgba(255, 255, 255, 0.85)',
        backdropFilter: 'blur(12px)',
        zIndex: (theme) => theme.zIndex.drawer - 1,
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 2, sm: 3 }, minHeight: 64 }}>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', flexGrow: 1 }}>
          {/* Mobile Drawer Menu Toggle Button */}
          <IconButton
            color="inherit"
            aria-label="open drawer"
            onClick={onMobileMenuToggle}
            sx={{
              display: { xs: 'flex', md: 'none' },
              borderRadius: 2,
              p: 1,
              border: '1px solid',
              borderColor: 'divider',
              backgroundColor: themeMode === 'dark' ? 'rgba(15, 23, 42, 0.4)' : 'rgba(241, 245, 249, 0.6)',
              '&:hover': {
                borderColor: 'primary.main',
                backgroundColor: themeMode === 'dark' ? 'rgba(37, 99, 235, 0.12)' : 'rgba(37, 99, 235, 0.08)',
              },
            }}
          >
            <MenuIcon fontSize="small" />
          </IconButton>

          {/* Global Search Bar Trigger */}
          <Paper
            onClick={() => setCommandPaletteOpen(true)}
            sx={{
              p: '6px 14px',
              display: 'flex',
              alignItems: 'center',
              width: { xs: 180, sm: 300, md: 380, lg: 440 },
              borderRadius: 2.5,
              cursor: 'pointer',
              backgroundColor: themeMode === 'dark' ? 'rgba(15, 23, 42, 0.6)' : 'rgba(241, 245, 249, 0.8)',
              border: '1px solid',
              borderColor: 'divider',
              boxShadow: 'none',
              transition: 'all 0.2s ease-in-out',
              '&:hover': {
                borderColor: 'primary.main',
                boxShadow: themeMode === 'dark' ? '0 0 12px rgba(37, 99, 235, 0.25)' : '0 0 12px rgba(37, 99, 235, 0.15)',
              },
            }}
          >
            <SearchIcon fontSize="small" sx={{ color: 'text.secondary', mr: 1.2 }} />
            <InputBase
              placeholder="Search chats, prompts, docs, tasks... (Cmd+K)"
              readOnly
              sx={{ flex: 1, fontSize: '0.85rem', cursor: 'pointer' }}
            />
            <Chip
              label="⌘ K"
              size="small"
              sx={{
                height: 20,
                fontSize: '0.68rem',
                fontWeight: 700,
                backgroundColor: themeMode === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.06)',
                border: '1px solid',
                borderColor: 'divider',
              }}
            />
          </Paper>

          {/* Active Model Indicator Chip */}
          <Chip
            icon={<AutoAwesomeIcon fontSize="small" style={{ color: isGeminiLive() ? '#22c55e' : '#f59e0b', animation: isGeminiLive() ? 'pulse 2s infinite' : 'none' }} />}
            label={isGeminiLive() ? "Live Gemini API" : "Simulated Demo Mode"}
            size="small"
            variant="outlined"
            onClick={() => setPage('settings')}
            sx={{
              display: { xs: 'none', lg: 'inline-flex' },
              borderColor: isGeminiLive() ? 'rgba(34, 197, 94, 0.5)' : 'rgba(245, 158, 11, 0.5)',
              backgroundColor: isGeminiLive() ? 'rgba(34, 197, 94, 0.1)' : 'rgba(245, 158, 11, 0.1)',
              color: isGeminiLive() ? '#22c55e' : '#f59e0b',
              fontWeight: 700,
              fontSize: '0.75rem',
              cursor: 'pointer',
              height: 32,
              px: 0.5,
              '&:hover': {
                backgroundColor: isGeminiLive() ? 'rgba(34, 197, 94, 0.2)' : 'rgba(245, 158, 11, 0.2)',
              },
            }}
          />
        </Stack>

        {/* Right Actions */}
        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
          {/* Theme Toggle */}
          <Tooltip title={`Switch to ${themeMode === 'dark' ? 'Light' : 'Dark'} Mode`}>
            <IconButton onClick={toggleTheme} color="inherit" size="small" sx={{ p: 1 }}>
              {themeMode === 'dark' ? <LightModeIcon fontSize="small" /> : <DarkModeIcon fontSize="small" />}
            </IconButton>
          </Tooltip>

          {/* Notifications Bell */}
          <Tooltip title="Notifications">
            <IconButton onClick={() => setPage('notifications')} color="inherit" size="small" sx={{ p: 1 }}>
              <Badge badgeContent={unreadCount} color="error">
                <NotificationsIcon fontSize="small" />
              </Badge>
            </IconButton>
          </Tooltip>

          {/* User Profile Avatar Menu */}
          <Tooltip title="Account Settings">
            <IconButton onClick={handleOpenMenu} size="small" sx={{ ml: 0.5 }}>
              <Avatar src={user?.avatar} sx={{ width: 34, height: 34, border: '2px solid #2563EB' }} />
            </IconButton>
          </Tooltip>

          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleCloseMenu}
            slotProps={{
              paper: {
                sx: {
                  width: 220,
                  mt: 1.5,
                  borderRadius: 2,
                  boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.4)',
                },
              },
            }}
            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          >
            <Box sx={{ px: 2, py: 1.5 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                {user?.name}
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                {user?.email}
              </Typography>
            </Box>
            <Divider />
            <MenuItem
              onClick={() => {
                setPage('profile');
                handleCloseMenu();
              }}
            >
              <ListItemIcon>
                <PersonIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText primary="My Profile" />
            </MenuItem>
            <MenuItem
              onClick={() => {
                setPage('settings');
                handleCloseMenu();
              }}
            >
              <ListItemIcon>
                <SettingsIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText primary="Settings" />
            </MenuItem>
            <MenuItem
              onClick={() => {
                setPage('admin');
                handleCloseMenu();
              }}
            >
              <ListItemIcon>
                <AdminPanelSettingsIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText primary="Admin Panel" />
            </MenuItem>
            <Divider />
            <MenuItem
              onClick={() => {
                logout();
                handleCloseMenu();
              }}
              sx={{ color: 'error.main' }}
            >
              <ListItemIcon sx={{ color: 'error.main' }}>
                <LogoutIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText primary="Sign Out" />
            </MenuItem>
          </Menu>
        </Stack>
      </Toolbar>
    </AppBar>
  );
};
