# 08_DESIGN_SYSTEM.md

# Compass OS Design System

## Design Philosophy

Compass OS should feel like a calm, precise, premium decision environment.

The interface should reduce noise, increase clarity, and encourage deliberate action.

Primary traits:
- Calm
- Focused
- Dense but readable
- Premium
- Minimal
- Structured
- Keyboard-friendly

The product is not meant to feel playful, noisy, or gamified.

---

## Brand Personality

Compass OS should communicate:
- Clarity over clutter
- Reflection over reaction
- Progress over productivity theater
- Precision over decoration

---

## Visual Direction

### Inspiration Range
- Linear for structure and density
- Stripe for polish
- Notion for organization
- Reflect for calmness

### What to avoid
- Loud gradients
- Overuse of cards
- Generic AI dashboard styling
- Decorative illustrations that distract from function
- Excessive motion

---

## Layout Principles

- Use a consistent app shell
- Left sidebar for primary navigation
- Top bar for search, quick capture, notifications, and profile
- Main content area should be spacious and readable
- Use modal drawers for quick edit flows
- Use detail pages for deeper work

---

## Spacing System

Use an 8px spacing scale.

Suggested tokens:
- xs: 4px
- sm: 8px
- md: 16px
- lg: 24px
- xl: 32px
- 2xl: 48px
- 3xl: 64px

Rules:
- Default card padding should be 24px
- Section spacing should be 32px
- Page spacing should be 32px to 48px
- Inputs should never feel crowded

---

## Typography

Use Inter as the primary typeface.

### Font Scale
- Display: 40px / 48px / semibold
- H1: 32px / 40px / semibold
- H2: 24px / 32px / semibold
- H3: 20px / 28px / semibold
- Body: 16px / 24px / regular
- Body Small: 14px / 20px / regular
- Label: 12px / 16px / medium

### Typography Rules
- Headlines should be direct and short
- Body text should remain highly readable
- Avoid using too many weights
- Use muted text for secondary metadata

---

## Color System

### Light Mode
- Background: warm off-white
- Surface: white
- Elevated Surface: slightly tinted white
- Primary Text: near-black
- Secondary Text: muted gray
- Border: soft gray
- Accent: indigo or violet
- Success: soft green
- Warning: amber
- Error: muted red

### Dark Mode
- Background: deep charcoal
- Surface: elevated dark gray
- Elevated Surface: slightly lighter charcoal
- Primary Text: soft white
- Secondary Text: muted gray
- Border: subtle gray
- Accent: indigo or violet glow
- Success: soft green
- Warning: amber
- Error: muted red

### Color Rules
- Use accent color sparingly
- Accent should highlight action, state, or focus
- Do not color every element
- Keep data and content primary, decoration secondary

---

## Design Tokens

### Radius
- sm: 8px
- md: 12px
- lg: 16px
- xl: 20px
- 2xl: 24px

### Shadows
- subtle shadow for cards
- stronger shadow only for drawers and modals
- avoid heavy floating UI

### Borders
- 1px soft border for surfaces and inputs
- use borders more than shadows for clarity

### Motion
- 150ms to 220ms transitions
- smooth but understated
- no bouncy motion
- no distracting animation loops

---

## Core Layout Structure

### App Shell
- Left sidebar
- Top utility bar
- Main content area
- Contextual right panel only when needed

### Sidebar
Primary sections:
- Dashboard
- Inbox
- Decisions
- Experiments
- Projects
- Lessons
- Reviews
- Graveyard
- AI Coach
- Settings

### Top Bar
- Global search
- Quick capture
- Create new
- Notifications
- Profile menu

---

## Primary UI Components

### Button
Variants:
- Primary
- Secondary
- Ghost
- Destructive
- Icon button

Rules:
- Primary button should be used for the main action only
- Secondary button for secondary action
- Ghost for low-priority actions

### Input
- Single-line input
- Text area
- Search input
- Select
- Date picker
- Tag input
- Confidence slider

### Card
- Used for summaries, lists, and high-level data
- Not every item needs a card
- Dense views should still breathe

### Drawer
Used for:
- Quick capture
- Create decision
- Create experiment
- Edit thought

### Modal
Used sparingly for destructive actions and confirmations

### Badge
Used for:
- Status
- Priority
- Confidence
- Category

### Table / List
Use for:
- Reviews
- Thoughts
- Decisions
- Experiments
- Archives

### Empty State
Must be thoughtful and motivating

Example tone:
- “No decisions yet. Capture your first one.”
- “No experiments yet. Start with one small test.”

---

## Screen Design Rules

