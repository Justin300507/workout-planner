from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.exercise import Exercise
from app.schemas.exercises import ExercisesCreate, ExercisesUpdate, ExercisesResponse
from app.models.workoutplan import WorkoutPlan  # Importing WorkoutPlan model

exercises_router = APIRouter()

@exercises_router.get('/exercises', response_model=dict)
def get_exercises(search: str = '', filter: str = '', limit: int = Query(50, ge=1, le=500), offset: int = Query(0, ge=0), db: Session = Depends(get_db)):
    query = db.query(Exercise)
    if search:
        query = query.filter(Exercise.name.ilike(f'%{search}%'))
    if filter:
        query = query.filter(Exercise.name == filter)
    total = query.count()
    items = query.offset(offset).limit(limit).all()
    items = [ExercisesCreate.model_validate(x, from_attributes=True) for x in items]
    return {'items': items, 'total': total}

@exercises_router.get('/exercises/{id}', response_model=ExercisesResponse)
def get_exercise(id: int, db: Session = Depends(get_db)):
    exercise = db.query(Exercise).filter(Exercise.id == id).first()
    if not exercise:
        raise HTTPException(status_code=404, detail='Not found')
    return exercise

@exercises_router.post('/exercises', response_model=ExercisesResponse, status_code=201)
def create_exercise(exercise_in: ExercisesCreate, db: Session = Depends(get_db)):
    workout_plan_id = exercise_in.workout_plan_id  # Assuming workout_plan_id is part of ExercisesCreate
    if workout_plan_id is None:
        raise HTTPException(status_code=400, detail='workout_plan_id must be provided')
    exercise = Exercise(**{k: v for k, v in exercise_in.dict().items() if k in Exercise.__table__.columns.keys()})
    db.add(exercise)
    try:
        db.commit()
        db.refresh(exercise)
    except Exception:
        db.rollback()
        raise HTTPException(status_code=500, detail='Database error')
    return exercise

@exercises_router.put('/exercises/{id}', response_model=ExercisesResponse)
def update_exercise(id: int, exercise_in: ExercisesUpdate, db: Session = Depends(get_db)):
    exercise = db.query(Exercise).filter(Exercise.id == id).first()
    if not exercise:
        raise HTTPException(status_code=404, detail='Not found')
    for key, value in exercise_in.dict().items():
        setattr(exercise, key, value)
    db.commit()
    db.refresh(exercise)
    return exercise

@exercises_router.delete('/exercises/{id}', status_code=204)
def delete_exercise(id: int, db: Session = Depends(get_db)):
    exercise = db.query(Exercise).filter(Exercise.id == id).first()
    if not exercise:
        raise HTTPException(status_code=404, detail='Not found')
    db.delete(exercise)
    db.commit()