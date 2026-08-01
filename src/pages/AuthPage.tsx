import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Stack,
  InputAdornment,
  IconButton,
  Divider,
  Link,
  Paper,
} from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import PersonIcon from '@mui/icons-material/Person';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

import { useWorkspaceStore } from '../store/useWorkspaceStore';

export const AuthPage: React.FC = () => {
  const { authScreen, setAuthScreen, login, showSnackbar } = useWorkspaceStore();

  const [email, setEmail] = useState('alex.m@acme-corp.io');
  const [password, setPassword] = useState('••••••••••••');
  const [name, setName] = useState('Alex Morgan');
  const [showPassword, setShowPassword] = useState(false);
  const [otp, setOtp] = useState(['4', '8', '2', '9', '1', '6']);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email);
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email);
    showSnackbar('OTP verified successfully! Welcome to NexusAI.', 'success');
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#0F172A',
        backgroundImage:
          'radial-gradient(at 50% 0%, rgba(37, 99, 235, 0.25) 0px, transparent 60%), radial-gradient(at 100% 100%, rgba(124, 58, 237, 0.2) 0px, transparent 50%)',
        p: 2,
      }}
    >
      <Card
        sx={{
          maxWidth: 460,
          width: '100%',
          borderRadius: 4,
          backgroundColor: '#1E293B',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          boxShadow: '0 24px 48px -12px rgba(0, 0, 0, 0.5)',
        }}
      >
        <CardContent sx={{ p: 4 }}>
          {/* APP LOGO & BRANDING */}
          <Stack spacing={1} sx={{ alignItems: 'center', mb: 3.5, textAlign: 'center' }}>
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 3,
                backgroundColor: '#2563EB',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 20px rgba(37, 99, 235, 0.5)',
              }}
            >
              <AutoAwesomeIcon sx={{ color: '#FFFFFF', fontSize: 28 }} />
            </Box>
            <Typography variant="h5" sx={{ fontWeight: 800, color: '#F8FAFC', letterSpacing: '-0.02em' }}>
              NexusAI Enterprise
            </Typography>
            <Typography variant="body2" sx={{ color: '#94A3B8' }}>
              {authScreen === 'login' && 'Sign in to access your AI workspace'}
              {authScreen === 'register' && 'Create your enterprise workspace account'}
              {authScreen === 'forgot-password' && 'Reset your secure workspace password'}
              {authScreen === 'otp' && 'Enter 6-digit authentication code'}
              {authScreen === 'reset-password' && 'Choose a new account password'}
            </Typography>
          </Stack>

          {/* LOGIN SCREEN */}
          {authScreen === 'login' && (
            <form onSubmit={handleLoginSubmit}>
              <Stack spacing={2.5}>
                <TextField
                  fullWidth
                  label="Work Email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <EmailIcon sx={{ color: '#64748B' }} />
                        </InputAdornment>
                      ),
                    },
                  }}
                />

                <TextField
                  fullWidth
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <LockIcon sx={{ color: '#64748B' }} />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton onClick={() => setShowPassword(!showPassword)} edge="end" sx={{ color: '#64748B' }}>
                            {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    },
                  }}
                />

                <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
                  <Link
                    component="button"
                    type="button"
                    variant="body2"
                    onClick={() => setAuthScreen('forgot-password')}
                    sx={{ color: '#60A5FA', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
                  >
                    Forgot Password?
                  </Link>
                </Stack>

                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  fullWidth
                  sx={{ py: 1.2, borderRadius: 2.5, fontSize: '0.95rem' }}
                >
                  Sign In to Enterprise
                </Button>

                <Divider sx={{ my: 1, color: '#64748B', fontSize: '0.75rem' }}>OR DEMO ACCESS</Divider>

                <Button
                  variant="outlined"
                  fullWidth
                  onClick={() => login('alex.m@acme-corp.io')}
                  sx={{ borderColor: 'rgba(255, 255, 255, 0.15)', color: '#F8FAFC', py: 1 }}
                >
                  ⚡ One-Click Demo Sign In (Owner)
                </Button>

                <Stack direction="row" spacing={0.5} sx={{ justifyContent: 'center', pt: 1 }}>
                  <Typography variant="body2" sx={{ color: '#94A3B8' }}>
                    Don't have an enterprise workspace?
                  </Typography>
                  <Link
                    component="button"
                    type="button"
                    variant="body2"
                    onClick={() => setAuthScreen('register')}
                    sx={{ color: '#60A5FA', fontWeight: 600, textDecoration: 'none' }}
                  >
                    Register
                  </Link>
                </Stack>
              </Stack>
            </form>
          )}

          {/* REGISTER SCREEN */}
          {authScreen === 'register' && (
            <form onSubmit={handleRegisterSubmit}>
              <Stack spacing={2.5}>
                <TextField
                  fullWidth
                  label="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <PersonIcon sx={{ color: '#64748B' }} />
                        </InputAdornment>
                      ),
                    },
                  }}
                />

                <TextField
                  fullWidth
                  label="Work Email Address"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <EmailIcon sx={{ color: '#64748B' }} />
                        </InputAdornment>
                      ),
                    },
                  }}
                />

                <TextField
                  fullWidth
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <LockIcon sx={{ color: '#64748B' }} />
                        </InputAdornment>
                      ),
                    },
                  }}
                />

                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  fullWidth
                  sx={{ py: 1.2, borderRadius: 2.5 }}
                >
                  Create Workspace Account
                </Button>

                <Stack direction="row" spacing={0.5} sx={{ justifyContent: 'center' }}>
                  <Typography variant="body2" sx={{ color: '#94A3B8' }}>
                    Already have an account?
                  </Typography>
                  <Link
                    component="button"
                    type="button"
                    variant="body2"
                    onClick={() => setAuthScreen('login')}
                    sx={{ color: '#60A5FA', fontWeight: 600, textDecoration: 'none' }}
                  >
                    Sign In
                  </Link>
                </Stack>
              </Stack>
            </form>
          )}

          {/* FORGOT PASSWORD */}
          {authScreen === 'forgot-password' && (
            <Stack spacing={2.5}>
              <Typography variant="body2" sx={{ color: '#94A3B8' }}>
                Enter your work email address below to receive an OTP password reset verification link.
              </Typography>

              <TextField
                fullWidth
                label="Work Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <EmailIcon sx={{ color: '#64748B' }} />
                      </InputAdornment>
                    ),
                  },
                }}
              />

              <Button
                variant="contained"
                size="large"
                fullWidth
                onClick={() => setAuthScreen('otp')}
                sx={{ py: 1.2 }}
              >
                Send Verification OTP Code
              </Button>

              <Button
                startIcon={<ArrowBackIcon />}
                onClick={() => setAuthScreen('login')}
                sx={{ color: '#94A3B8' }}
              >
                Back to Sign In
              </Button>
            </Stack>
          )}

          {/* OTP VERIFICATION */}
          {authScreen === 'otp' && (
            <form onSubmit={handleOtpSubmit}>
              <Stack spacing={2.5} sx={{ alignItems: 'center' }}>
                <Typography variant="body2" sx={{ color: '#94A3B8', textAlign: 'center' }}>
                  A 6-digit security code was sent to <strong style={{ color: '#60A5FA' }}>{email}</strong>
                </Typography>

                <Stack direction="row" spacing={1} sx={{ justifyContent: 'center', my: 1 }}>
                  {otp.map((digit, index) => (
                    <Paper
                      key={index}
                      sx={{
                        width: 44,
                        height: 52,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.25rem',
                        fontWeight: 700,
                        backgroundColor: '#0F172A',
                        border: '1px solid #2563EB',
                        borderRadius: 2,
                      }}
                    >
                      {digit}
                    </Paper>
                  ))}
                </Stack>

                <Button type="submit" variant="contained" size="large" fullWidth sx={{ py: 1.2 }}>
                  Verify Code & Enter
                </Button>
              </Stack>
            </form>
          )}
        </CardContent>
      </Card>
    </Box>
  );
};
