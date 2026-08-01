import React, { useState } from 'react';
import {
  Grid,
  Box,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Paper,
  Stack,
  Button,
  TextField,
  Chip,
  IconButton,
  CircularProgress,
  Dialog,
  DialogContent,
} from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import DownloadIcon from '@mui/icons-material/Download';
import AspectRatioIcon from '@mui/icons-material/AspectRatio';

import { PageHeader } from '../components/common/PageHeader';
import { useWorkspaceStore } from '../store/useWorkspaceStore';
import { GeneratedImage } from '../types';

const STYLES = ['Cinematic', 'Minimalist 3D', 'Photorealistic', 'Cyberpunk', 'Abstract', 'Anime'];
const ASPECT_RATIOS: ('1:1' | '16:9' | '9:16' | '4:3')[] = ['1:1', '16:9', '9:16', '4:3'];

export const ImageGeneratorPage: React.FC = () => {
  const { images, addImage, toggleFavoriteImage, showSnackbar } = useWorkspaceStore();

  const [prompt, setPrompt] = useState('Futuristic glass enterprise headquarters at sunset, volumetric fog, architectural render, 8k');
  const [negativePrompt, setNegativePrompt] = useState('blurry, low contrast, distorted, watermark');
  const [selectedStyle, setSelectedStyle] = useState('Cinematic');
  const [aspectRatio, setAspectRatio] = useState<'1:1' | '16:9' | '9:16' | '4:3'>('16:9');
  const [isGenerating, setIsGenerating] = useState(false);
  const [previewImage, setPreviewImage] = useState<GeneratedImage | null>(null);

  const sampleImages = [
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&auto=format&fit=crop&q=80',
  ];

  const handleGenerate = () => {
    if (!prompt.trim() || isGenerating) return;

    setIsGenerating(true);
    setTimeout(() => {
      const randomImg = sampleImages[Math.floor(Math.random() * sampleImages.length)];
      addImage({
        prompt: prompt.trim(),
        style: selectedStyle,
        aspectRatio,
        imageUrl: randomImg,
      });
      setIsGenerating(false);
    }, 1800);
  };

  const handleEnhancePrompt = () => {
    setPrompt((prev) => `${prev}, highly detailed, octane render 8k, professional cinematic lighting, award winning studio photography`);
    showSnackbar('Prompt enhanced with cinematic studio modifiers!', 'info');
  };

  return (
    <Box>
      <PageHeader
        title="AI Image Generator"
        subtitle="High-fidelity visual generation studio with style fine-tuning, aspect ratios, and instant prompt magic expansion."
      />

      <Grid container spacing={3}>
        {/* PROMPT GENERATOR CONTROLS */}
        <Grid size={{ xs: 12, lg: 5 }}>
          <Paper sx={{ p: 3, borderRadius: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
              Generation Controls
            </Typography>

            <Stack spacing={2.5}>
              <Box>
                <Stack direction="row" sx={{ mb: 1, justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                    Image Prompt
                  </Typography>
                  <Button
                    size="small"
                    startIcon={<AutoAwesomeIcon />}
                    onClick={handleEnhancePrompt}
                    sx={{ textTransform: 'none' }}
                  >
                    Enhance Prompt
                  </Button>
                </Stack>
                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Describe the image you want to generate..."
                />
              </Box>

              <TextField
                fullWidth
                size="small"
                label="Negative Prompt (Optional)"
                value={negativePrompt}
                onChange={(e) => setNegativePrompt(e.target.value)}
              />

              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                  Style Preset
                </Typography>
                <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap' }}>
                  {STYLES.map((st) => (
                    <Chip
                      key={st}
                      label={st}
                      onClick={() => setSelectedStyle(st)}
                      color={selectedStyle === st ? 'primary' : 'default'}
                      variant={selectedStyle === st ? 'filled' : 'outlined'}
                      sx={{ fontWeight: 600, cursor: 'pointer' }}
                    />
                  ))}
                </Stack>
              </Box>

              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                  Aspect Ratio
                </Typography>
                <Stack direction="row" spacing={1}>
                  {ASPECT_RATIOS.map((ar) => (
                    <Button
                      key={ar}
                      variant={aspectRatio === ar ? 'contained' : 'outlined'}
                      onClick={() => setAspectRatio(ar)}
                      size="small"
                      startIcon={<AspectRatioIcon fontSize="small" />}
                    >
                      {ar}
                    </Button>
                  ))}
                </Stack>
              </Box>

              <Button
                variant="contained"
                size="large"
                startIcon={isGenerating ? <CircularProgress size={20} color="inherit" /> : <AutoAwesomeIcon />}
                onClick={handleGenerate}
                disabled={isGenerating}
                sx={{ py: 1.5, borderRadius: 2.5 }}
              >
                {isGenerating ? 'Rendering High-Res Image...' : 'Generate AI Image'}
              </Button>
            </Stack>
          </Paper>
        </Grid>

        {/* GENERATED GALLERY GRID */}
        <Grid size={{ xs: 12, lg: 7 }}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
            Generated History ({images.length})
          </Typography>

          <Grid container spacing={2}>
            {images.map((img) => (
              <Grid key={img.id} size={{ xs: 12, sm: 6 }}>
                <Card sx={{ borderRadius: 3, overflow: 'hidden', height: '100%' }}>
                  <CardMedia
                    component="img"
                    height="200"
                    image={img.imageUrl}
                    alt={img.prompt}
                    onClick={() => setPreviewImage(img)}
                    sx={{ cursor: 'pointer', '&:hover': { opacity: 0.9 } }}
                  />
                  <CardContent sx={{ p: 2 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }} noWrap>
                      {img.prompt}
                    </Typography>

                    <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
                      <Stack direction="row" spacing={1}>
                        <Chip label={img.style} size="small" variant="outlined" sx={{ height: 20, fontSize: '0.7rem' }} />
                        <Chip label={img.aspectRatio} size="small" variant="outlined" sx={{ height: 20, fontSize: '0.7rem' }} />
                      </Stack>

                      <Stack direction="row" spacing={0.5}>
                        <IconButton size="small" onClick={() => toggleFavoriteImage(img.id)}>
                          {img.favorite ? <StarIcon sx={{ color: '#F59E0B' }} fontSize="small" /> : <StarBorderIcon fontSize="small" />}
                        </IconButton>
                        <IconButton size="small" onClick={() => showSnackbar('Downloading rendered image...', 'info')}>
                          <DownloadIcon fontSize="small" />
                        </IconButton>
                      </Stack>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Grid>
      </Grid>

      {/* PREVIEW DIALOG */}
      <Dialog open={Boolean(previewImage)} onClose={() => setPreviewImage(null)} maxWidth="md" fullWidth>
        <DialogContent sx={{ p: 0, overflow: 'hidden' }}>
          {previewImage && (
            <Box>
              <img src={previewImage.imageUrl} alt={previewImage.prompt} style={{ width: '100%', maxHeight: '75vh', objectFit: 'contain' }} />
              <Box sx={{ p: 2 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                  {previewImage.prompt}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Style: {previewImage.style} • Aspect Ratio: {previewImage.aspectRatio} • Created {previewImage.createdAt}
                </Typography>
              </Box>
            </Box>
          )}
        </DialogContent>
      </Dialog>
    </Box>
  );
};
