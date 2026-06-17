# System Architecture & Data Flow Guide

## 🏗️ Overall System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    CLIENT LAYER                                 │
│                  (React + Vite Frontend)                         │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Dashboard | Contacts | Campaigns | Templates | Analytics  │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              │ HTTP/REST/WebSocket
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    API GATEWAY LAYER                            │
│              (Express.js + Authentication)                       │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Auth | Contacts | Campaigns | Templates | Workflows   │   │
│  │  Analytics | Integrations | Webhooks                    │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
         │              │              │              │
         ▼              ▼              ▼              ▼
    ┌─────────┐  ┌─────────┐  ┌────────────┐  ┌─────────────┐
    │ Database│  │  Cache  │  │Message     │  │Email/SMS    │
    │ Postgres│  │ Redis   │  │Queue (Bull)│  │Services     │
    │         │  │         │  │            │  │             │
    └─────────┘  └─────────┘  └────────────┘  └─────────────┘
    (Contacts,   (Sessions,    (Email sending,  (SendGrid,
     Campaigns,   Tokens,      Workflows)       Twilio,
     Templates,   User data)                    Stripe)
     Activities)

         │
         ▼
    ┌─────────────────────────────┐
    │  Event Processing           │
    │  - Email tracking pixels    │
    │  - Click tracking           │
    │  - Webhook handlers         │
    │  - Activity logging         │
    └─────────────────────────────┘
```

---

## 📊 Data Flow Diagrams

### 1. Email Campaign Flow

```
┌─────────────────┐
│  User Creates   │
│    Campaign     │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Select Template│
│  & Recipients   │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Preview & Test │
│    Campaign     │
└────────┬────────┘
         │
         ▼
┌─────────────────────────┐
│  Trigger Campaign Send  │
│  (Now or Scheduled)     │
└────────┬────────────────┘
         │
         ▼
┌────────────────────────────────────┐
│  Email Service Queue               │
│  (Bull + Redis)                    │
│  - Batch recipients                │
│  - Render email templates          │
│  - Add tracking pixels & links     │
└────────┬───────────────────────────┘
         │
         ▼
┌────────────────────────────────────┐
│  SendGrid/AWS SES                  │
│  - Validate email format           │
│  - Check bounce list               │
│  - Send email                      │
│  - Return delivery status          │
└────────┬───────────────────────────┘
         │
         ▼
┌────────────────────────────────────┐
│  Email Recipient Activity          │
│  - Record sent status              │
│  - Log timestamp                   │
│  - Mark delivery                   │
└────────┬───────────────────────────┘
         │
         ▼
┌────────────────────────────────────┐
│  User Interactions                 │
│  - Email opened (pixel)            │
│  - Links clicked (redirect)        │
│  - Replies received (webhook)      │
│  - Bounce detected (webhook)       │
└────────┬───────────────────────────┘
         │
         ▼
┌────────────────────────────────────┐
│  Analytics & Reporting             │
│  - Update campaign metrics         │
│  - Contact engagement scores       │
│  - Real-time dashboard             │
└────────────────────────────────────┘
```

### 2. Contact Import Flow

```
┌────────────────────┐
│  User Selects      │
│  CSV/Excel File    │
└─────────┬──────────┘
          │
          ▼
┌────────────────────────────────┐
│  File Upload to Server         │
│  - Validate file format        │
│  - Check file size             │
│  - Store temporarily           │
└─────────┬──────────────────────┘
          │
          ▼
┌────────────────────────────────┐
│  Parse CSV/Excel               │
│  - Extract rows                │
│  - Map columns to fields       │
│  - Validate data types         │
└─────────┬──────────────────────┘
          │
          ▼
┌────────────────────────────────┐
│  Validation & Deduplication    │
│  - Check email format          │
│  - Find duplicates in file     │
│  - Check existing contacts     │
│  - Flag invalid records        │
└─────────┬──────────────────────┘
          │
          ▼
