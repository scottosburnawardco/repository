import { useState } from 'react';

function fmt(v) {
  if (!v) return null;
  if (v >= 1_000_000) return `$${(v / 1_000_000).toFixed(1)}M`;
  if (v >= 1_000)     return `$${(v / 1_000).toFixed(0)}K`;
  return `$${v}`;
}

const SOURCE_CLASS = {
  'Website':      'website',
  'Referral':     'referral',
  'LinkedIn':     'linkedin',
  'Cold Outreach':'cold-outreach',
};

export default function LeadCard({ lead, onEdit }) {
  const [dragging, setDragging] = useState(false);
  const value = fmt(lead.value);

  return (
    <div
      className={`lead-card${dragging ? ' dragging' : ''}`}
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData('leadId', String(lead.id));
        setDragging(true);
      }}
      onDragEnd={() => setDragging(false)}
      onClick={() => onEdit(lead)}
    >
      <div className="lead-name">{lead.name}</div>
      {lead.company && <div className="lead-company">{lead.company}</div>}
      <div className="lead-card-footer">
        <span className="lead-value">{value ?? '—'}</span>
        {lead.source && (
          <span className={`source-badge ${SOURCE_CLASS[lead.source] || 'other'}`}>
            {lead.source}
          </span>
        )}
      </div>
    </div>
  );
}
