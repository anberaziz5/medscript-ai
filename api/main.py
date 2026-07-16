from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os

app = FastAPI(title="MedScript AI API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load model lazily so API starts even if model is loading
ner_pipeline = None

def get_pipeline():
    global ner_pipeline
    if ner_pipeline is None:
        from transformers import pipeline
        MODEL_ID = "anberaziz5/medscript-ner"
        ner_pipeline = pipeline("ner", model=MODEL_ID, aggregation_strategy="simple")
    return ner_pipeline

class TextInput(BaseModel):
    text: str

@app.post("/analyze")
def analyze(data: TextInput):
    ner = get_pipeline()
    entities = ner(data.text)
    drugs = [e["word"] for e in entities if e["entity_group"] == "DRUG"]
    return {
        "entities": entities,
        "drugs_found": drugs,
        "total_entities": len(entities)
    }

@app.get("/health")
def health():
    return {"status": "ok"}