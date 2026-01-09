from fastapi import APIRouter
from app.core.firebase import db

router = APIRouter(prefix="/api/profile", tags=["Profile"])

@router.get("/{uid}")
def get_user_profile(uid: str):
    doc = db.collection("users").document(uid).get()
    if not doc.exists:
        return {"error": "User not found"}
    data = doc.to_dict()
    # Don't return hash
    data.pop("password_hash", None)
    return data
