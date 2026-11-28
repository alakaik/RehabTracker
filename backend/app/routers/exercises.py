"""HTTP endpoints for rehab exercises.

Suggested first endpoints:
- GET  /exercises       return all exercises
- POST /exercises       create one exercise
- GET  /exercises/{id}  return one exercise

Write one endpoint at a time. Start with a hard-coded response before adding
schemas or a database.
"""

# TODO: import APIRouter from FastAPI.
# TODO: create a router object.
# TODO: write GET /exercises.
# TODO: write POST /exercises after the GET route works.

from fastapi import APIRouter, HTTPException
from app.schemas.exercise import ExerciseCreate, ExerciseRead
from app.database import engine
from app.models.exercise import exercises
from app.models.rehabsession import rehab_sessions
from sqlalchemy.orm import Session
from sqlalchemy import update

router = APIRouter()



@router.get("/exercises")
async def get_exercises(session_id:int) -> list[ExerciseRead]:
    session = Session(engine)
    exercise_list = []
    select_statement = exercises.select().where(exercises.c.session_id == session_id)
    result = session.execute(select_statement)
    rows = result.mappings().all()
    for row in rows:
        exercise = ExerciseRead(session_id=row["session_id"], id=row["id"], name=row["name"], sets=row["sets"], reps=row["reps"], weight=row["weight"], band_color=row["band_color"], notes=row["notes"])
        exercise_list.append(exercise)
    session.close()
    return exercise_list

@router.get("/exercises/{session_id}/{id}")
async def get_exercises(session_id:int, id:int) -> ExerciseRead:
    session = Session(engine)
    select_statement = exercises.select().where((exercises.c.session_id == session_id)&(exercises.c.id == id))
    result = session.execute(select_statement)
    row = result.mappings().first()
    if row == None:
        session.rollback()
        session.close()
        raise HTTPException(status_code=404, detail="ID does not exist")
    exercise = ExerciseRead(session_id=row["session_id"], id=row["id"], name=row["name"], sets=row["sets"], reps=row["reps"], weight=row["weight"], band_color=row["band_color"], notes=row["notes"])
    session.close()
    return exercise

@router.post("/exercises")
async def add_exercise(exercise: ExerciseCreate) -> ExerciseRead:
    session = Session(engine)
    insert_statement = exercises.insert().values(session_id=exercise.session_id, name=exercise.name, sets=exercise.sets, reps=exercise.reps, weight=exercise.weight, band_color=exercise.band_color, notes=exercise.notes).returning(exercises.c.id)
    result = session.execute(insert_statement)
    row = result.one()
    id_ = row.id
    session.commit()
    session.close()
    newExercise = ExerciseRead(session_id=exercise.session_id, id=id_, name=exercise.name, sets=exercise.sets, reps=exercise.reps, weight=exercise.weight, band_color=exercise.band_color, notes=exercise.notes)
    return newExercise

@router.delete("/exercises/{session_id}/{id}") 
async def remove_exercise(session_id:int, id: int) -> ExerciseRead:
    session = Session(engine)
    delete_statement = exercises.delete().where((exercises.c.session_id == session_id)&(exercises.c.id == id)).returning(exercises)
    result = session.execute(delete_statement)
    row = result.mappings().first()
    if row == None:
        session.rollback()
        session.close()
        raise HTTPException(status_code=404, detail="ID does not exist")
    session.commit()
    session.close()
    exercise = ExerciseRead(session_id=row["session_id"], id=row["id"], name=row["name"], sets=row["sets"], reps=row["reps"], weight=row["weight"], band_color=row["band_color"], notes=row["notes"])
    return exercise

@router.patch("/exercises/{session_id}/{id}")
async def update_exercise(session_id:int, id: int, column_to_update: str, update_to) -> ExerciseRead:
    session = Session(engine)
    select_statement = exercises.select().where((exercises.c.session_id == session_id)&(exercises.c.id == id))
    select_result = session.execute(select_statement)
    select_row = select_result.mappings().first()
    if select_row == None:
        session.rollback()
        session.close()
        raise HTTPException(status_code=404, detail="ID does not exist")
    if column_to_update == "name":
        update_statement = update(exercises).where((exercises.c.session_id == session_id)&(exercises.c.id == id)).values(name=update_to).returning(exercises)
        result = session.execute(update_statement)
    elif column_to_update == "sets" and update_to.isdigit():
            update_to = int(update_to)
            update_statement = update(exercises).where((exercises.c.session_id == session_id)&(exercises.c.id == id)).values(sets=update_to).returning(exercises)
            result = session.execute(update_statement)
    elif column_to_update == "reps" and update_to.isdigit():
            update_to = int(update_to)
            update_statement = update(exercises).where((exercises.c.session_id == session_id)&(exercises.c.id == id)).values(reps=update_to).returning(exercises)
            result = session.execute(update_statement)
    elif column_to_update == "weight" and update_to.replace(".", "", 1).isdigit():
            update_to = float(update_to)
            update_statement = update(exercises).where((exercises.c.session_id == session_id)&(exercises.c.id == id)).values(weight=update_to).returning(exercises)
            result = session.execute(update_statement)
    elif column_to_update == "band_color":
            update_statement = update(exercises).where((exercises.c.session_id == session_id)&(exercises.c.id == id)).values(band_color=update_to).returning(exercises)
            result = session.execute(update_statement)
    elif column_to_update == "notes":
            update_statement = update(exercises).where((exercises.c.session_id == session_id)&(exercises.c.id == id)).values(notes=update_to).returning(exercises)
            result = session.execute(update_statement)
    else:
        session.rollback()
        session.close()
        raise HTTPException(status_code=404, detail="Please enter a valid column or valid thing to update to")
    row = result.mappings().first()
    session.commit()
    session.close()
    exercise = ExerciseRead(session_id=row["session_id"], id=row["id"], name=row["name"], sets=row["sets"], reps=row["reps"], weight=row["weight"], band_color=row["band_color"], notes=row["notes"])
    return exercise

# @router.patch("/exercises")
# async def update_rehab_id(new_id: int) -> int:
#     session = Session(engine)
#     select_statement = rehab_sessions.select().where(rehab_sessions.c.id == new_id)
#     result = session.execute(select_statement)
#     rows = result.mappings().first()
#     if rows == None:
#         session.rollback()
#         session.close()
#         raise HTTPException(status_code=404, detail="Session ID does not exist")
#     global current_rehab_session
#     current_rehab_session = new_id
#     return new_id

# @router.get("/exercises/current_id")
# async def get_current_sesssion_id() -> int:
#      return current_rehab_session