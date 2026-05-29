from fastapi import FastAPI
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv

from research import run_deep_research

load_dotenv()


app = FastAPI(
    title="Deep Research API",
    description="AI-powered research agent that generates forecasts and trends data",
    version="1.0.0"
)

# Enable CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ResearchRequest(BaseModel):
    topic: str


@app.get("/")
async def root():
    return {
        "message": "Deep Research API",
        "version": "1.0.0",
        "endpoints": {
            "research": "/api/research"
        }
    }


@app.post("/api/research")
async def research_topic(request: ResearchRequest):
    """
    Perform deep research on a topic and return chart-ready data

    Returns:
    - overview: Summary and key metrics
    - trends: Historical trend data for line charts
    - forecasts: Future projections for bar/line charts
    - comparison_metrics: Comparative metrics for bar charts
    - key_statistics: Important statistics with trends
    - sources: Research sources
    """

    try:
        result = await run_deep_research(request.topic)

        return JSONResponse(
                status_code=200,
                content={
                    "status": "success",
                    "data": result.model_dump() if hasattr(result, 'model_dump') else result
                }
            )

    except Exception as e:
        return JSONResponse(
            status_code=500,
            content={
                "status": "error",
                "message": str(e),
                "topic": request.topic
            }
        )