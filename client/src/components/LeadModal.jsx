import { useState, useEffect } from 'react';

const STAGES  = ['Lead', 'MQL', 'SQL', 'Opportunity', 'Closed'];
const SOURCES = ['Website', 'Referral', 'LinkedIn', 'Cold Outreach', 'Other'];

const EMPTY = { name: '', company: '', email: '', phone: '', source: 'Website', stage: 'Lead', value: '', notes: '' };

export default function LeadModal({ lead, onSave, onDelete, onClose }) {
  const [form, setForm] = useState(EMPTY);
  const [confirmDel, setConfirmDel] = useState(false);

  useEffect(() => {
    if (lead) {
      setForm({
        name:    lead.name    || '',
        company: lead.company || '',
        email:   lead.email   || '',
        phone:   lead.phone   || '',
        source:  lead.source  || 'Website',
        stage:   lead.stage   || 'Lead',
        value:   lead.value   ? String(lead.value) : '',
        notes:   lead.notes   || '',
      });
    } else {
      setForm(EMPTY);
    }
    setConfirmDel(false);
  }, [lead]);

  const set = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    onSave({ ...form, value: form.value ? parseFloat(form.value) : 0 });
  };

  const handleDelete = () => {
    if (confirmDel) { onDelete(lead.id); }
    else { setConfirmDel(true); }
  };

  const overlayClick = (e) => { if (e.target === e.currentTarget) onClose(); };

  return (
    <div className="modal-overlay" onClick={overlayClick}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">{lead ? 'Edit Lead' : 'Add New Lead'}</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close">×</button>
        </div>

        <form onSubmit={submit}>
          <div className="modal-body">
            <div className="form-grid">

              <div className="form-group">
                <label className="form-label req">Name</label>
                <input className="form-input" name="name" value={form.name} onChange={set}
                  placeholder="Full name" required />
              </div>

              <div className="form-group">
                <label className="form-label">Company</label>
                <input className="form-input" name="company" value={form.company} onChange={set}
                  placeholder="Company name" />
              </div>

              <div className="form-group">
                <label className="form-label">Email</label>
                <input className="form-input" type="email" name="email" value={form.email} onChange={set}
                  placeholder="email@example.com" />
              </div>

              <div className="form-group">
                <label className="form-label">Phone</label>
                <input className="form-input" name="phone" value={form.phone} onChange={set}
                  placeholder="+1 (555) 000-0000" />
              </div>

              <div className="form-group">
                <label className="form-label">Stage</label>
                <select className="form-select" name="stage" value={form.stage} onChange={set}>
                  {STAGES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Source</label>
                <select className="form-select" name="source" value={form.source} onChange={set}>
                  {SOURCES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Deal Value ($)</label>
                <input className="form-input" type="number" name="value" value={form.value} onChange={set}
                  placeholder="0" min="0" step="any" />
              </div>

              <div className="form-group full">
                <label className="form-label">Notes</label>
                <textarea className="form-textarea" name="notes" value={form.notes} onChange={set}
                  placeholder="Additional notes…" />
              </div>

            </div>
          </div>

          <div className="modal-footer">
            <div>
              {lead && (
                <button type="button" className="btn btn-danger" onClick={handleDelete}>
                  {confirmDel ? 'Confirm delete?' : 'Delete'}
                </button>
              )}
            </div>
            <div className="modal-footer-actions">
              <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
              <button type="submit" className="btn btn-primary" disabled={!form.name.trim()}>
                {lead ? 'Save Changes' : 'Add Lead'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
