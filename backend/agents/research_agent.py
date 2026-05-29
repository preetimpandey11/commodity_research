"""
Main research agent using Deep Agents middleware architecture
Delegates to specialized sub-agents for trends, forecasts, and insights
"""
from deepagents import create_deep_agent
from langchain_anthropic import ChatAnthropic
from tools.tool import web_search
from schemas.schema import ResearchOutput
from .subagents import TRENDS_ANALYST, FORECASTS_ANALYST, INSIGHTS_ANALYST


MAIN_AGENT_INSTRUCTIONS ="""You are a commodity market research agent.

YOUR ROLE:
Coordinate specialized sub-agents to produce comprehensive market research reports.
"""


def get_research_agent():
    """
    Create the main research agent with sub-agents

    Returns:
        Configured deep agent with middleware and sub-agents
    """

    model = ChatAnthropic(
        model="claude-sonnet-4-20250514",
        temperature=0.7
    )

    agent = create_deep_agent(
        model=model,
        tools=[web_search],
        skills=["./skills"],
        system_prompt=MAIN_AGENT_INSTRUCTIONS,
        subagents=[
            TRENDS_ANALYST,
            FORECASTS_ANALYST,
            INSIGHTS_ANALYST
        ],
        response_format=ResearchOutput,
        name="commodity_research_agent",
        debug=True
    )

    return agent