┌────────────────────────────────┐
│  Batch Insert to Database      │
│  - Insert valid contacts       │
│  - Log duplicates              │
│  - Return import summary       │
└─────────┬──────────────────────┘
          │
          ▼
┌────────────────────────────────┐
│  Send Confirmation to User     │
│  - Import count                │
│  - Duplicate count             │
│  - Error details               │
└────────────────────────────────┘
```

### 3. Automation Workflow Flow

```
┌──────────────────────────┐
│  Workflow Triggered      │
│  (Signup, Purchase, etc.)│
└──────────┬───────────────┘
           │
           ▼
┌──────────────────────────────────┐
│  Retrieve Contact & Workflow     │
│  - Get contact details           │
│  - Load workflow steps           │
│  - Check conditions              │
└──────────┬───────────────────────┘
           │
           ▼
┌──────────────────────────────────┐
│  Execute Workflow Steps          │
│  Step 1: Immediate action        │
│  - Send email/SMS                │
│  - Add tag                       │
│  - Update field                  │
└──────────┬───────────────────────┘
           │
           ▼
┌──────────────────────────────────┐
│  Check Conditions/Branches       │
│  - Evaluate if conditions        │
│  - Route to appropriate step     │
└──────────┬───────────────────────┘
           │
           ▼
┌──────────────────────────────────┐
│  Wait/Delay (if specified)       │
│  - Queue delayed step            │
│  - Schedule next action          │
│  - Store workflow state          │
└──────────┬───────────────────────┘
           │
           ▼
┌──────────────────────────────────┐
│  Execute Next Steps              │
│  - Send follow-up email          │
│  - Trigger webhooks              │
│  - Update analytics              │
└──────────┬───────────────────────┘
           │
           ▼
┌──────────────────────────────────┐
│  Log Workflow Execution          │
│  - Record each step              │
│  - Track timings                 │
│  - Store results                 │
└──────────────────────────────────┘
```

### 4. Email Tracking Flow

```
                EMAIL OPEN TRACKING
                
┌─────────────────────┐
│  Email Sent to User │
│  (Contains tracking │
│   pixel URL)        │
└────────┬────────────┘
         │
         ▼
┌──────────────────────────────────┐
│  User Opens Email                │
│  - Email client loads HTML       │
│  - Requests tracking pixel       │
│  - Sends: GET /pixel/:campaignId │
│           /:contactId/:hash      │
└────────┬─────────────────────────┘
         │
         ▼
┌──────────────────────────────────┐
│  Server Processes Request        │
│  - Verify signature              │
│  - Find recipient record         │
│  - Check already opened          │
└────────┬─────────────────────────┘
         │
         ▼
┌──────────────────────────────────┐
│  Update Database                 │
│  - Set opened_at timestamp       │
│  - Update status to "opened"     │
│  - Increment open count          │
└────────┬─────────────────────────┘
         │
         ▼
┌──────────────────────────────────┐
│  Log Activity                    │
│  - Create activity record        │
│  - Store IP address              │
│  - Log user agent                │
└────────┬─────────────────────────┘
         │
         ▼
┌──────────────────────────────────┐
│  Return 1x1 Pixel                │
│  - Transparent GIF               │
│  - No visible content            │
└──────────────────────────────────┘


                LINK CLICK TRACKING

┌──────────────────────────────────┐
│  Email Contains Tracked Link     │
│  Original: https://example.com   │
│  Tracked: https://app.com/       │
│    click/campaignId/contactId/   │
│    linkId?url=...                │
└────────┬─────────────────────────┘
         │
         ▼
┌──────────────────────────────────┐
│  User Clicks Link                │
│  - Sends: GET /click/...         │
└────────┬─────────────────────────┘
         │
         ▼
┌──────────────────────────────────┐
│  Server Tracks Click             │
│  - Record click timestamp        │
│  - Update recipient status       │
│  - Log link clicked              │
└────────┬─────────────────────────┘
         │
         ▼
