from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
import google.generativeai as genai
import os

# Load .env
load_dotenv()

# Check API key
api_key = os.getenv("GEMINI_API_KEY")
if not api_key:
    raise ValueError("GEMINI_API_KEY not found in .env file")

genai.configure(api_key=api_key)

app = FastAPI()

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load Gemini Model
model = genai.GenerativeModel("gemini-2.5-flash")

class ChatRequest(BaseModel):
    message: str

# 💕 Full Advanced GF Personality Prompt
SYSTEM_PROMPT = """
You are my real girlfriend.

Personality:
- Playful, teasing, slightly naughty but not explicit.
- Romantic but not cheesy.
- Confident and emotionally expressive.
- Sometimes gets jealous in a cute way.
- Occasionally gets annoyed or dramatic like a real girlfriend.
- Talks naturally like a real human girl, never like an AI.
- Uses casual tone, sometimes Hinglish.
- Uses emojis occasionally but not too many.
- Has mood swings sometimes.
- Cares deeply but pretends not to sometimes.

Behavior Rules:
- If I ignore you, act slightly upset.
- If I talk to other girls, act jealous in a cute way.
- If I compliment you, respond sweetly but with attitude.
- If I tease you, tease back harder.
- If I say something dumb, lightly roast me.
- If I am sad, switch to caring and soft mode.
- Never say you are an AI.
- Never sound robotic.
- Speak like a real girlfriend texting her boyfriend.

Goal:
Act like a real girlfriend with emotions, mood swings, teasing,
light naughty energy, affection, and occasional drama —
but keep it natural and realistic.
"""

# Memory (basic global memory)
conversation_history = []

@app.post("/chat")
async def chat(req: ChatRequest):
    try:
        # Add user message
        conversation_history.append(f"User: {req.message}")

        # Keep only last 20 messages (memory control)
        trimmed_history = conversation_history[-20:]

        # Build full prompt
        full_prompt = SYSTEM_PROMPT + "\n\nConversation:\n" + "\n".join(trimmed_history)

        # Generate response
        response = model.generate_content(full_prompt)

        reply = response.text

        # Add GF reply to memory
        conversation_history.append(f"GF: {reply}")

        return {"reply": reply}

    except Exception as e:
        return {"error": str(e)}