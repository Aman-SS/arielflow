# ArielFlow Project Plan: Privacy-First AI Planning Tool

## 1. Multi-Provider Sovereign Architecture
You will build a **Sovereign Stack** with a modular interface that allows users to swap backends and AI engines, ensuring no vendor lock-in and maximum privacy control.

- **Frontend**: Next.js (React) built with **Deployment Agnosticism**. 
    - **Providers**: Optimized for Vercel, Netlify, AWS Amplify, and standalone Docker.
    - **Logic**: Provider-agnostic layer using the Vercel AI SDK and Custom Adapters.
- **Visualisation**: `mermaid` npm package integrated into the UI.
    - **Simultaneous Generation**: Real-time rendering of Mermaid diagrams using the package as the AI streams text.
- **Backend (Database & Auth)**: **Custom Adapter Layer** supporting multiple providers:
    - **Interface-First Design**: All app features depend on a core `BackendService` interface rather than provider-specific SDKs.
    - **Supabase Adapter**: Primary implementation for Auth, PostgreSQL, and `pgvector`.
    - **Firebase Adapter**: Second implementation for Auth and Firestore.
- **AI Inference**: **Universal LLM Adapter** via Vercel AI SDK:
    - **Unified Registry**: A single endpoint that routes requests to Ollama, Hugging Face, or OpenAI based on the user's "Sovereignty Settings".
    - **Local-First Fallback**: Logic to prefer local providers (Ollama) if available and configured.
- **Design Philosophy**: **Premium Sovereign Aesthetic**.
    - **Visuals**: Dark-mode primary with neon accents (Cyber-Sovereign).
    - **Interactions**: Framer Motion for smooth transitions and real-time "streaming" UI for Mermaid diagrams.
    - **UI/UX Standards**: 
        - **Glassmorphism**: 15% opacity backgrounds with backdrop-filter: blur(12px).
        - **Micro-Animations**: 200ms spring transitions for hover states.
        - **Typography**: Inter (UI) and Outfit (Headings) from Google Fonts.
        - **Color Palette**: `Deep Obsidian` (#0A0A0B), `Neon Cyan` (#00F5FF), `Muted Slate` (#1E293B).
- **Privacy Assurance**:
    - **Client-Side Secrets**: All BYOB (Bring Your Own Backend/Keys) credentials are stored exclusively in the user's browser (IndexedDB) with AES-256 encryption.
    - **Local Inference Priority**: The system automatically detects and prioritizes active local Ollama instances over cloud endpoints.
    - **No-Telemetry Policy**: Zero tracking or telemetry is built into the core logic.
- **Sovereignty Dashboard**: A dedicated UI for managing active adapters, monitoring local LLM health, and auditing data flow.

## 2. Deployment Strategy: "Progressive Sovereignty"
We will offer three distinct paths to cater to different privacy needs:

- **SaaS Mode (Managed)**: Deployed on **Vercel** or **Netlify** for global edge performance.
- **Hybrid Mode (BYOB)**: Can be hosted on any static or serverless platform (Amplify, Firebase Hosting) since it relies on client-side credentials.
- **Self-Hosted Mode (Full Control)**:
    - **Docker Standalone**: The Next.js and Docusaurus apps are containerized.
    - **Deployment**: One-click deploy to any VPS, Railway, or Fly.io using Docker Compose.
- **Unified Hosting (Subpath/Subdomain)**:
    - **Subdomain**: `docs.arielflow.com` hosted separately but managed in the same repo.
    - **Subpath**: `arielflow.com/docs` using Next.js rewrites or a proxy to serve the Docusaurus static build.

## 3. Repository Structure (GitHub Monorepo)
Organize the repository to be easy to navigate and "one-click" deployable:

```text
/
├── apps/
│   ├── web/                # Next.js frontend code
│   └── docs/               # Docusaurus documentation
│       ├── docs/           # Markdown documentation files
│       ├── blog/           # Blog posts
│       └── docusaurus.config.ts
├── packages/
│   └── core/               # Shared TypeScript interfaces for providers
├── deploy/
│   ├── docker/            # Dockerfiles & Compose for standard VPS
│   ├── vercel/            # Vercel specific configs (e.g., vercel.json)
│   ├── netlify/           # Netlify configs (e.g., netlify.toml)
│   └── .env.example       # Template for required keys
├── LICENSE                 # Apache 2.0 License
├── THIRD_PARTY_LICENSES    # Attribution for Mermaid.js (MIT) and others
└── package.json            # Root workspace configuration
```

## 4. Implementation Checklist

| Component | Status | Action |
| :--- | :--- | :--- |
| **Custom Adapter Layer** | ✅ DONE | Defined `BaseDB`, `BaseAuth`, and `BaseLLM` interfaces. |
| **Multi-Storage Registry** | ✅ DONE | Integrated logic for **Neon**, **Appwrite**, **MongoDB**, and **Firebase**. |
| **Sovereignty Console** | ✅ DONE | Built advanced controls (Biometric Lock, Contextual Scrubbing, Residency). |
| **AI Streaming** | ✅ DONE | `useArielChat` hook wrapping Vercel AI SDK with provider-routing (Integrated + Ollama). |
| **Diagrams** | ✅ DONE | Integrated `mermaid` with real-time streaming and custom React components. |
| **UX/UI** | ✅ DONE | Implemented "Cyber-Sovereign" aesthetic with rippling dots and glassmorphism. |
| **Blueprint Bridge** | 🏗️ NEXT | Build bidirectional converter: Mermaid ↔ Task-based Markdown. |
| **RAG** | 📅 TODO | Set up `pgvector` / document-aware planning logic. |
| **Docs** | 📅 TODO | Initialize Docusaurus in `apps/docs` with a matching theme. |

## 5. Timeline & Milestones

### Phase 1: Foundation (COMPLETED) 
- [x] Initialize Monorepo structure
- [x] Setup Next.js in `/apps/web`
- [x] **Core Design**: Establish provider-agnostic interfaces for LLM and Storage
- [x] **Settings UI**: Create the high-fidelity "Sovereignty & Privacy" dashboard
- [x] **Provider Expansion**: Integrated **Neon**, **Appwrite**, **MongoDB**, and **Firebase** adapters

### Phase 2: Core Features (COMPLETED)
- [x] **AI Chat**: Multi-adapter chat interface (Integrated + Ollama) via Vercel AI SDK
- [x] **Visualisation**: Achieve real-time Mermaid.js diagram rendering with streaming
- [x] **Interactive Environment**: Implemented dot-rippling interactive backgrounds
- [x] **UX Polish**: Finalized Architect-themed profile dropdown and standard button styling

### Phase 3: Architectural Hardening & RAG (CURRENT)
- [ ] **Monorepo Move**: Abstract `lib/providers` into shared `packages/core`
- [ ] **Blueprint Bridge**: Implement Mermaid code to Markdown list parser
- [ ] **Self-Hosting**: Docker Compose setup for deployment as a "Sovereign Node"
- [ ] **Document Memory**: Integrate `pgvector` for document-based RAG planning
- [ ] **Performance layer**: Optimization for local LLM inference via WebWorkers or WASM
