from datetime import datetime
from datetime import date
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.workoutplan import WorkoutPlan
from app.schemas.workout_plans import WorkoutPlansCreate, WorkoutPlansUpdate, WorkoutPlansResponse
from app.utils.auth import get_current_user

workout_router = APIRouter()

class WorkoutPlanCreateRequest(BaseModel):
    model_config = {"from_attributes": True}
    title: str = Field(min_length=1)
    description: str = Field(min_length=1)

@workout_router.post("/workouts", response_model=WorkoutPlansResponse)
def create_workout_plan(req: WorkoutPlanCreateRequest, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    workout_plan = WorkoutPlan(user_id=current_user.id, name=req.title, date=None)  # Assuming date is optional
    db.add(workout_plan)
    db.commit()
    db.refresh(workout_plan)
    return WorkoutPlansResponse(id=workout_plan.id, title=req.title, description=req.description)

@workout_router.get("/workouts/{workout_id}", response_model=WorkoutPlansResponse)
def get_workout_plan(workout_id: int, db: Session = Depends(get_db)):
    workout_plan = db.query(WorkoutPlan).filter(WorkoutPlan.id == workout_id).first()
    if not workout_plan:
        raise HTTPException(status_code=404, detail="Workout plan not found")
    return WorkoutPlansResponse(id=workout_plan.id, title=workout_plan.name, description=workout_plan.name)

@workout_router.put("/workouts/{workout_id}", response_model=WorkoutPlansResponse)
def update_workout_plan(workout_id: int, req: WorkoutPlansUpdate, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    workout_plan = db.query(WorkoutPlan).filter(WorkoutPlan.id == workout_id, WorkoutPlan.user_id == current_user.id).first()
    if not workout_plan:
        raise HTTPException(status_code=404, detail="Workout plan not found")
    workout_plan.name = req.title
    workout_plan.name = req.description
    db.commit()
    db.refresh(workout_plan)
    return WorkoutPlansResponse(id=workout_plan.id, title=workout_plan.name, description=workout_plan.name)

@workout_router.delete("/workouts/{workout_id}")
def delete_workout_plan(workout_id: int, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    workout_plan = db.query(WorkoutPlan).filter(WorkoutPlan.id == workout_id, WorkoutPlan.user_id == current_user.id).first()
    if not workout_plan:
        raise HTTPException(status_code=404, detail="Workout plan not found")
    db.delete(workout_plan)
    db.commit()
    return {"detail": "Workout plan deleted successfully"}