### Dashboard
- Summary over detail
- One or two key actions only
- Avoid clutter
- Show current focus clearly

### Inbox
- Fast capture
- Minimal friction
- Keyboard-friendly

### Decision Detail
- Most important screen
- Must show context, alternatives, chosen option, confidence, and review date clearly

### Experiment Detail
- Must emphasize hypothesis and metric
- Outcome should be visible at a glance

### Review Screen
- Calm and reflective
- Less dense than dashboard

### Graveyard
- Archive should feel like closure, not failure

### AI Coach
- Quiet and intelligent
- Not chatty
- Not intrusive
- Insights should be precise and actionable

---

## Accessibility Rules

- Maintain sufficient contrast
- Support keyboard navigation
- Clear focus states
- Large enough tap targets on mobile
- Use semantic hierarchy in headings
- Do not rely on color alone to communicate state

---

## Mobile Design Principles

- Bottom navigation only if needed
- Quick capture must be one tap away
- Cards should stack vertically
- Keep actions thumb-friendly
- Avoid clutter on small screens

---

## Content Tone

The writing inside the product should feel:
- Clear
- Calm
- Direct
- Helpful
- Non-judgmental

Avoid overly cheerful startup copy.

Use language like:
- Capture
- Review
- Decide
- Archive
- Learn
- Focus

---

## AI UI Behavior

AI should be shown as:
- An assistant that organizes thinking
- A coach that challenges distractions
- A reflection tool that surfaces patterns

AI should not dominate the UI.

AI output should be displayed in:
- compact summaries
- reasoning blocks
- recommended actions
- review insights

---

## Sample UI States

### Dashboard State
- Current focus
- Open experiments
- Recent lessons
- Thought debt
- Next review

### Empty Inbox State
- Capture your first thought
- Quick capture CTA
- Example thought suggestions

### Empty Decisions State
- No active decisions yet
- Turn a thought into a decision

### Empty Review State
- No weekly review yet
- Create your first reflection

---

## Visual Finish

The final product should feel:
- premium
- sharp
- focused
- trustworthy
- calm

It should look like a serious tool for serious thinking.


# 09_ARCHITECTURE.md

# Compass OS Architecture

## Architecture Goals

The system should be:
- simple to build
- easy to maintain
- modular
- AI-ready
- secure
- scalable enough for personal use and future users

Start with a clean monolith.

Do not begin with microservices.

---

## Recommended Stack

### Frontend
- React
- TypeScript
- Tailwind CSS or equivalent utility styling
- React Router
- TanStack Query or equivalent data fetching layer
- Zustand or Context for lightweight local state if needed

### Mobile
- React Native
- TypeScript
- Shared API layer with the web app where practical

### Backend
- Node.js
- Express
- TypeScript

### Database
- Azure SQL Server

### AI Providers
- Gemini via future integration
- OpenRouter or other model providers if needed later
- Provider abstraction from day one

### Deployment
- Azure App Service for backend
- Azure Static Web Apps or equivalent for frontend if preferred
- GitHub Actions for CI/CD

---

## System Style

Use a modular monolith.

Why:
- simpler than microservices
- easier to ship quickly
- easier to debug
- easier for one or two developers to manage

---

## High-Level Components

### 1. Web Client
Responsibilities:
- render UI
- collect input
- call backend APIs
- display AI insights

### 2. Mobile Client
Responsibilities:
- quick capture
- review on the go
- lightweight access to thoughts and reviews

### 3. API Server
Responsibilities:
- authentication
- business rules
- CRUD operations
- review calculations
- AI orchestration

### 4. Database
Responsibilities:
- persistent storage
- relationships
- audit history
- search-ready data

### 5. AI Provider Layer
Responsibilities:
- abstract provider differences
- switch models without rewriting application logic
- isolate prompts and response handling

---

## Backend Architecture

### Express App Structure

Suggested layers:
- routes
- controllers
- services
- repositories
- middleware
- validators
- utils

### Request Flow
1. Request reaches route
2. Middleware authenticates and validates
3. Controller receives request
4. Service applies business logic
5. Repository performs database operations
6. Controller returns response

### Why this structure
- keeps responsibilities separated
- reduces coupling
- makes testing easier
- supports future growth

---

## Folder Structure

```text
src/
  app/
  config/
  controllers/
  middleware/
  models/
  repositories/
  routes/
  services/
  validators/
  utils/
  ai/
  jobs/
  types/
```

---

## Frontend Architecture

### Suggested structure

```text
src/
  components/
  features/
  layouts/
  pages/
  hooks/
  services/
  store/
  styles/
  types/
  utils/
```

