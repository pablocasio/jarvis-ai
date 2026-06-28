from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api.routes import status, command, websocket

app = FastAPI(title="JARVIS AI v1.0", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(status.router, prefix="/api", tags=["Status"])
app.include_router(command.router, prefix="/api", tags=["Command"])
app.include_router(websocket.router, tags=["WebSocket"])

@app.get("/")
def root():
    return {
        "name": "JARVIS AI",
        "version": "1.0.0",
        "status": "online"
    }
