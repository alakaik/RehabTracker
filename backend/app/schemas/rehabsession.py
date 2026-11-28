from pydantic import BaseModel
from typing import Optional

class RehabSessionCreate(BaseModel):
    name: str
    notes: Optional[str] = None

class RehabSessionRead(BaseModel):
    id: int
    name: str
    notes: Optional[str]