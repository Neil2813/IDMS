from fastapi import APIRouter

router = APIRouter(prefix="/api/dashboard", tags=["Dashboard"])

@router.get("/metrics")
def get_dashboard_metrics():
    # Return structured data for all dashboard components
    return {
        "stats": {
            "total_cases": "2,458",
            "active_dcas": "24",
            "recovery_mtd": "$1.24M",
            "sla_compliance": "94.2%",
            "overdue_cases": "342",
            "avg_recovery_time": "23.5 days"
        },
        "recovery_chart": [
            { "month": "Jan", "actual": 65000, "target": 60000 },
            { "month": "Feb", "actual": 72000, "target": 65000 },
            { "month": "Mar", "actual": 68000, "target": 70000 },
            { "month": "Apr", "actual": 85000, "target": 75000 },
            { "month": "May", "actual": 92000, "target": 80000 },
            { "month": "Jun", "actual": 88000, "target": 85000 },
            { "month": "Jul", "actual": 95000, "target": 90000 },
            { "month": "Aug", "actual": 105000, "target": 95000 },
            { "month": "Sep", "actual": 110000, "target": 100000 },
            { "month": "Oct", "actual": 108000, "target": 105000 },
            { "month": "Nov", "actual": 120000, "target": 110000 },
            { "month": "Dec", "actual": 124000, "target": 115000 }
        ],
        "case_status_chart": [
            { "name": "Active", "value": 1450, "color": "hsl(142, 76%, 36%)" },
            { "name": "Pending", "value": 580, "color": "hsl(198, 93%, 60%)" },
            { "name": "Closed", "value": 245, "color": "hsl(262, 83%, 58%)" },
            { "name": "Escalated", "value": 183, "color": "hsl(38, 92%, 50%)" }
        ],
        "top_dcas_chart": [
            { "name": "Alpha Corp", "amount": 450000, "performance": 98 },
            { "name": "Beta Solutions", "amount": 380000, "performance": 92 },
            { "name": "Gamma Recovery", "amount": 310000, "performance": 88 },
            { "name": "Delta Agency", "amount": 280000, "performance": 85 },
            { "name": "Epsilon Group", "amount": 220000, "performance": 78 }
        ],
        "recent_activity": [
            {
              "id": 1,
              "type": "recovery",
              "iconBg": "bg-success/10",
              "iconColor": "text-success",
              "title": "Alpha Corp recovered $12,500 from Case #4829",
              "time": "2 minutes ago"
            },
            {
              "id": 2,
              "type": "escalation",
              "iconBg": "bg-destructive/10",
              "iconColor": "text-destructive",
              "title": "Case #5921 escalated to Legal Team",
              "time": "15 minutes ago"
            },
            {
              "id": 3,
              "type": "assignment",
              "iconBg": "bg-primary/10",
              "iconColor": "text-primary",
              "title": "New batch of 50 cases assigned to Beta Solutions",
              "time": "1 hour ago"
            },
            {
              "id": 4,
              "type": "sla",
              "iconBg": "bg-warning/10",
              "iconColor": "text-warning",
              "title": "SLA warning for Case #3382 (4 hours remaining)",
              "time": "2 hours ago"
            }
        ]
    }
