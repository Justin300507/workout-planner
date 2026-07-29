import builtins
from sqlalchemy import Column, Integer, String, ForeignKey, Date
from app.database import Base

class WorkoutPlan(Base):
    __tablename__ = 'workoutplans'

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False, server_default='active')
    user_id = Column(Integer, ForeignKey('users.id'))
    date = Column(Date)

    @builtins.property
    def user(self):
        from sqlalchemy import inspect as _sa_inspect
        _sess = _sa_inspect(self).session
        if _sess is None or self.user_id is None:
            return None
        from app.models.user import User
        return _sess.query(User).get(self.user_id)
