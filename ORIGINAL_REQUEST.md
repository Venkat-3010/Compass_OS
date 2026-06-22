# Original User Request

## Initial Request — 2026-06-21T20:56:41+05:30

Build the full-stack personal decision operating system (Compass OS) with a Node.js/TypeScript/Sequelize backend (supporting SQL Server/SQLite fallback) and a Vite/React/TypeScript/Tailwind CSS frontend that replicates the Stitch UI design templates, integrating the NVIDIA Build API for the AI Coach.

Working directory: d:\projects\claude_code\Compass_Os
Integrity mode: development

## Requirements

### R1. Backend Database & Sequelize ORM
Set up a Node.js, Express, and TypeScript backend server. Map the database tables (`Users`, `Thoughts`, `Decisions`, `Experiments`, `Lessons`, `Reviews`, `Tags`, `ThoughtTags`) from `./buisness/Azure SQL Database Schema.pdf` to Sequelize models. The system must use SQLite by default for local development and support MS SQL Server via environment configuration.

### R2. REST API Specification & Auth
Implement JWT authentication (register, login, logout, token refresh) and secure all write routes. Implement the API endpoints for Thoughts, Decisions, Experiments, Lessons, and Reviews exactly as specified in `.buisness/API Specification.md`.

### R3. NVIDIA Build AI Integration
Integrate with the NVIDIA Build API (using its OpenAI-compatible endpoint) to power the "AI Coach". The AI Coach should:
*   Automatically analyze and categorize incoming thoughts in the Inbox (e.g. labeling them as *Likely Decision, Potential Experiment, Observation*).
*   Synthesize Weekly Reviews to extract lessons learned.
*   Provide contextual outcome analysis for decisions.

### R4. Frontend Client (Vite + React + Tailwind)
Implement the client web application using Vite, React, TypeScript, and Tailwind CSS. The interface must use the typography, spacing, radius, and color tokens from the design system and replicate the layouts of the Stitch screen designs (Sidebar, Top Bar, Bento Dashboard, Inbox, Decision Detail, and Weekly Review). The UI must fetch and mutate data dynamically using the backend API.

## Acceptance Criteria

### Backend Verification
- [ ] Users can successfully register, login, and authenticate.
- [ ] Thoughts, Decisions, Experiments, Lessons, and Reviews can be created, updated, and queried via API endpoints.
- [ ] Database state persists and relational associations (e.g. linking thoughts to decisions, experiments to lessons) function correctly.
- [ ] AI Coach calls return correct response payloads from the NVIDIA Build API.

### Frontend Verification
- [ ] App shell sidebar, search bar, and main container match the Stitch templates.
- [ ] Dashboard renders Focus Score (SVG circular gauge), Decision Accuracy, Thought Debt count, and the Latest Lesson block.
- [ ] User can create thoughts in the Inbox, convert them to decisions, run experiments, and complete the weekly review wizard.

### Test Coverage
- [ ] Automated integration tests using Jest and Supertest verify API endpoints, authentication, and database updates, and pass successfully.
