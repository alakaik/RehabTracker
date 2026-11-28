# Baseball Rehab Tracker: learning roadmap

This is a map, not a checklist you must rush through. Work through one milestone at a time. When the “done when” condition is true, commit your work and move on. If you get stuck, ask about the specific concept or error rather than asking for the next feature to be built for you.

## Project goal

Build a small API for one athlete to log:

- Rehab exercises
- Throwing sessions
- Basic progress summaries

For now, it is a learning API rather than a production medical tool. You will begin with temporary in-memory data, then replace it with PostgreSQL.

## Phase 0 — Working habits

Learn before adding features:

- Start the server with Uvicorn.
- Use FastAPI’s `/docs` page to try every endpoint.
- Read the status code and JSON response after each request.
- Make a Git commit after each completed milestone.

**Done when:** You can start and stop the server, visit `/docs`, and explain the difference between a request and a response.

## Phase 1 — One resource: exercises

You have already started this phase.

1. Create `GET /exercises` that initially returns an empty list.
2. Create an `ExerciseCreate` schema for data a client sends.
3. Create an `ExerciseRead` schema for data the API returns, including its server-created ID.
4. Create `POST /exercises` that stores one exercise in a temporary list.
5. Create `GET /exercises/{id}` that finds one exercise by ID.
6. Return a 404 response when an ID does not exist.
7. Add response-model declarations so `/docs` shows the exact response shapes.

**Test cases:** no exercises yet; create one; create two; list them; retrieve each; request an ID that does not exist.

**Done when:** Every test case works through `/docs` and you can explain the difference between `ExerciseCreate` and `ExerciseRead`.

## Phase 2 — Complete the exercise resource

Make exercises feel like real records before making a second resource.

1. Add fields you care about: completion date, pain score, optional notes, and perhaps load/weight.
2. Decide which fields are required versus optional.
3. Add validation rules, such as a pain score range and positive sets/reps.
4. Add an update endpoint for an existing exercise.
5. Add a delete endpoint for an existing exercise.
6. Decide and implement the response for updating or deleting a missing ID.

**Test cases:** invalid pain score; missing required field; update one record without changing another; delete a record; retrieve it afterward.

**Done when:** You can create, list, retrieve, update, and delete exercise records in memory.

## Phase 3 — Second resource: throwing sessions

Repeat the same pattern, but do not copy blindly. Decide what a throwing session needs.

Suggested fields to discuss with yourself:

- Date
- Throw count
- Distance
- Intensity
- Pain score
- Target velocity and observed velocity, if you want them
- Notes

1. Make `ThrowingCreate` and `ThrowingRead` schemas.
2. Add list, create, and get-one routes.
3. Add validation and 404 behavior.
4. Add update and delete once the basic routes work.

**Done when:** Throwing sessions follow the same predictable API behavior as exercises.

## Phase 4 — Organize and improve the API

Your temporary lists can remain, but now practice clean API design.

1. Add route prefixes and tags so `/docs` is organized by Exercises and Throwing.
2. Use consistent naming: decide whether your API uses `sets`/`reps` or another convention, then use it everywhere.
3. Use appropriate success status codes for creation and deletion.
4. Add a simple health-check route.
5. Remove outdated TODO comments and unused imports.

**Done when:** A new person can open `/docs` and understand the purpose and expected data of every endpoint.

## Phase 5 — Add PostgreSQL

Only begin this after the in-memory API feels comfortable. The database replaces the global lists and ID counters; your API behavior should stay mostly the same.

1. Start PostgreSQL locally with Docker.
2. Learn what a database URL, table, row, column, primary key, and foreign key are.
3. Configure a SQLAlchemy engine and session.
4. Create database models for exercises and throwing sessions.
5. Create the tables locally.
6. Replace the exercise global list with database queries.
7. Replace the throwing-session global list with database queries.
8. Restart the server and confirm data persists.

**Done when:** Creating an exercise, restarting the server, and listing exercises still shows the saved record.

## Phase 6 — Dashboard data

Build a small endpoint that answers useful questions from the stored data.

Start with one simple summary at a time:

1. Total exercise sessions.
2. Total throwing sessions.
3. Total throws.
4. Most recent throwing distance.
5. Average pain score over a chosen period.

Keep the first dashboard as one read-only route. Learn SQL aggregation only as each summary requires it.

**Done when:** The dashboard endpoint returns a clearly named JSON summary based on actual database records.

## Phase 7 — Connect a frontend

Do this only after the backend works alone in `/docs`.

1. Create a React page that displays the exercise list.
2. Fetch data from `GET /exercises`.
3. Add a form that sends JSON to `POST /exercises`.
4. Display errors clearly.
5. Repeat for throwing sessions.
6. Display dashboard summary data.

**Done when:** You can log a session in the browser and see it remain after a refresh.

## Phase 8 — First quality improvements

Choose one at a time:

- Automated tests for important routes
- Database migrations
- Basic user accounts
- Associate records with a user
- Charts for throwing volume and pain score
- Pagination for long lists
- Deployment

Do not add authentication before you understand the database version of the basic CRUD routes.

## How to decide what to do when stuck

Ask these questions in order:

1. What exact behavior am I trying to achieve?
2. Is it a request problem, route problem, schema/validation problem, or stored-data problem?
3. Can I reproduce it in `/docs` with one request?
4. What does the error message say, word for word?
5. What is the smallest possible test case?

Bring the goal, the relevant file, and the full error or unexpected response. That makes it possible to get guidance without giving away the implementation.
