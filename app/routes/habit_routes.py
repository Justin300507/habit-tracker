from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.habit import Habit
from app.schemas.habit import HabitCreate, HabitUpdate
from app.utils.auth import get_current_user

habit_router = APIRouter()

@habit_router.get('/habits')
def get_habits(search: str = Query(None), frequency: str = Query(None), limit: int = Query(50, ge=1, le=500), offset: int = Query(0, ge=0), db: Session = Depends(get_db)):
    query = db.query(Habit)
    if search:
        query = query.filter(Habit.name.ilike(f'%{search}%'))
    if frequency:
        query = query.filter(Habit.frequency == frequency)
    habits = query.offset(offset).limit(limit).all()
    total = query.count()
    return {'items': habits, 'total': total}

@habit_router.get('/habits/{id}')
def get_habit(id: int, db: Session = Depends(get_db)):
    habit = db.query(Habit).filter(Habit.id == id).first()
    if not habit:
        raise HTTPException(status_code=404, detail='Not found')
    return habit

@habit_router.post('/habits', status_code=201)
def create_habit(habit_in: HabitCreate, db: Session = Depends(get_db), current_user=Depends(get_current_user)):
    habit = Habit(**{k: v for k, v in habit_in.dict().items() if k in Habit.__table__.columns.keys()})
    habit.user_id = current_user.id
    db.add(habit)
    db.commit()
    db.refresh(habit)
    return habit

@habit_router.put('/habits/{id}')
def update_habit(id: int, habit_in: HabitUpdate, db: Session = Depends(get_db)):
    habit = db.query(Habit).filter(Habit.id == id).first()
    if not habit:
        raise HTTPException(status_code=404, detail='Not found')
    for key, value in habit_in.dict(exclude_unset=True).items():
        setattr(habit, key, value)
    db.commit()
    return habit

@habit_router.delete('/habits/{id}', status_code=204)
def delete_habit(id: int, db: Session = Depends(get_db)):
    habit = db.query(Habit).filter(Habit.id == id).first()
    if not habit:
        raise HTTPException(status_code=404, detail='Not found')
    db.delete(habit)
    db.commit()