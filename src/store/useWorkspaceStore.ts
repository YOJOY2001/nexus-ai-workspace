import { create } from 'zustand';
import {
  PageRoute,
  AuthScreen,
  ThemeMode,
  User,
  ChatConversation,
  ChatMessage,
  AIPrompt,
  WorkspaceDocument,
  GeneratedImage,
  TaskItem,
  CalendarEvent,
  AppNotification,
  ApiKeyItem,
  AdminUser,
  AuditLog
} from '../types';

interface WorkspaceState {
  // Navigation & Theme
  currentPage: PageRoute;
  themeMode: ThemeMode;
  commandPaletteOpen: boolean;
  activeWorkspace: string;
  setPage: (page: PageRoute) => void;
  setThemeMode: (mode: ThemeMode) => void;
  toggleTheme: () => void;
  setCommandPaletteOpen: (open: boolean) => void;
  setActiveWorkspace: (ws: string) => void;

  // Auth State
  user: User | null;
  authScreen: AuthScreen;
  isAuthenticated: boolean;
  setAuthScreen: (screen: AuthScreen) => void;
  login: (email: string) => void;
  logout: () => void;
  updateUserProfile: (updates: Partial<User>) => void;

  // AI Chat
  conversations: ChatConversation[];
  activeConversationId: string;
  setActiveConversationId: (id: string) => void;
  createNewChat: () => string;
  addMessageToChat: (chatId: string, message: ChatMessage) => void;
  updateMessageInChat: (chatId: string, messageId: string, content: string) => void;
  toggleFavoriteChat: (id: string) => void;
  togglePinChat: (id: string) => void;
  renameChat: (id: string, newTitle: string) => void;
  deleteChat: (id: string) => void;
  rateMessage: (chatId: string, messageId: string, liked: boolean) => void;

  // Prompts
  prompts: AIPrompt[];
  toggleFavoritePrompt: (id: string) => void;
  createPrompt: (prompt: Omit<AIPrompt, 'id' | 'usedCount'>) => void;
  deletePrompt: (id: string) => void;

  // Documents
  documents: WorkspaceDocument[];
  activeDocument: WorkspaceDocument | null;
  setActiveDocument: (doc: WorkspaceDocument | null) => void;
  uploadDocument: (doc: Omit<WorkspaceDocument, 'id' | 'uploadedAt' | 'uploadedBy' | 'status'>) => void;
  deleteDocument: (id: string) => void;

  // AI Images
  images: GeneratedImage[];
  addImage: (img: Omit<GeneratedImage, 'id' | 'createdAt' | 'favorite'>) => void;
  toggleFavoriteImage: (id: string) => void;

  // Tasks
  tasks: TaskItem[];
  addTask: (task: Omit<TaskItem, 'id'>) => void;
  updateTaskStatus: (id: string, status: TaskItem['status']) => void;
  deleteTask: (id: string) => void;

  // Calendar
  calendarEvents: CalendarEvent[];
  addCalendarEvent: (evt: Omit<CalendarEvent, 'id'>) => void;

  // Notifications
  notifications: AppNotification[];
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  clearNotifications: () => void;

  // API Keys
  apiKeys: ApiKeyItem[];
  createApiKey: (name: string) => void;
  revokeApiKey: (id: string) => void;

  // Admin Panel
  adminUsers: AdminUser[];
  auditLogs: AuditLog[];
  updateUserRole: (id: string, role: AdminUser['role']) => void;
  toggleUserStatus: (id: string) => void;

  // UI Feedback Toast
  snackbar: { open: boolean; message: string; severity: 'success' | 'info' | 'warning' | 'error' };
  showSnackbar: (message: string, severity?: 'success' | 'info' | 'warning' | 'error') => void;
  hideSnackbar: () => void;
}

