from pydantic import BaseModel, Field
from typing import List,Literal

class DataPoint(BaseModel):
    year: int = Field(description="Year (e.g., 2020, 2021)")
    value: float = Field(description="Numerical value for that year")


class TrendLine(BaseModel):
    label: str = Field(description="Name of this trend (e.g., 'Market Value', 'Production Volume')")
    values: List[DataPoint] = Field(description="Array of 7 data points for years 2020-2026")
    color: str = Field(description="Hex color code (e.g., '#3b82f6')")
    unit: str = Field(description="Unit of measurement (e.g., '$B', 'million tons', '%')")


class TrendsData(BaseModel):
    chart_type: Literal["line"] = "line"
    title: str = Field(description="Chart title")
    description: str = Field(description="Brief description of what trends show")
    data: List[TrendLine] = Field(description="2-3 trend lines with historical data")
    insights: List[str] = Field(description="2-3 key insights derived from the trends")


class ForecastPoint(BaseModel):
    year: int = Field(description="Forecast year (2026-2030)")
    projected_value: float = Field(description="Projected numerical value")
    confidence: Literal["high", "medium", "low"] = Field(description="Confidence level for this projection")
    label: str = Field(description="Year as string for chart label")


class ForecastsData(BaseModel):
    chart_type: Literal["bar"] = "bar"
    title: str = Field(description="Chart title")
    description: str = Field(description="Description of forecasts")
    data: List[ForecastPoint] = Field(description="5 forecast data points for years 2026-2030")
    unit: str = Field(description="Unit of measurement")
    cagr: str = Field(description="Compound Annual Growth Rate (e.g., '18.5%')")
    insights: List[str] = Field(description="2-3 insights about future projections")


class ComparisonMetric(BaseModel):
    label: str = Field(description="Metric or segment name")
    value: float = Field(description="Numerical value")
    color: str = Field(description="Hex color code")


class ComparisonData(BaseModel):
    chart_type: Literal["bar"] = "bar"
    title: str = Field(description="Chart title")
    description: str = Field(description="Description of comparison")
    data: List[ComparisonMetric] = Field(description="4-6 metrics for comparison")
    unit: str = Field(description="Unit of measurement")


class Statistic(BaseModel):
    label: str = Field(description="Statistic name")
    value: str = Field(description="Value with unit")
    change: str = Field(description="Year-over-year change (e.g., '+15%')")
    trend: Literal["up", "down"] = Field(description="Direction of trend")


class Overview(BaseModel):
    summary: str = Field(description="2-3 sentence overview of the market")
    current_market_value: str = Field(description="Current market size with unit (e.g., '$150B')")
    growth_rate: str = Field(description="Current growth rate (e.g., '15.3%')")
    last_updated: str = Field(default="2026", description="Last update year")


class ResearchOutput(BaseModel):
    topic: str = Field(description="Research topic")
    overview: Overview = Field(description="Market overview and current state")
    trends: TrendsData = Field(description="Historical trends data for line chart")
    forecasts: ForecastsData = Field(description="Future forecasts for bar chart")
    comparison_metrics: ComparisonData = Field(description="Comparison metrics for bar chart")
    key_statistics: List[Statistic] = Field(description="3-5 key statistics with trends")
    sources: List[str] = Field(description="List of credible sources used")