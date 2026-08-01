<div align="center">
  <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&auto=format&fit=crop&q=80" alt="NexusAI Banner" width="100%" style="border-radius: 12px; margin-bottom: 20px; max-height: 400px; object-fit: cover; object-position: center;" />

  <h1>🚀 NexusAI Enterprise Workspace</h1>
  <p><strong>Next-Gen AI Workspace & Productivity Suite powered by Gemini 2.0 Flash</strong></p>

  <p>
    <img alt="React" src="https://img.shields.io/badge/React_19-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB" />
    <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" />
    <img alt="Vite" src="https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E" />
    <img alt="Material UI" src="https://img.shields.io/badge/Material--UI-0081CB?style=for-the-badge&logo=material-ui&logoColor=white" />
    <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" />
    <img alt="Zustand" src="https://img.shields.io/badge/Zustand-4A235A?style=for-the-badge" />
  </p>
</div>

---

## 🌟 Overview

**NexusAI Workspace** is an enterprise-grade web application built to supercharge team productivity using the latest AI models. With a sleek glassmorphic UI, rich interactive components, and deep integration with the Gemini SDK, it serves as a robust foundation for modern AI applications.

### ✨ Key Features

- **🧠 Multi-modal AI Chat**: Real-time streaming chat powered by Gemini 2.0 Flash with Voice Dictation (Speech-to-Text) and Audio Readout.
- **⚙️ Custom API Key Integration**: Easily plug in your own Gemini API key via the interactive Settings interface.
- **📄 AI Document Editor & Workspace**: Analyze, summarize, and vector-search through workspace documents.
- **💻 Smart Code Assistant**: Code reviews, refactoring, and AI-powered unit tests in a dedicated workspace.
- **🎨 Image Generator Workspace**: Craft prompts and generate visual assets directly in the dashboard.
- **📊 Admin Metrics & Kanban**: Complete task management and live metrics dashboard built with Recharts.
- **🛡️ Robust Architecture**: React 19 Strict Mode, comprehensive Error Boundaries, and complete TypeScript safety.

---

## 🚀 Quick Start Guide

### Prerequisites
- Node.js (v18 or newer)
- `pnpm` (or `npm`/`yarn`)

### 1. Installation
Clone the repository and install dependencies:
```bash
git clone https://github.com/yourusername/nexus-ai-workspace.git
cd nexus-ai-workspace
pnpm install
```

### 2. Environment Variables
Copy the example `.env` file:
```bash
cp .env.example .env
```
Inside `.env`, configure your Gemini API Key. You can get one from [Google AI Studio](https://aistudio.google.com/).
```env
GEMINI_API_KEY=your_api_key_here
```

### 3. Start Development Server
```bash
pnpm run dev
```
Navigate to `http://localhost:3000` to view the app!

---

## 📁 Project Structure

```text
src/
├── components/
│   ├── common/      # Reusable UI components (Error Boundaries, Buttons)
│   └── layout/      # Core application layout (Sidebar, Topbar, Command Palette)
├── pages/           # Application views (Dashboard, AIChat, Settings, etc.)
├── services/        # External API integrations (geminiService.ts)
├── store/           # Global state management using Zustand
├── theme/           # Material UI & CSS configuration
└── types/           # TypeScript definitions
```

---

## 🤝 Contributing
Contributions, issues, and feature requests are welcome! 
Feel free to check the [issues page](#) if you want to contribute.

## 📝 License
This project is [MIT](LICENSE) licensed.
