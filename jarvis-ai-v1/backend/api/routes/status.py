from fastapi import APIRouter
from services.metrics import get_metrics, get_system_info

router = APIRouter()

@router.get("/status")
def status():
    return get_metrics()

@router.get("/system")
def system():
    return get_system_info()
