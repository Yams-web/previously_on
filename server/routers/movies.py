from fastapi import APIRouter, HTTPException, Query
import os
from dotenv import load_dotenv
import requests
load_dotenv()

API_KEY = os.getenv("API_KEY")
router = APIRouter()


@router.get("/")
def movies(limit: int = 10, page: int = Query(1, ge=1)):
    try:

        start = (page - 1) * limit
        res = requests.get(
            f"https://api.betaseries.com/movies/list?limit={limit}&start={start}",
            headers={ "X-BetaSeries-Key": f"{API_KEY}" }
        )
        
        res.raise_for_status()

        movies = []

        data = res.json()
        for movie in data["movies"]:
            resDetails = requests.get(
                f"https://api.betaseries.com/movies/movie?id={movie['id']}",
                headers={ "X-BetaSeries-Key": f"{API_KEY}"}
            )

            resDetails.raise_for_status()
            movies.append(resDetails.json()["movie"])

        return movies

    except requests.exceptions.HTTPError as e:
        raise HTTPException(status_code=res.status_code, detail=f"Error while fetching BetaSeries API: {res.json()}")
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Server error: {e}")
