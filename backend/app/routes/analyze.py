from fastapi import APIRouter, File, UploadFile, HTTPException
from app.services.model_service import analyze_hip_positioning

router = APIRouter(prefix="/api", tags=["analysis"])


@router.post("/analyze")
async def analyze_xray(file: UploadFile = File(...)):
    """Upload hip X-ray image and receive AI positioning analysis."""
    allowed_types = ["image/jpeg", "image/jpg", "image/png", "image/dicom", "application/dicom"]
    allowed_ext = ["jpeg", "jpg", "png", "dcm"]
    ext = (file.filename or "").lower().split(".")[-1] if file.filename else ""
    
    if (not file.content_type or file.content_type not in allowed_types) and ext not in allowed_ext:
        raise HTTPException(
            status_code=400,
            detail="Invalid file type. Allowed: JPEG, PNG, DICOM",
        )
    
    try:
        image_bytes = await file.read()
        result = analyze_hip_positioning(image_bytes)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
