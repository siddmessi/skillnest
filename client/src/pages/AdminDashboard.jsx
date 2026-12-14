import { useEffect, useState } from "react";
import api from "../api/axios";
import CourseForm from "../components/CourseForm";
import { formatPrice } from "../components/CourseCard";

export default function AdminDashboard() {
  const [courses, setCourses] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // formMode: null = form band, "add" = naya course, "edit" = editing
  const [formMode, setFormMode] = useState(null);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  // Courses aur stats dono dobara laao (add/edit/delete ke baad bhi yahi chalega)
  const loadData = async () => {
    try {
      const [c, s] = await Promise.all([api.get("/courses"), api.get("/admin/stats")]);
      setCourses(c.data);
      setStats(s.data);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Could not load data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const openAdd = () => { setEditing(null); setFormError(""); setFormMode("add"); };
  const openEdit = (course) => { setEditing(course); setFormError(""); setFormMode("edit"); };
  const closeForm = () => { setFormMode(null); setEditing(null); };

  const handleSave = async (data) => {
    setSaving(true);
    setFormError("");
    try {
      if (formMode === "edit") await api.put(`/courses/${editing._id}`, data);
      else await api.post("/courses", data);
      closeForm();
      await loadData();
    } catch (err) {
      setFormError(err.response?.data?.message || "Could not save the course");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (course) => {
    if (!window.confirm(`Delete "${course.title}"? This cannot be undone.`)) return;
    try {
      await api.delete(`/courses/${course._id}`);
      await loadData();
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete the course");
    }
  };

  if (loading) return <p className="center">Loading...</p>;

  return (
    <div className="page">
      <div className="section-title">
        <h1>Manage courses</h1>
        {!formMode && <button className="btn" onClick={openAdd}>+ Add course</button>}
      </div>

      {error && <p className="error">{error}</p>}

      {stats && (
        <div className="stats">
          <div className="card stat"><span className="muted">Total courses</span><strong>{stats.courses}</strong></div>
          <div className="card stat"><span className="muted">Total enrollments</span><strong>{stats.enrollments}</strong></div>
          <div className="card stat"><span className="muted">Registered users</span><strong>{stats.users}</strong></div>
        </div>
      )}

      {formMode && (
        <CourseForm
          key={editing ? editing._id : "new"}
          initial={editing}
          onSave={handleSave}
          onCancel={closeForm}
          saving={saving}
          error={formError}
        />
      )}

      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Title</th><th>Category</th><th>Level</th><th>Price</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {courses.map((c) => (
              <tr key={c._id}>
                <td>{c.title}</td>
                <td>{c.category}</td>
                <td>{c.level}</td>
                <td>{formatPrice(c.price)}</td>
                <td>
                  <div className="actions">
                    <button className="btn btn-outline btn-sm" onClick={() => openEdit(c)}>Edit</button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(c)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
            {courses.length === 0 && (
              <tr><td colSpan="5" className="muted">No courses yet. Use "Add course" to create the first one.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
