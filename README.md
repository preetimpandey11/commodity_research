# Deep Research - Commodity Market Analysis

AI-powered commodity market research using **LangChain Deep Agents** with specialized sub-agents for trends, forecasts, and insights.

## 🚀 Quick Start

### Prerequisites

- Python 3.13+
- Node.js 16+
- [Anthropic API Key](https://console.anthropic.com/)
- [Tavily API Key](https://tavily.com/)

### Installation

#### 1. Backend Setup

```bash
cd backend

# Install Python dependencies
uv sync

# Create .env file
cat > .env << 'EOF'
ANTHROPIC_API_KEY=your_anthropic_key_here
TAVILY_API_KEY=your_tavily_key_here
EOF

# Edit .env and add your actual API keys
nano .env
```

#### 2. Frontend Setup

```bash
cd frontend

# Install Node dependencies
npm install
```

### Running the Application

#### Start Backend (Terminal 1)

```bash
cd backend
uv run uvicorn main:app --reload --port 8000
```

Backend will be available at: `http://localhost:8000`

#### Start Frontend (Terminal 2)

```bash
cd frontend
npm start
```

Frontend will open automatically at: `http://localhost:3000`

## 📊 Available Commodities

- 🥇 Gold
- 🔶 Copper
- ⚪ Silver
- 🛢️ Crude Oil
- 🔥 Natural Gas
- ☕ Coffee
- 🍬 Sugar

## 🎯 Features

- Historical trends analysis (2020-2026)
- Future forecasts (2026-2030)
- Market insights and statistics
- Interactive charts and visualizations
- AI-powered deep research with sub-agents
