from fastapi import FastAPI
from app.database import Base, engine
from app.routes.stats_routes import stats_router
from app.routes.seed_routes import seed_router
from app.routes.user_routes import user_router
from app.routes.habit_routes import habit_router
from app.routes.auth_routes import auth_router
from app.routes.stat_routes import stat_router

# Import all models to ensure they are registered with SQLAlchemy
from app.models.user import *  # noqa: F401
from app.models.habit import *  # noqa: F401

app = FastAPI()

# CORS (required for frontend access)
from fastapi.middleware.cors import CORSMiddleware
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
app.include_router(user_router)
app.include_router(auth_router)
app.include_router(stat_router)
app.include_router(habit_router)