from datetime import date
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.workoutplan import WorkoutPlan
from app.schemas.workout_plans import WorkoutPlansCreate, WorkoutPlansUpdate, WorkoutPlansResponse
from app.utils.auth import get_current_user

workout_plans_router = APIRouter()

@workout_plans_router.get("/workout_plans")
def get_workout_plans(search: str = "", filter: str = "", limit: int = Query(50, ge=1, le=500), offset: int = Query(0, ge=0), db: Session = Depends(get_db)):
    return db.query(WorkoutPlan).filter(WorkoutPlan.name.ilike(f"%{search}%")).offset(offset).limit(limit).all()

@workout_plans_router.get("/workout_plans/{id}")
def get_workout_plan(id: int, db: Session = Depends(get_db)):
    workout_plan = db.query(WorkoutPlan).filter(WorkoutPlan.id == id).first()
    if not workout_plan:
        raise HTTPException(status_code=404, detail="Not found")
    return workout_plan

@workout_plans_router.post("/workout_plans", response_model=WorkoutPlansResponse)
def create_workout_plan(workout_plan_in: WorkoutPlansCreate, db: Session = Depends(get_db), current_user=Depends(get_current_user)):
    workout_plan = WorkoutPlan(**{k: v for k, v in workout_plan_in.dict().items() if k in WorkoutPlan.__table__.columns.keys() and k not in {'date'}}, date=date.today())
    workout_plan.user_id = current_user.id
    db.add(workout_plan)
    db.commit()
    db.refresh(workout_plan)
    return workout_plan

@workout_plans_router.put("/workout_plans/{id}")
def update_workout_plan(id: int, workout_plan_in: WorkoutPlansUpdate, db: Session = Depends(get_db)):
    workout_plan = db.query(WorkoutPlan).filter(WorkoutPlan.id == id).first()
    if not workout_plan:
        raise HTTPException(status_code=404, detail="Not found")
    for key, value in workout_plan_in.dict(exclude_unset=True).items():
        setattr(workout_plan, key, value)
    db.commit()
    return workout_plan

@workout_plans_router.delete("/workout_plans/{id}")
def delete_workout_plan(id: int, db: Session = Depends(get_db)):
    workout_plan = db.query(WorkoutPlan).filter(WorkoutPlan.id == id).first()
    if not workout_plan:
        raise HTTPException(status_code=404, detail="Not found")
    db.delete(workout_plan)
    db.commit()
    return {"detail": "Deleted"}