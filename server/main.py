from typing import Union

from fastapi import FastAPI

app = FastAPI()


@app.get("/")
def get_data() :
    return {"Hellow world"}

get_data(); 