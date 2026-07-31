import builtins
from sqlalchemy import Column, Integer, String, ForeignKey
from app.database import Base

class Habit(Base):
    __tablename__ = 'habits'
    __table_args__ = {"extend_existing": True}

    id = Column(Integer, primary_key=True, index=True, nullable=False)
    user_id = Column(Integer, ForeignKey('users.id'), nullable=False)
    name = Column(String, nullable=False)
    frequency = Column(String, nullable=False)
    streak = Column(Integer, nullable=False)

    @builtins.property
    def user(self):
        from sqlalchemy import inspect as _sa_inspect
        _sess = _sa_inspect(self).session
        if _sess is None or self.user_id is None:
            return None
        from app.models.user import User
        return _sess.query(User).get(self.user_id)
