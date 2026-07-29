from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import Base, engine
from app.routes.stats_routes import stats_router
from app.routes.seed_routes import seed_router
from app.routes.exercises_routes import exercises_router
from app.routes.workout_plans_routes import workout_plans_router
from app.routes.auth_routes import auth_router
from app.routes.workout_routes import workout_router
from app.routes.workout_plan_routes import workout_plan_router

# Import all models to ensure they are registered with SQLAlchemy
from app.models.workoutplan import *  # noqa: F401
from app.models.user import *  # noqa: F401
from app.models.exercise import *  # noqa: F401
from app.models.progress import *  # noqa: F401

app = FastAPI()

# CORS (required for frontend access)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Health endpoint (required for deployment health checks)
@app.get("/health")
def health():
    return {"status": "ok"}

# Create the database tables
Base.metadata.create_all(bind=engine)

# Include routers
app.include_router(stats_router)
app.include_router(seed_router)
app.include_router(exercises_router)
app.include_router(auth_router)
app.include_router(workout_plan_router)
app.include_router(workout_router)
app.include_router(workout_plans_router)