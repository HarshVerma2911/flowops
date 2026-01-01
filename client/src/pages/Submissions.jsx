import { useEffect, useState } from "react";
import api from "../services/api";

const statusStyles = {
  Submitted: "bg-gray-100 text-gray-700",
  "In Review": "bg-yellow-100 text-yellow-700",
  Approved: "bg-green-100 text-green-700",
  Rejected: "bg-red-100 text-red-700",
};

const Submissions = () => {
  const [submissions, setSubmissions] = useState([]);
  const [contributors, setContributors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    contributorId: "",
    title: "",
    type: "Research",
    remarks: "",
  });

  /* ------------------------- data fetching ------------------------- */

  const fetchData = async () => {
    try {
      setError("");
      const [subsRes, contRes] = await Promise.all([
        api.get("/submissions"),
        api.get("/contributors"),
      ]);

      setSubmissions(subsRes.data ?? []);
      setContributors(contRes.data ?? []);
    } catch (err) {
      setError("Unable to load submissions. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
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

      await api.post("/submissions", form);

      setForm({
        contributorId: "",
        title: "",
        type: "Research",
        remarks: "",
      });

      setShowForm(false);
      fetchData();
    } catch {
      setError("Failed to create submission. Please check inputs.");
    } finally {
      setSubmitting(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/submissions/${id}`, { status });
      fetchData();
    } catch {
      alert("Status update failed. Please retry.");
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this submission?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/submissions/${id}`);
      fetchData();
    } catch {
      alert("Failed to delete submission. Please try again.");
    }
  };

  /* ------------------------- render states ------------------------- */

  if (loading) {
    return <p className="text-sm text-gray-500">Loading submissions…</p>;
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">Submissions</h1>

        <button
          onClick={() => setShowForm((v) => !v)}
          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition"
        >
          {showForm ? "Cancel" : "Add Submission"}
        </button>
      </div>

      {/* Error */}
      {error && <p className="text-sm text-red-600 mb-4">{error}</p>}

      {/* Create form */}
      {showForm && (
        <div className="bg-white p-6 rounded shadow mb-6">
          <form
            onSubmit={handleCreate}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <select
              name="contributorId"
              value={form.contributorId}
              onChange={handleChange}
              required
              className="border rounded px-3 py-2 focus:outline-none focus:ring"
            >
              <option value="">Select contributor</option>
              {contributors.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name} ({c.role})
                </option>
              ))}
            </select>

            <input
              type="text"
              name="title"
              placeholder="Submission title"
              value={form.title}
              onChange={handleChange}
              required
              className="border rounded px-3 py-2 focus:outline-none focus:ring"
            />

            <select
              name="type"
              value={form.type}
              onChange={handleChange}
              className="border rounded px-3 py-2 focus:outline-none focus:ring"
            >
              <option value="Research">Research</option>
              <option value="Content">Content</option>
              <option value="Dataset">Dataset</option>
            </select>

            <input
              type="text"
              name="remarks"
              placeholder="Remarks (optional)"
              value={form.remarks}
              onChange={handleChange}
              className="border rounded px-3 py-2 focus:outline-none focus:ring"
            />

            <div className="md:col-span-2">
              <button
                type="submit"
                disabled={submitting}
                className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 disabled:opacity-60"
              >
                {submitting ? "Creating..." : "Create Submission"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Empty state */}
      {submissions.length === 0 ? (
        <div className="bg-white p-6 rounded shadow text-gray-600">
          No submissions yet. Once contributors start working, submissions will
          appear here.
        </div>
      ) : (
        /* Table */
        <div className="bg-white rounded shadow overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-4 py-3">Title</th>
                <th className="text-left px-4 py-3">Contributor</th>
                <th className="text-left px-4 py-3">Type</th>
                <th className="text-left px-4 py-3">Status</th>
                <th className="text-left px-4 py-3">Remarks</th>
                <th className="text-left px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {submissions.map((s) => (
                <tr key={s._id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-3">{s.title}</td>

                  <td className="px-4 py-3">{s.contributorId?.name ?? "—"}</td>

                  <td className="px-4 py-3">{s.type}</td>

                  <td className="px-4 py-3">
                    <select
                      value={s.status}
                      onChange={(e) => updateStatus(s._id, e.target.value)}
                      className={`text-xs px-2 py-1 rounded focus:outline-none ${
                        statusStyles[s.status]
                      }`}
                    >
                      <option value="Submitted">Submitted</option>
                      <option value="In Review">In Review</option>
                      <option value="Approved">Approved</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </td>

                  <td className="px-4 py-3 text-gray-600">
                    {s.remarks || "—"}
                  </td>

                  <td className="px-4 py-3">
                    <button
                      onClick={() => handleDelete(s._id)}
                      className="text-xs text-red-600 hover:text-red-700 hover:underline"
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

export default Submissions;
