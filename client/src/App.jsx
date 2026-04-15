import { useState, useEffect } from 'react';
import Header from './components/Header.jsx';
import MetricsBar from './components/MetricsBar.jsx';
import FunnelBoard from './components/FunnelBoard.jsx';
import LeadModal from './components/LeadModal.jsx';

export default function App() {
  const [leads, setLeads] = useState([]);
  const [metrics, setMetrics] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [editingLead, setEditingLead] = useState(null);

  const fetchLeads = async () => {
    const res = await fetch('/api/leads');
    setLeads(await res.json());
  };

  const fetchMetrics = async () => {
    const res = await fetch('/api/metrics');
    setMetrics(await res.json());
  };

  const refresh = async () => {
    await Promise.all([fetchLeads(), fetchMetrics()]);
  };

  useEffect(() => { refresh(); }, []);

  const openAdd = () => {
    setEditingLead(null);
    setShowModal(true);
  };

  const openEdit = (lead) => {
    setEditingLead(lead);
    setShowModal(true);
  };

  const handleSave = async (formData) => {
    const url = editingLead ? `/api/leads/${editingLead.id}` : '/api/leads';
    const method = editingLead ? 'PUT' : 'POST';
    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });
    setShowModal(false);
    refresh();
  };

  const handleDelete = async (id) => {
    await fetch(`/api/leads/${id}`, { method: 'DELETE' });
    setShowModal(false);
    refresh();
  };

  const handleMove = async (leadId, newStage) => {
    const lead = leads.find(l => l.id === leadId);
    if (!lead || lead.stage === newStage) return;
    await fetch(`/api/leads/${leadId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...lead, stage: newStage }),
    });
    refresh();
  };

  return (
    <div className="app">
      <Header onAddLead={openAdd} />
      <main>
        <MetricsBar metrics={metrics} />
        <FunnelBoard leads={leads} onEditLead={openEdit} onMoveLead={handleMove} />
      </main>
      {showModal && (
        <LeadModal
          lead={editingLead}
          onSave={handleSave}
          onDelete={handleDelete}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}
