from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.core.firebase import db

router = APIRouter(prefix="/api/auth", tags=["Auth"])

class LoginRequest(BaseModel):
    email: str
    password: str

from datetime import timedelta
from app.core.security import verify_password, create_access_token, ACCESS_TOKEN_EXPIRE_MINUTES

# ... existing imports ...

@router.post("/login")
def login(data: LoginRequest):
    # 1. Get user by email
    users_ref = db.collection("users")
    query = users_ref.where("email", "==", data.email).limit(1).stream()
    
    user_doc = next(query, None)
    if not user_doc:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    user_data = user_doc.to_dict()
    
    # 2. Verify Password
    stored_hash = user_data.get("password_hash")
    if not stored_hash:
        raise HTTPException(status_code=401, detail="Invalid credentials")
        
    if not verify_password(stored_hash, data.password):
        raise HTTPException(status_code=401, detail="Invalid credentials")

    # 3. Generate JWT Access Token
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    
    # We include role in the token for stateless RBAC
    role = user_data.get("organization", {}).get("role", "user") 
    
    access_token = create_access_token(
        data={"sub": user_data["uid"], "email": user_data["email"], "role": role},
        expires_delta=access_token_expires
    )
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "uid": user_data["uid"],
            "email": user_data["email"],
            "fullName": user_data.get("full_name"),
            "role": role
        }
    }
