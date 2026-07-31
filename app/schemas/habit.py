from typing import Optional
from pydantic import BaseModel, Field

class HabitCreate(BaseModel):
    model_config = {"from_attributes": True}
    name: str = Field(min_length=1)
    frequency: str = Field(min_length=1)
    streak: int

class HabitUpdate(BaseModel):
    model_config = {"from_attributes": True}
    name: Optional[str] = Field(None, min_length=1)
    frequency: Optional[str] = Field(None, min_length=1)
    streak: Optional[int] = None

class HabitResponse(BaseModel):
    id: int
    name: Optional[str] = None
    frequency: Optional[str] = None
    streak: Optional[int] = None

    class Config:
        from_attributes = True