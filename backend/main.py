import os
import sqlite3
from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pydantic import BaseModel
import uvicorn

app = FastAPI(title="Evervolve Pathways: Hollywood API", version="1.0")

DB_DIR = os.path.join(os.path.dirname(__file__), "data")
DB_FILE = os.path.join(DB_DIR, "pathways.db")

def init_db():
    if not os.path.exists(DB_DIR):
        os.makedirs(DB_DIR, exist_ok=True)
    conn = sqlite3.connect(DB_FILE)
    c = conn.cursor()
    c.execute('''CREATE TABLE IF NOT EXISTS agents
                 (id INTEGER PRIMARY KEY, name TEXT, role TEXT, metadata TEXT)''')
    c.execute('''CREATE TABLE IF NOT EXISTS actions
                 (id INTEGER PRIMARY KEY, plan TEXT, user_id TEXT, status TEXT)''')
    c.execute('''CREATE TABLE IF NOT EXISTS memory_store
                 (id INTEGER PRIMARY KEY, context TEXT, timestamp DATETIME DEFAULT CURRENT_TIMESTAMP)''')
    
    # Insert the 4 core agents if empty
    c.execute("SELECT COUNT(*) FROM agents")
    if c.fetchone()[0] == 0:
        agents = [
            ("Triage Agent", "Incoming vulnerability assessment"),
            ("Navigator Agent", "Resource matching and verified shelter cards"),
            ("Action Plan Agent", "Step-by-step execution guides"),
            ("Script Agent", "Communication drafting for outreach workers")
        ]
        c.executemany("INSERT INTO agents (name, role) VALUES (?, ?)", agents)
    conn.commit()
    conn.close()

@app.on_event("startup")
def startup_event():
    init_db()

@app.get("/api/agents")
def get_agents():
    conn = sqlite3.connect(DB_FILE)
    c = conn.cursor()
    c.execute("SELECT name, role FROM agents")
    rows = c.fetchall()
    conn.close()
    return [{"name": r[0], "role": r[1]} for r in rows]

class UserPlan(BaseModel):
    user_id: str
    assessment_data: str

@app.post("/api/triage")
def run_triage(plan: UserPlan):
    # This would hook into LangGraph / GPT logic
    return {"status": "success", "agent": "Triage Agent", "generated_plan": f"Triage complete for {plan.user_id}."}

# Serve static files from the built frontend
# Note: In the Docker container, this will be at /app/backend/static
static_dir = os.path.join(os.path.dirname(__file__), "static")
if os.path.exists(static_dir):
    app.mount("/", StaticFiles(directory=static_dir, html=True), name="static")
else:
    print(f"Warning: static directory not found at {static_dir}")

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8080)
