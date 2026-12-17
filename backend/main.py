from pathlib import Path
import json
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles

ROOT = Path(__file__).resolve().parents[1]
app = FastAPI(title="GOE Command Center")

@app.get("/api/health")
def health():
    return {"status": "ok"}

@app.get("/api/chapters")
def chapters():
    return json.loads((ROOT / "src/content/chapters.json").read_text(encoding="utf-8"))

if (ROOT / "dist").is_dir():
    app.mount("/", StaticFiles(directory=ROOT / "dist", html=True), name="site")
