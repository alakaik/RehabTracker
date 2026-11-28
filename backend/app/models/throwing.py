from app.database import meta
from sqlalchemy import Table, Column, Integer, String, Float, CheckConstraint

throwing = Table(
    "throwing",
    meta,
    Column("id", Integer, autoincrement=True, primary_key=True),
    Column("total_throws", Integer),
    Column("pain_level", Float, CheckConstraint("pain_level >= 0")),
    Column("max_distance", Integer, CheckConstraint("max_distance > 0")),
    Column("target_velo", Integer, CheckConstraint("target_velo > 0")),
    Column("max_velo", Integer, CheckConstraint("max_velo > 0")),
    Column("notes", String)
)