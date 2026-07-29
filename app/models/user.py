import builtins
from sqlalchemy import Column, Integer, String
from app.database import Base

class User(Base):
    __tablename__ = 'users'
    __table_args__ = {"extend_existing": True}

    id = Column(Integer, primary_key=True, nullable=False)
    username = Column(String, nullable=False)
    email = Column(String, nullable=False)
    password_hash = Column(String, nullable=False)

    @builtins.property
    def progress(self):
        from sqlalchemy import inspect as _sa_inspect
        _sess = _sa_inspect(self).session
        if _sess is None:
            return []
        from app.models.progress import Progress
        return _sess.query(Progress).filter(Progress.user_id == self.id).all()

    @builtins.property
    def workout_plans(self):
        from sqlalchemy import inspect as _sa_inspect
        _sess = _sa_inspect(self).session
        if _sess is None:
            return []
        from app.models.workoutplan import WorkoutPlan
        return _sess.query(WorkoutPlan).filter(WorkoutPlan.user_id == self.id).all()
