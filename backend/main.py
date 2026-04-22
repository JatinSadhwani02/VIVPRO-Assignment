from fastapi import FastAPI
from utils.data_loader import normalize_json
from routes import songs
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(songs.router)


Data = normalize_json('./playlist_data.json')
songs.set_data(Data)


@app.get("/")
async def root():
    print(Data)
    return {"message": "Hello World"}