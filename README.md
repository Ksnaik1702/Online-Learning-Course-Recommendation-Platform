# Learnwell — Online Learning & Course Recommendation Platform

Learnwell is a full-stack learning platform built against the supplied project brief. Learners can create accounts, discover and enroll in courses, study lesson videos and written material, track lesson completion, take scored quizzes, and earn printable course certificates. Course discovery includes personalized, similar-course, and skill-gap recommendations.

The seeded demo catalog contains eight courses. Each course includes two video lessons, written explanations and practice work, and a five-question scored quiz. A quiz unlocks only after all lessons are complete; passing it awards a certificate.

## Technology

| Area | Implementation |
| --- | --- |
| Web app | Next.js, React, TypeScript, Tailwind CSS |
| LMS API | NestJS, Prisma, PostgreSQL, JWT authentication |
| Recommendations | FastAPI, scikit-learn content and interaction signals |
| Search and cache | Meilisearch and Redis |
| Local services | Docker Compose |
| QA | Jest, Playwright, recommender unit tests, Lighthouse report |

## Run locally

**Requirement:** Docker Desktop with its Linux container engine running.

From the project root:

```powershell
docker compose -f infra/docker-compose.yml up --build -d
```

Open the website at [http://localhost:3000](http://localhost:3000). The API health endpoint is [http://localhost:3001/health](http://localhost:3001/health), and the recommender health endpoint is [http://localhost:8000/health](http://localhost:8000/health).

The API applies the Prisma schema and seeds the demo users and course catalog at startup. Search is populated from the catalog, and recommendation data is refreshed from course and interaction records. To stop the services while keeping database volumes:

```powershell
docker compose -f infra/docker-compose.yml down
```

### Local environment settings

Compose has local development defaults, so the app can start without a `.env` file. To override them, copy `.env.example` to `.env` and set the values for your machine. **The included database, Meilisearch, JWT, and demo account values are for local development only. Replace them before sharing a deployment or exposing services outside your computer.**

### Demo accounts

- Admin: `admin@example.com` / `Learn123!`
- Instructor: `instructor@example.com` / `Learn123!`

Learners can also create their own account from the sign-in page. Change or disable the seeded passwords before any non-local use.

## Learning and completion flow

1. Sign in or create an account, then enroll in a course.
2. Study the video and written lesson material and mark each lesson complete.
3. After every lesson is complete, the course quiz becomes available. The API also rejects early quiz attempts.
4. Pass the quiz to receive a course certificate. Learners can print or save the certificate from the course completion screen and find earned certificates in their profile.

YouTube lessons are embedded from YouTube and need an internet connection to play. Course card artwork is stored locally in `apps/web/public/courses/`.

## Useful API routes

- Authentication: `POST /auth/register`, `POST /auth/login`
- Courses and search: `GET /courses`, `GET /courses/:id`, `GET /lessons/:id`, `GET /search/courses`
- Learning: `POST /enrollments/:courseId`, `GET /enrollments/me`, `PUT /progress/:enrollmentId`
- Quizzes and certificates: `GET /quizzes/:id`, `POST /quizzes/:id/attempts`, `GET /certificates/me`
- Recommendations: `GET /recommend/user?user_id=...`, `GET /recommend/similar?course_id=...`, `POST /recommend/skillgap`
- Admin (Bearer token): `GET /admin/analytics`, `POST /admin/search/reindex`, `POST /admin/reco/refresh`

## Checks

See [docs/qa.md](docs/qa.md) for the latest build, test, and service checks. The ten-step brief checklist and requirement-to-code mapping are in [docs/architecture-and-traceability.md](docs/architecture-and-traceability.md).

The API Jest tests can be run after installing dependencies:

```powershell
node node_modules/jest/bin/jest.js --config apps/api/jest.config.js --runInBand
```

The Playwright browser checks use the running local website and services:

```powershell
node node_modules/@playwright/test/cli.js test -c apps/web/playwright.config.ts
```

## Project status and boundaries

This repository is ready as a local/demo project and portfolio submission. It is not a production deployment template: configure strong secrets, replace demo credentials, restrict CORS, add rate limiting and refresh-token rotation, and use HTTPS and managed secret storage before deployment. Weekly email delivery is a logging stub pending SMTP configuration. The optional ALS model is not enabled; recommendations use content similarity, interaction/co-enrollment signals, and a popularity fallback. The printed certificate is a platform completion certificate, not a digitally signed credential.

## Project documents

- [QA and operational notes](docs/qa.md)
- [Architecture and ten-step traceability](docs/architecture-and-traceability.md)
- [Lighthouse report](docs/lighthouse-report.json)
