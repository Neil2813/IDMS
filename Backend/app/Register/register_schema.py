from pydantic import BaseModel, EmailStr
from typing import Literal

class RegisterRequest(BaseModel):
    fullName: str
    email: EmailStr
    phone: str
    username: str
    password: str
    organizationName: str
    organizationId: str
    role: Literal[
        "account_manager",
        "collection_agent",
        "supervisor",
        "admin"
    ]
    agreeTerms: bool
    agreePrivacy: bool