export const useWorkspaceStore = create<WorkspaceState>((set, get) => ({
  // Defaults
  currentPage: 'dashboard',
  themeMode: 'dark',
  commandPaletteOpen: false,
  activeWorkspace: 'Acme Enterprise Corp',

  setPage: (currentPage) => set({ currentPage }),
  setThemeMode: (themeMode) => set({ themeMode }),
  toggleTheme: () => set((state) => ({ themeMode: state.themeMode === 'dark' ? 'light' : 'dark' })),
  setCommandPaletteOpen: (commandPaletteOpen) => set({ commandPaletteOpen }),
  setActiveWorkspace: (activeWorkspace) => set({ activeWorkspace }),

  // User Auth Initial Mock
  user: {
    id: 'usr_01',
    name: 'Alex Morgan',
    email: 'alex.m@acme-corp.io',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    role: 'Owner',
    department: 'Engineering & AI Operations',
    plan: 'Enterprise Tier',
    remainingCredits: 84200,
    totalCredits: 100000,
    apiKeyCount: 3,
  },
  authScreen: 'login',
  isAuthenticated: true,
  setAuthScreen: (authScreen) => set({ authScreen }),
  login: (email) => {
    set({
      isAuthenticated: true,
      currentPage: 'dashboard',
      user: {
        id: 'usr_01',
        name: email.split('@')[0] ? email.split('@')[0].replace('.', ' ').toUpperCase() : 'Enterprise User',
        email,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        role: 'Owner',
        department: 'AI Solutions Team',
        plan: 'Enterprise Tier',
        remainingCredits: 95000,
        totalCredits: 100000,
        apiKeyCount: 2,
      },
    });
    get().showSnackbar('Welcome back to NexusAI Enterprise!', 'success');
  },
  logout: () => {
    set({ isAuthenticated: false, currentPage: 'auth', authScreen: 'login' });
    get().showSnackbar('Logged out successfully', 'info');
  },
  updateUserProfile: (updates) =>
    set((state) => ({
      user: state.user ? { ...state.user, ...updates } : null,
    })),

  // Initial Conversations
  activeConversationId: 'chat_1',
  conversations: [
    {
      id: 'chat_1',
      title: 'Architectural Review for Microservices',
      category: 'Engineering',
      updatedAt: '10 mins ago',
      pinned: true,
      favorite: true,
      model: 'gemini-2.5-flash',
      messages: [
        {
          id: 'm1',
          sender: 'user',
          content: 'Can you review our API gateway architecture and propose standard JWT caching strategies?',
          timestamp: '10:14 AM',
        },
        {
          id: 'm2',
          sender: 'assistant',
          content: `### JWT Caching & API Gateway Strategy\n\nFor enterprise high-throughput services (10k+ QPS), validating JWT signatures directly on every request causes key verify overhead. Here is our recommended architecture:\n\n1. **Edge Token Introspection**: Store public keys (JWKS) in high-speed Redis cluster with a 15-minute TTL.\n2. **Stateless Claims Check**: Validate expiration and signatures at nginx/Kong gateway layer.\n3. **Rate Limiting**: Apply token-bucket algorithm per tenant ID.\n\n\`\`\`typescript\ninterface CachedJWKS {\n  keys: JsonWebKey[];\n  expiresAt: number;\n}\n\nexport async function verifyTokenWithCache(token: string) {\n  const key = await getJWKSFromRedisCache();\n  return jwt.verify(token, key);\n}\n\`\`\``,
          timestamp: '10:15 AM',
          modelUsed: 'gemini-2.5-flash',
          liked: true,
        },
      ],
    },
    {
      id: 'chat_2',
      title: 'Q3 Enterprise Marketing Strategy Brief',
      category: 'Marketing',
      updatedAt: '2 hours ago',
      pinned: false,
      favorite: true,
      model: 'gemini-2.5-pro',
      messages: [
        {
          id: 'm3',
          sender: 'user',
          content: 'Generate 3 value propositions targeting CTOs looking to adopt AI dev tools.',
          timestamp: '08:30 AM',
        },
        {
          id: 'm4',
          sender: 'assistant',
          content: `### Executive Value Propositions for Enterprise CTOs\n\n1. **Zero Data Leakage Guarantee**: Full SOC2 & ISO27001 compliant air-gapped LLM routing without training on private enterprise repos.\n2. **Developer Velocity Multiplier**: Reduce pull request review cycles by 45% with context-aware automated bug detection.\n3. **Unified Governance**: Single pane of glass to track token expenditures, model permissions, and team quota allocations.`,
          timestamp: '08:31 AM',
          modelUsed: 'gemini-2.5-pro',
        },
      ],
    },
  ],

  setActiveConversationId: (activeConversationId) => set({ activeConversationId }),
  createNewChat: () => {
    const newId = `chat_${Date.now()}`;
    const newChat: ChatConversation = {
      id: newId,
      title: 'New AI Conversation',
      category: 'General',
      updatedAt: 'Just now',
      pinned: false,
      favorite: false,
      model: 'gemini-2.5-flash',
      messages: [
        {
          id: `m_${Date.now()}`,
          sender: 'assistant',
          content: 'Hello! How can NexusAI assist your workspace today? You can ask me to write code, analyze docs, refine prompts, or organize tasks.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ],
    };
    set((state) => ({
      conversations: [newChat, ...state.conversations],
      activeConversationId: newId,
      currentPage: 'chat',
    }));
    return newId;
  },
  addMessageToChat: (chatId, message) =>
    set((state) => ({
      conversations: state.conversations.map((c) => {
        if (c.id === chatId) {
          const title = c.messages.length <= 1 && message.sender === 'user' ? message.content.slice(0, 40) + '...' : c.title;
          return {
            ...c,
            title,
            updatedAt: 'Just now',
            messages: [...c.messages, message],
          };
        }
        return c;
      }),
    })),
  updateMessageInChat: (chatId, messageId, content) =>
    set((state) => ({
      conversations: state.conversations.map((c) => {
        if (c.id === chatId) {
          return {
            ...c,
            messages: c.messages.map((m) => (m.id === messageId ? { ...m, content } : m)),
          };
        }
        return c;
      }),
    })),
  toggleFavoriteChat: (id) =>
    set((state) => ({
      conversations: state.conversations.map((c) => (c.id === id ? { ...c, favorite: !c.favorite } : c)),
    })),
  togglePinChat: (id) =>
    set((state) => ({
      conversations: state.conversations.map((c) => (c.id === id ? { ...c, pinned: !c.pinned } : c)),
    })),
  renameChat: (id, newTitle) =>
    set((state) => ({
      conversations: state.conversations.map((c) => (c.id === id ? { ...c, title: newTitle } : c)),
    })),
  deleteChat: (id) =>
    set((state) => {
      const filtered = state.conversations.filter((c) => c.id !== id);
      const nextActive = filtered[0]?.id || '';
      return {
        conversations: filtered,
        activeConversationId: nextActive,
      };
    }),
  rateMessage: (chatId, messageId, liked) =>
    set((state) => ({
      conversations: state.conversations.map((c) => {
        if (c.id === chatId) {
          return {
            ...c,
            messages: c.messages.map((m) => (m.id === messageId ? { ...m, liked } : m)),
          };
        }
        return c;
      }),
    })),

  // Initial Prompts
  prompts: [
    {
      id: 'p1',
      title: 'React Code Refactor & Performance Optimization',
      description: 'Refactor React components using memoization, virtual lists, and TypeScript strict types.',
      template: 'Acts as a Principal React Architect. Review the following code snippet and refactor it for optimum performance:\n\nComponent:\n{{componentCode}}\n\nTarget SLA:\n- Minimize re-renders\n- Ensure WCAG AA compliance\n- Add TypeScript interfaces.',
      category: 'Engineering',
      tags: ['React', 'TypeScript', 'Performance'],
      favorite: true,
      usedCount: 142,
      author: 'Alex Morgan',
    },
    {
      id: 'p2',
      title: 'Executive Briefing & Key Risk Summary',
      description: 'Condense 20+ page documents into 5 bullet points with high impact risk flags.',
      template: 'Summarize the following document for C-suite executive briefing:\n\nDocument Text:\n{{documentContent}}\n\nFocus on financial liability, timeline risks, and compliance obligations.',
      category: 'Executive',
      tags: ['Summary', 'Executive', 'Legal'],
      favorite: true,
      usedCount: 98,
      author: 'Sarah Chen',
    },
    {
      id: 'p3',
      title: 'High-Converting SaaS Product Landing Page Copy',
      description: 'Generate headline, subheadline, 3 feature pillars, and call-to-actions.',
      template: 'Write high converting SaaS landing page copy for:\nProduct Name: {{productName}}\nTarget Audience: {{targetAudience}}\nPrimary Benefit: {{primaryBenefit}}',
      category: 'Marketing',
      tags: ['Copywriting', 'SaaS', 'Marketing'],
      favorite: false,
      usedCount: 64,
      author: 'Elena Rostova',
    },
    {
      id: 'p4',
      title: 'System Architecture RFC & Diagram Specs',
      description: 'Format a comprehensive Request for Comments (RFC) document with Mermaid diagram code.',
      template: 'Create a formal RFC spec for service {{serviceName}} detailing background, architecture, security, and migration steps.',
      category: 'Engineering',
      tags: ['Architecture', 'RFC', 'Mermaid'],
      favorite: false,
      usedCount: 81,
      author: 'Alex Morgan',
    },
  ],

  toggleFavoritePrompt: (id) =>
    set((state) => ({
      prompts: state.prompts.map((p) => (p.id === id ? { ...p, favorite: !p.favorite } : p)),
    })),
  createPrompt: (newP) =>
    set((state) => {
      const created: AIPrompt = {
        ...newP,
        id: `p_${Date.now()}`,
        usedCount: 0,
      };
      get().showSnackbar('New AI prompt added to workspace library!', 'success');
      return { prompts: [created, ...state.prompts] };
    }),
  deletePrompt: (id) =>
    set((state) => ({
      prompts: state.prompts.filter((p) => p.id !== id),
    })),

  // Initial Documents
  documents: [
    {
      id: 'doc_1',
      name: 'SOC2_Type2_Audit_Report_2026.pdf',
      size: '2.4 MB',
      type: 'pdf',
      uploadedAt: 'Yesterday at 4:12 PM',
      uploadedBy: 'Security Team',
      status: 'Ready',
      summary: 'Comprehensive SOC2 Type II audit report certifying zero critical vulnerabilities across our cloud hosting infrastructure and encrypted database backups.',
      keyPoints: [
        'Passed all 5 Trust Services Criteria: Security, Availability, Processing Integrity, Confidentiality, and Privacy.',
        'Zero high or critical severity security findings.',
        'Continuous monitoring enabled with automated penetration testing.',
      ],
      contentPreview: 'INDEPENDENT SERVICE AUDITOR\'S REPORT ON CONTROLS AT ACME ENTERPRISE CORP PLACED IN OPERATION AND TESTS OF OPERATING EFFECTIVENESS...',
    },
    {
      id: 'doc_2',
      name: 'Q3_Product_Roadmap_Final.docx',
      size: '1.1 MB',
      type: 'docx',
      uploadedAt: '3 days ago',
      uploadedBy: 'Alex Morgan',
      status: 'Ready',
      summary: 'Q3 roadmap prioritizing LLM streaming latency reductions, document workspace OCR, and automated team permission management.',
      keyPoints: [
        'Milestone 1: Launch multi-model switcher in AI Chat.',
        'Milestone 2: Expand document workspace to 100MB file uploads.',
        'Milestone 3: SSO SAML integration for Enterprise tier.',
      ],
      contentPreview: 'EXECUTIVE SUMMARY: Q3 2026 PRODUCT INITIATIVES AND ENGINEERING MILESTONES...',
    },
  ],
  activeDocument: null,
  setActiveDocument: (activeDocument) => set({ activeDocument }),
  uploadDocument: (doc) =>
    set((state) => {
      const created: WorkspaceDocument = {
        ...doc,
        id: `doc_${Date.now()}`,
        uploadedAt: 'Just now',
        uploadedBy: state.user?.name || 'Workspace User',
        status: 'Ready',
        summary: `AI analyzed ${doc.name}. It provides high-value operational standards and structural data.`,
        keyPoints: [
          'Validated structural integrity and extracted metadata.',
          'Ready for interactive AI Q&A and key point vectorization.',
        ],
      };
      get().showSnackbar(`Document "${doc.name}" processed and ready!`, 'success');
      return { documents: [created, ...state.documents] };
    }),
  deleteDocument: (id) =>
    set((state) => ({
      documents: state.documents.filter((d) => d.id !== id),
      activeDocument: state.activeDocument?.id === id ? null : state.activeDocument,
    })),

  // Initial Generated Images
  images: [
    {
      id: 'img_1',
      prompt: 'Futuristic glass enterprise headquarters at sunset, volumetric fog, architectural render, isometric, 8k resolution',
      style: 'Cinematic',
      aspectRatio: '16:9',
      imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&auto=format&fit=crop&q=80',
      createdAt: '2 hours ago',
      favorite: true,
    },
    {
      id: 'img_2',
      prompt: 'Minimalist neon vector icon of neural brain network connection, dark theme, smooth gradient #2563EB',
      style: 'Minimalist 3D',
      aspectRatio: '1:1',
      imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
      createdAt: '1 day ago',
      favorite: false,
    },
  ],
  addImage: (img) =>
    set((state) => {
      const created: GeneratedImage = {
        ...img,
        id: `img_${Date.now()}`,
        createdAt: 'Just now',
        favorite: false,
      };
      get().showSnackbar('New AI image generated successfully!', 'success');
      return { images: [created, ...state.images] };
    }),
  toggleFavoriteImage: (id) =>
    set((state) => ({
      images: state.images.map((img) => (img.id === id ? { ...img, favorite: !img.favorite } : img)),
    })),

  // Initial Tasks
  tasks: [
    {
      id: 'task_1',
      title: 'Upgrade API Gateway to Support Streaming WebSockets',
      description: 'Implement streaming response handling for Gemini 2.5 Flash models to lower initial chunk latency to <200ms.',
      status: 'In Progress',
      priority: 'Urgent',
      assignee: { name: 'Alex Morgan', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150' },
      dueDate: 'Jul 25, 2026',
      labels: ['Backend', 'AI Engine'],
      aiEstimatedHours: 4.5,
    },
    {
      id: 'task_2',
      title: 'Audit Workspace Token Usage Analytics',
      description: 'Generate weekly breakdown report for finance department regarding API token spend.',
      status: 'Todo',
      priority: 'High',
      assignee: { name: 'Sarah Chen', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150' },
      dueDate: 'Jul 28, 2026',
      labels: ['Analytics', 'Finance'],
      aiEstimatedHours: 2.0,
    },
    {
      id: 'task_3',
      title: 'Design Dark Theme Token Selector Component',
      description: 'Create high contrast MUI component adhering to 12px rounded corner specifications.',
      status: 'Review',
      priority: 'Medium',
      assignee: { name: 'Elena Rostova', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150' },
      dueDate: 'Jul 24, 2026',
      labels: ['UI/UX', 'MUI'],
      aiEstimatedHours: 3.0,
    },
    {
      id: 'task_4',
      title: 'Configure OKTA SAML SSO Integration',
      description: 'Verify identity provider assertions and test single sign-on redirect flow.',
      status: 'Completed',
      priority: 'High',
      assignee: { name: 'David Kim', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150' },
      dueDate: 'Jul 20, 2026',
      labels: ['Security', 'Auth'],
      aiEstimatedHours: 6.0,
    },
  ],
  addTask: (task) =>
    set((state) => {
      const created: TaskItem = { ...task, id: `task_${Date.now()}` };
      get().showSnackbar('Task added to Kanban board!', 'success');
      return { tasks: [created, ...state.tasks] };
    }),
  updateTaskStatus: (id, status) =>
    set((state) => ({
      tasks: state.tasks.map((t) => (t.id === id ? { ...t, status } : t)),
    })),
  deleteTask: (id) =>
    set((state) => ({
      tasks: state.tasks.filter((t) => t.id !== id),
    })),

  // Initial Calendar Events
  calendarEvents: [
    {
      id: 'evt_1',
      title: 'AI Architecture & Compliance Sync',
      type: 'Meeting',
      date: '2026-07-22',
      time: '10:00 AM - 11:00 AM',
      attendees: ['alex.m@acme-corp.io', 'sarah.c@acme-corp.io'],
      aiAgenda: 'Review LLM routing security, audit token quotas, and approve Q3 feature budget.',
    },
    {
      id: 'evt_2',
      title: 'SOC2 Type II Audit Renewal Submission',
      type: 'AI Deadline',
      date: '2026-07-25',
      time: '05:00 PM',
      aiAgenda: 'Upload updated system diagram and automated encryption audit logs to auditor portal.',
    },
  ],
  addCalendarEvent: (evt) =>
    set((state) => ({
      calendarEvents: [{ ...evt, id: `evt_${Date.now()}` }, ...state.calendarEvents],
    })),

  // Initial Notifications
  notifications: [
    {
      id: 'n1',
      title: 'AI Model Upgrade Available',
      message: 'Gemini 2.5 Flash is now active with 3x faster response times.',
      timestamp: '15m ago',
      read: false,
      type: 'ai',
    },
    {
      id: 'n2',
      title: 'Monthly Token Quota Alert',
      message: 'Workspace has consumed 15% of monthly allocated enterprise tokens.',
      timestamp: '2h ago',
      read: false,
      type: 'billing',
    },
    {
      id: 'n3',
      title: 'New Member Joined',
      message: 'Sarah Chen accepted the invite to Acme Enterprise Corp.',
      timestamp: '1d ago',
      read: true,
      type: 'team',
    },
  ],
  markNotificationAsRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    })),
  markAllNotificationsRead: () =>
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, read: true })),
    })),
  clearNotifications: () => set({ notifications: [] }),

  // API Keys
  apiKeys: [
    {
      id: 'k1',
      name: 'Production LLM Gateway Key',
      keyMasked: 'nx_live_98a7****************f412',
      created: 'May 14, 2026',
      lastUsed: '3 mins ago',
      status: 'Active',
    },
    {
      id: 'k2',
      name: 'Staging Environment Key',
      keyMasked: 'nx_test_41b2****************9a01',
      created: 'Jun 02, 2026',
      lastUsed: 'Yesterday',
      status: 'Active',
    },
  ],
  createApiKey: (name) =>
    set((state) => {
      const created: ApiKeyItem = {
        id: `k_${Date.now()}`,
        name,
        keyMasked: `nx_live_${Math.random().toString(36).substring(2, 8)}****************${Math.random().toString(36).substring(2, 6)}`,
        created: 'Just now',
        lastUsed: 'Never',
        status: 'Active',
      };
      get().showSnackbar(`API Key "${name}" created successfully!`, 'success');
      return { apiKeys: [created, ...state.apiKeys] };
    }),
  revokeApiKey: (id) =>
    set((state) => ({
      apiKeys: state.apiKeys.map((k) => (k.id === id ? { ...k, status: 'Revoked' as const } : k)),
    })),

  // Admin Users & Logs
  adminUsers: [
    { id: 'u1', name: 'Alex Morgan', email: 'alex.m@acme-corp.io', role: 'Owner', status: 'Active', lastActive: 'Now', tokenUsage: 45200 },
    { id: 'u2', name: 'Sarah Chen', email: 'sarah.c@acme-corp.io', role: 'Admin', status: 'Active', lastActive: '12m ago', tokenUsage: 28400 },
    { id: 'u3', name: 'David Kim', email: 'david.k@acme-corp.io', role: 'Member', status: 'Active', lastActive: '1h ago', tokenUsage: 12100 },
    { id: 'u4', name: 'Elena Rostova', email: 'elena.r@acme-corp.io', role: 'Member', status: 'Inactive', lastActive: '3d ago', tokenUsage: 8900 },
  ],
  auditLogs: [
    { id: 'l1', user: 'alex.m@acme-corp.io', action: 'API Key Created (Production LLM Gateway)', ipAddress: '192.168.1.104', timestamp: '10:15 AM', status: 'Success' },
    { id: 'l2', user: 'sarah.c@acme-corp.io', action: 'Modified Role Permissions for Member Group', ipAddress: '192.168.1.188', timestamp: '09:42 AM', status: 'Success' },
    { id: 'l3', user: 'system', action: 'Automated SOC2 Backup Rotation', ipAddress: '10.0.4.12', timestamp: '03:00 AM', status: 'Success' },
  ],
  updateUserRole: (id, role) =>
    set((state) => ({
      adminUsers: state.adminUsers.map((u) => (u.id === id ? { ...u, role } : u)),
    })),
  toggleUserStatus: (id) =>
    set((state) => ({
      adminUsers: state.adminUsers.map((u) =>
        u.id === id ? { ...u, status: u.status === 'Active' ? ('Inactive' as const) : ('Active' as const) } : u
      ),
    })),

  // Snackbar Toast
  snackbar: { open: false, message: '', severity: 'info' },
  showSnackbar: (message, severity = 'info') => set({ snackbar: { open: true, message, severity } }),
  hideSnackbar: () => set((state) => ({ snackbar: { ...state.snackbar, open: false } })),
}));
