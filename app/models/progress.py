import builtins
from app.database import Base
from sqlalchemy import Column, Integer, Date, ForeignKey
class Progress(Base):
    __tablename__ = 'progress'
    __table_args__ = {"extend_existing": True}

    id = Column(Integer, primary_key=True, nullable=False)
    user_id = Column(Integer, ForeignKey('users.id'), nullable=False)
    workout_plan_id = Column(Integer, nullable=False)
    date = Column(Date, nullable=False)
    total_sets = Column(Integer, nullable=False)
    total_reps = Column(Integer, nullable=False)

    @builtins.property
    def user(self):
        from sqlalchemy import inspect as _sa_inspect
        _sess = _sa_inspect(self).session
        if _sess is None or self.user_id is None:
            return None
        from app.models.user import User
        return _sess.query(User).get(self.user_id)
