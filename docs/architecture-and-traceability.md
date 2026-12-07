# Online Learning & Course Recommendation Platform

## Step 1 — Requirements, Architecture & Tech Stack

### Project objective
Deliver an online learning platform where learners discover courses, enroll, study lessons, complete quizzes, track progress, and receive personalized recommendations. The recommender combines course content and collaborative interaction signals, with cold-start and skill-gap support.

### Requirements and traceability
This checklist preserves the ten implementation steps from the supplied brief. Work was completed in this order; the checked items link each requirement to the implemented project areas.

- [x] **1. Requirements, architecture, and stack** — this document.
- [x] **2. Data model** — Prisma/PostgreSQL models for users, courses, lessons, enrollments, progress, ratings, skills, interactions, wishlists, quizzes, and quiz attempts.
- [x] **3. API bootstrapping** — NestJS REST API, JWT authentication, roles, DTO validation, guarded routes, security middleware, and standalone lesson reads.
- [x] **4. Search and filters** — Meilisearch indexing plus query, level, skill, tag, and minimum-rating controls in the API and catalog UI.
- [x] **5. Recommender microservice** — FastAPI hybrid content/collaborative recommendations, similar courses, optional ALS if feasible.
- [x] **6. Events pipeline** — persist user interactions, batch/export and refresh recommender data on a schedule or through a queue.
- [x] **7. Frontend** — Next.js + Tailwind home, catalog, course detail, player, profile, and admin experiences.
- [x] **8. Player, progress, and quizzes** — lesson playback/progress, quiz scoring/pass threshold, enrollment completion, certificate flow.
- [x] **9. Recommendation surfaces** — personalized Home, similar courses on course detail, skill-gap recommendations in goals.
- [x] **10. Hardening** — analytics, scheduled jobs, Docker Compose, QA (API unit tests and Playwright end-to-end coverage, plus Lighthouse review).

### Feature scope
- Authentication with JWT and student, instructor, and admin roles.
- Course catalog and search/filter discovery.
- Course enrollments, lessons with video/text content, and progress tracking.
- Quizzes, completion status, and certificates.
- Ratings, wishlists, and interaction/event tracking.
- Personalized, similar-course, and skill-gap recommendations.
- Operational analytics and scheduled data refresh/maintenance jobs.

### Service boundaries
- **Web (`apps/web`)**: Next.js/React and Tailwind UI. Calls LMS APIs for learning workflows and recommendation endpoints for discovery surfaces.
- **LMS API (`apps/api`)**: NestJS REST API, Prisma data access, and PostgreSQL system of record. Owns auth, courses, enrollments, lessons, progress, ratings, wishlists, interactions, quizzes, and search integration.
- **Recommender (`apps/reco`)**: FastAPI service. Builds content features and collaborative signals from course metadata and interaction history; serves user, similar-course, and skill-gap results.
- **Infrastructure (`infra`)**: Docker Compose and seed/bootstrap assets for PostgreSQL, Redis, Meilisearch, and application services.
- **Redis**: session/cache and queue support as needed by the API and event refresh jobs.
- **Meilisearch**: course index for typo-tolerant search and structured filters; PostgreSQL remains canonical.

### Initial repository layout
```text
apps/
  web/                 Next.js + Tailwind frontend
  api/                 NestJS + Prisma LMS API
    prisma/
  reco/                FastAPI recommendation service
infra/                 Docker Compose, seed/bootstrap assets
docs/                  Architecture and requirement traceability
```

### Initial technology decisions
- Frontend: Next.js (React) + Tailwind CSS.
- Core API: Node.js + NestJS, Prisma ORM, PostgreSQL.
- Recommendations: Python + FastAPI; content similarity and collaborative item-item/co-occurrence baseline, with ALS optional after data/readiness review.
- Supporting services: Redis and Meilisearch.
- Local orchestration: Docker Compose.
- QA target: Jest for API unit coverage, Playwright for core learner journey, Lighthouse for web review.

### Key architecture/data notes for later steps
- The LMS API owns durable business data; recommendation and search indexes are derived views and can be rebuilt.
- Interaction events need a documented event vocabulary and stable user/course identifiers before the event pipeline is implemented.
- Lesson progress should reference both enrollment and lesson, with a uniqueness rule preventing duplicate progress rows for one enrollment/lesson pair.
- Quiz answer keys must stay server-side; the quiz API should return questions/options without correct answers and score submissions on the server.
- Course authoring permissions and instructor ownership need to be enforced in API authorization, not only hidden in the UI.
- Skills on courses should be a normalized many-to-many relation. User skill evidence/target roles need to be modeled in Step 2 to support skill-gap recommendations.
- Redis session strategy, refresh-token handling, and JWT expiry policy will be specified during Step 3 rather than assumed from the brief's minimal login example.

### Step 1 acceptance
- [x] Scope and ten-step delivery order captured.
- [x] Required services and responsibilities documented.
- [x] Repository layout recorded.
- [x] Cross-step data/security considerations captured for Step 2 onward.

### Environment and validation status
The supplied project folder was empty at inspection. The application was subsequently implemented against the ten-step checklist, built in Docker, and verified with API, browser, recommender, and live-service checks. Current results and known limitations are recorded in [docs/qa.md](qa.md).
