from fastapi import FastAPI
from backend.main import app

# Vercel needs the app object to be exported
# We must place this in the api/ folder for Vercel Serverless Functions to pick it up.
