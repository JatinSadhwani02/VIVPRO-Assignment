from fastapi import APIRouter, Query

router = APIRouter(prefix="/songs", tags=["Songs"])

DATA = []

def set_data(data):
    global DATA
    DATA = data

@router.get("/")
def get_all(page: int = 1, limit: int = 10, search: str = None):
    filtered_data = []

    if search:
        filtered_data = [item for item in DATA if item["title"].lower() == search.lower()]
        print("filtered_data = ", filtered_data)
    else:
        filtered_data = DATA
    
    start = (page - 1) * limit
    end = start + limit
    return {
        "data": filtered_data[start:end],
        "total": len(filtered_data)
    }

@router.post("/rate")
def rate_song(index: int, rating: int):
    if index < 0:
        return {"error": "Invalid index"}
    
    if index >= len(DATA):
        return {"error": "Index out of range"}
    
    for item in DATA:
        if item["index"] == index:
            item["rating"] = rating
            break
    
    return {"message": "Rating updated successfully"}
    
