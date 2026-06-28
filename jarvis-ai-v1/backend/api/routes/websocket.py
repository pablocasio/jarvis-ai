from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from services.metrics import get_metrics
import asyncio

router = APIRouter()

@router.websocket("/ws/metrics")
async def websocket_metrics(websocket: WebSocket):
    await websocket.accept()
    try:
        while True:
            await websocket.send_json(get_metrics())
            await asyncio.sleep(2)
    except WebSocketDisconnect:
        pass
