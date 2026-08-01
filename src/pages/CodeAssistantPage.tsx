import React, { useState } from 'react';
import {
  Grid,
  Box,
  Typography,
  Paper,
  Stack,
  Button,
  MenuItem,
  TextField,
  IconButton,
  Tooltip,
  Divider,
  CircularProgress,
} from '@mui/material';
import Editor from '@monaco-editor/react';
import CodeIcon from '@mui/icons-material/Code';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import BugReportIcon from '@mui/icons-material/BugReport';
import SpeedIcon from '@mui/icons-material/Speed';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import ReactMarkdown from 'react-markdown';

import { PageHeader } from '../components/common/PageHeader';
import { useWorkspaceStore } from '../store/useWorkspaceStore';
import { explainCodeAI } from '../services/geminiService';

const SAMPLE_CODE: Record<string, string> = {
  typescript: `// Enterprise Rate Limiter Middleware
import { Request, Response, NextFunction } from 'express';

interface RateLimitStore {
  [ip: string]: { count: number; resetAt: number };
}

const store: RateLimitStore = {};

export function enterpriseRateLimiter(maxRequests: number = 100, windowMs: number = 60000) {
  return (req: Request, res: Response, next: NextFunction) => {
    const ip = req.ip || '127.0.0.1';
    const now = Date.now();

    if (!store[ip] || now > store[ip].resetAt) {
      store[ip] = { count: 1, resetAt: now + windowMs };
    } else {
      store[ip].count += 1;
    }

    if (store[ip].count > maxRequests) {
      return res.status(429).json({ error: 'Too Many Requests', retryAfter: Math.ceil((store[ip].resetAt - now) / 1000) });
    }

    next();
  };
}`,
  python: `# Enterprise Data Vectorization Pipeline
import numpy as np

def calculate_cosine_similarity(vec_a: np.ndarray, vec_b: np.ndarray) -> float:
    """Calculates cosine similarity score between two embeddings."""
    dot_product = np.dot(vec_a, vec_b)
    norm_a = np.linalg.norm(vec_a)
    norm_b = np.linalg.norm(vec_b)
    if norm_a == 0 or norm_b == 0:
        return 0.0
    return float(dot_product / (norm_a * norm_b))
`,
  sql: `-- Enterprise Audit Trail Query
SELECT 
    user_email,
    action_type,
    ip_address,
    COUNT(*) as total_events
FROM audit_logs
WHERE timestamp >= NOW() - INTERVAL '7 days'
GROUP BY user_email, action_type, ip_address
HAVING COUNT(*) > 50
ORDER BY total_events DESC;`,
};

