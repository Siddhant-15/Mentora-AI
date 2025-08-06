from fastapi import APIRouter, Depends
from app.dependencies import get_current_user
from app.Models.models import User


router = APIRouter(prefix="/protected", tags=["Protected"])

@router.get("/protected-route")
def protected_route(current_user: User = Depends(get_current_user)):
    return {"message": f"Hello {current_user.full_name}, you're authenticated!"}
