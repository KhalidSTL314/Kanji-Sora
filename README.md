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
- Filter and explore characters by relevant attributes.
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
- Use review ratings (Again, Hard, Good, and Easy) to determine future review intervals.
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

The application currently includes six primary pages:

1. **Home:** Takumi's greeting, daily practice, and learning overview.
2. **Library:** Searchable Kanji collection.
3. **Individual Kanji:** Detailed character information.
4. **Review:** Flashcard practice and spaced repetition.
5. **Progress:** Learning statistics, streaks, and mastery tracking.
6. **About:** Application introduction and learning philosophy.

## Technology Stack

| Area | Technology |
|---|---|
| Frontend Language | TypeScript |
| Frontend Framework | React |
| Build Tool | Vite |
| Routing | React Router |
| Backend Language | Java |
| Backend Framework | Spring Boot / Spring MVC |
| Data Access | Spring JdbcClient |
| Initial Database | H2 |
| Architecture | Modular Monolith |
| UI Testing | Playwright (planned) |

## Architecture

Kanji Sora follows a **Modular Monolith** architectural direction.

The application is organized around individual features and functional modules, keeping responsibilities separated while maintaining a single deployable application.

Planned module boundaries include:

- Kanji Collection
- Kanji Profiles
- Flashcards and Review Scheduling
- User Progress
- Authentication
- Notifications
- Takumi Assistant

Modules should maintain narrow public interfaces and limit unnecessary dependencies on other modules.

Cross-cutting concerns, including authentication and authorization, error handling, logging, metrics, tracing, and dependency wiring, will be addressed as the architecture develops.

## Development Progress

### Phase 1 — Planning and Design
**Status: Complete**

- Established the Kanji Sora identity, goals, and application concept.
- Defined the core features and initial product requirements.
- Established the visual direction, design system, and application layout.
- Created initial wireframes for the six primary application pages.
- Selected the frontend and backend technologies.
- Established the initial modular monolith architectural direction.

### Phase 2 — Application Foundation
**Status: Complete**

**Frontend**
- Created the React and TypeScript application using Vite.
- Established the project folder structure.
- Implemented the initial design system and CSS variables.
- Built the application shell, navigation, and reusable components.
- Configured React Router and the primary application routes.
- Created the initial Kanji collection and individual character pages.

**Backend**
- Created the Java Spring Boot application.
- Established the initial backend package structure.
- Implemented the Kanji data model and repository.
- Created the database schema and initial SQL dataset.
- Implemented REST endpoints for retrieving all Kanji and individual characters.
- Loaded an initial dataset of 100 Kanji into H2.

**Frontend and Backend Integration**
- Implemented the frontend API integration.
- Configured Vite to proxy `/api` requests to the backend.
- Connected the Kanji collection to the backend.
- Connected individual Kanji profiles to the backend.
- Verified that the backend returns the 100 Kanji records.
- Manually tested the collection and individual character pages.

### Phase 3 — Kanji Collection and Flashcard Engine
**Status: Complete**

**Kanji Collection**
- Implemented a searchable Kanji collection.
- Added JLPT filtering.
- Connected individual Kanji profiles to the collection.
- Displayed character meanings, readings, stroke counts, and JLPT levels.
- Integrated learning status and review information.

**Flashcard Engine**
- Implemented interactive flashcard review.
- Added answer reveal functionality.
- Implemented Again, Hard, Good, and Easy review ratings.
- Integrated spaced repetition scheduling.
- Implemented persistent review states and due dates.
- Connected review functionality to the backend.

**Integration and Verification**
- Verified collection search and filtering.
- Tested Kanji profile navigation.
- Verified review scheduling and rating intervals.
- Confirmed review states persist across application restarts.
- Verified frontend and backend integration.

### Phase 4 — Learning Progress and Analytics
**Status: Complete**

- Implemented persistent review history.
- Recorded review ratings, timestamps, and scheduling information.
- Implemented learning statistics and study history.
- Added daily study activity and calendar visualization.
- Implemented current and longest study streaks.
- Added configurable daily study goals and progress tracking.
- Displayed review performance and rating distribution.
- Implemented Kanji mastery tracking and collection completion statistics.
- Integrated learning statistics and visualizations into the Progress dashboard.

### Phase 5 — Additional Features
**Status: Planned**

- Introduce Takumi interactions.
- Implement optional study reminders and notifications.
- Add audio readings and pronunciation support.
- Expand vocabulary, example sentences, and practical expressions.
- Expand the Kanji collection.

### Phase 6 — Production Readiness
**Status: Planned**

- Implement authentication and authorization where required.
- Establish application-wide error handling and logging.
- Expand automated testing with Playwright and backend tests.
- Evaluate database and deployment requirements.
- Improve security, performance, and reliability.
- Prepare the application for deployment.

## Initial Project Scope

The initial learning collection contains **100 Kanji**, with the application designed to support future expansion toward approximately 5,000 characters.

The current backend uses an in-memory H2 database initialized from SQL scripts. This is sufficient for the initial dataset and development, but persistent storage will be needed for review history and user progress.

The initial implementation focuses on a functional single-user learning experience. Authentication and multi-user support are deferred until their requirements are established.

## Running Locally

### Prerequisites

- Java and Maven
- Node.js and npm

### 1. Start the Backend

Open a terminal:

```bash
cd backend
mvn spring-boot:run
```

The backend runs at:

```text
http://localhost:8080
```

The Kanji API is available at:

```text
http://localhost:8080/api/kanji
```

### 2. Start the Frontend

Open a second terminal from the project root:

```bash
npm install
npm run dev
```

The frontend runs at:

```text
http://localhost:5173
```

Vite proxies frontend `/api` requests to the backend running on port `8080`.

Both applications must be running for the integrated Kanji collection and character profiles to retrieve backend data.

## Project Structure

```text
kanji-sora/
├── backend/
│   └── src/
│       └── main/
│           ├── java/
│           │   └── com/kanjisora/
│           └── resources/
│               ├── application.properties
│               ├── schema.sql
│               └── data.sql
├── public/
├── scripts/
├── src/
│   ├── api/
│   ├── components/
│   ├── pages/
│   ├── App.tsx
│   └── index.css
├── package.json
└── vite.config.ts
```

The project structure will evolve as additional features and backend modules are implemented.

## Progress statistics

Calculated from `review_history`, by calendar day in the browser time zone. A streak counts consecutive days with at least one review. The daily goal counts different Kanji reviewed today (default 10). Learned means a review interval of 21 days or more.
