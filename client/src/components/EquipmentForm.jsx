import "./EquipmentForm.css";

function Field({ label, htmlFor, children }) {
  return (
    <label className="field" htmlFor={htmlFor}>
      <span className="field-label">{label}</span>
      {children}
    </label>
  );
}

export default function EquipmentForm({
  formData,
  onChange,
  onSubmit,
  onCancel,
  editing,
  submitting,
  errors,
  typeOptions,
  statusOptions,
}) {
  const handleChange = (event) => {
    const { name, value } = event.target;
    onChange({ ...formData, [name]: value });
  };

  return (
    <form className="panel form-panel" onSubmit={onSubmit}>
      <div className="panel-header">
        <div>
          <p className="eyebrow">{editing ? "Edit Equipment" : "Add Equipment"}</p>
          <h2 className="panel-title">
            {editing ? "Update details" : "Add new equipment"}
          </h2>
        </div>
        {editing ? (
          <button type="button" className="ghost" onClick={onCancel}>
            Cancel edit
          </button>
        ) : null}
      </div>

      {errors?.length ? (
        <div className="alert error">
          <strong>Check the form:</strong>
          <ul>
            {errors.map((err) => (
              <li key={err}>{err}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="grid">
        <Field label="Name" htmlFor="name">
          <input
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter equipment name"
            required
          />
        </Field>

        <Field label="Type" htmlFor="type">
          <select id="type" name="type" value={formData.type} onChange={handleChange}>
            {typeOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Status" htmlFor="status">
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            {statusOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Last Cleaned Date" htmlFor="lastCleanedDate">
          <input
            id="lastCleanedDate"
            name="lastCleanedDate"
            type="date"
            value={formData.lastCleanedDate}
            onChange={handleChange}
            required
          />
        </Field>
      </div>

      <div className="form-actions">
        <button type="submit" className="primary" disabled={submitting}>
          {submitting ? "Saving..." : editing ? "Update Equipment" : "Add Equipment"}
        </button>
        {!editing ? null : (
          <button type="button" onClick={onCancel} className="ghost">
            Reset
          </button>
        )}
      </div>
    </form>
  );
}
