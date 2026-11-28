# Your FastAPI application will live here.

# Start with one app object, then add one small route. Write the code yourself
# after following backend/START_HERE.md.
from fastapi import FastAPI
from app.routers.exercises import router as exercises_router
from app.routers.throwing import router as throwing_router
from app.routers.rehabsession import router as rehab_router
from app.database import engine, meta
from app.models.exercise import exercises
from app.models.throwing import throwing
from app.models.rehabsession import rehab_sessions
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()
app.include_router(exercises_router)
app.include_router(throwing_router)
app.include_router(rehab_router)

meta.create_all(engine)

@app.get("/")
def home_page():
    return {"message": "Home Page"}

origins = [
    "http://localhost:5173"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_headers=["*"],
    allow_methods=["*"],
)
