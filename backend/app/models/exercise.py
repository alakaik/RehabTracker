"""Database representation of an exercise log.

Leave this unused until your in-memory version works. Then translate the
fields from `schemas/exercise.py` into SQLAlchemy columns.
"""

# TODO: define an Exercise database model.
from app.database import meta
from sqlalchemy import Table, Column, Integer, String, Float, CheckConstraint, ForeignKey

exercises = Table(
    "exercises",
    meta,
    Column("session_id", Integer, ForeignKey("rehab_sessions.id"), nullable=False),
    Column("id", Integer, autoincrement=True, primary_key=True),
    Column("name", String, nullable=False),
    Column("sets", Integer, CheckConstraint("sets > 0")),
    Column("reps", Integer, CheckConstraint("reps > 0")),
    Column("weight", Float, CheckConstraint("weight>=0")),
    Column("band_color", String),
    Column("notes", String)
)
