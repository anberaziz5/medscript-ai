from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="MedScript AI API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class TextInput(BaseModel):
    text: str

def simple_ner(text):
    """Rule-based NER as fallback while model loads."""
    drugs = ["Paracetamol","Metformin","Warfarin","Aspirin","Amoxicillin",
             "Ibuprofen","Augmentin","Ciprofloxacin","Insulin","Flagyl",
             "Panadol","Amlodipine","Atorvastatin","Losartan","Azithromycin"]
    diseases = ["diabetes","hypertension","typhoid","fever","pneumonia","cardiac"]
    symptoms = ["fever","cough","pain","nausea","headache","bukhar","khansi","dard"]
    doses = ["500mg","250mg","400mg","625mg","20mg","50mg","5mg","10mg","100mg","200mg"]
    routes = ["oral","injection","sublingually"]

    entities = []
    words = text.split()
    for word in words:
        clean = word.strip(".,!?")
        if clean in drugs:
            entities.append({"word": clean, "entity_group": "DRUG", "score": 0.99})
        elif clean.lower() in diseases:
            entities.append({"word": clean, "entity_group": "DISEASE", "score": 0.95})
        elif clean.lower() in symptoms:
            entities.append({"word": clean, "entity_group": "SYMPTOM", "score": 0.93})
        elif clean in doses:
            entities.append({"word": clean, "entity_group": "DOSE", "score": 0.97})
        elif clean.lower() in routes:
            entities.append({"word": clean, "entity_group": "ROUTE", "score": 0.96})
    return entities

@app.post("/analyze")
def analyze(data: TextInput):
    entities = simple_ner(data.text)
    drugs = [e["word"] for e in entities if e["entity_group"] == "DRUG"]
    return {
        "entities": entities,
        "drugs_found": drugs,
        "total_entities": len(entities)
    }

@app.get("/health")
def health():
    return {"status": "ok"}