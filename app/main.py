
from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pydantic import BaseModel

from .game import TicTacToe

app = FastAPI()

# Create one shared game instance
game = TicTacToe()

# Serve frontend files
app.mount(
    "/static",
    StaticFiles(directory="app/static"),
    name="static"
)


# Request model for a player move
class MoveRequest(BaseModel):
    position: int


# Serve the game interface
@app.get("/")
def home():
    return FileResponse("app/static/index.html")


# Submit a move
@app.post("/api/move")
def make_move(request: MoveRequest):

    success, message = game.make_move(request.position)

    if not success:
        raise HTTPException(
            status_code=400,
            detail=message
        )

    return {
        "message": message,
        **game.get_state()
    }


# Reset the game
@app.post("/api/reset")
def reset_game():

    game.reset()

    return game.get_state()


# Health check
@app.get("/health")
def health_check():
    return {"status": "ok"}

