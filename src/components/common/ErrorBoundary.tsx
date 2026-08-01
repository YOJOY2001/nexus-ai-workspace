// @ts-nocheck
import React, { Component, ErrorInfo, ReactNode } from 'react';
import { Box, Typography, Button, Paper } from '@mui/material';
import { RefreshCcw, AlertTriangle } from 'lucide-react';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <Box
          sx={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'radial-gradient(circle at 50% 50%, rgba(30, 41, 59, 1) 0%, rgba(15, 23, 42, 1) 100%)',
            color: '#fff',
            p: 4,
          }}
        >
          <Paper
            elevation={24}
            sx={{
              p: 6,
              maxWidth: 600,
              width: '100%',
              borderRadius: 4,
              border: '1px solid rgba(239, 68, 68, 0.3)',
              background: 'rgba(30, 41, 59, 0.7)',
              backdropFilter: 'blur(16px)',
              textAlign: 'center',
            }}
          >
            <AlertTriangle size={64} color="#ef4444" style={{ marginBottom: 24, animation: 'pulse 2s infinite' }} />
            <Typography variant="h4" gutterBottom sx={{ color: '#f8fafc', fontWeight: 'bold' }}>
              System Exception
            </Typography>
            <Typography variant="body1" sx={{ color: '#94a3b8', mb: 4 }}>
              A critical UI thread error occurred in the AI Workspace.
            </Typography>

            <Box
              sx={{
                p: 2,
                borderRadius: 2,
                background: 'rgba(0,0,0,0.4)',
                border: '1px solid rgba(255,255,255,0.1)',
                fontFamily: 'monospace',
                fontSize: '0.85rem',
                color: '#ef4444',
                textAlign: 'left',
                overflowX: 'auto',
                mb: 4,
              }}
            >
              {this.state.error?.toString() || 'Unknown Error'}
            </Box>

            <Button
              variant="contained"
              size="large"
              color="primary"
              onClick={this.handleReset}
              startIcon={<RefreshCcw size={18} />}
              sx={{
                borderRadius: 2,
                px: 4,
                py: 1.5,
                background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                boxShadow: '0 4px 14px 0 rgba(37, 99, 235, 0.39)',
              }}
            >
              Reboot Subsystem
            </Button>
          </Paper>
        </Box>
      );
    }

    return this.props.children;
  }
}
