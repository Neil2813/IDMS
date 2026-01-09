from fastapi import APIRouter

router = APIRouter(prefix="/api/dca-portal", tags=["DCAPortal"])

@router.get("/assignments")
def get_dca_assignments():
    return []
