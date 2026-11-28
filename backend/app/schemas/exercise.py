"""Validation shapes for exercise data.

Create these only after your first POST endpoint returns a hard-coded result.

Suggested fields to think about:
- name: text
- completed_on: date
- sets: whole number
- reps: whole number
- pain_score: whole number from 0 through 10
- notes: optional text

You will probably want separate schemas for incoming and outgoing data. Ask:
which fields should the client be allowed to send, and which fields should the
server generate (for example, an ID)?
"""

# TODO: import BaseModel from Pydantic.
# TODO: define an ExerciseCreate schema.
# TODO: define an ExerciseRead schema.
from fastapi import HTTPException
from pydantic import BaseModel, field_validator
from typing import Optional

#valid_band_colors = ["red", "green", "blue", "black", "grey", "", None]
class ExerciseCreate(BaseModel):
    session_id: int
    name: str
    sets: int
    reps: int
    weight: Optional[float] = None
    band_color: Optional[str] = None
    notes: Optional[str] = None
    @field_validator("name")
    def check_name(n):
            if n == "":
                raise HTTPException(status_code=400, detail="Please enter the name of the exercise")
            return n
    @field_validator("sets")
    def check_set(s):
        if s <= 0:
            raise HTTPException(status_code=400, detail="Please enter a valid set number")
        return s
    @field_validator("reps")
    def check_rep(r):
        if r <= 0:
            raise HTTPException(status_code=400, detail="Please enter a valid rep number")
        return r
    @field_validator("weight")
    def check_weight(w):
        if w != None and w < 0:
            raise HTTPException(status_code=400, detail="Please enter a valid weight")
        return w
    #@field_validator("band_color")
    # def check_bandColor(bC):
    #     if bC != None and bC not in valid_band_colors :
    #         raise HTTPException(status_code=400, detail="Please enter a valid band color")
    #     return bC

class ExerciseRead(BaseModel):
    session_id: int
    id: int
    name: str
    sets: int
    reps: int
    weight: Optional[float]
    band_color: Optional[str]
    notes: Optional[str]