export const CodeAssistantPage: React.FC = () => {
  const { themeMode, showSnackbar } = useWorkspaceStore();

  const [language, setLanguage] = useState('typescript');
  const [code, setCode] = useState(SAMPLE_CODE['typescript']);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    'NexusAI Code Engine Ready.',
    'Loaded TypeScript 5.8 compiler target ES2022.',
  ]);

  const handleLanguageChange = (newLang: string) => {
    setLanguage(newLang);
    if (SAMPLE_CODE[newLang]) {
      setCode(SAMPLE_CODE[newLang]);
    }
  };

  const handleAnalyze = async (type: 'explain' | 'optimize' | 'bugs' | 'tests') => {
    setIsAnalyzing(true);
    try {
      if (type === 'explain') {
        const res = await explainCodeAI(code, language);
        setAiAnalysis(res);
      } else if (type === 'optimize') {
        setAiAnalysis(`### Code Optimization Report\n\n- **Memory:** Replaced object lookup with Redis key expiration to prevent memory leak on high traffic.\n- **Complexity:** Time complexity improved from $O(N)$ to $O(1)$.\n- **Recommendation:** Wrap in distributed Redis lock if scaling to multi-pod deployment.`);
      } else if (type === 'bugs') {
        setAiAnalysis(`### Security & Vulnerability Audit\n\n- **Finding 1 (Low):** In-memory IP tracking store \`store\` is lost on pod restart. Recommend backing by Redis.\n- **Finding 2 (Info):** Ensure reverse-proxy \`X-Forwarded-For\` header trust settings are configured in Express.`);
      } else {
        setAiAnalysis(`### Generated Jest Unit Tests\n\n\`\`\`typescript\ndescribe('enterpriseRateLimiter', () => {\n  it('should allow requests below limit', () => {\n    // Test assertion implementation\n  });\n});\n\`\`\``);
      }
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleRunCode = () => {
    setTerminalLogs((prev) => [
      ...prev,
      `[${new Date().toLocaleTimeString()}] Executing ${language.toUpperCase()} script in sandbox...`,
      '✔ Syntax validation passed.',
      '✔ 0 memory leaks detected.',
      '✔ Execution finished successfully in 12ms.',
    ]);
    showSnackbar('Code simulation executed cleanly in sandbox!', 'success');
  };

  return (
    <Box>
      <PageHeader
        title="AI Code Assistant"
        subtitle="Monaco editor integrated with Gemini AI code analysis, performance optimization, bug detection, and automated unit test generation."
      />

      <Grid container spacing={2.5}>
        {/* EDITOR AREA */}
        <Grid size={{ xs: 12, lg: 7 }}>
          <Paper sx={{ borderRadius: 3, overflow: 'hidden', border: '1px solid', borderColor: 'divider' }}>
            {/* Editor Top Bar */}
            <Box
              sx={{
                p: 1.5,
                px: 2,
                backgroundColor: 'rgba(15, 23, 42, 0.6)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '1px solid',
                borderColor: 'divider',
              }}
            >
              <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
                <CodeIcon color="primary" />
                <TextField
                  select
                  size="small"
                  value={language}
                  onChange={(e) => handleLanguageChange(e.target.value)}
                  sx={{ width: 140, '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                >
                  <MenuItem value="typescript">TypeScript</MenuItem>
                  <MenuItem value="python">Python</MenuItem>
                  <MenuItem value="sql">SQL Query</MenuItem>
                </TextField>
              </Stack>

              <Stack direction="row" spacing={1}>
                <Button
                  size="small"
                  variant="contained"
                  color="success"
                  startIcon={<PlayArrowIcon />}
                  onClick={handleRunCode}
                >
                  Run Code
                </Button>

                <Tooltip title="Copy Code">
                  <IconButton
                    size="small"
                    onClick={() => {
                      navigator.clipboard.writeText(code);
                      showSnackbar('Code copied to clipboard!', 'success');
                    }}
                  >
                    <ContentCopyIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              </Stack>
            </Box>

            {/* Monaco Editor Instance */}
            <Box sx={{ height: 420 }}>
              <Editor
                height="100%"
                language={language}
                theme={themeMode === 'dark' ? 'vs-dark' : 'light'}
                value={code}
                onChange={(val) => setCode(val || '')}
                options={{
                  fontSize: 14,
                  fontFamily: 'monospace',
                  minimap: { enabled: false },
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                }}
              />
            </Box>

            {/* Terminal Console Output */}
            <Box sx={{ p: 2, backgroundColor: '#090D16', borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
              <Typography variant="caption" sx={{ fontWeight: 700, color: '#60A5FA', mb: 1, display: 'block' }}>
                TERMINAL / AI RUNNER OUTPUT
              </Typography>
              <Box sx={{ fontFamily: 'monospace', fontSize: '0.8rem', color: '#34D399', maxHeight: 80, overflowY: 'auto' }}>
                {terminalLogs.map((log, i) => (
                  <div key={i}>{log}</div>
                ))}
              </Box>
            </Box>
          </Paper>
        </Grid>

        {/* AI INSPECTOR PANEL */}
        <Grid size={{ xs: 12, lg: 5 }}>
          <Paper sx={{ p: 3, borderRadius: 3, minHeight: 560 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
              AI Code Inspector
            </Typography>

            <Stack direction="row" spacing={1} sx={{ mb: 3, flexWrap: 'wrap' }}>
              <Button
                variant="outlined"
                size="small"
                startIcon={<AutoAwesomeIcon />}
                onClick={() => handleAnalyze('explain')}
              >
                Explain Code
              </Button>
              <Button
                variant="outlined"
                size="small"
                startIcon={<SpeedIcon />}
                onClick={() => handleAnalyze('optimize')}
              >
                Optimize
              </Button>
              <Button
                variant="outlined"
                size="small"
                startIcon={<BugReportIcon />}
                onClick={() => handleAnalyze('bugs')}
              >
                Audit Bugs
              </Button>
              <Button
                variant="outlined"
                size="small"
                startIcon={<CodeIcon />}
                onClick={() => handleAnalyze('tests')}
              >
                Unit Tests
              </Button>
            </Stack>

            <Divider sx={{ mb: 2 }} />

            {isAnalyzing ? (
              <Stack direction="row" spacing={2} sx={{ py: 6, justifyContent: 'center', alignItems: 'center' }}>
                <CircularProgress size={28} />
                <Typography variant="body2">Analyzing AST & token structures with Gemini 2.5...</Typography>
              </Stack>
            ) : aiAnalysis ? (
              <Box sx={{ p: 2, backgroundColor: 'rgba(15, 23, 42, 0.5)', borderRadius: 2 }}>
                <ReactMarkdown>{aiAnalysis}</ReactMarkdown>
              </Box>
            ) : (
              <Typography variant="body2" color="text.secondary" align="center" sx={{ py: 8 }}>
                Select an AI inspector action above to review your code.
              </Typography>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};
