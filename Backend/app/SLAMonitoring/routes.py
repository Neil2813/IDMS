from fastapi import APIRouter

router = APIRouter(prefix="/api/sla-monitoring", tags=["SLAMonitoring"])

@router.get("/status")
def get_sla_status():
    return {"breached": 0, "warning": 2, "ok": 50}
