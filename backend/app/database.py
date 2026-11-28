"""Database connection setup.

This file is intentionally unused for now. Add engine/session code only when
you are ready to replace your temporary Python list with PostgreSQL.
"""

# TODO: Read a database URL from an environment variable.
# TODO: create a SQLAlchemy engine.
# TODO: create a session dependency for route functions.
from sqlalchemy import create_engine, MetaData
import os
from dotenv import load_dotenv

load_dotenv()

url = os.getenv("DATABASE_URL")

engine = create_engine(url)
meta = MetaData()
