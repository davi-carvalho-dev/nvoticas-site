from fastapi import FastAPI
from app.routes.contato import router
from pathlib import Path
from fastapi.staticfiles import StaticFiles

app = FastAPI()

app.include_router(router)

FRONTEND_DIR = Path(__file__).resolve().parents[2] / "frontend"

app.mount("/", StaticFiles(directory=FRONTEND_DIR, html=True), name="frontend")
