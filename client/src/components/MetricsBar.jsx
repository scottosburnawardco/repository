const STAGES = ['Lead', 'MQL', 'SQL', 'Opportunity', 'Closed'];

function fmt(v) {
  if (!v) return '$0';
  if (v >= 1_000_000) return `$${(v / 1_000_000).toFixed(1)}M`;
  if (v >= 1_000)     return `$${(v / 1_000).toFixed(0)}K`;
  return `$${v}`;
}

function rate(a, b) {
  if (!a) return '—';
  return `${Math.round((b / a) * 100)}%`;
}

export default function MetricsBar({ metrics }) {
  const totalLeads   = STAGES.reduce((s, st) => s + (metrics[st]?.count || 0), 0);
  const pipeline     = ['Lead', 'MQL', 'SQL', 'Opportunity'].reduce((s, st) => s + (metrics[st]?.total || 0), 0);
  const closedValue  = metrics['Closed']?.total || 0;
  const winRate      = totalLeads > 0
    ? Math.round(((metrics['Closed']?.count || 0) / totalLeads) * 100)
    : 0;

  const conversions = [
    { label: 'Lead→MQL', value: rate(metrics['Lead']?.count, metrics['MQL']?.count) },
    { label: 'MQL→SQL',  value: rate(metrics['MQL']?.count,  metrics['SQL']?.count) },
    { label: 'SQL→Opp',  value: rate(metrics['SQL']?.count,  metrics['Opportunity']?.count) },
    { label: 'Opp→Won',  value: rate(metrics['Opportunity']?.count, metrics['Closed']?.count) },
  ];

  return (
    <div className="metrics-bar">
      <div className="metric-card">
        <span className="metric-value">{totalLeads}</span>
        <span className="metric-label">Total Leads</span>
      </div>
      <div className="metrics-divider" />
      <div className="metric-card">
        <span className="metric-value">{fmt(pipeline)}</span>
        <span className="metric-label">Active Pipeline</span>
      </div>
      <div className="metrics-divider" />
      <div className="metric-card">
        <span className="metric-value" style={{ color: '#10B981' }}>{fmt(closedValue)}</span>
        <span className="metric-label">Closed Won</span>
      </div>
      <div className="metrics-divider" />
      <div className="metric-card">
        <span className="metric-value">{winRate}%</span>
        <span className="metric-label">Win Rate</span>
      </div>

      <div className="conversion-section">
        <span className="conversion-label">Conversions:</span>
        {conversions.map((c, i) => (
          <div key={c.label} className="conversion-step">
            {i > 0 && <span className="conversion-arrow">›</span>}
            <div>
              <div className="conversion-rate">{c.value}</div>
              <div className="conversion-name">{c.label}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
