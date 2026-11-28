# React frontend learning roadmap

Your backend is the source of truth. Build and test the frontend in small pieces, beginning with a static page and only then connecting it to the API. Do not build dashboards, charts, authentication, or styling polish before the basic exercise flow works.

## Project goal

Create a simple browser interface where one athlete can:

- View rehab exercises
- Log an exercise
- View throwing sessions
- Log a throwing session
- Update or delete a saved record

Your first version can be a single page. You do not need React Router or multiple pages yet.

## Phase 0 — Run a blank React app

1. Confirm the local Node/npm setup works.
2. Start the frontend development server.
3. Open the local address it prints in the browser.
4. Find the React entry point and identify which component is rendered first.

**Done when:** You can change visible text, save the file, and see the browser update automatically.

## Phase 1 — Learn the component basics

Before calling the API, learn the role of each basic React idea:

- A component: a reusable piece of the page.
- Props: information passed into a component.
- State: information that can change while the page is open.
- An event handler: code that runs after a click or form submission.
- Conditional rendering: showing different UI for different states.

Start with one main application component and only split it into smaller components once it becomes hard to read.

**Done when:** You can explain which information belongs in state and which information can be plain JavaScript data.

## Phase 2 — Build a static page

Make the layout with hard-coded sample data first. Do not use `fetch` yet.

Suggested sections:

1. Page heading: Baseball Rehab Tracker.
2. Exercise section with a list of two or three pretend exercises.
3. Throwing section with a list of two or three pretend sessions.
4. Exercise form layout.
5. Throwing form layout.

Focus on readable HTML, labels for inputs, and clear button text. Use basic CSS only after the content structure is understandable.

**Done when:** The page communicates what the app does even if the backend is turned off.

## Phase 3 — Connect the exercise list

Connect only one read-only endpoint first: `GET /exercises`.

1. Learn `fetch` and JSON responses.
2. Fetch exercises when the component first loads.
3. Store the list in React state.
4. Render one visible row/card per exercise.
5. Give each rendered record a stable React key based on its database ID.

Handle all three UI states:

- Loading: the request has not finished.
- Error: the request failed.
- Empty: the request succeeded but returned no exercises.

**Done when:** An exercise created through FastAPI `/docs` appears after refreshing the React page.

## Phase 4 — Log an exercise from the browser

Build the exercise form before creating a more complex design.

1. Decide which inputs map to each `ExerciseCreate` field.
2. Use controlled inputs: React state represents what is in each form field.
3. On submit, prevent the normal browser page refresh.
4. Send the form values as JSON to `POST /exercises`.
5. Use the returned `ExerciseRead` object to update the on-screen list.
6. Clear the form after a successful submission.
7. Show a useful form error when submission fails.

Remember that HTML form inputs begin as strings. Decide where and how numeric values become numbers before your JSON request is sent.

**Done when:** You can submit an exercise in the browser and see it in the list without refreshing the page.

## Phase 5 — Edit and delete exercises

Add one behavior at a time.

1. Add a delete control to each exercise.
2. Call the delete endpoint using that exercise’s ID.
3. Remove the deleted record from React state after success.
4. Decide whether users should confirm deletion.
5. Add edit behavior after deletion works.
6. Your backend currently supports one-field-at-a-time updates; design the UI around that limitation, or later improve the backend to accept a complete update object.

**Done when:** The UI and PostgreSQL data both change correctly after edit and delete actions.

## Phase 6 — Repeat for throwing sessions

Use the exercise flow as a pattern, not code to copy blindly.

1. Fetch and render `GET /throwing`.
2. Build a throwing-session form from `ThrowingCreate` fields.
3. Submit to `POST /throwing`.
4. Add get-one, update, and delete behavior only after list/create works.
5. Display throwing-specific information clearly: total throws, pain level, distance, and velocity fields.

**Done when:** Exercises and throwing sessions can both be managed through the browser.

## Phase 7 — Allow the browser to reach FastAPI

Your React development server and FastAPI server run on different origins (different ports). Browsers enforce a rule called CORS that may block requests between them.

If the browser console reports a CORS error, make the small corresponding backend configuration change that allows your frontend development origin. Do not try to work around CORS in React; it is a server permission decision.

Also keep the API base URL in one frontend location rather than repeating it in every component. This makes local development and future deployment much easier.

**Done when:** Browser network requests to FastAPI succeed without CORS errors.

## Phase 8 — Make it pleasant to use

Only after data flow works:

- Add clear grouping, spacing, and headings.
- Make forms usable on narrow screens.
- Use labels, not placeholders alone, to identify fields.
- Show action-in-progress feedback while saving/deleting.
- Make success and error messages easy to understand.
- Use semantic buttons and keyboard-friendly forms.

**Done when:** A classmate could use the app without you explaining every control.

## Phase 9 — Final verification

Test the full path manually:

1. Start PostgreSQL.
2. Start FastAPI.
3. Start React.
4. Create an exercise in React.
5. Refresh the browser and confirm it persists.
6. Edit and delete it.
7. Repeat for throwing.
8. Stop and restart FastAPI; confirm records remain in PostgreSQL.
9. Build the frontend for production and resolve warnings/errors.

**Done when:** The app works from browser form → FastAPI → PostgreSQL → refreshed browser list.

## When you get stuck

First identify which layer has the problem:

| Symptom | Likely place to inspect |
| --- | --- |
| Page does not render | React component or browser console |
| Button does nothing | Event handler or form submission |
| Request is absent | `fetch` call or handler execution |
| Request is blocked | Browser console / CORS configuration |
| Request returns 4xx/5xx | FastAPI terminal output and `/docs` |
| Saved data does not appear | React state update or refetch logic |

Bring the browser-console error, Network request URL/status/body, and relevant component file when asking for help. That is enough to debug a problem without someone else writing the feature for you.
