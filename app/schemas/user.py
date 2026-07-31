from typing import Optional
from pydantic import BaseModel, Field

class UserCreate(BaseModel):
    model_config = {"from_attributes": True}
    username: str = Field(min_length=1)
    password: str = Field(min_length=1)

class UserUpdate(BaseModel):
    model_config = {"from_attributes": True}
    username: Optional[str] = Field(None, min_length=1)
    password: Optional[str] = Field(None, min_length=1)

class UserResponse(BaseModel):
    id: int
    username: Optional[str] = None

    class Config:
        from_attributes = True

