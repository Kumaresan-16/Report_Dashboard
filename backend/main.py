from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 📊 MOCK DATA (20 RECORDS)
logs = [
    {
        "opportunity_id": "OPP001",
        "opportunity_name": "Tata - Agentforce",
        "llm_call": "scope",
        "status": "Success",
        "user": "Vijay",
        "model": "gemini",
        "created_at": "2026-04-20 06:23"
    },
    {
        "opportunity_id": "OPP002",
        "opportunity_name": "Airlines - Tourism",
        "llm_call": "summary",
        "status": "Fail",
        "user": "Brindha",
        "model": "claude",
        "created_at": "2026-04-20 07:10"
    },
    {
        "opportunity_id": "OPP003",
        "opportunity_name": "Tata Steel",
        "llm_call": "solution",
        "status": "Success",
        "user": "Jashwanth",
        "model": "gemini",
        "created_at": "2026-04-20 08:45"
    },
    {
        "opportunity_id": "OPP004",
        "opportunity_name": "Airlines Pricing",
        "llm_call": "estimation",
        "status": "Success",
        "user": "Shevarthna",
        "model": "claude",
        "created_at": "2026-04-20 09:12"
    },
    {
        "opportunity_id": "OPP005",
        "opportunity_name": "Tata EV",
        "llm_call": "proposal",
        "status": "Fail",
        "user": "Vijay",
        "model": "gemini",
        "created_at": "2026-04-20 09:55"
    },
    {
        "opportunity_id": "OPP006",
        "opportunity_name": "Airlines Routes",
        "llm_call": "growth",
        "status": "Success",
        "user": "Brindha",
        "model": "claude",
        "created_at": "2026-04-20 10:22"
    },
    {
        "opportunity_id": "OPP007",
        "opportunity_name": "Tata IT",
        "llm_call": "implementation",
        "status": "Success",
        "user": "Jashwanth",
        "model": "gemini",
        "created_at": "2026-04-20 11:05"
    },
    {
        "opportunity_id": "OPP008",
        "opportunity_name": "Airlines CX",
        "llm_call": "scope",
        "status": "Fail",
        "user": "Shevarthna",
        "model": "claude",
        "created_at": "2026-04-20 11:45"
    },
    {
        "opportunity_id": "OPP009",
        "opportunity_name": "Tata Sustainability",
        "llm_call": "solution",
        "status": "Success",
        "user": "Vijay",
        "model": "gemini",
        "created_at": "2026-04-20 12:10"
    },
    {
        "opportunity_id": "OPP010",
        "opportunity_name": "Airlines AI Pricing",
        "llm_call": "proposal",
        "status": "Success",
        "user": "Brindha",
        "model": "claude",
        "created_at": "2026-04-20 12:45"
    },
    {
        "opportunity_id": "OPP011",
        "opportunity_name": "Tata Logistics",
        "llm_call": "growth",
        "status": "Fail",
        "user": "Jashwanth",
        "model": "gemini",
        "created_at": "2026-04-20 13:15"
    },
    {
        "opportunity_id": "OPP012",
        "opportunity_name": "Airlines Market",
        "llm_call": "implementation",
        "status": "Success",
        "user": "Shevarthna",
        "model": "claude",
        "created_at": "2026-04-20 13:48"
    },
    {
        "opportunity_id": "OPP013",
        "opportunity_name": "Tata Manufacturing",
        "llm_call": "summary",
        "status": "Success",
        "user": "Vijay",
        "model": "gemini",
        "created_at": "2026-04-20 14:10"
    },
    {
        "opportunity_id": "OPP014",
        "opportunity_name": "Airlines Revenue",
        "llm_call": "scope",
        "status": "Fail",
        "user": "Brindha",
        "model": "claude",
        "created_at": "2026-04-20 14:42"
    },
    {
        "opportunity_id": "OPP015",
        "opportunity_name": "Tata Digital",
        "llm_call": "estimation",
        "status": "Success",
        "user": "Jashwanth",
        "model": "gemini",
        "created_at": "2026-04-20 15:05"
    },
    {
        "opportunity_id": "OPP016",
        "opportunity_name": "Airlines Booking",
        "llm_call": "solution",
        "status": "Success",
        "user": "Shevarthna",
        "model": "claude",
        "created_at": "2026-04-20 15:40"
    },
    {
        "opportunity_id": "OPP017",
        "opportunity_name": "Tata Cloud",
        "llm_call": "proposal",
        "status": "Fail",
        "user": "Vijay",
        "model": "gemini",
        "created_at": "2026-04-20 16:05"
    },
    {
        "opportunity_id": "OPP018",
        "opportunity_name": "Airlines Routing",
        "llm_call": "growth",
        "status": "Success",
        "user": "Brindha",
        "model": "claude",
        "created_at": "2026-04-20 16:30"
    },
    {
        "opportunity_id": "OPP019",
        "opportunity_name": "Tata Retail",
        "llm_call": "implementation",
        "status": "Success",
        "user": "Jashwanth",
        "model": "gemini",
        "created_at": "2026-04-20 17:02"
    },
    {
        "opportunity_id": "OPP020",
        "opportunity_name": "Airlines Retention",
        "llm_call": "summary",
        "status": "Fail",
        "user": "Shevarthna",
        "model": "claude",
        "created_at": "2026-04-20 17:35"
    }
]

# 📋 GET LOGS (for table + dashboard)
@app.get("/logs")
def get_logs():
    return logs


# 📊 REPORT SUMMARY (optional but powerful)
@app.get("/report")
def get_report():
    total = len(logs)
    success = len([l for l in logs if l["status"] == "Success"])
    fail = len([l for l in logs if l["status"] == "Fail"])

    success_rate = round((success / total) * 100, 2) if total else 0

    unique = len(set([l["opportunity_name"] + "_" + l["llm_call"] for l in logs]))
    repeat = total - unique
    repeat_rate = round((repeat / total) * 100, 2) if total else 0

    return {
        "total_calls": total,
        "success_rate": success_rate,
        "failures": fail,
        "repeat_rate": repeat_rate
    }