from typing import Optional
from pydantic import BaseModel, Field

class WorkoutPlansCreate(BaseModel):
    model_config = {"from_attributes": True}
    title: Optional[str] = None
    description: Optional[str] = None

class WorkoutPlansUpdate(BaseModel):
    model_config = {"from_attributes": True}
    title: str = Field(min_length=1, default=None)
    description: str = Field(min_length=1, default=None)

class WorkoutPlansResponse(BaseModel):
    id: int
    title: Optional[str] = None
    description: Optional[str] = None

    class Config:
        from_attributes = True