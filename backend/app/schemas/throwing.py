from pydantic import BaseModel, field_validator
from typing import Optional
from fastapi import HTTPException

class ThrowingCreate(BaseModel):
    total_throws: int 
    pain_level: float
    max_distance: int 
    target_velo: Optional[int] = None
    max_velo: Optional[int] = None
    notes: Optional[str] = None

    @field_validator("total_throws")
    def check_total_throws(tt):
        if tt <= 0:
            raise HTTPException(status_code=400, detail="Please enter a valid number of throws")
        return tt
    @field_validator("pain_level")
    def check_pain(p):
        if p < 0 or p > 10:
            raise HTTPException(status_code=400, detail="Please enter a valid pain level (1-10)")
        return p
    @field_validator("max_distance")
    def check_distance(d):
        if d < 30:
            raise HTTPException(status_code=400, detail="Please enter a valid distance")
        return d
class ThrowingRead(BaseModel):
    id: int
    total_throws: int 
    pain_level: float
    max_distance: int 
    target_velo: Optional[int]
    max_velo: Optional[int]
    notes: Optional[str]