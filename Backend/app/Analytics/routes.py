from fastapi import APIRouter

router = APIRouter(prefix="/api/analytics", tags=["Analytics"])

@router.get("/overview")
def get_analytics_overview():
    return {
        "daily_recovery": [
            {"date": "2024-01-01", "amount": 12000},
            {"date": "2024-01-02", "amount": 15000},
            {"date": "2024-01-03", "amount": 11000},
            {"date": "2024-01-04", "amount": 18000},
            {"date": "2024-01-05", "amount": 22000},
            {"date": "2024-01-06", "amount": 9000},
            {"date": "2024-01-07", "amount": 5000},
        ],
        "performance_metrics": {
             "recovery_rate": "85%",
             "contact_success": "42%",
             "ptp_compliance": "91%"
        },
        "insights": [
             "Recovery rate improved by 5% this week due to improved contact strategies.",
             "High-value cases show a 12% lower PTP broken rate.",
             "Email campaigns typically yield better engagement on Tuesday mornings."
        ]
    }

import google.generativeai as genai
from app.core.config import settings
from app.core.firebase import db
from fastapi import HTTPException

# Configure Gemini
if settings.GEMINI_API_KEY:
    genai.configure(api_key=settings.GEMINI_API_KEY)

@router.post("/prediction/{case_id}")
async def get_case_prediction(case_id: str):
    if not settings.GEMINI_API_KEY:
        return {"prediction": "AI Service not configured (Missing API Key)", "probability": 0.0}

    # 1. Fetch Case Data
    doc_ref = db.collection("cases").document(case_id)
    doc = doc_ref.get()
    
    if not doc.exists:
        raise HTTPException(status_code=404, detail="Case not found")
        
    case_data = doc.to_dict()
    
    # 2. Construct Prompt
    # Convert sensitive data or just specific fields for analysis
    prompt = f"""
    Analyze the following debt collection case and predict the probability of recovery (0-100%).
    Also provide a short reasoning.

    Case Details:
    - Amount: {case_data.get('amount')}
    - Age (Days): {case_data.get('age')}
    - Priority: {case_data.get('priority')}
    - Status: {case_data.get('status')}
    - Last Activity: {case_data.get('lastActivity')}
    - SLA Status: {case_data.get('slaStatus')}
    
    Output format: JSON with keys "probability" (number) and "reasoning" (string).
    """
    
    try:
        model = genai.GenerativeModel('gemini-pro')
        response = model.generate_content(prompt)
        # Simple parsing (in production, use stricter output parsing or tools)
        return {"ai_response": response.text}
    except Exception as e:
        print(f"Gemini Error: {e}")
        return {"error": "Failed to generate prediction"}
