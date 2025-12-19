import "./EquipmentTable.css";

const statusTone = {
  Active: "green",
  Inactive: "gray",
  "Under Maintenance": "orange",
};

function StatusPill({ status }) {
  const tone = statusTone[status] || "gray";
  return <span className={`pill ${tone}`}>{status}</span>;
}

function TypeBadge({ type }) {
  return <span className="pill soft">{type}</span>;
}

function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "-";
  return date.toLocaleDateString();
}

export default function EquipmentTable({ items, onEdit, onDelete, loading }) {
  return (
    <div className="panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Equipment</p>
          <h2 className="panel-title">Current inventory</h2>
        </div>
        <span className="muted">{items.length} item(s)</span>
      </div>

      {loading ? (
        <div className="muted">Loading equipment...</div>
      ) : !items.length ? (
        <div className="muted">No equipment yet. Add your first entry to get started.</div>
      ) : (
        <div className="table-wrapper">
          <table className="equipment-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Type</th>
                <th>Status</th>
                <th>Last Cleaned</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td className="name-cell">{item.name}</td>
                  <td>
                    <TypeBadge type={item.type} />
                  </td>
                  <td>
                    <StatusPill status={item.status} />
                  </td>
                  <td>{formatDate(item.lastCleanedDate)}</td>
                  <td>
                    <div className="row-actions">
                      <button type="button" className="ghost" onClick={() => onEdit(item)}>
                        Edit
                      </button>
                      <button
                        type="button"
                        className="danger"
                        onClick={() => onDelete(item.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
