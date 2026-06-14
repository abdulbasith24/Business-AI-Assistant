# PROJECT_MASTER_CONTEXT.md

## Project

Business AI Assistant Platform

---

## Vision

Build a reusable AI-powered business chatbot platform that can be deployed to any company website.

The chatbot should answer questions only from company-specific knowledge and refuse unrelated questions.

---

## Primary Goal

Create a low-cost, maintainable, production-ready AI chatbot platform.

Initial target customers:

- Software companies
- Agencies
- Service businesses

---

## Core Principles

1. Simplicity over complexity
2. MVP first
3. Reusable architecture
4. Low operating cost
5. Provider independence
6. Strong retrieval quality
7. Security by default

---

## Technology Stack

Frontend

- Next.js
- TypeScript
- Tailwind
- Shadcn/UI

Backend

- NestJS
- TypeScript

Database

- PostgreSQL
- pgvector
- Prisma

AI

- Gemini API

---

## Architecture

Architecture Style:

Modular Monolith

Pattern:

Controller
↓
Service
↓
Repository
↓
Prisma

---

## AI Architecture

RAG

Question
↓
FAQ
↓
Cache
↓
Retrieval
↓
Gemini
↓
Response

---

## AI Rules

The assistant:

- Must answer only from company knowledge.
- Must not hallucinate.
- Must reject unrelated questions.
- Must use retrieval confidence thresholds.
- Must support future AI providers.

Fallback:

"Sorry, I only provide information about this company."

---

## Database Core Entities

- companies
- company_settings
- knowledge_versions
- knowledge_sources
- knowledge_chunks
- faq_entries
- chat_sessions
- chat_messages
- response_cache

---

## Important Decisions

- PostgreSQL chosen over MongoDB
- pgvector chosen over dedicated vector DB
- Gemini chosen for MVP
- Provider abstraction required
- FAQ before AI
- Cache before AI
- Knowledge versioning required
- RAG Debug Console required
- Golden Question Suite required
- No LangChain in MVP

---

## Development Order

1. Database
2. Knowledge Management
3. PDF Processing
4. Chunking
5. Embeddings
6. Retrieval
7. Debug Console
8. Gemini Integration
9. Chat
10. FAQ
11. Cache
12. Widget
13. Admin Portal
14. Testing
15. Deployment

---

## Coding Rules

- TypeScript Strict Mode
- Repository Pattern
- DTO Validation
- No Business Logic in Controllers
- No Direct Prisma Usage in Controllers
- Reusable Modules
- Clean Architecture

---

## Success Metrics

Retrieval Accuracy:

80%+

Out-of-Scope Detection:

95%+

AI Response Time:

< 5 Seconds

Cache Hit Rate:

30%+

---

## Current Phase

Phase 0

Project Setup

Status:

Ready to Start Development
