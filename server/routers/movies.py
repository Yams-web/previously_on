from fastapi import APIRouter, HTTPException, Query, Cookie
import os
from dotenv import load_dotenv
from utils.getMember import get_current_member
import requests
load_dotenv()

API_KEY = os.getenv("API_KEY")
router = APIRouter()


@router.get("/")
async def movies(limit: int = 10, page: int = Query(1, ge=1), search: str = ""):
    try:

        res = requests.get(
            f"https://api.betaseries.com/movies/search?title={search}&page={page}&nbpp={limit}&order=popularity",
            headers={ "X-BetaSeries-Key": f"{API_KEY}" }
        )
        
        res.raise_for_status()

        data = res.json()

        return data["movies"]

    except requests.exceptions.HTTPError as e:
        raise HTTPException(status_code=res.status_code, detail=f"Error while fetching BetaSeries API: {res.json()}")
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Server error: {e}")
    

@router.get("/{movie_id}")
async def movie(movie_id):
    try:

        res = requests.get(
            f"https://api.betaseries.com/movies/movie?id={movie_id}",
            headers={ "X-BetaSeries-Key": f"{API_KEY}" }
        )

        res.raise_for_status()

        return res.json()["movie"]
    except requests.exceptions.HTTPError as e:
        raise HTTPException(status_code=res.status_code, detail=f"Error while fetching BetaSeries API: {res.json()}")
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Server error: {e}")


@router.get("/similars/{movie_id}")
async def movie(movie_id):
    try:

        res = requests.get(
            f"https://api.betaseries.com/movies/similars?id={movie_id}&details=true",
            headers={ "X-BetaSeries-Key": f"{API_KEY}" }
        )

        res.raise_for_status()

        similars = res.json()["similars"]
        
        return similars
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
            f"https://api.betaseries.com/movies/member?id={member_id}&state=1",
            headers={ "X-BetaSeries-Key": f"{API_KEY}" }
        )

        res.raise_for_status()

        return {
            "movies": res.json()["movies"],
            "total": res.json()["total"]
        }      
    except requests.exceptions.HTTPError as e:
        raise HTTPException(status_code=res.status_code, detail=f"Error while fetching BetaSeries API: {res.json()}")
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Server error: {e}")


@router.get("/{movie_id}/watched")
async def is_watched(movie_id: int, access_token: str = Cookie(default=None)):
    try:
        member = get_current_member(access_token)
        member_id = member["id"]
        res = requests.get(
            f"https://api.betaseries.com/movies/member?id={member_id}&state=1",
            headers={ "X-BetaSeries-Key": f"{API_KEY}" }
        )

        res.raise_for_status()

        movies = res.json()["movies"]

        for movie in movies:
            if movie["id"] == movie_id:
                return {"watched": True}
        
        return {"watched": False}
    except requests.exceptions.HTTPError as e:
        raise HTTPException(status_code=res.status_code, detail=f"Error while fetching BetaSeries API: {res.json()}")
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Server error: {e}")


@router.post("/watched/{movie_id}")
async def watched(movie_id: int, access_token: str = Cookie(default=None)):
    try:
        res = requests.post(
            f"https://api.betaseries.com/movies/movie?id={movie_id}&state=1",
            headers={ "X-BetaSeries-Key": f"{API_KEY}", "Authorization": f"Bearer {access_token}" }
        )
        res.raise_for_status()

        return {"watched": True}
    except requests.exceptions.HTTPError as e:
        raise HTTPException(status_code=res.status_code, detail=f"Error while fetching BetaSeries API: {res.json()}")
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Server error: {e}")


@router.delete("/watched/{movie_id}")
async def watched(movie_id: int, access_token: str = Cookie(default=None)):
    try:
        res = requests.delete(
            f"https://api.betaseries.com/movies/movie?id={movie_id}",
            headers={ "X-BetaSeries-Key": f"{API_KEY}", "Authorization": f"Bearer {access_token}" }
        )
        res.raise_for_status()

        return {"watched": False}
    except requests.exceptions.HTTPError as e:
        raise HTTPException(status_code=res.status_code, detail=f"Error while fetching BetaSeries API: {res.json()}")
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Server error: {e}")

