from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.Register import register_routes
from app.Auth import routes as auth_routes
from app.Dashboard import routes as dashboard_routes
from app.Cases import routes as cases_routes
from app.Analytics import routes as analytics_routes
from app.Profile import routes as profile_routes
from app.Settings import routes as settings_routes
from app.DCAPortal import routes as dca_portal_routes
from app.SLAMonitoring import routes as sla_monitoring_routes

app = FastAPI(title="IDMS Backend", version="1.0.0")

# CORS
origins = [
    "http://localhost:3000",
    "http://localhost:5173",  # Vite default
    "*"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(register_routes.router)
app.include_router(auth_routes.router)
app.include_router(dashboard_routes.router)
app.include_router(cases_routes.router)
app.include_router(analytics_routes.router)
app.include_router(profile_routes.router)
app.include_router(settings_routes.router)
app.include_router(dca_portal_routes.router)
app.include_router(sla_monitoring_routes.router)

@app.get("/")
def root():
    return {"message": "IDMS Backend Running"}
