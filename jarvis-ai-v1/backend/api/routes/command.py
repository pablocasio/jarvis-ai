from fastapi import APIRouter
from pydantic import BaseModel
from actions.dispatcher import dispatch_command

router = APIRouter()

class CommandRequest(BaseModel):
    text: str

@router.post("/command")
def command(req: CommandRequest):
    return dispatch_command(req.text)
