from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import torch
import torch.nn.functional as F
from transformers import AutoTokenizer, AutoModelForSequenceClassification

app = FastAPI(title="Privacy Policy AI")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

MODEL_PATH = "./privacy-detector-model"

tokenizer = AutoTokenizer.from_pretrained(MODEL_PATH)
model = AutoModelForSequenceClassification.from_pretrained(MODEL_PATH)
model.eval()

LABELS = {
    0: {
        "name": "Data Sharing",
        "emoji": "⚠️",
        "severity": "high",
        "explanation": "This clause indicates that your personal data may be shared with third parties."
    },
    1: {
        "name": "No Deletion",
        "emoji": "🚫",
        "severity": "high",
        "explanation": "This clause suggests difficulties or delays in deleting your account or data."
    },
    2: {
        "name": "Vague Liability",
        "emoji": "⚖️",
        "severity": "medium",
        "explanation": "The company limits or avoids responsibility for damages or losses."
    },
    3: {
        "name": "Hidden Costs",
        "emoji": "💰",
        "severity": "high",
        "explanation": "This clause may result in unexpected charges or automatic renewals."
    },
    4: {
        "name": "Safe Clause",
        "emoji": "✅",
        "severity": "safe",
        "explanation": "This clause appears standard and low risk."
    }
}

class PolicyRequest(BaseModel):
    text: str

@app.post("/analyze")
def analyze_policy(req: PolicyRequest):
    text = req.text.strip()
    if not text:
        raise HTTPException(status_code=400, detail="No text provided")

    sentences = [s.strip() for s in text.split(".") if len(s.strip()) > 8]

    results = []
    stats = {"high": 0, "medium": 0, "safe": 0}

    for sent in sentences:
        inputs = tokenizer(
            sent,
            return_tensors="pt",
            truncation=True,
            padding=True,
            max_length=256
        )

        with torch.no_grad():
            outputs = model(**inputs)

        probs = F.softmax(outputs.logits, dim=1)
        pred_id = torch.argmax(probs, dim=1).item()
        confidence = probs[0][pred_id].item()

        label = LABELS[pred_id]

        if label["severity"] != "safe":
            results.append({
                "sentence": sent,
                "category": label["name"],
                "emoji": label["emoji"],
                "severity": label["severity"],
                "confidence": round(confidence * 100, 1),
                "explanation": label["explanation"]
            })
            stats[label["severity"]] += 1
        else:
            stats["safe"] += 1

    return {
        "total_sentences": len(sentences),
        "risky_clauses": len(results),
        "stats": stats,
        "results": results
    }

@app.get("/health")
def health():
    return {"status": "ok"}
