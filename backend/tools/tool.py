from langchain.tools import tool
from typing import Dict, Any
from tavily import TavilyClient
import os
from dotenv import load_dotenv
  
load_dotenv()

tavily_client = TavilyClient(api_key=os.getenv("TAVILY_API_KEY"))

@tool
def web_search(query: str) -> Dict[str, Any]:

    """
        Search the web using Tavily's advanced search.
        Use this to find market data, trends, forecasts, and statistics.

        Args:
            query: The search query string

        Returns:
            Search results with relevant information
        """

    try:
            response = tavily_client.search(
                query=query,
                max_results=10,
                search_depth="advanced",
                include_answer=True
            )

            results = []
            if response.get("answer"):
                results.append(f"Summary: {response['answer']}")

            for result in response.get("results", []):
                results.append(f"\nTitle: {result.get('title', 'N/A')}")
                results.append(f"Content: {result.get('content', 'N/A')}")
                results.append(f"URL: {result.get('url', 'N/A')}")

            return "\n".join(results) if results else "No results found"

    except Exception as e:
            return f"Search error: {str(e)}"