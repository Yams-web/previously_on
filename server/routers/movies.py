from fastapi import APIRouter, HTTPException
import os
from dotenv import load_dotenv
import requests
load_dotenv()

API_KEY = os.getenv("API_KEY")
router = APIRouter()


@router.get("/")
def movies(limit: int = 10):
    print(limit)
    try:
        movies = requests.get(
            f"https://api.betaseries.com/movies/list?limit={limit}",
            headers={ "X-BetaSeries-Key": f"{API_KEY}" }
        )
        movies.raise_for_status()
        return movies.json()
    except requests.exceptions.HTTPError as e:
        raise HTTPException(status_code=movies.status_code, detail=f"Error while fetching BetaSeries API: {movies.json()}")
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Server error: {e}")
