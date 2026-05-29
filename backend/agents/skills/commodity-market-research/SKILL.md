---
name: commodity-market-research
description: Researches commodity markets to gather historical trends, forecasts, statistics, and market insights. Produces structured JSON output optimized for data visualization (charts and graphs). Use when the user asks to research commodity markets, analyze market trends, generate forecasts, or needs data for visualization dashboards. The output follows the ResearchOutput schema with trends (2020-2026), forecasts (2026-2030), statistics, and sources.
---

# Commodity Market Research Skill

## Research Process

### Step 1: Plan Market Research Strategy

Before searching, create a research plan covering:

**Core Research Areas:**
1. **Market Overview** - Current state, size, key players (2024-2026)
2. **Historical Trends** - Year-by-year data (2020-2026) 
3. **Future Forecasts** - Projections (2026-2030)
4. **Market Segments** - Regional or categorical breakdown
5. **Key Statistics** - Important metrics with YoY changes

**Create research folder:**
```bash
mkdir research_[commodity]_market
```

**Write research plan:**
```bash
write_file research_[commodity]_market/research_plan.md
```

### Step 2: **DELEGATE TO SUB-AGENTS**

   **For Historical Trends (2020-2026):**
   - Task trends-analyst sub-agent
   - Request: 2-3 trend lines with 7 data points each
   - Ensure proper units and insights

   **For Future Forecasts (2026-2030):**
   - Task forecasts-analyst sub-agent
   - Request: 5 forecast points with confidence levels
   - Get CAGR and growth drivers

   **For Market Insights:**
   - Task insights-analyst sub-agent
   - Request: Overview, segments, statistics, sources

### Step 3: **SYNTHESIZE FINDINGS**
   - Compile all sub-agent outputs
   - Ensure data consistency (matching units)
   - Verify completeness (all required fields)
   - Return structured ResearchOutput

CRITICAL RULES:

ALWAYS use plan_research tool first
DELEGATE to all three sub-agents (don't skip any)
RUN sub-agents in PARALLEL when possible
VERIFY data completeness before returning
ENSURE consistent units across trends and forecasts

NEVER do research yourself - delegate to sub-agents
NEVER skip the planning step
NEVER return incomplete data
NEVER mix units (e.g., $B and $M in same dataset)


**Data Requirements:**

**Historical Trends (2020-2026):**
- Minimum 2 trend lines
- Each trend: exactly 7 data points (years 2020-2026)
- Include units ($B, million tons, %, etc.)
- Use actual numbers from research
- If gaps exist, interpolate using stated growth rates

**Forecasts (2026-2030):**
- Exactly 5 forecast points (years 2026-2030)
- Include confidence levels:
  - `"high"` = 2026-2027 (near-term)
  - `"medium"` = 2028-2029 (mid-term)
  - `"low"` = 2030 (long-term)
- Calculate CAGR from data
- Base on credible sources (McKinsey, Gartner, Bloomberg)

**Comparison Metrics:**
- 4-6 data points for bar chart comparison
- Can be regional breakdown, market segments, or category comparison
- Include color codes for visualization

**Key Statistics:**
- 3-5 important metrics
- Include value, change percentage, and trend direction