┌──────────────────────────────────┐
│  Redirect to Original URL        │
│  - 302 Found redirect            │
│  - Browser follows to target     │
└──────────────────────────────────┘
```

### 5. Bounce Handling Flow

```
┌──────────────────────────────┐
│  Email Bounce Occurs         │
│  (Hard or Soft Bounce)       │
└──────────┬───────────────────┘
           │
           ▼
┌──────────────────────────────────┐
│  Email Service Detects Bounce    │
│  - SendGrid/AWS SES              │
│  - Classification (hard/soft)    │
│  - Bounce reason code            │
└──────────┬───────────────────────┘
           │
           ▼
┌──────────────────────────────────┐
│  Send Webhook to Application     │
│  POST /webhooks/sendgrid         │
│  {                               │
│    event: "bounce",              │
│    email: "user@...",            │
│    bounce_type: "permanent"      │
│  }                               │
└──────────┬───────────────────────┘
           │
           ▼
┌──────────────────────────────────┐
│  Process Bounce Event            │
│  - Record bounce details         │
│  - Create bounce record          │
│  - Log reason code               │
└──────────┬───────────────────────┘
           │
           ▼
┌──────────────────────────────────┐
│  Update Contact Status           │
│  - Mark contact as bounced       │
│  - If hard: move to DNC list     │
│  - If soft: retry on next send   │
└──────────┬───────────────────────┘
           │
           ▼
┌──────────────────────────────────┐
│  Update Campaign Analytics       │
│  - Increment bounce count        │
│  - Recalculate delivery rate     │
│  - Update sender reputation      │
└──────────────────────────────────┘
```

---

## 🔄 Message Queue Architecture (Bull + Redis)

```
┌──────────────────────────────────┐
│  Campaign Send Triggered         │
└──────────┬───────────────────────┘
           │
           ▼
┌──────────────────────────────────┐
│  Create Jobs in Bull Queue       │
│  - Email sending jobs            │
│  - Priority based                │
│  - Retry settings                │
│  - Scheduled delays              │
└──────────┬───────────────────────┘
           │
           ▼
┌──────────────────────────────────┐
│  Store in Redis                  │
│  - Job data serialized           │
│  - Job state: waiting            │
│  - Expiration: 24 hours          │
└──────────┬───────────────────────┘
           │
           ▼
┌──────────────────────────────────┐
│  Bull Worker Processes           │
│  - Listen to job queue           │
│  - Dequeue jobs                  │
│  - Process batch (100/sec)       │
└──────────┬───────────────────────┘
           │
           ▼
┌──────────────────────────────────┐
│  Send Email via SendGrid         │
│  - Batch API call                │
│  - Retry on failure              │
│  - Log response                  │
└──────────┬───────────────────────┘
           │
           ▼
┌──────────────────────────────────┐
│  Update Job Status in Redis      │
│  - Mark job completed            │
│  - Store result                  │
│  - Remove from queue             │
└──────────────────────────────────┘
```

---

## 📱 Frontend State Management (Zustand)

```
┌─────────────────────────────────┐
│        Global Store             │
├─────────────────────────────────┤
│  authStore                      │
│  - user                         │
│  - isAuthenticated              │
│  - token                        │
│  - setUser(user)                │
│  - logout()                     │
├─────────────────────────────────┤
│  campaignStore                  │
│  - campaigns[]                  │
│  - currentCampaign              │
│  - setCampaigns()               │
│  - setCurrentCampaign()         │
│  - updateCampaign()             │
├─────────────────────────────────┤
│  contactStore                   │
│  - contacts[]                   │
│  - selectedContacts[]           │
│  - setContacts()                │
│  - selectContact()              │
├─────────────────────────────────┤
│  uiStore                        │
│  - sidebarOpen                  │
│  - notifications[]              │
│  - toggleSidebar()              │
│  - addNotification()            │
└─────────────────────────────────┘
        ▲
        │ Used by Components
        │
