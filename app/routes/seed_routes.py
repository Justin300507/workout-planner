from datetime import date
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.user import User
from app.models.workoutplan import WorkoutPlan
from app.models.exercise import Exercise

seed_router = APIRouter()

@seed_router.post('/seed')
def seed_database(db: Session = Depends(get_db)):
    # Seed Users
    users = [
        User(username='alexchen', email='alex.chen@example.com'),
        User(username='mariagarcia', email='maria.garcia@example.com'),
        User(username='jameskim', email='james.kim@example.com'),
        User(username='sarahlee', email='sarah.lee@example.com'),
        User(username='johnsmith', email='john.smith@example.com')
    ]
    for user in users:
        db.add(user)
    try:
        db.commit()
    except IntegrityError:
        db.rollback()

    # Seed Workout Plans
    workout_plans = [
        WorkoutPlan(user_id=1, name='Beginner Full Body', date=date.today()),
        WorkoutPlan(user_id=2, name='Advanced Strength Training', date=date.today()),
        WorkoutPlan(user_id=3, name='Cardio Blast', date=date.today()),
        WorkoutPlan(user_id=4, name='Yoga for Relaxation', date=date.today()),
        WorkoutPlan(user_id=5, name='HIIT Challenge', date=date.today())
    ]
    for plan in workout_plans:
        db.add(plan)
    try:
        db.commit()
    except IntegrityError:
        db.rollback()

    # Seed Exercises
    exercises = [
        Exercise(workout_plan_id=1, name='Push Up'),
        Exercise(workout_plan_id=1, name='Squat'),
        Exercise(workout_plan_id=2, name='Deadlift'),
        Exercise(workout_plan_id=2, name='Bench Press'),
        Exercise(workout_plan_id=3, name='Running')
    ]
    for exercise in exercises:
        db.add(exercise)
    try:
        db.commit()
    except IntegrityError:
        db.rollback()

    return {'message': 'Database seeded successfully'}