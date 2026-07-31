from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.user import User
from app.schemas.user import UserCreate, UserUpdate, UserResponse

user_router = APIRouter()

@user_router.get('/users')
def get_users(limit: int = Query(50, ge=1, le=500), offset: int = Query(0, ge=0), db: Session = Depends(get_db)):
    users = db.query(User).offset(offset).limit(limit).all()
    total = db.query(User).count()
    return {'items': users, 'total': total}

@user_router.get('/users/{id}')
def get_user(id: int, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == id).first()
    if not user:
        raise HTTPException(status_code=404, detail='Not found')
    return user

@user_router.post('/users', response_model=UserResponse, status_code=201)
def create_user(user_in: UserCreate, db: Session = Depends(get_db)):
    user = User(username=user_in.username, password=user_in.password)
    db.add(user)
    db.commit()
    db.refresh(user)
    return user

@user_router.put('/users/{id}', response_model=UserResponse)
def update_user(id: int, user_in: UserUpdate, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == id).first()
    if not user:
        raise HTTPException(status_code=404, detail='Not found')
    if user_in.username is not None:
        user.username = user_in.username
    if user_in.password is not None:
        user.password = user_in.password
    db.commit()
    db.refresh(user)
    return user

@user_router.delete('/users/{id}', status_code=204)
def delete_user(id: int, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == id).first()
    if not user:
        raise HTTPException(status_code=404, detail='Not found')
    db.delete(user)
    db.commit()