from typing import Optional, Any
from pydantic import BaseModel, Field

class ExercisesCreate(BaseModel):
    workout_plan_id: Optional[Any] = None
    model_config = {"from_attributes": True}
    name: str = Field(min_length=1)
    sets: int
    reps: int

class ExercisesUpdate(BaseModel):
    model_config = {"from_attributes": True}
    name: str = Field(min_length=1)
    sets: int
    reps: int

class ExercisesResponse(BaseModel):
    id: int
    name: Optional[str] = None
    sets: Optional[int] = None
    reps: Optional[int] = None

    class Config:
        from_attributes = True