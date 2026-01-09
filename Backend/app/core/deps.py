from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from app.core.security import decode_access_token
from app.core.firebase import db

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="api/auth/login")

def get_current_user(token: str = Depends(oauth2_scheme)):
    payload = decode_access_token(token)
    if not payload:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    uid: str = payload.get("sub")
    if not uid:
        raise HTTPException(status_code=401, detail="Invalid token")
        
    # Optional: Check if user exists (adds latency but improves security)
    # doc = db.collection("users").document(uid).get()
    # if not doc.exists:
    #    raise HTTPException(status_code=401, detail="User not found")
        
    # Return user info from token payload (stateless) or DB
    return {
        "uid": uid,
        "email": payload.get("email"),
        "role": payload.get("role")
    }

def get_admin_user(current_user: dict = Depends(get_current_user)):
    if current_user["role"] != "admin":
        raise HTTPException(
            status_code=403, 
            detail="Not enough permissions"
        )
    return current_user
