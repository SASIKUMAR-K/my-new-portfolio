from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
import os
import httpx
from app.knowledge import SYSTEM_PROMPT

app = FastAPI(title="Portfolio AI Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=os.getenv("ALLOWED_ORIGINS", "*").split(","),
    allow_methods=["POST", "OPTIONS"],
    allow_headers=["Content-Type"],
)

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent"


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
    if not GEMINI_API_KEY:
        raise HTTPException(status_code=500, detail="API key not configured")

    contents = []

    # inject system prompt as first user/model exchange
    contents.append({"role": "user", "parts": [{"text": SYSTEM_PROMPT}]})
    contents.append({"role": "model", "parts": [{"text": "Understood! I'm ready to answer questions about Sasikumar."}]})

    # add chat history
    for msg in req.history:
        contents.append({
            "role": msg.role,
            "parts": [{"text": msg.text}]
        })

    # add current message
    contents.append({"role": "user", "parts": [{"text": req.message}]})

    async with httpx.AsyncClient(timeout=30) as client:
        res = await client.post(
            f"{GEMINI_URL}?key={GEMINI_API_KEY}",
            json={"contents": contents}
        )

    if res.status_code != 200:
        raise HTTPException(status_code=502, detail="Gemini API error")

    data = res.json()
    reply = data["candidates"][0]["content"]["parts"][0]["text"]
    return {"reply": reply}
