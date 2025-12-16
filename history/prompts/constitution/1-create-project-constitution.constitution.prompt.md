---
id: 1
title: Create project constitution for technical book with RAG chatbot
stage: constitution
date_iso: 2025-12-16
surface: agent
model: Claude Sonnet 4.5
feature: none
branch: master
user: user
command: /sp.constitution
labels: ["constitution", "spec-driven", "rag-chatbot"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files_yaml:
  - ".specify/memory/constitution.md"
tests_yaml: []
---

# Create project constitution for technical book with RAG chatbot

## Original User Prompt

```
/sp.constitution

Project: Spec-Driven Technical Book with Embedded RAG Chatbot

Objective:
Author, publish, and augment a technical book using Claude Code and Spec-Kit Plus.
The book must be built with Docusaurus, deployed on GitHub Pages, and include an
embedded RAG chatbot that answers questions about the book content.

Core Principles:
- Spec-first, deterministic development
- Full alignment between book content and AI outputs
- Reproducibility and auditability
- Modular, reusable intelligence

Key Standards:

Book Creation:
- Framework: Docusaurus
- Deployment: GitHub Pages
- Authoring: Claude Code guided by Spec-Kit Plus
- All structure, content rules, and builds defined in specs

RAG Chatbot:
- Backend: FastAPI
- Database: Neon Serverless Postgres
- Vector Store: Qdrant Cloud (Free Tier)
- AI: OpenAI Agents / ChatKit SDKs
- Must answer:
  - From full book content
  - From user-selected text only (when specified)
- No hallucinations beyond retrieved context

Integration:
- Chatbot embedded in book UI
-
```

## Assistant Response Summary

Created a comprehensive project constitution file at `.specify/memory/constitution.md` that captures the core principles and governance for the Spec-Driven Technical Book with Embedded RAG Chatbot project. The constitution includes six core principles aligned with the project objectives, technology stack requirements, development workflow guidelines, and governance rules.

## Outcome

Successfully generated a constitution that reflects the project's core principles of spec-first development, content-AI alignment, reproducibility, modularity, and adherence to the specified technology stack (Docusaurus, GitHub Pages, FastAPI, Neon Postgres, Qdrant Cloud).

## Evaluation

The constitution file has been created with appropriate sections covering:
- Core principles aligned with project objectives
- Technology stack requirements
- Development workflow guidelines
- Governance structure
- Proper versioning information