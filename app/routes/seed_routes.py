from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.user import User
from app.models.habit import Habit

seed_router = APIRouter()

@seed_router.post('/seed')
def seed_data(db: Session = Depends(get_db)):
    # Seed Users
    users = [
        User(username='alexchen', password='password123'),
        User(username='mariagarcia', password='password123'),
        User(username='jameskim', password='password123'),
        User(username='sarahlee', password='password123'),
        User(username='johnsmith', password='password123')
    ]
    for user in users:
        try:
            db.add(user)
            db.commit()
            db.refresh(user)
        except IntegrityError:
            db.rollback()  # Skip if user already exists

    # Seed Habits
    habits = [
        Habit(user_id=1, name='Morning Run', frequency='Daily', streak=5),
        Habit(user_id=1, name='Read Books', frequency='Weekly', streak=2),
        Habit(user_id=2, name='Yoga', frequency='Daily', streak=10),
        Habit(user_id=3, name='Meditation', frequency='Daily', streak=7),
        Habit(user_id=4, name='Gym', frequency='Weekly', streak=3)
    ]
    for habit in habits:
        try:
            db.add(habit)
            db.commit()
            db.refresh(habit)
        except IntegrityError:
            db.rollback()  # Skip if habit already exists

    return {'message': 'Seed data inserted successfully.'}