### Frontend Principles
- feature-based organization
- shared UI components separated from feature logic
- keep API calls in service layer
- keep forms and screens modular

---

## Data Flow

1. User interacts with UI
2. UI sends request to API
3. API validates and processes request
4. API writes or reads Azure SQL
5. API returns structured response
6. UI renders update

For AI-enhanced actions:
1. User submits text
2. Backend sends prompt to AI provider
3. Response is normalized
4. Output is stored and rendered

---

## Authentication

Use JWT-based authentication.

### Recommended approach
- access token for short-lived authentication
- refresh token for session renewal
- store refresh token securely
- protect routes with middleware

### Security considerations
- hash passwords securely
- never store secrets in frontend code
- use environment variables
- rotate secrets when needed

---

## Authorization

At minimum, all records are scoped by user.

Later, support:
- roles
- permissions
- admin access
- shared workspaces if needed

For V1, keep it single-user oriented per account.

---

## Azure SQL Design Principles

Use Azure SQL as a relational store because the product relies on:
- clear relationships
- reliable audit history
- structured querying
- reporting and filtering

Use strong relational keys and clear ownership between entities.

Useful SQL Server data types include `uniqueidentifier` and `datetime2` for IDs and timestamps, with large text fields stored in `nvarchar(max)` where needed. ([learn.microsoft.com](https://learn.microsoft.com/en-us/sql/t-sql/data-types/data-types-transact-sql?view=sql-server-ver17&utm_source=chatgpt.com))

### Recommended data practices
- use GUID primary keys for distributed friendliness
- use `datetime2` for created/updated timestamps
- normalize core entities first
- store flexible JSON only where necessary

---

## AI Provider Layer

Create a provider interface such as:

```ts
interface AIProvider {
  generate(prompt: string, options?: unknown): Promise<string>;
}
```

Implement provider-specific adapters:
- GeminiProvider
- OpenRouterProvider
- FutureProvider

### Why this matters
- avoids lock-in
- makes testing easier
- allows provider switching
- keeps prompts centralized

---

## AI Usage Rules

AI should be used for:
- classification
- summarization
- weekly review synthesis
- insight generation
- decision support
- experiment analysis

AI should not be used to:
- replace user judgment
- generate endless new ideas by default
- obscure why a recommendation was made

---

## Key Business Rules

### Thought lifecycle
A thought can become:
- a decision
- an experiment
- a lesson
- an archive item

### Decision lifecycle
A decision may later be reviewed and marked as:
- correct
- partially correct
- incorrect

### Experiment lifecycle
An experiment must have:
- hypothesis
- metric
- duration
- result

### Lesson lifecycle
A lesson must be traceable back to an experiment, decision, or review.

---

## API Design Principles

- REST-first for V1
- predictable routes
- consistent response shape
- validation on every write endpoint
- clear error messages
- versioned routes

Suggested response format:

```json
{
  "success": true,
  "data": {},
  "message": ""
}
```

Error format:

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": []
}
```

---

## Background Jobs

V1 can keep jobs minimal.

Potential future jobs:
- weekly review reminders
- experiment expiry checks
- review summaries
- archival cleanup

Do not introduce heavy job infrastructure early.

---

## Logging and Observability

Log:
- auth failures
- API failures
- validation errors
- AI provider failures
- database exceptions

Also keep application logs structured enough for future debugging.

---

## Security Rules

- validate all input
- sanitize user content where needed
- protect API routes
- avoid exposing internal errors to the client
- store secrets only in environment variables or secure Azure secret storage

---

## Deployment Architecture

### Backend
Deploy Node API to Azure App Service.

### Frontend
Deploy web app separately or through the same pipeline depending on hosting choice.

### Database
Use Azure SQL with private connection settings as appropriate.

### CI/CD
Use GitHub Actions to:
- build
- test
- deploy

---

## Testing Strategy

### Backend
- unit tests for services
- integration tests for routes
- validation tests

### Frontend
- component tests
- page flow tests
- state behavior tests

### AI
- prompt output checks
- provider fallback tests

---

## Scaling Strategy

### Phase 1
Single-user personal system

### Phase 2
Multi-user SaaS-ready structure

### Phase 3
Advanced analytics and collaboration if needed

Do not optimize for scale before product usage is proven.

---

## Non-Negotiables

- keep architecture simple
- keep business logic explicit
- keep design consistent
- keep AI isolated behind a provider layer
- keep the database structured
- keep the product focused on decisions and outcomes

---

## Final Principle

Compass OS should be easy to extend, but harder to make messy.

That means every new feature must answer one question:

Does this help the user think better, decide better, or execute better?

If not, it does not belong.

