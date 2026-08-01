import React, { useMemo } from 'react';
import { ThemeProvider, CssBaseline } from '@mui/material';

import { useWorkspaceStore } from './store/useWorkspaceStore';
import { getAppTheme } from './theme/theme';

import { MainLayout } from './components/layout/MainLayout';
import { AuthPage } from './pages/AuthPage';
import { DashboardPage } from './pages/DashboardPage';
import { AIChatPage } from './pages/AIChatPage';
import { PromptLibraryPage } from './pages/PromptLibraryPage';
import { DocumentWorkspacePage } from './pages/DocumentWorkspacePage';
import { ImageGeneratorPage } from './pages/ImageGeneratorPage';
import { CodeAssistantPage } from './pages/CodeAssistantPage';
import { TasksPage } from './pages/TasksPage';
import { CalendarPage } from './pages/CalendarPage';
import { NotificationsPage } from './pages/NotificationsPage';
import { ProfilePage } from './pages/ProfilePage';
import { SettingsPage } from './pages/SettingsPage';
import { AdminPanelPage } from './pages/AdminPanelPage';

export default function App() {
  const { currentPage, themeMode, isAuthenticated } = useWorkspaceStore();

  const theme = useMemo(() => getAppTheme(themeMode), [themeMode]);

  if (!isAuthenticated || currentPage === 'auth') {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <AuthPage />
      </ThemeProvider>
    );
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <DashboardPage />;
      case 'chat':
        return <AIChatPage />;
      case 'prompts':
        return <PromptLibraryPage />;
      case 'documents':
        return <DocumentWorkspacePage />;
      case 'image-gen':
        return <ImageGeneratorPage />;
      case 'code-assistant':
        return <CodeAssistantPage />;
      case 'tasks':
        return <TasksPage />;
      case 'calendar':
        return <CalendarPage />;
      case 'notifications':
        return <NotificationsPage />;
      case 'profile':
        return <ProfilePage />;
      case 'settings':
        return <SettingsPage />;
      case 'admin':
        return <AdminPanelPage />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <MainLayout>{renderPage()}</MainLayout>
    </ThemeProvider>
  );
}
