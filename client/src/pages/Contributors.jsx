import { useEffect, useState } from "react";
import api from "../services/api";

const statusStyles = {
  Invited: "bg-gray-100 text-gray-700",
  Active: "bg-green-100 text-green-700",
  Paused: "bg-yellow-100 text-yellow-700"
};

const Contributors = () => {
  const [contributors, setContributors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "Contributor",
    notes: ""
  });

  /* ------------------------- data fetch ------------------------- */

  const fetchContributors = async () => {
    try {
      setError("");
      const res = await api.get("/contributors");
      setContributors(res.data ?? []);
    } catch {
      setError("Unable to load contributors. Please refresh.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContributors();
  }, []);

  /* ------------------------- handlers ------------------------- */

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (submitting) return;

    try {
      setSubmitting(true);
      setError("");

      await api.post("/contributors", form);

      setForm({
        name: "",
        email: "",
        role: "Contributor",
        notes: ""
      });

      setShowForm(false);
      fetchContributors();
    } catch {
      setError("Failed to create contributor. Check details.");
    } finally {
      setSubmitting(false);
    }
  };

  const updateStatus = async (id, onboardingStatus) => {
    try {
      await api.put(`/contributors/${id}`, { onboardingStatus });
      fetchContributors();
    } catch {
      alert("Status update failed. Try again.");
    }
  };

  const deleteContributor = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to remove this contributor?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/contributors/${id}`);
      fetchContributors();
    } catch {
      alert("Failed to delete contributor.");
    }
  };

  /* ------------------------- render ------------------------- */

  if (loading) {
    return (
      <p className="text-sm text-gray-500">
        Loading contributors…
      </p>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">
          Contributors
        </h1>

        <button
          onClick={() => setShowForm((v) => !v)}
          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition"
        >
          {showForm ? "Cancel" : "Add Contributor"}
        </button>
      </div>

      {/* Error */}
      {error && (
        <p className="text-sm text-red-600 mb-4">
          {error}
        </p>
      )}

      {/* Create form */}
      {showForm && (
        <div className="bg-white p-6 rounded shadow mb-6">
          <form
            onSubmit={handleCreate}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <input
              type="text"
              name="name"
              placeholder="Full name"
              value={form.name}
              onChange={handleChange}
              required
              className="border rounded px-3 py-2 focus:outline-none focus:ring"
            />

            <input
              type="email"
              name="email"
              placeholder="Email address"
              value={form.email}
              onChange={handleChange}
              required
              className="border rounded px-3 py-2 focus:outline-none focus:ring"
            />

            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className="border rounded px-3 py-2 focus:outline-none focus:ring"
            >
              <option value="Contributor">Contributor</option>
              <option value="Researcher">Researcher</option>
              <option value="Reviewer">Reviewer</option>
            </select>

            <input
              type="text"
              name="notes"
              placeholder="Notes (optional)"
              value={form.notes}
              onChange={handleChange}
              className="border rounded px-3 py-2 focus:outline-none focus:ring"
            />

            <div className="md:col-span-2">
              <button
                type="submit"
                disabled={submitting}
                className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 disabled:opacity-60"
              >
                {submitting ? "Creating..." : "Create Contributor"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Empty / Table */}
      {contributors.length === 0 ? (
        <div className="bg-white p-6 rounded shadow text-gray-600">
          You haven’t added any contributors yet. Start by inviting
          your first collaborator.
        </div>
      ) : (
        <div className="bg-white rounded shadow overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-4 py-3">Name</th>
                <th className="text-left px-4 py-3">Email</th>
                <th className="text-left px-4 py-3">Role</th>
                <th className="text-left px-4 py-3">Status</th>
                <th className="text-left px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {contributors.map((c) => (
                <tr
                  key={c._id}
                  className="border-t hover:bg-gray-50"
                >
                  <td className="px-4 py-3">{c.name}</td>
                  <td className="px-4 py-3">{c.email}</td>
                  <td className="px-4 py-3">{c.role}</td>

                  <td className="px-4 py-3">
                    <select
                      value={c.onboardingStatus}
                      onChange={(e) =>
                        updateStatus(c._id, e.target.value)
                      }
                      className={`text-xs px-2 py-1 rounded focus:outline-none ${statusStyles[c.onboardingStatus]}`}
                    >
                      <option value="Invited">Invited</option>
                      <option value="Active">Active</option>
                      <option value="Paused">Paused</option>
                    </select>
                  </td>

                  <td className="px-4 py-3">
                    <button
                      onClick={() => deleteContributor(c._id)}
                      className="text-sm text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Contributors;
