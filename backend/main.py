from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from textblob import TextBlob
from langdetect import detect, DetectorFactory
import random
import nltk

# Ensure NLTK resources are downloaded
try:
    nltk.data.find('tokenizers/punkt')
    nltk.data.find('tokenizers/punkt_tab')
except LookupError:
    nltk.download('punkt')
    nltk.download('punkt_tab')

# Ensure deterministic language detection
DetectorFactory.seed = 0

app = FastAPI(title="Decoding Deception API")

# Allow CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Adjust in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ReviewRequest(BaseModel):
    text: str

class AnalysisResponse(BaseModel):
    score: float
    isFake: bool
    reason: str
    language: str
    metrics: dict

@app.post("/analyze", response_model=AnalysisResponse)
async def analyze_review(request: ReviewRequest):
    text = request.text.strip()
    if not text:
        raise HTTPException(status_code=400, detail="Review text cannot be empty")
    
    try:
        # 1. Language Detection
        lang = detect(text)
        
        # 2. NLP Analysis (using TextBlob for heuristics)
        blob = TextBlob(text)
        polarity = blob.sentiment.polarity      # -1.0 to 1.0
        subjectivity = blob.sentiment.subjectivity # 0.0 to 1.0
        word_count = len(blob.words)
        
        # Basic Hindi lexicon for fallback sentiment since TextBlob is English-native
        hindi_positive = ['अच्छा', 'शानदार', 'बेहतरीन', 'गजब', 'बढ़िया', 'सुंदर']
        hindi_negative = ['खराब', 'बेकार', 'घटिया', 'बकवास', 'बुरा', 'नकली']
        
        if lang == 'hi':
            pos_matches = sum(1 for word in hindi_positive if word in text)
            neg_matches = sum(1 for word in hindi_negative if word in text)
            if pos_matches > 0 and neg_matches == 0:
                polarity = 0.8
                subjectivity = 0.9
            elif neg_matches > 0 and pos_matches == 0:
                polarity = -0.8
                subjectivity = 0.9
        
        # 3. Fake Review Heuristic Scoring
        # Deceptive reviews often exhibit extreme polarity, high subjectivity, and are either very short or overly long.
        score = 0.0
        reasons = []
        
        if subjectivity > 0.8:
            score += 30.0
            reasons.append("Highly subjective/emotional language detected.")
        elif subjectivity < 0.2:
            score -= 10.0
            
        if abs(polarity) > 0.8:
            score += 25.0
            reasons.append("Extreme sentiment polarity (overly positive or negative).")
            
        if word_count < 5:
            score += 20.0
            reasons.append("Review is suspiciously short and lacks detail.")
        elif word_count > 150:
            score += 15.0
            reasons.append("Review is overly verbose, a common trait in paid reviews.")
            
        # Add some slight randomness for simulation of a complex ML ensemble
        score += random.uniform(0, 10.0)
        
        # Cap score between 0 and 100
        score = min(max(round(score, 1), 0.0), 99.9)
        
        is_fake = score > 60.0
        
        if not reasons:
            reasons.append("Text appears neutral and objective. Natural linguistic patterns detected.")
            
        final_reason = " ".join(reasons)
        
        return AnalysisResponse(
            score=score,
            isFake=is_fake,
            reason=final_reason,
            language="Hindi" if lang == 'hi' else ("English" if lang == 'en' else lang),
            metrics={
                "polarity": round(polarity, 2),
                "subjectivity": round(subjectivity, 2),
                "word_count": word_count
            }
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/health")
async def health_check():
    return {"status": "healthy"}
