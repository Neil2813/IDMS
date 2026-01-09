import uuid
from fastapi import APIRouter, HTTPException
from app.core.firebase import db
from app.core.security import hash_password
from app.core.n8n import n8n_client
from .register_schema import RegisterRequest
from firebase_admin import firestore

router = APIRouter(prefix="/api/register", tags=["Register"])


@router.post("/")
async def register_user(data: RegisterRequest):

    # 🔐 Backend enforcement
    if not data.agreeTerms or not data.agreePrivacy:
        raise HTTPException(
            status_code=400,
            detail="Terms and Privacy Policy must be accepted"
        )

    # 1️⃣ Check if user already exists in Firestore
    users_ref = db.collection("users")
    query = users_ref.where("email", "==", data.email).limit(1).stream()
    if any(query):
        raise HTTPException(
            status_code=409,
            detail="Email already registered"
        )

    try:
        # 2️⃣ Hash password with Argon2
        hashed_pwd = hash_password(data.password)
        new_uid = str(uuid.uuid4())

        # 3️⃣ Prepare Firestore profile
        user_profile = {
            "uid": new_uid,
            "full_name": data.fullName,
            "email": data.email,
            "phone": data.phone,
            "username": data.username,
            "password_hash": hashed_pwd, # Storing hash
            "organization": {
                "name": data.organizationName,
                "id": data.organizationId,
                "role": data.role
            },
            "status": "pending",
            "created_at": firestore.SERVER_TIMESTAMP
        }

        # 4️⃣ Save to Firestore
        db.collection("users").document(new_uid).set(user_profile)

        # 5️⃣ Trigger n8n workflow (e.g., for welcome email or approval)
        # We allow this to fail silently or log error without blocking registration
        await n8n_client.trigger_workflow("new-user-registration", {
            "uid": new_uid,
            "email": data.email,
            "name": data.fullName
        })

        return {
            "message": "Registration successful",
            "uid": new_uid
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )
