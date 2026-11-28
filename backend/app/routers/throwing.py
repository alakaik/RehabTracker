"""HTTP endpoints for throwing-program sessions.

Do not work on this file until exercises are working. Mirror the structure of
`exercises.py` once you understand it.
"""

# TODO: Define routes for listing and logging a throwing session.
from fastapi import APIRouter, HTTPException
from app.schemas.throwing import ThrowingCreate, ThrowingRead
from app.database import engine
from app.models.throwing import throwing
from sqlalchemy.orm import Session
from sqlalchemy import update

router = APIRouter()


@router.get("/throwing")
async def get_throwing_sessions() -> list[ThrowingRead]:
    session = Session(engine)
    throwing_list = []
    select_statement = throwing.select()
    result = session.execute(select_statement)
    rows = result.mappings().all()
    for row in rows:
        throwing_session = ThrowingRead(id=row["id"], total_throws=row["total_throws"], pain_level=row["pain_level"], max_distance=row["max_distance"], target_velo=row["target_velo"], max_velo=row["max_velo"], notes=row["notes"])
        throwing_list.append(throwing_session)
    session.close()
    return throwing_list

@router.get("/throwing/{id}")
async def get_throwing_session(id:int):
    session = Session(engine)
    select_statement = throwing.select().where(throwing.c.id == id)
    result = session.execute(select_statement)
    row = result.mappings().first()
    if row == None:
        session.rollback()
        session.close()
        raise HTTPException(status_code=404, detail="ID does not exist")
    session.close()
    throwing_session = ThrowingRead(id=row["id"], total_throws=row["total_throws"], pain_level=row["pain_level"], max_distance=row["max_distance"], target_velo=row["target_velo"], max_velo=row["max_velo"], notes=row["notes"])
    return throwing_session

@router.post("/throwing")
async def add_throwing_session(throwing_session: ThrowingCreate) -> ThrowingRead:
    session = Session(engine)
    insert_statement = throwing.insert().values(total_throws=throwing_session.total_throws, pain_level=throwing_session.pain_level, max_distance=throwing_session.max_distance, max_velo=throwing_session.max_velo, target_velo=throwing_session.target_velo, notes=throwing_session.notes).returning(throwing.c.id)
    result = session.execute(insert_statement)
    id_ = result.scalar()
    session.commit()
    session.close()
    new_throwing_session = ThrowingRead(id=id_, total_throws=throwing_session.total_throws, pain_level=throwing_session.pain_level, max_distance=throwing_session.max_distance, max_velo=throwing_session.max_velo, target_velo=throwing_session.target_velo, notes=throwing_session.notes)
    return new_throwing_session

@router.delete("/throwing/{id}")
async def remove_throwing_session(id: int) -> ThrowingRead:
    session = Session(engine)
    delete_statement = throwing.delete().where(throwing.c.id == id).returning(throwing)
    result = session.execute(delete_statement)
    row = result.mappings().first()
    if row == None:
        session.rollback()
        session.close()
        raise HTTPException(status_code=404, detail="ID does not exist")
    session.commit()
    session.close()
    throwing_session = ThrowingRead(id=row["id"], total_throws=row["total_throws"], pain_level=row["pain_level"], max_distance=row["max_distance"], target_velo=row["target_velo"], max_velo=row["max_velo"], notes=row["notes"])
    return throwing_session

@router.patch("/throwing/{id}")
async def update_throwing_session(id: int, column_to_update: str, update_to) -> ThrowingRead:
    session = Session(engine)
    select_statement = throwing.select().where(throwing.c.id == id)
    result = session.execute(select_statement)
    row = result.mappings().first()
    if row == None:
        session.rollback()
        session.close()
        raise HTTPException(status_code=404, detail="ID does not exist")
    if column_to_update == "total_throws" and update_to.isdigit():
        update_to = int(update_to)
        update_statement = update(throwing).where(throwing.c.id == id).values(total_throws=update_to).returning(throwing)
        result = session.execute(update_statement)
    elif column_to_update == "pain_level" and update_to.replace(".", "", 1).isdigit():
            update_to = float(update_to)
            update_statement = update(throwing).where(throwing.c.id == id).values(pain_level=update_to).returning(throwing)
            result = session.execute(update_statement)
    elif column_to_update == "max_distance" and update_to.isdigit():
            update_to = int(update_to)
            update_statement = update(throwing).where(throwing.c.id == id).values(max_distance=update_to).returning(throwing)
            result = session.execute(update_statement)
    elif column_to_update == "target_velo" and update_to.isdigit():
            update_to = int(update_to)
            update_statement = update(throwing).where(throwing.c.id == id).values(target_velo=update_to).returning(throwing)
            result = session.execute(update_statement)
    elif column_to_update == "max_velo" and update_to.isdigit():
            update_to = int(update_to)
            update_statement = update(throwing).where(throwing.c.id == id).values(max_velo=update_to).returning(throwing)
            result = session.execute(update_statement)
    elif column_to_update == "notes":
            update_statement = update(throwing).where(throwing.c.id == id).values(notes=update_to).returning(throwing)
            result = session.execute(update_statement)
    else:
        session.rollback()
        session.close()
        raise HTTPException(status_code=404, detail="That column does not exist")
    row = result.mappings().first()
    session.commit()
    session.close()
    throwing_session = ThrowingRead(id=row["id"], total_throws=row["total_throws"], pain_level=row["pain_level"], max_distance=row["max_distance"], target_velo=row["target_velo"], max_velo=row["max_velo"], notes=row["notes"])
    return throwing_session