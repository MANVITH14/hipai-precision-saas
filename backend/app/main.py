from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import get_settings
from app.routes.analyze import router as analyze_router

settings = get_settings()

app = FastAPI(
    title=settings.app_name,
    description="AI-Assisted Hip Positioning for Precision in X-ray Diagnostics",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(analyze_router)


@app.get("/")
def root():
    return {"message": "HipAI API", "version": "1.0.0"}


@app.get("/health")
def health():
    return {"status": "healthy"}
