export type PageRoute =
  | 'dashboard'
  | 'chat'
  | 'prompts'
  | 'documents'
  | 'image-gen'
  | 'code-assistant'
  | 'tasks'
  | 'calendar'
  | 'notifications'
  | 'profile'
  | 'settings'
  | 'admin'
  | 'auth';

export type AuthScreen = 'login' | 'register' | 'forgot-password' | 'otp' | 'reset-password';

export type ThemeMode = 'dark' | 'light';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'Owner' | 'Admin' | 'Member' | 'Guest';
  department: string;
  plan: 'Enterprise Tier' | 'Pro Plan' | 'Starter';
  remainingCredits: number;
  totalCredits: number;
  apiKeyCount: number;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  modelUsed?: string;
  tokens?: number;
  liked?: boolean | null;
  codeBlocks?: { language: string; code: string }[];
}

export interface ChatConversation {
  id: string;
  title: string;
  category: string;
  updatedAt: string;
  pinned: boolean;
  favorite: boolean;
  model: string;
  messages: ChatMessage[];
}

export interface AIPrompt {
  id: string;
  title: string;
  description: string;
  template: string;
  category: 'Engineering' | 'Product' | 'Marketing' | 'HR' | 'Executive' | 'Sales';
  tags: string[];
  favorite: boolean;
  usedCount: number;
  author: string;
}

export interface WorkspaceDocument {
  id: string;
  name: string;
  size: string;
  type: 'pdf' | 'docx' | 'txt' | 'csv' | 'png' | 'jpeg';
  uploadedAt: string;
  uploadedBy: string;
  status: 'Ready' | 'Processing' | 'Failed';
  summary?: string;
  tokensExtracted?: number;
  keyPoints?: string[];
  contentPreview?: string;
}

export interface GeneratedImage {
  id: string;
  prompt: string;
  style: string;
  aspectRatio: '1:1' | '16:9' | '9:16' | '4:3';
  imageUrl: string;
  createdAt: string;
  favorite: boolean;
}

export interface TaskItem {
  id: string;
  title: string;
  description: string;
  status: 'Todo' | 'In Progress' | 'Review' | 'Completed';
  priority: 'Urgent' | 'High' | 'Medium' | 'Low';
  assignee: { name: string; avatar: string };
  dueDate: string;
  labels: string[];
  aiEstimatedHours: number;
}

export interface CalendarEvent {
  id: string;
  title: string;
  type: 'Meeting' | 'AI Deadline' | 'Task' | 'Reminder';
  date: string;
  time: string;
  attendees?: string[];
  aiAgenda?: string;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: 'system' | 'ai' | 'team' | 'billing';
}

export interface ApiKeyItem {
  id: string;
  name: string;
  keyMasked: string;
  created: string;
  lastUsed: string;
  status: 'Active' | 'Revoked';
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'Owner' | 'Admin' | 'Member' | 'Guest';
  status: 'Active' | 'Inactive' | 'Pending';
  lastActive: string;
  tokenUsage: number;
}

export interface AuditLog {
  id: string;
  user: string;
  action: string;
  ipAddress: string;
  timestamp: string;
  status: 'Success' | 'Warning' | 'Error';
}
