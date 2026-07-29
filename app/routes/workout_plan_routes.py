from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.workoutplan import WorkoutPlan
from app.schemas.workout_plans import WorkoutPlansCreate, WorkoutPlansUpdate, WorkoutPlansResponse

workout_plan_router = APIRouter()

@workout_plan_router.get("/workout-plans")
def get_workout_plans(limit: int = Query(50, ge=1, le=500), offset: int = Query(0, ge=0), db: Session = Depends(get_db)):
    plans = db.query(WorkoutPlan).offset(offset).limit(limit).all()
    return plans

@workout_plan_router.get("/workout-plans/{id}")
def get_workout_plan(id: int, db: Session = Depends(get_db)):
    plan = db.query(WorkoutPlan).filter(WorkoutPlan.id == id).first()
    if not plan:
        raise HTTPException(status_code=404, detail="Not found")
    return plan

@workout_plan_router.put("/workout-plans/{id}")
def update_workout_plan(id: int, workout_plan_in: WorkoutPlansUpdate, db: Session = Depends(get_db)):
    plan = db.query(WorkoutPlan).filter(WorkoutPlan.id == id).first()
    if not plan:
        raise HTTPException(status_code=404, detail="Not found")
    plan.name = workout_plan_in.title
    plan.name = workout_plan_in.description
    db.commit()
    db.refresh(plan)
    return plan