import { useEffect, useState } from "react";
import EquipmentForm from "./components/EquipmentForm";
import EquipmentTable from "./components/EquipmentTable";
import "./App.css";

const TYPE_OPTIONS = ["Machine", "Vessel", "Tank", "Mixer"];
const STATUS_OPTIONS = ["Active", "Inactive", "Under Maintenance"];
const EMPTY_FORM = {
  name: "",
  type: TYPE_OPTIONS[0],
  status: STATUS_OPTIONS[0],
  lastCleanedDate: "",
};
const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [formErrors, setFormErrors] = useState([]);
  const [banner, setBanner] = useState("");
  const [fetchError, setFetchError] = useState("");

  useEffect(() => {
    loadEquipment();
  }, []);

  const validateForm = () => {
    const errors = [];
    if (!formData.name.trim()) errors.push("Name is required.");
    if (!TYPE_OPTIONS.includes(formData.type)) errors.push("Type is required.");
    if (!STATUS_OPTIONS.includes(formData.status)) errors.push("Status is required.");
    if (!formData.lastCleanedDate) errors.push("Last Cleaned Date is required.");
    return errors;
  };

  const loadEquipment = async () => {
    setLoading(true);
    setFetchError("");
    try {
      const response = await fetch(`${API_BASE}/api/equipment`);
      if (!response.ok) {
        throw new Error("Unable to load equipment.");
      }
      const data = await response.json();
      setItems(data);
    } catch (error) {
      setFetchError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validation = validateForm();
    if (validation.length) {
      setFormErrors(validation);
      return;
    }

    setSubmitting(true);
    setFormErrors([]);
    setBanner("");

    const payload = {
      ...formData,
      name: formData.name.trim(),
    };
    const method = editingId ? "PUT" : "POST";
    const endpoint = editingId ? `/api/equipment/${editingId}` : "/api/equipment";

    try {
      const response = await fetch(`${API_BASE}${endpoint}`, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const body = await response.json().catch(() => ({}));
      if (!response.ok) {
        const message = body?.errors?.join(" ") || body?.error || "Unable to save equipment.";
        throw new Error(message);
      }

      const saved = body;
      setItems((prev) =>
        editingId ? prev.map((item) => (item.id === editingId ? saved : item)) : [...prev, saved]
      );
      setBanner(editingId ? "Equipment updated." : "Equipment added.");
      setEditingId(null);
      setFormData(EMPTY_FORM);
    } catch (error) {
      setFormErrors([error.message]);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (item) => {
    setFormData({
      name: item.name,
      type: item.type,
      status: item.status,
      lastCleanedDate: item.lastCleanedDate?.slice(0, 10) || "",
    });
    setEditingId(item.id);
    setFormErrors([]);
    setBanner("");
  };

  const handleDelete = async (id) => {
    const target = items.find((item) => item.id === id);
    const shouldDelete = window.confirm(
      `Delete "${target?.name || "this item"}"? This cannot be undone.`
    );
    if (!shouldDelete) return;

    try {
      const response = await fetch(`${API_BASE}/api/equipment/${id}`, {
        method: "DELETE",
      });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) {
        const message = body?.error || "Unable to delete equipment.";
        throw new Error(message);
      }
      setItems((prev) => prev.filter((item) => item.id !== id));
      setBanner("Equipment deleted.");
      if (editingId === id) {
        setEditingId(null);
        setFormData(EMPTY_FORM);
      }
    } catch (error) {
      setFormErrors([error.message]);
    }
  };

  const handleReset = () => {
    setEditingId(null);
    setFormData(EMPTY_FORM);
    setFormErrors([]);
    setBanner("");
  };

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Equipment Tracker</p>
          <h1>Manage equipment in one view</h1>
          <p className="muted">
            Add, edit, and remove equipment records. Data is stored locally on the server.
          </p>
        </div>
      </header>

      <div className="layout">
        <EquipmentForm
          formData={formData}
          onChange={setFormData}
          onSubmit={handleSubmit}
          onCancel={handleReset}
          editing={Boolean(editingId)}
          submitting={submitting}
          errors={formErrors}
          typeOptions={TYPE_OPTIONS}
          statusOptions={STATUS_OPTIONS}
        />

        <EquipmentTable
          items={items}
          loading={loading}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      {banner ? <div className="toast success">{banner}</div> : null}
      {fetchError ? <div className="toast error">Error: {fetchError}</div> : null}
    </div>
  );
}

export default App;
