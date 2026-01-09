from fastapi import APIRouter

router = APIRouter(prefix="/api/settings", tags=["Settings"])

@router.get("/")
def get_settings():
    return {"theme": "light", "notifications": True}
