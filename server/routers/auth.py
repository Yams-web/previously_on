from fastapi import APIRouter, HTTPException, Response, Cookie
from fastapi.responses import RedirectResponse
from dotenv import load_dotenv
import os
import requests
load_dotenv()

API_KEY = os.getenv("API_KEY")
SECRET_KEY = os.getenv("SECRET_KEY")
REDIRECT_URI = "http://localhost:8000/auth/callback"

router = APIRouter()

@router.get("/login")
def login():
    url = f"https://www.betaseries.com/authorize?client_id={API_KEY}&redirect_uri={REDIRECT_URI}"
    return RedirectResponse(url)

@router.get("/callback")
def callback(code: str, response: Response):
    try: 
        betaSeriesData = {
            "client_id": API_KEY,
            "client_secret": SECRET_KEY,
            "redirect_uri": REDIRECT_URI,
            "code": code
        }
        token_response = requests.post("https://api.betaseries.com/oauth/access_token", data=betaSeriesData)
        token_response.raise_for_status()

        token_data = token_response.json()
        url = "http://localhost:3000/success"

        redirect_response = RedirectResponse(url)

        redirect_response.set_cookie(
            key="access_token", 
            value=token_data.get("access_token"),
            secure=False,
            httponly=True,
            samesite="None",
            max_age=3600
            )
        return redirect_response
    
    except requests.exceptions.HTTPError as e :
        raise HTTPException(status_code=token_response.status_code, detail=f"Erreur lors de l'appel a betaSeries: {token_response.json()}")
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Erreur server: {e}")
    
@router.get("/me")
def me(access_token: str = Cookie(default=None)):
    if not access_token:
        raise HTTPException(status_code=401, detail="Unhautorized to access")
    
    user = requests.get(
        "https://api.betaseries.com/members/infos",
        headers={ "X-BetaSeries-Key": f"{API_KEY}", "Authorization": f"Bearer {access_token}"}
        )
    
    print(user.json())