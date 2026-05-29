import React from 'react';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer, Cell
} from 'recharts';
import './ResearchDashboard.css';

function ResearchDashboard({ data, onBack }) {
  const processTrendsData = (trendsData) => {
    if (!trendsData || !trendsData.data || trendsData.data.length === 0) {
      return [];
    }

    const years = trendsData.data[0].values.map(v => v.year);
    return years.map(year => {
      const dataPoint = { year };
      trendsData.data.forEach(trend => {
        const value = trend.values.find(v => v.year === year)?.value;
        dataPoint[trend.label] = value;
      });
      return dataPoint;
    });
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <button onClick={onBack} className="back-btn">
          ← Back to Commodities
        </button>
        <div className="commodity-title">
          <span className="commodity-icon-large">{data.commodity?.icon}</span>
          <h1>{data.topic}</h1>
        </div>
      </div>

      {/* Overview Section */}
      <section className="overview-section">
        <div className="overview-card">
          <p className="overview-summary">{data.overview?.summary}</p>
          <div className="overview-metrics">
            <div className="metric-card primary">
              <div className="metric-label">Market Value</div>
              <div className="metric-value">{data.overview?.current_market_value || 'N/A'}</div>
            </div>
            <div className="metric-card success">
              <div className="metric-label">Growth Rate</div>
              <div className="metric-value">{data.overview?.growth_rate || 'N/A'}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Statistics */}
      {data.key_statistics && data.key_statistics.length > 0 && (
        <section className="statistics-section">
          <h2 className="section-title">📊 Key Statistics</h2>
          <div className="stats-grid">
            {data.key_statistics.map((stat, idx) => (
              <div key={idx} className="stat-card">
                <div className="stat-label">{stat.label}</div>
                <div className="stat-value">{stat.value}</div>
                <div className={`stat-change ${stat.trend}`}>
                  {stat.trend === 'up' ? '↑' : '↓'} {stat.change}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Trends Chart */}
      {data.trends && data.trends.data && data.trends.data.length > 0 && (
        <section className="chart-section">
          <h2 className="section-title">📈 {data.trends.title}</h2>
          <p className="section-description">{data.trends.description}</p>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={processTrendsData(data.trends)}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis
                  dataKey="year"
                  stroke="#6b7280"
                  style={{ fontSize: '14px' }}
                />
                <YAxis
                  stroke="#6b7280"
                  style={{ fontSize: '14px' }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                  }}
                />
                <Legend
                  wrapperStyle={{ paddingTop: '20px' }}
                />
                {data.trends.data.map((trend, idx) => (
                  <Line
                    key={idx}
                    type="monotone"
                    dataKey={trend.label}
                    stroke={trend.color}
                    strokeWidth={3}
                    dot={{ r: 5, fill: trend.color }}
                    activeDot={{ r: 8 }}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
          {data.trends.insights && data.trends.insights.length > 0 && (
            <div className="insights-box">
              <strong>💡 Key Insights:</strong>
              <ul>
                {data.trends.insights.map((insight, idx) => (
                  <li key={idx}>{insight}</li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {/* Forecasts Chart */}
      {data.forecasts && data.forecasts.data && data.forecasts.data.length > 0 && (
        <section className="chart-section">
          <h2 className="section-title">🔮 {data.forecasts.title}</h2>
          <p className="section-description">
            {data.forecasts.description} | <strong>CAGR: {data.forecasts.cagr}</strong>
          </p>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={data.forecasts.data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis
                  dataKey="label"
                  stroke="#6b7280"
                  style={{ fontSize: '14px' }}
                />
                <YAxis
                  stroke="#6b7280"
                  style={{ fontSize: '14px' }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                  }}
                />
                <Legend />
                <Bar
                  dataKey="projected_value"
                  name={`Projected Value (${data.forecasts.unit})`}
                  radius={[8, 8, 0, 0]}
                >
                  {data.forecasts.data.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={
                        entry.confidence === 'high' ? '#3b82f6' :
                        entry.confidence === 'medium' ? '#f59e0b' : '#ef4444'
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="legend-container">
            <div className="legend-item">
              <div className="legend-color" style={{ background: '#3b82f6' }}></div>
              <span>High Confidence</span>
            </div>
            <div className="legend-item">
              <div className="legend-color" style={{ background: '#f59e0b' }}></div>
              <span>Medium Confidence</span>
            </div>
            <div className="legend-item">
              <div className="legend-color" style={{ background: '#ef4444' }}></div>
              <span>Low Confidence</span>
            </div>
          </div>
          {data.forecasts.insights && data.forecasts.insights.length > 0 && (
            <div className="insights-box">
              <strong>💡 Key Insights:</strong>
              <ul>
                {data.forecasts.insights.map((insight, idx) => (
                  <li key={idx}>{insight}</li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {/* Comparison Metrics */}
      {data.comparison_metrics && data.comparison_metrics.data && data.comparison_metrics.data.length > 0 && (
        <section className="chart-section">
          <h2 className="section-title">📊 {data.comparison_metrics.title}</h2>
          <p className="section-description">{data.comparison_metrics.description}</p>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={data.comparison_metrics.data} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis type="number" stroke="#6b7280" style={{ fontSize: '14px' }} />
                <YAxis
                  type="category"
                  dataKey="label"
                  width={150}
                  stroke="#6b7280"
                  style={{ fontSize: '14px' }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                  }}
                />
                <Bar
                  dataKey="value"
                  name={`Value (${data.comparison_metrics.unit})`}
                  radius={[0, 8, 8, 0]}
                >
                  {data.comparison_metrics.data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      )}

      {/* Sources */}
      {data.sources && data.sources.length > 0 && (
        <section className="sources-section">
          <h3>📚 Sources & References</h3>
          <ul>
            {data.sources.map((source, idx) => (
              <li key={idx}>{source}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

export default ResearchDashboard;
