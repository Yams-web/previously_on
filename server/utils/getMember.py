import requests

from fastapi import HTTPException
import os
from dotenv import load_dotenv

load_dotenv()

API_KEY = os.getenv("API_KEY")

def get_current_member(access_token: str):
    if not access_token:
        raise HTTPException(status_code=401, detail="Access denied")
    
    user = requests.get(
        "https://api.betaseries.com/members/infos",
        headers={ "X-BetaSeries-Key": f"{API_KEY}", "Authorization": f"Bearer {access_token}"}
        )
    
    return user.json()["member"]
