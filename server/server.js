const express = require('express');
const cors = require('cors');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// ── Leads ──────────────────────────────────────────────────────────────────
app.get('/api/leads', (req, res) => {
  try {
    let leads = db.getAllLeads();
    if (req.query.stage) leads = leads.filter(l => l.stage === req.query.stage);
    res.json(leads);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/leads', (req, res) => {
  try {
    const { name } = req.body;
    if (!name || !name.trim()) return res.status(400).json({ error: 'Name is required' });
    const lead = db.createLead({
      name:    req.body.name.trim(),
      company: req.body.company  || '',
      email:   req.body.email    || '',
      phone:   req.body.phone    || '',
      source:  req.body.source   || 'Website',
      stage:   req.body.stage    || 'Lead',
      value:   req.body.value    || 0,
      notes:   req.body.notes    || '',
    });
    res.status(201).json(lead);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put('/api/leads/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (!req.body.name?.trim()) return res.status(400).json({ error: 'Name is required' });
    const lead = db.updateLead(id, {
      name:    req.body.name.trim(),
      company: req.body.company  || '',
      email:   req.body.email    || '',
      phone:   req.body.phone    || '',
      source:  req.body.source   || 'Website',
      stage:   req.body.stage    || 'Lead',
      value:   req.body.value    || 0,
      notes:   req.body.notes    || '',
    });
    if (!lead) return res.status(404).json({ error: 'Lead not found' });
    res.json(lead);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/api/leads/:id', (req, res) => {
  try {
    db.deleteLead(parseInt(req.params.id, 10));
    res.status(204).end();
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ── Metrics ────────────────────────────────────────────────────────────────
app.get('/api/metrics', (req, res) => {
  try {
    res.json(db.getMetrics());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Lead Funnel Server → http://localhost:${PORT}`);
});
