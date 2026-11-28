from app.database import meta
from sqlalchemy import Table, Column, Integer, String

rehab_sessions = Table(
    "rehab_sessions",
    meta,
    Column("id", Integer, autoincrement=True, primary_key=True),
    Column("name", String, nullable=False),
    Column("notes", String)
)