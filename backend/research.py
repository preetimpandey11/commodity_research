"""
Main research module using Deep Agents middleware architecture
"""
from schemas.schema import ResearchOutput
from agents.research_agent import get_research_agent   
from langchain_core.messages import HumanMessage


async def run_deep_research(topic: str) -> ResearchOutput:
    """Run deep research using research agent"""

    print(f"DEEP RESEARCH: {topic}")
    try:
        research_agent = get_research_agent()
        research_prompt = f"Analyze and conduct comprehensive market research on the following topic: {topic}"
        question = HumanMessage(content=research_prompt)

        response = research_agent.invoke(
            {"messages": [question]}
        )

        if isinstance(response, dict) and 'structured_response' in response:
            structured_output = response['structured_response']
            if isinstance(structured_output, ResearchOutput):
                return structured_output

            if isinstance(structured_output, dict):
                return ResearchOutput(**structured_output)

            raise ValueError(f"Unexpected structured_output type: {type(structured_output)}")

        raise ValueError(f"Could not find 'structured_response' in response. Keys: {list(response.keys()) if isinstance(response, dict) else 'N/A'}")
    except Exception as e:
        raise e
