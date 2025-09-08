from fastapi import APIRouter, HTTPException, Query
import os
from dotenv import load_dotenv
import requests
load_dotenv()

API_KEY = os.getenv("API_KEY")
router = APIRouter()


@router.get("/")
def series(limit: int = 10, offset: int = Query(0, ge=0), text: str = ""):
    try:
        res = requests.get(
            f"https://api.betaseries.com/search/shows?text={text}&offset={offset}&limit={limit}",
            headers={ "X-BetaSeries-Key": f"{API_KEY}" }
        )
        
        res.raise_for_status()

        data = res.json()


        series = []

        for serie in data["shows"]:
            resDetails = requests.get(
                f"https://api.betaseries.com/shows/display?id={serie['id']}",
                headers={ "X-BetaSeries-Key": f"{API_KEY}"}
            )

            resDetails.raise_for_status()
            series.append(resDetails.json()["show"])

            return series

    except requests.exceptions.HTTPError as e:
        raise HTTPException(status_code=res.status_code, detail=f"Error while fetching BetaSeries API: {res.json()}")
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Server error: {e}")
