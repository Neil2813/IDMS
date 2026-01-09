from fastapi import APIRouter, HTTPException
from app.core.firebase import db

router = APIRouter(prefix="/api/cases", tags=["Cases"])

@router.get("/")
def get_all_cases():
    # In production, fetch from Firestore:
    # return [c.to_dict() for c in db.collection("cases").get()]
    
    # Mock data for demonstration
    mock_cases = [
        {
            "id": "CASE-2024-001",
            "customerName": "Acme Corp",
            "accountNumber": "ACC-99281",
            "amount": 15000.50,
            "priority": "critical",
            "status": "escalated",
            "dcaAssigned": "Alpha Corp",
            "createdDate": "2024-01-15",
            "age": 45,
            "slaStatus": "breached",
            "lastActivity": "Legal notice sent"
        },
        {
            "id": "CASE-2024-002",
            "customerName": "Globex Inc",
            "accountNumber": "ACC-11223",
            "amount": 5400.00,
            "priority": "high",
            "status": "assigned",
            "dcaAssigned": "Beta Solutions",
            "createdDate": "2024-02-10",
            "age": 20,
            "slaStatus": "within",
            "lastActivity": "First contact attempt"
        },
        {
            "id": "CASE-2024-003",
            "customerName": "Soylent Corp",
            "accountNumber": "ACC-44551",
            "amount": 2300.00,
            "priority": "medium",
            "status": "in_progress",
            "dcaAssigned": "Gamma Recovery",
            "createdDate": "2024-02-20",
            "age": 10,
            "slaStatus": "within",
            "lastActivity": "Payment plan negotiation"
        },
        {
            "id": "CASE-2024-004",
            "customerName": "Initech",
            "accountNumber": "ACC-66778",
            "amount": 120000.00,
            "priority": "critical",
            "status": "new",
            "dcaAssigned": None,
            "createdDate": "2024-03-01",
            "age": 2,
            "slaStatus": "within",
            "lastActivity": "Case created"
        },
        # Generate more programmatically if needed, but 4 is good for structure check.
        # Adding a few more for table population
        {
            "id": "CASE-2024-005",
            "customerName": "Umbrella Corp",
            "accountNumber": "ACC-99887",
            "amount": 45000.00,
            "priority": "high",
            "status": "payment_pending",
            "dcaAssigned": "Alpha Corp",
            "createdDate": "2024-01-20",
            "age": 40,
            "slaStatus": "at_risk",
            "lastActivity": "PTP received"
        },
         {
            "id": "CASE-2024-006",
            "customerName": "Stark Ind",
            "accountNumber": "ACC-33221",
            "amount": 8900.00,
            "priority": "low",
            "status": "resolved",
            "dcaAssigned": "Beta Solutions",
            "createdDate": "2023-12-01",
            "age": 90,
            "slaStatus": "within",
            "lastActivity": "Full settlement"
        }
    ]
    return mock_cases

import uuid
from datetime import datetime

@router.post("/")
def create_case(case_data: dict):
    # In production, validate with Pydantic model
    case_id = f"CASE-{datetime.now().year}-{str(uuid.uuid4())[:8].upper()}"
    
    new_case = case_data.copy()
    new_case["id"] = case_id
    new_case["createdDate"] = datetime.now().isoformat()
    new_case["status"] = "new"
    new_case["age"] = 0
    new_case["slaStatus"] = "within"
    new_case["lastActivity"] = "Case created"
    
    # Save to Firestore
    db.collection("cases").document(case_id).set(new_case)
    
@router.put("/{case_id}")
def update_case(case_id: str, case_data: dict):
    doc_ref = db.collection("cases").document(case_id)
    doc = doc_ref.get()
    
    if not doc.exists:
        raise HTTPException(status_code=404, detail="Case not found")
        
    doc_ref.update(case_data)
    
    # Return updated document
    updated_doc = doc_ref.get().to_dict()
    return {"message": "Case updated successfully", "case": updated_doc}
