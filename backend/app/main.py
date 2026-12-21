from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pathlib import Path
from pydantic import BaseModel
from typing import List
import os
import httpx
from app.knowledge import SYSTEM_PROMPT


def _load_local_env() -> None:
    """Load key=value pairs from backend/.env or root .env if present."""
    base_dir = Path(__file__).resolve().parent.parent
    for env_path in (base_dir / ".env", base_dir.parent / ".env"):
        if env_path.is_file():
            for raw_line in env_path.read_text(encoding="utf-8").splitlines():
                line = raw_line.strip()
                if not line or line.startswith("#") or "=" not in line:
                    continue
                key, value = line.split("=", 1)
                os.environ.setdefault(key.strip(), value.strip().strip('"').strip("'"))


_load_local_env()

app = FastAPI(title="Portfolio AI Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=os.getenv("ALLOWED_ORIGINS", "*").split(","),
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type"],
)

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent"


class Message(BaseModel):
    role: str  # "user" or "model"
    text: str


class ChatRequest(BaseModel):
    message: str
    history: List[Message] = []


@app.get("/")
def root():
    return {"status": "ok", "service": "portfolio-ai"}


@app.get("/health")
def health():
    return {"status": "healthy"}


@app.post("/chat")
async def chat(req: ChatRequest):
    api_key = os.getenv("GEMINI_API_KEY") or GEMINI_API_KEY
    if not api_key:
        raise HTTPException(status_code=500, detail="API key not configured")

    contents = [
        {"role": "user", "parts": [{"text": SYSTEM_PROMPT}]},
        {"role": "model", "parts": [{"text": "Understood! I'm ready to answer questions about Sasikumar."}]},
    ]

    for msg in req.history:
        contents.append({"role": msg.role, "parts": [{"text": msg.text}]})

    contents.append({"role": "user", "parts": [{"text": req.message}]})

    async with httpx.AsyncClient(timeout=30) as client:
        res = await client.post(
            f"{GEMINI_URL}?key={api_key}",
            json={"contents": contents},
        )

    if res.status_code != 200:
        raise HTTPException(status_code=502, detail="Gemini API error")

    data = res.json()
    reply = data["candidates"][0]["content"]["parts"][0]["text"]
    return {"reply": reply}
