> Current-status clarification — 5 December 2026: Product vision and requirements remain authoritative for intent. Implemented capabilities and unsupported outcomes must be checked against the current source-reviewed catalogue; value, fairness, scale and availability statements below are not measured project results.
> See the [current capability catalogue](../../web/content/docs/introduction/capabilities.md). Original text below is preserved.

# Product Requirement Document (PRD)
## Interview Practice App v1.0 — AI-Powered Interview Preparation Platform

**Document Version:** 1.0
**Date:** April 2026
**Status:** Product vision and requirements; implementation status below
**Audience:** Developers, QA, Stakeholders, Product Managers

---

## Table of Contents

1. [Product Overview](#product-overview)
2. [Problem Statement](#problem-statement)
3. [Real-World Value](#real-world-value)
4. [User Pain Points](./user-pain-points.md)
5. [Product Requirements](./product-requirements.md)
6. [Minimum Viable Product (MVP)](./minimum-viable-product-mvp.md)
7. [High-Level Architecture](./high-level-architecture.md)
   - [Architecture & Flow Diagrams](./architecture_&_flow_diagram/index.md)
8. [User Interface & Screens](./user-interface--screens.md)
9. [Features](./features.md)
10. [Use Cases](./use-cases.md)
11. [Edge Cases & Security](./edge-cases--security-considerations.md)
12. [Success Metrics](./success-metrics.md)

---

## Product Overview

### What is the Interview Practice App?

The **Interview Practice App** is an AI-powered platform that simulates realistic technical and behavioural interviews through adaptive, context-aware questioning and structured evaluation.

It generates personalised interview scenarios based on the user’s target role, experience, CV, and job description, and provides immediate diagnostic feedback across five defined dimensions: relevance, structure, specificity, communication, and problem-solving approach.

The platform is designed to enable candidates to systematically improve how they think, communicate, and justify their decisions within interview settings.

### Vision

Enable professionals to practise interviews in a realistic, low-pressure environment, supported by personalised, adaptive coaching aligned to their role, experience level, and learning pace.

### Target Users

- Technical candidates (e.g. Backend Engineers, Frontend Engineers, Data Scientists)
- Career changers preparing for career transitions
- Professionals preparing for high-stakes interviews
- Students preparing for internships and entry-level roles
- Experienced professionals refining their communication, reasoning, and decision-making for senior roles

### Key Differentiators

| Feature                | Interview Practice App                                   | Traditional Coaching | Generic Question Banks |
| ---------------------- | -------------------------------------------------------- | -------------------- | ---------------------- |
| Real-time feedback     | ✓ AI-powered, immediate                                  | Delayed (human-led)  | ✗ None                 |
| Adaptive questioning   | ✓ Dynamic, performance-driven follow-ups                 | Semi-structured      | ✗ Static               |
| Interviewer simulation | ✓ Configurable personas (e.g. Friendly, Neutral, Strict) | Limited variation    | ✗ None                 |
| Structured evaluation  | ✓ Standardised scoring (JSON + visual outputs)           | Subjective           | ✗ None                 |
| Cost                   | Low (API-based)                                          | High (human-led)     | Low (limited value)    |
| Availability           | 24/7 on-demand                                           | Limited availability | Always available       |
| Personalisation        | ✓ Role, difficulty, and **job description-based**        | High (human-led)     | ✗ None                 |
| Reasoning evaluation   | ✓ Evaluates decision-making and trade-offs               | Limited              | ✗ None                 |

---

## Problem Statement

### The Challenge

Professionals preparing for technical interviews face several structural barriers:

#### Limited Access to Practice
- Live mock interviews are expensive ($50–$200/hour)
- Sourcing qualified interviewers is time-consuming
- Scheduling constraints reduce consistency and frequency of practice

#### Lack of Adaptive Feedback
- Most resources rely on generic question sets
- Limited or no real-time evaluation of responses
- Little guidance on why an answer is weak or how it can be improved

#### Inconsistent Interviewer Experience
- Human interviewers apply varying standards and communication styles
- No clear or consistent benchmark for what constitutes a strong answer
- Lack of standardisation increases uncertainty and anxiety

#### Weak Learning Feedback Loop
- Candidates lack clarity on which skills require improvement
- No aggregation of insights across practice sessions
- Limited ability to measure progress over time

#### Role and Context Misalignment
- Practice questions often fail to reflect the target role or job requirements
- Generic feedback does not address domain-specific expectations
- Difficulty levels are inconsistent or misaligned with real interview standards

These challenges result in inefficient preparation, reduced confidence, and repeated performance gaps in high-stakes interviews.

### Why This Matters

Candidates who practise with structured, adaptive feedback demonstrate materially stronger performance in real interviews. However, most interview preparation remains unstructured, resulting in:
- Inefficient use of practice time
- Reduced confidence when entering interviews
- Repetition of the same mistakes across multiple attempts
- Lower success rates in competitive selection processes

---

## Real-World Value

### Business Value

1. **Accessibility**
   - Cost-effective alternative to traditional coaching models
   - Available 24/7, enabling flexible, self-paced practice

2. **Scalability**
   - Supports high user volumes without reliance on human interviewers
   - Scales efficiently to meet demand with a consistent user experience

3. **Data-Driven Insights**
   - Enables collection of anonymised performance data to identify common skill gaps
   - Supports continuous improvement of question generation and evaluation models

4. **Revenue Opportunities**
   - Freemium model (core functionality free, advanced reports and features paid)
   - B2B licensing for universities, training providers, and corporate programmes
   - Potential integration with recruitment and job platforms

5. **Standardisation**
   - Provides consistent evaluation criteria across all users
   - Reduces variability inherent in human-led interview preparation

### User Value

1. Learning and Improvement
   - Structured feedback identifies specific areas for improvement
   - Adaptive follow-ups target weaker areas and reinforce learning
   - Session reports enable tracking of progress over time

2. Confidence Building
   - Provides a low-pressure environment for repeated practice
   - Configurable interviewer personas (e.g. friendly, neutral, strict) support progressive challenge
   - Simulates realistic interview conditions

3. Time Efficiency
   - Eliminates the need for scheduling
   - Provides immediate feedback without reliance on external reviewers
   - Enables multiple practice iterations within a single session

4. Competitive Advantage
   - Improves interview readiness through structured preparation
   - Strengthens ability to articulate experience and decision-making
   - Reduces interview-related uncertainty and anxiety

5. Decision-Making Clarity
   - Develops the ability to explain reasoning and trade-offs
   - Improves how users justify technical and behavioural decisions in interviews

---

## Conclusion

The **Interview Practice App** is a viable, valuable product that solves real interview preparation pain points. The product follows a phased delivery model. Phase 1 defines the minimum viable product required for functional delivery. Subsequent phases extend the system with advanced personalisation, reasoning evaluation, and reporting capabilities.

### MVP Delivers:

✓ Realistic interview simulation
✓ Personalized, adaptive questioning
✓ Structured, fair AI evaluation
✓ Actionable diagnostic feedback
✓ Multiple practice modes (persona, difficulty, role, JD)
✓ Downloadable reports for progress tracking
✓ Security guard against misuse
✓ Five distinct system prompts implementing different techniques

### Ready for:

✓ User testing and feedback collection
✓ Refinement based on real usage data
✓ Scaling to post-MVP features
✓ Potential commercialization

---

Product/business aspirations above are requirements and roadmap rationale, not
release readiness, analytics collection or persistent progress-tracking claims.

## Implementation architecture

The sole frontend is Next.js in `web/`. The sole backend is FastAPI at
`api.index:app`, using Python 3.12. Both applications have independent Vercel
project roots and retain protected deployment restrictions.

The browser holds ephemeral React state. Server-only Next.js routes validate
contracts and authenticate requests to FastAPI. FastAPI owns CV/JD parsing,
question generation, evaluation, provider routing and admission controls.
Redis stores expiring quotas and leases, without interview content.

The current implementation uses pasted CV/JD text and JSON downloads. Planned
upload/PDF features in detailed product specifications remain roadmap items;
they are not introduced by this cleanup. Keep all existing features and API
contracts. Do not add persistent storage, new providers or another frontend.

## Detailed requirements and verification

- [Detailed functional requirements](product-requirements.md)
- [Features and structured evaluation contracts](features.md)
- [Current architecture](high-level-architecture.md)
- [Security requirements](edge-cases--security-considerations.md)
- [Developer setup and verification](../developer-manual.md)
- [Manual verification](../test-manual.md)
- [Independent Vercel applications](../vercel-frontend.md)

The established scoring, relevance, grounding, confidence and report contracts
remain controlling. Before submission, validate user input and structured model
output, retain provider isolation, and run both backend and frontend checks.
No deployment, live provider calls or credential changes are authorised by this
architecture update.

Original CV-engine delivery, acceptance and testing specifications are retained in
[companion specifications](specification-preservation.md), with explicit status.
