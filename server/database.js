const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, 'leads.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS leads (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    name        TEXT    NOT NULL,
    company     TEXT    DEFAULT '',
    email       TEXT    DEFAULT '',
    phone       TEXT    DEFAULT '',
    source      TEXT    DEFAULT 'Website',
    stage       TEXT    DEFAULT 'Lead',
    value       REAL    DEFAULT 0,
    notes       TEXT    DEFAULT '',
    created_at  DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at  DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// Seed demo data on first run
const { count } = db.prepare('SELECT COUNT(*) AS count FROM leads').get();
if (count === 0) {
  const insert = db.prepare(`
    INSERT INTO leads (name, company, email, source, stage, value, notes)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);
  const seed = [
    ['Alice Johnson',  'Acme Corp',    'alice@acme.com',       'Website',      'Lead',        12000, 'Found us via blog post'],
    ['Bob Smith',      'TechStart',    'bob@techstart.io',     'LinkedIn',     'Lead',         8500, 'Connected at conference'],
    ['Carol White',    'DataFlow',     'carol@dataflow.com',   'Referral',     'MQL',         25000, 'Downloaded whitepaper'],
    ['David Lee',      'CloudCo',      'david@cloudco.net',    'Cold Outreach','MQL',         15000, 'Responded to email campaign'],
    ['Eva Chen',       'Nexus AI',     'eva@nexusai.com',      'Website',      'SQL',         45000, 'Had discovery call'],
    ['Frank Torres',   'BuildRight',   'frank@buildright.com', 'Referral',     'SQL',         32000, 'Technical fit confirmed'],
    ['Grace Kim',      'OptiSales',    'grace@optisales.com',  'LinkedIn',     'Opportunity', 78000, 'Proposal sent'],
    ['Henry Park',     'FastGrowth',   'henry@fastgrowth.io',  'Website',      'Opportunity', 55000, 'Negotiating terms'],
    ['Isabel Novak',   'Streamline',   'isabel@streamline.co', 'Cold Outreach','Closed',      90000, 'Contract signed!'],
    ['James Wright',   'PeakPerf',     'james@peakperf.com',   'Referral',     'Closed',      67000, 'Potential upsell'],
  ];
  for (const row of seed) insert.run(...row);
}

module.exports = {
  getAllLeads() {
    return db.prepare('SELECT * FROM leads ORDER BY created_at DESC').all();
  },

  getLeadById(id) {
    return db.prepare('SELECT * FROM leads WHERE id = ?').get(id);
  },

  createLead(data) {
    const result = db.prepare(`
      INSERT INTO leads (name, company, email, phone, source, stage, value, notes)
      VALUES (@name, @company, @email, @phone, @source, @stage, @value, @notes)
    `).run(data);
    return this.getLeadById(result.lastInsertRowid);
  },

  updateLead(id, data) {
    db.prepare(`
      UPDATE leads SET
        name       = @name,
        company    = @company,
        email      = @email,
        phone      = @phone,
        source     = @source,
        stage      = @stage,
        value      = @value,
        notes      = @notes,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = @id
    `).run({ ...data, id });
    return this.getLeadById(id);
  },

  deleteLead(id) {
    db.prepare('DELETE FROM leads WHERE id = ?').run(id);
  },

  getMetrics() {
    const stages = ['Lead', 'MQL', 'SQL', 'Opportunity', 'Closed'];
    const metrics = {};
    for (const stage of stages) {
      const row = db.prepare(
        'SELECT COUNT(*) AS count, COALESCE(SUM(value), 0) AS total FROM leads WHERE stage = ?'
      ).get(stage);
      metrics[stage] = { count: row.count, total: row.total };
    }
    return metrics;
  },
};
