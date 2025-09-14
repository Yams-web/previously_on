from fastapi import APIRouter, HTTPException, Query
import os
from dotenv import load_dotenv
import requests
load_dotenv()

API_KEY = os.getenv("API_KEY")
router = APIRouter()


@router.get("/")
async def series(limit: int = 10, page: int = Query(1, ge=1), search: str = ""):
    try:
        res = requests.get(
            f"https://api.betaseries.com/shows/search?title={search}&page={page}&nbpp={limit}&order=popularity",
            headers={ "X-BetaSeries-Key": f"{API_KEY}" }
        )
        
        res.raise_for_status()
        data = res.json()

        return data["shows"]

    except requests.exceptions.HTTPError as e:
        raise HTTPException(status_code=res.status_code, detail=f"Error while fetching BetaSeries API: {res.json()}")
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Server error: {e}")


@router.get("/{serie_id}")
async def serie(serie_id):
    try:

        res = requests.get(
            f"https://api.betaseries.com/shows/display?id={serie_id}",
            headers={ "X-BetaSeries-Key": f"{API_KEY}" }
        )

        res.raise_for_status()

        return res.json()["show"]
    except requests.exceptions.HTTPError as e:
        raise HTTPException(status_code=res.status_code, detail=f"Error while fetching BetaSeries API: {res.json()}")
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Server error: {e}")


@router.get("/similars/{serie_id}")
async def similarSeries(serie_id):
    try:

        res = requests.get(
            f"https://api.betaseries.com/shows/similars?id={serie_id}&details=true",
            headers={ "X-BetaSeries-Key": f"{API_KEY}" }
        )

        res.raise_for_status()

        similars = res.json()["similars"]
        
        return similars
    except requests.exceptions.HTTPError as e:
        raise HTTPException(status_code=res.status_code, detail=f"Error while fetching BetaSeries API: {res.json()}")
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Server error: {e}")

@router.get("/episodes/{serie_id}")
async def get_episodes(serie_id: int, season: int):
    try:
        res = requests.get(
            f"https://api.betaseries.com/shows/episodes?id={serie_id}&season={season}",
            headers={ "X-BetaSeries-Key": f"{API_KEY}" }
        )
        res.raise_for_status()

        episodes = res.json()["episodes"]
        
        return episodes
    except requests.exceptions.HTTPError as e:
        raise HTTPException(status_code=res.status_code, detail=f"Error while fetching BetaSeries API: {res.json()}")
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Server error: {e}")




