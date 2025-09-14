from fastapi import APIRouter, HTTPException, Query, Cookie
import os
from dotenv import load_dotenv
from utils.getMember import get_current_member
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
async def get_episodes(serie_id: int, season: int, access_token: str = Cookie(default=None)):
    try:
        res = requests.get(
            f"https://api.betaseries.com/shows/episodes?id={serie_id}&season={season}",
            headers={ "X-BetaSeries-Key": f"{API_KEY}", "Authorization": f"Bearer {access_token}" }
        )
        
        res.raise_for_status()

        episodes = res.json()["episodes"]
        
        return episodes
    except requests.exceptions.HTTPError as e:
        raise HTTPException(status_code=res.status_code, detail=f"Error while fetching BetaSeries API: {res.json()}")
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Server error: {e}")


@router.post("/watched/{episode_id}")
async def watched(episode_id: int, access_token: str = Cookie(default=None)):
    try:
        res = requests.post(
            f"https://api.betaseries.com/episodes/watched?id={episode_id}",
            headers={ "X-BetaSeries-Key": f"{API_KEY}", "Authorization": f"Bearer {access_token}" }
        )
        res.raise_for_status()

        return {"watched": True}
    except requests.exceptions.HTTPError as e:
        raise HTTPException(status_code=res.status_code, detail=f"Error while fetching BetaSeries API: {res.json()}")
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Server error: {e}")


@router.delete("/watched/{episode_id}")
async def watched(episode_id: int, access_token: str = Cookie(default=None)):
    try:
        res = requests.delete(
            f"https://api.betaseries.com/episodes/watched?id={episode_id}",
            headers={ "X-BetaSeries-Key": f"{API_KEY}", "Authorization": f"Bearer {access_token}" }
        )
        print("plop")
        res.raise_for_status()

        return {"watched": False}
    except requests.exceptions.HTTPError as e:
        raise HTTPException(status_code=res.status_code, detail=f"Error while fetching BetaSeries API: {res.json()}")
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Server error: {e}")

@router.post("/watched/season/{serie_id}/{season}")
async def watched(serie_id: int, season: int, totalEpisodes: int = Query(...), access_token: str = Cookie(default=None)):
    try:
        res = requests.post(
            f"https://api.betaseries.com/seasons/watched?id={serie_id}&season={season}",
            headers={ "X-BetaSeries-Key": f"{API_KEY}", "Authorization": f"Bearer {access_token}" }
        )
        res.raise_for_status()

        return {"watched": True}
    except requests.exceptions.HTTPError as e:
        raise HTTPException(status_code=res.status_code, detail=f"Error while fetching BetaSeries API: {res.json()}")
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Server error: {e}")

@router.get("/watched/list")
async def watchedMovies(access_token: str = Cookie(default=None)):
    try:
        member = get_current_member(access_token)
        member_id = member["id"]
        res = requests.get(
            f"https://api.betaseries.com/shows/member?id={member_id}",
            headers={ "X-BetaSeries-Key": f"{API_KEY}" }
        )
        res.raise_for_status()

        return res.json() 
    except requests.exceptions.HTTPError as e:
        raise HTTPException(status_code=res.status_code, detail=f"Error while fetching BetaSeries API: {res.json()}")
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Server error: {e}")
