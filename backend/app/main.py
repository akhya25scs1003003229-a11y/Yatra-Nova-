from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes import router

app = FastAPI(
    title="YATRA NOVA — AI Railway Traffic Optimization Engine",
    description="Explainable Decision-Support System for Indian Railways Traffic Controllers (SIH25022)",
    version="1.0.0",
)

# Configure CORS for local development and demonstration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router, prefix="/api")


@app.get("/")
def root():
    return {
        "project": "YATRA NOVA",
        "tagline": "AI-Powered Precise Train Traffic Control",
        "problem_statement": "SIH25022",
        "team": "Vision Coders",
        "college": "IILM University",
        "docs_url": "/docs",
        "api_prefix": "/api",
    }
