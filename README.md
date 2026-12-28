# Kanji Sora

**Learn a little every day.**

Kanji Sora is a Japanese language learning application designed to make learning and retaining Kanji more approachable through visual learning, interactive flashcards, and spaced repetition (SRS).

The application combines a searchable Kanji collection with an interactive learning experience, allowing users to explore characters, understand their meanings and readings, practice recognition, and track their learning progress.

## Project Goals

- Make Japanese Kanji learning approachable through visual associations.
- Encourage consistent learning through spaced repetition.
- Connect individual Kanji to practical Japanese vocabulary and everyday expressions.
- Provide an organized collection where users can explore and track learned characters.
- Encourage long-term retention through progress tracking and personalized review.

## Core Features

### 1. Kanji Collection
- Browse Kanji through an organized, searchable grid.
- View collected and previously learned characters.
- Track learning status and mastery.
- Explore individual Kanji profiles.

### 2. Kanji Knowledge Profiles
- Character meanings and readings (Onyomi and Kunyomi).
- Kana readings and pronunciation.
- Stroke count and stroke-order information.
- Associated vocabulary and example sentences.
- Practical Japanese phrases and conversational usage.

### 3. Flashcards and Spaced Repetition
- Interactive flashcards for testing Kanji recognition and recall.
- Introduce new characters and schedule previously learned characters for review.
- Use review ratings to determine future review intervals.
- Reinforce long-term retention through scheduled practice.

### 4. Learning Progress
- Track learning activity and study frequency.
- Monitor daily goals and study streaks.
- Display review history and learning progress.
- Track character mastery and recall performance.
- Provide statistics to help users understand their progress.

### 5. Takumi — Learning Companion
Takumi is Kanji Sora's friendly mascot and interactive learning companion.

Takumi is envisioned as a cheerful, light-grey cat who welcomes users and helps make the learning experience more engaging.

Planned interactions include:
- Welcome messages and application instructions.
- Study reminders and streak encouragement.
- Interesting Kanji facts.
- Japanese phrases and expressions.
- Learning statistics and progress updates.

### 6. Notifications
- Optional study reminders.
- Notifications for scheduled Kanji reviews.
- Encouragement to maintain consistent study habits.

## Application Design

Kanji Sora is designed as a responsive web application with mobile-first considerations.

The initial design includes six primary application pages:

1. **Home:** Takumi's greeting, daily practice, and learning overview.
2. **Library:** Searchable Kanji collection and learning status.
3. **Individual Kanji:** Detailed character information and practical examples.
4. **Review:** Interactive flashcard testing and spaced repetition.
5. **Progress:** Learning statistics, streaks, and mastery tracking.
6. **About:** Application introduction and learning philosophy.

## Technology Stack

| Area | Technology |
|---|---|
| Frontend Language | TypeScript |
| Frontend Framework | React |
| Backend Language | Java |
| Backend Framework | Spring MVC |
| Architecture | Modular Monolith |
| UI Testing | Playwright |

## Architecture

Kanji Sora will follow a **Modular Monolith** architecture.

The application will be organized around individual features and functional modules, keeping responsibilities separated while maintaining a single deployable application.

Initial module boundaries will be based on application functionality, including:

- Kanji Collection
- Kanji Profiles
- Flashcards and Review Scheduling
- User Progress
- Authentication
- Notifications
- Takumi Assistant

Modules should maintain narrow public interfaces and limit unnecessary dependencies on other modules.

Cross-cutting concerns, including authentication and authorization, error handling, logging, metrics, tracing, data access, and dependency injection, remain open for further architectural decisions.

## Development Roadmap

The project will be developed incrementally:

- **Phase 1 — Planning and Design:** Establish project identity, requirements, user experience, wireframes, and architectural direction.
- **Phase 2 — Application Foundation:** Establish the React application, backend structure, and initial Kanji data.
- **Phase 3 — Kanji Collection:** Implement searchable Kanji collections and individual character profiles.
- **Phase 4 — Flashcards and SRS:** Develop the interactive review system and scheduling logic.
- **Phase 5 — User Progress:** Implement learning statistics, mastery tracking, and study history.
- **Phase 6 — Additional Features:** Introduce Takumi interactions, notifications, audio readings, and further learning features.
- **Phase 7 — Production Readiness:** Focus on security, testing, performance, deployment, and application reliability.

## Initial Project Scope

The initial learning collection will target approximately **100 Kanji**, with the application designed to support future expansion toward 5,000 characters.

The project is currently in the planning and design stage. Technology choices and architectural direction have been established, while detailed implementation decisions will be made as development progresses.

## Running locally

Backend (Java 21, Maven): `cd backend && mvn spring-boot:run`

Frontend: `npm install && npm run dev`

## Tests

`npm test` and `cd backend && mvn test`

Review history is stored in `backend/data/` (stop the backend and delete it to reset).