┌──────────────────────────────────┐
│  React Components                │
│  - Dashboard                     │
│  - Campaigns                     │
│  - Contacts                      │
│  - Templates                     │
│  - Workflows                     │
└──────────────────────────────────┘
```

---

## 🔐 Authentication Flow

```
┌─────────────────┐
│  User Login     │
│  Email + Pass   │
└────────┬────────┘
         │
         ▼
┌────────────────────────────────────┐
│  Frontend → Backend                │
│  POST /api/auth/login              │
│  {                                 │
│    email: "user@example.com",      │
│    password: "hashed_password"     │
│  }                                 │
└────────┬───────────────────────────┘
         │
         ▼
┌────────────────────────────────────┐
│  Backend Verification              │
│  - Find user by email              │
│  - Verify password (bcrypt)        │
│  - Check account status            │
└────────┬───────────────────────────┘
         │
         ▼
┌────────────────────────────────────┐
│  Generate JWT Token                │
│  - Header: { alg: "HS256" }        │
│  - Payload: { user_id, role }     │
│  - Signature: HMAC-SHA256          │
│  - Expires: 24 hours               │
└────────┬───────────────────────────┘
         │
         ▼
┌────────────────────────────────────┐
│  Return Token to Frontend          │
│  - Store in localStorage           │
│  - Set Authorization header       │
│  - Redirect to dashboard           │
└────────┬───────────────────────────┘
         │
         ▼
┌────────────────────────────────────┐
│  Authenticated Requests            │
│  Every request includes:           │
│  Authorization: Bearer <token>     │
└────────┬───────────────────────────┘
         │
         ▼
┌────────────────────────────────────┐
│  Backend Middleware Verification   │
│  - Extract token                   │
│  - Verify signature                │
│  - Check expiration                │
│  - Attach user to request          │
└────────────────────────────────────┘
```

---

## 🔄 Database Relationships

```
Users (1) ──┐
            ├─→ (Many) Accounts
            
Accounts (1) ──┐
              ├─→ (Many) Contacts
              ├─→ (Many) Campaigns
              ├─→ (Many) Templates
              ├─→ (Many) Workflows
              ├─→ (Many) ContactLists
              ├─→ (Many) Subscriptions
              └─→ (Many) ApiKeys

Contacts (1) ──┐
              ├─→ (Many) Activities
              ├─→ (Many) CampaignRecipients
              ├─→ (Many) Tags
              └─→ (Many) ContactLists

Campaigns (1) ──┐
               ├─→ (Many) CampaignRecipients
               ├─→ (1) EmailTemplate
               └─→ (Many) Activities

Workflows (1) ──┐
               ├─→ (Many) WorkflowSteps
               ├─→ (Many) WorkflowExecutions
               └─→ (Many) WorkflowTriggers

EmailTemplates (1) ──┐
                    ├─→ (Many) Campaigns
                    └─→ (Many) TemplateVariables
```

---

## 📡 API Request/Response Pattern

```
REQUEST:
┌────────────────────────────────────┐
│  POST /api/campaigns               │
│  Headers:                          │
│  - Authorization: Bearer <token>   │
│  - Content-Type: application/json  │
│                                    │
│  Body:                             │
│  {                                 │
│    name: "Black Friday Campaign",  │
│    subject: "50% Off Today!",      │
│    template_id: 123,               │
│    recipients_list_id: 456,        │
│    scheduled_at: "2024-12-25..."   │
│  }                                 │
└────────────────────────────────────┘

RESPONSE (Success):
┌────────────────────────────────────┐
│  HTTP 201 Created                  │
│  {                                 │
│    success: true,                  │
│    data: {                         │
│      id: 789,                      │
│      name: "Black Friday...",      │
│      status: "draft",              │
│      created_at: "2024-...",       │
│      updated_at: "2024-..."        │
│    }                               │
│  }                                 │
└────────────────────────────────────┘

