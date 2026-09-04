from typing import Any

import numpy as np
import pandas as pd
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from sklearn.feature_extraction.text import TfidfVectorizer


app = FastAPI(title="NyayaAI Python API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class LegalQuestion(BaseModel):
    question: str = Field(min_length=1, max_length=5000)
    jurisdiction: str = ""


class LegalResponse(BaseModel):
    shortAnswer: str
    explanation: str
    relevantLaw: str
    jurisdiction: str
    whatThisMeansForYou: str
    potentialIssues: str
    sources: list[dict[str, Any]]
    whenToConsultLawyer: str
    disclaimer: str
    needsJurisdiction: bool = False


DISCLAIMER = (
    "NyayaAI provides general legal information for informational purposes only. "
    "It does not provide legal representation or establish an attorney-client relationship. "
    "Consult a qualified legal professional for advice about your situation."
)

TOPICS = pd.DataFrame(
    [
        {"topic": "tenant", "text": "tenant landlord lease rent eviction security deposit"},
        {"topic": "contract", "text": "contract indemnification indemnity hold harmless liability"},
        {"topic": "privacy", "text": "privacy personal data GDPR data protection"},
        {"topic": "criminal", "text": "criminal cheating fraud IPC offense penal code"},
        {"topic": "constitutional", "text": "constitution article 21 life personal liberty rights"},
    ]
)
VECTORIZER = TfidfVectorizer(stop_words="english")
TOPIC_MATRIX = VECTORIZER.fit_transform(TOPICS["text"])


def classify_question(question: str) -> tuple[str, float]:
    normalized_question = question.lower()
    explicit_topics = {
        "tenant": ("tenant", "landlord", "lease", "rent", "eviction", "security deposit"),
        "contract": ("contract", "indemnification", "indemnity", "hold harmless"),
        "privacy": ("gdpr", "personal data", "data protection", "privacy"),
        "criminal": ("criminal", "cheating", "fraud", "ipc", "penal code"),
        "constitutional": ("constitution", "article 21", "personal liberty"),
    }
    for topic, keywords in explicit_topics.items():
        if any(keyword in normalized_question for keyword in keywords):
            return topic, 1.0

    question_vector = VECTORIZER.transform([question])
    scores = (TOPIC_MATRIX @ question_vector.T).toarray().ravel()
    best_index = int(np.argmax(scores))
    return str(TOPICS.iloc[best_index]["topic"]), float(scores[best_index])


def answer_question(request: LegalQuestion) -> LegalResponse:
    topic, confidence = classify_question(request.question)
    jurisdiction = request.jurisdiction.strip()
    jurisdiction_label = jurisdiction or "Not specified"
    needs_jurisdiction = topic in {"tenant", "criminal", "constitutional"} and not jurisdiction

    analysis = pd.DataFrame(
        [{"topic": topic, "confidence": confidence, "has_jurisdiction": bool(jurisdiction)}]
    )
    confidence_label = "high" if analysis.loc[0, "confidence"] >= 0.35 else "low"

    return LegalResponse(
        shortAnswer=(
            f"This question appears related to {topic} law. "
            "The Python analysis service classified it with "
            f"{confidence_label} confidence."
        ),
        explanation=(
            "This is an initial topic classification using TF-IDF similarity. "
            "It is not a substitute for legal research, legal advice, or review of current authority."
        ),
        relevantLaw="The specific applicable law depends on the facts and jurisdiction.",
        jurisdiction=jurisdiction_label,
        whatThisMeansForYou=(
            "Provide a specific country or state for a more targeted explanation."
            if needs_jurisdiction
            else "Use this classification as a starting point and verify the relevant law for your location."
        ),
        potentialIssues=(
            "The service does not yet retrieve statutes, cases, or current legal sources. "
            "Its classification may be incomplete or incorrect."
        ),
        sources=[],
        whenToConsultLawyer=(
            "Consult a qualified lawyer before making decisions involving legal rights, money, or risk."
        ),
        disclaimer=DISCLAIMER,
        needsJurisdiction=needs_jurisdiction,
    )


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok", "service": "nyayaai-python"}


@app.post("/api/legal/ask", response_model=LegalResponse)
def ask_legal_question(request: LegalQuestion) -> LegalResponse:
    return answer_question(request)
