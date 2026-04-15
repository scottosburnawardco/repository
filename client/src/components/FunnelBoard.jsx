import StageColumn from './StageColumn.jsx';

const STAGES = [
  { id: 'Lead',        color: '#3B82F6' },
  { id: 'MQL',         color: '#8B5CF6' },
  { id: 'SQL',         color: '#F59E0B' },
  { id: 'Opportunity', color: '#10B981' },
  { id: 'Closed',      color: '#06B6D4' },
];

export default function FunnelBoard({ leads, onEditLead, onMoveLead }) {
  return (
    <div className="funnel-board">
      {STAGES.map(stage => (
        <StageColumn
          key={stage.id}
          stage={stage.id}
          color={stage.color}
          leads={leads.filter(l => l.stage === stage.id)}
          onEditLead={onEditLead}
          onMoveLead={onMoveLead}
        />
      ))}
    </div>
  );
}
