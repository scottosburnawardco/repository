import { useState } from 'react';
import LeadCard from './LeadCard.jsx';

function fmt(v) {
  if (!v) return null;
  if (v >= 1_000_000) return `$${(v / 1_000_000).toFixed(1)}M`;
  if (v >= 1_000)     return `$${(v / 1_000).toFixed(0)}K`;
  return `$${v}`;
}

export default function StageColumn({ stage, color, leads, onEditLead, onMoveLead }) {
  const [dragOver, setDragOver] = useState(false);
  const totalValue = leads.reduce((s, l) => s + (l.value || 0), 0);

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) setDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const leadId = parseInt(e.dataTransfer.getData('leadId'), 10);
    if (leadId) onMoveLead(leadId, stage);
  };

  return (
    <div
      className={`stage-column${dragOver ? ' drag-over' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className="column-header" style={{ background: color }}>
        <div className="column-header-top">
          <span className="column-stage-name">{stage}</span>
          <span className="column-count">{leads.length}</span>
        </div>
        {totalValue > 0 && <div className="column-value">{fmt(totalValue)}</div>}
      </div>
      <div className="column-body">
        {leads.length === 0
          ? <div className="empty-column">Drop leads here</div>
          : leads.map(lead => (
              <LeadCard key={lead.id} lead={lead} onEdit={onEditLead} />
            ))
        }
      </div>
    </div>
  );
}
