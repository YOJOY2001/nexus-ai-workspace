import React from 'react';
import { Box, Typography, Breadcrumbs, Stack } from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: { label: string; href?: string }[];
  actions?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subtitle,
  breadcrumbs = [{ label: 'Workspace' }, { label: title }],
  actions,
}) => {
  return (
    <Box sx={{ mb: 3 }}>
      <Breadcrumbs
        separator={<NavigateNextIcon fontSize="small" sx={{ opacity: 0.5 }} />}
        aria-label="breadcrumb"
        sx={{ mb: 1, fontSize: '0.8125rem' }}
      >
        {breadcrumbs.map((item, idx) => (
          <Typography
            key={idx}
            color={idx === breadcrumbs.length - 1 ? 'text.primary' : 'text.secondary'}
            sx={{ fontWeight: idx === breadcrumbs.length - 1 ? 600 : 400, fontSize: '0.8125rem' }}
          >
            {item.label}
          </Typography>
        ))}
      </Breadcrumbs>

      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        sx={{
          alignItems: { xs: 'flex-start', sm: 'center' },
          justifyContent: 'space-between',
        }}
      >
        <Box>
          <Typography variant="h4" component="h1" sx={{ fontWeight: 700, letterSpacing: '-0.02em' }}>
            {title}
          </Typography>
          {subtitle && (
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              {subtitle}
            </Typography>
          )}
        </Box>

        {actions && <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>{actions}</Stack>}
      </Stack>
    </Box>
  );
};
