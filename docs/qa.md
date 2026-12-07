# QA and operational notes

## Completed checks (7 December 2026)
- Prisma schema formatted and validated with the project-pinned Prisma CLI.
- NestJS API production container build passed (Node 22 Alpine image).
- Jest API tests: 2 passed (auth input guard and interaction event validation).
- Next.js 16.5.0 production container build passed with Turbopack (Node 22 Alpine image).
- Playwright browser suite: 3 passed, covering auth navigation/account choices, skill-gap recommendations with clickable courses, quiz lock before lesson completion, and enrollment → video/text lessons → scored quiz → certificate.
- FastAPI recommender unit tests: 3 passed (similar-course exclusion, cold-start popularity, skill-gap coverage).
- Docker Compose configuration parsed successfully; all six services started.
- Runtime health checks returned HTTP 200 for web (3000), LMS API (3001), recommender (8000), and Meilisearch (7700). PostgreSQL reported healthy; Redis was running. The standalone `/lessons/:id` route and combined skill/tag catalog filters were also verified.
- Seeded catalog has eight courses, each with two video lessons, written material, practical exercises, and five scored MCQs. Course cards use original local SVG artwork. The seed updates existing course, lesson, and quiz records in place while preserving progress.
- Playwright verifies lessons and video embeds, a locked quiz before lesson completion, quiz scoring, and certificate access. YouTube playback itself remains hosted by YouTube and requires browser internet access. Quiz submissions are also blocked by the API until all course lessons are complete; a direct early attempt returned HTTP 400 during verification.
- Temporary test learners and saved test skills were removed/restored after browser checks.
- Search reindex and recommendation refresh both reported eight courses; cold-start recommendations returned available suggestions.
- `npm audit --omit=dev` reported 0 production dependency vulnerabilities after upgrading the frontend to Next.js 16.5.0.
- Lighthouse 13.7.0 against the local web app: Performance 100, Accessibility 95, Best Practices 96, SEO 100. Full report: [lighthouse-report.json](lighthouse-report.json).

## Start locally (Docker Desktop required)
1. Copy `.env.example` to `.env`; replace `JWT_SECRET` with a long random value before sharing/deploying.
2. From the project root run `docker compose -f infra/docker-compose.yml up --build -d`.
3. Open http://localhost:3000. API health is http://localhost:3001/health; recommender health is http://localhost:8000/health.
4. Demo admin: `admin@example.com` / `Learn123!`; instructor: `instructor@example.com` / `Learn123!`. Change these before non-local use.

The API container applies the Prisma schema and seeds the demo catalog on startup. Interactions are exported as daily CSV files under the API container's `data/events` directory and are batch-loaded into the recommender at startup and every 24 hours.

## Useful routes
- LMS: `/auth/register`, `/auth/login`, `/courses`, `/search/courses`, `/courses/:id`, `/lessons/:id`, `/enrollments/:courseId`, `/enrollments/me`, `/progress/:enrollmentId`, `/ratings/:courseId`, `/wishlists/me`, `/wishlists/:courseId`, `/certificates/me`, `/quizzes/:id`, `/quizzes/:id/attempts`, `/interactions`.
- Recommendations: `GET /recommend/user?user_id=...`, `GET /recommend/similar?course_id=...`, `POST /recommend/skillgap`.
- Admin: `GET /admin/analytics`, `POST /admin/search/reindex`, `POST /admin/reco/refresh` (Bearer token required).

## Metrics and known boundaries
Admin analytics includes course click-through, recommendation click-through, enrollments, interactions, completed lessons, lesson completion against lessons in enrolled courses, quiz pass rate, and course completion rate. CTR quality depends on eligible logged-in learners because impression events are tracked for signed-in sessions.

The optional ALS model is not enabled; user recommendations combine TF-IDF content similarity, co-interaction/co-enrollment signals, and a popularity fallback. Weekly email digest is a logging stub until SMTP is configured. Certificates are issued as completion records with platform IDs and a printable certificate view. External YouTube embeds require browser internet access. Lighthouse is a local demo baseline, not a production field score. The development dependency tree may still report advisories; the production dependency audit is clear.

## Production follow-up
Use strong secrets, replace demo passwords, constrain CORS origins, add rate limiting and refresh-token rotation, configure HTTPS, and use managed secret storage before deployment. Configure SMTP to enable weekly emails. Add a broader test matrix and enrollment-based analytics samples before presenting recommendation CTR as statistically meaningful.
