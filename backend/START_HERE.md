# Start here: your first FastAPI backend

This folder has a deliberately light structure. You will write the application yourself; the files give your code a home without providing its implementation.

## What is already here

- `app/main.py` creates the FastAPI application and connects route modules.
- `app/routers/` contains HTTP endpoints. Start in `routers/exercises.py`.
- `app/schemas/` contains Pydantic request/response validation later on.
- `app/models/` contains SQLAlchemy database tables later on.
- `app/database.py` is reserved for PostgreSQL setup later on.
- `requirements.txt` lists the packages already installed in the project’s `.venv` environment. For the first lesson, you only need `fastapi` and `uvicorn`.

## Your first milestone

In `app/main.py` and `app/routers/exercises.py`, use the official FastAPI tutorial to do these things yourself:

1. Import FastAPI and create an application object named `app`.
2. Create an `APIRouter` in `routers/exercises.py`.
3. Add one `GET` route at `/exercises` that returns a small JSON response.
4. Include that router in the application.

When you think you have done that, from the **project root** run:

```bash
.venv/bin/uvicorn app.main:app --app-dir backend --reload
```

Visit `http://127.0.0.1:8000/docs`. If your route appears in the interactive documentation, you have a working API. Stop it with `Control-C`.

## A sensible learning sequence

Keep each step small and test it before beginning the next one:

1. One `GET /` route.
2. A second hard-coded route, such as `GET /exercises`.
3. Learn path parameters with something like an exercise ID.
4. Learn request bodies by accepting a new exercise with `POST`.
5. Keep data in a Python list temporarily.
6. Only then introduce PostgreSQL and SQLAlchemy.

Do not start with authentication, dashboards, or a database. The important first skill is tracing one request: browser → route function → JSON response.

## Useful questions to ask while learning

- What is a decorator, and how does it connect a URL to a function?
- Why does FastAPI turn a Python dictionary into JSON?
- What changes when a route accepts a request body?
- What should happen if the requested resource does not exist?

The official FastAPI “First Steps” tutorial is the best companion for milestone 1: <https://fastapi.tiangolo.com/tutorial/first-steps/>.
