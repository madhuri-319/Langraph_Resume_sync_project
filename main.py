from fastapi import FastAPI
from config import settings

app = FastAPI()

@app.get("/")
def hello():
    return {"message": f"Welcome to {settings.APP_NAME}!"}