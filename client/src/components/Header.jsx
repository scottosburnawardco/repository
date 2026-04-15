export default function Header({ onAddLead }) {
  return (
    <header className="header">
      <div className="header-brand">
        <h1>Lead Funnel Tracker</h1>
        <p>Track and manage your B2B sales pipeline</p>
      </div>
      <button className="btn-add" onClick={onAddLead}>
        + Add Lead
      </button>
    </header>
  );
}