RESPONSE (Error):
┌────────────────────────────────────┐
│  HTTP 400 Bad Request              │
│  {                                 │
│    success: false,                 │
│    error: "Invalid recipient list" │
│  }                                 │
└────────────────────────────────────┘
```

---

## 🚀 Deployment Architecture

```
┌──────────────────────────────────────────────────────────┐
│              GitHub / Git Repository                     │
│  - Source code                                           │
│  - Configuration files                                   │
│  - Database migrations                                   │
└──────────────────────────────────────────────────────────┘
              │                                    │
              ▼                                    ▼
      ┌──────────────────┐          ┌──────────────────┐
      │   Frontend CI/CD │          │  Backend CI/CD   │
      │  (GitHub Actions)│          │ (GitHub Actions) │
      └────────┬─────────┘          └────────┬─────────┘
               │                             │
               ▼                             ▼
        ┌────────────┐             ┌──────────────┐
        │   Build &  │             │  Build &     │
        │   Test     │             │  Test        │
        │  Frontend  │             │  Backend     │
        └────────┬───┘             └──────┬───────┘
                 │                         │
                 ▼                         ▼
        ┌──────────────┐         ┌──────────────┐
        │  Docker      │         │  Docker      │
        │  Container   │         │  Container   │
        │  (React)     │         │  (Node)      │
        └──────┬───────┘         └──────┬───────┘
               │                         │
               ▼                         ▼
        ┌──────────────────────────────────────┐
        │      Container Registry              │
        │  (Docker Hub / AWS ECR)              │
        └──────────────────────────────────────┘
               │                        │
               ▼                        ▼
        ┌─────────────────────────────────────────┐
        │        Cloud Platform (AWS/GCP)        │
        │  ┌───────┐  ┌────────────┐  ┌────────┐ │
        │  │  Load │  │  Kubernetes│  │Database│ │
        │  │ Balancer│ │ Cluster    │  │ Service│ │
        │  └───┬───┘  └──────┬─────┘  └────┬───┘ │
        │      │             │             │     │
        │      └─────┬───────┴─────────────┘     │
        │            ▼                           │
        │      ┌──────────────┐                  │
        │      │  Frontend    │                  │
        │      │  (Nginx)     │                  │
        │      └──────────────┘                  │
        │                                        │
        │      ┌──────────────┐                  │
        │      │  Backend API │                  │
        │      │  (Node.js)   │                  │
        │      └──────────────┘                  │
        │                                        │
        │      ┌──────────────┐                  │
        │      │  PostgreSQL  │                  │
        │      │  Database    │                  │
        │      └──────────────┘                  │
        │                                        │
        │      ┌──────────────┐                  │
        │      │  Redis Cache │                  │
        │      │  & Queue     │                  │
        │      └──────────────┘                  │
        └─────────────────────────────────────────┘
                      │
                      ▼
            ┌──────────────────────┐
            │  CDN (CloudFlare)    │
            │  - Static assets     │
            │  - Global delivery   │
            └──────────────────────┘
```

---

## 🎯 Key Performance Optimizations

```
Frontend:
- Code splitting with React.lazy()
- Image optimization with WebP
- CSS minification & tree-shaking
- API request batching
- Client-side caching with React Query

Backend:
- Database indexing on frequently queried columns
- Query optimization & pagination
- Connection pooling (pg-pool)
- API response caching (Redis)
- Batch processing for bulk operations
- Rate limiting & throttling

Database:
- Composite indexes for JOIN operations
- Partitioning for large tables
- Query optimization & EXPLAIN ANALYZE
- Read replicas for reports
- Regular VACUUM & ANALYZE

Infrastructure:
- Load balancing across multiple servers
- Horizontal scaling with Kubernetes
- CDN for static content
- Auto-scaling based on load
- Multi-region deployment
```

---

This architecture provides a solid foundation for building a scalable, production-ready email marketing platform. Adjust based on your specific requirements and scale needs! 🚀
