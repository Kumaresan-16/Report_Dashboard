# 🤖 LLM Usage Analytics Dashboard

## 🚀 Overview
This project is a smart dashboard that tracks how users interact with LLM (AI models) and shows insights in a clean UI.

---

## 📊 Features
- 📈 Track total LLM calls  
- ✅ Success vs ❌ Failure analysis  
- 🤖 Model usage (Gemini vs Claude)  
- 👤 User activity tracking  
- ⏱️ Time-based usage analysis  
- 📋 Logs table with data  
- 📑 Generate report summary  

---

## 🧩 Tech Stack

### 🎨 Frontend
- React.js  
- Recharts (for charts 📊)

### ⚙️ Backend
- FastAPI (Python)  
- Uvicorn  

### 🤖 LLM API
- OpenRouter (GPT / Claude / Gemini)

---

## 🛠️ Run Project

### 🔹 Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
