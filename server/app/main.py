from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from .database import engine, Base
from app.Routes.users import router
from app.Routes.portal import router as portal_router


Base.metadata.create_all(bind=engine)


app = FastAPI()

# Allow CORS
origins = [
    "http://localhost:5173",  # Vite dev server
    "http://127.0.0.1:5173",
    # add more origins if needed (e.g., production URL)
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],              # origins allowed to access
    allow_credentials=True,
    allow_methods=["*"],                # allow all HTTP methods
    allow_headers=["*"],                # allow all headers
)

app.include_router(router)
app.include_router(portal_router)