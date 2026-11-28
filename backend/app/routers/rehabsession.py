from fastapi import APIRouter, HTTPException
from app.schemas.rehabsession import RehabSessionCreate, RehabSessionRead
from app.schemas.exercise import ExerciseRead
from app.database import engine
from app.models.rehabsession import rehab_sessions
from app.models.exercise import exercises
from sqlalchemy.orm import Session
from sqlalchemy import update

router = APIRouter()

@router.get("/rehab")
async def get_rehab_sessions() -> list[RehabSessionRead]:
    session = Session(engine)
    rehab_list = []
    select_statement = rehab_sessions.select()
    result = session.execute(select_statement)
    rows = result.mappings().all()
    for row in rows:
        rehab_session = RehabSessionRead(id=row["id"], name=row["name"], notes=row["notes"])
        rehab_list.append(rehab_session)
    session.close()
    return rehab_list

@router.get("/rehab/{id}")
async def get_rehab_session(id:int) -> RehabSessionRead:
    session = Session(engine)
    select_statement = rehab_sessions.select().where(rehab_sessions.c.id == id)
    result = session.execute(select_statement)
    row = result.mappings().first()
    if row == None:
        session.rollback()
        session.close()
        raise HTTPException(status_code=404, detail="ID does not exist")
    rehab_session = RehabSessionRead(id=row["id"], name=row["name"], notes=row["notes"])
    session.close()
    return rehab_session

@router.post("/rehab")
async def add_rehab_session(rehab_session: RehabSessionCreate) -> RehabSessionRead:
    session = Session(engine)
    insert_statement = rehab_sessions.insert().values(name=rehab_session.name, notes=rehab_session.notes).returning(rehab_sessions.c.id)
    result = session.execute(insert_statement)
    id_ = result.scalar()
    session.commit()
    session.close()
    new_session = RehabSessionRead(id=id_, name=rehab_session.name, notes=rehab_session.notes)
    return new_session

@router.delete("/rehab/{id}") 
async def remove_rehab_session(id: int) -> RehabSessionRead:
    session = Session(engine)
    delete_statement_1 = exercises.delete().where(exercises.c.session_id == id)
    delete_statement_2 = rehab_sessions.delete().where(rehab_sessions.c.id == id).returning(rehab_sessions)
    result_1 = session.execute(delete_statement_1)
    result_2 = session.execute(delete_statement_2)
    row = result_2.mappings().first()
    if row == None:
        session.rollback()
        session.close()
        raise HTTPException(status_code=404, detail="ID does not exist")
    session.commit()
    session.close()
    rehab_session = RehabSessionRead(id=row["id"], name=row["name"], notes=row["notes"])
    return rehab_session

@router.patch("/rehab/{id}")
async def update_rehab_session(id: int, column_to_update: str, update_to) -> RehabSessionRead:
    session = Session(engine)
    select_statement = rehab_sessions.select().where(rehab_sessions.c.id == id)
    select_result = session.execute(select_statement)
    select_row = select_result.mappings().first()
    if select_row == None:
        session.rollback()
        session.close()
        raise HTTPException(status_code=404, detail="ID does not exist")
    if column_to_update == "name":
        update_statement = update(rehab_sessions).where(rehab_sessions.c.id == id).values(name=update_to).returning(rehab_sessions)
        result = session.execute(update_statement)
    elif column_to_update == "notes":
            update_statement = update(rehab_sessions).where(rehab_sessions.c.id == id).values(notes=update_to).returning(rehab_sessions)
            result = session.execute(update_statement)
    else:
        session.rollback()
        session.close()
        raise HTTPException(status_code=404, detail="Please enter a valid column or valid thing to update to")
    row = result.mappings().first()
    session.commit()
    session.close()
    rehab_session = RehabSessionRead(id=row["id"], name=row["name"], notes=row["notes"])
    return rehab_session