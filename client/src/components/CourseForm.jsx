import { useState } from "react";

const empty = {
  title: "", description: "", instructor: "", category: "General",
  duration: "4 weeks", level: "Beginner", price: 0, image: "",
};

// Add aur Edit dono ke liye ek hi form. initial milne par Edit mode, warna Add mode.
export default function CourseForm({ initial, onSave, onCancel, saving, error }) {
  const [form, setForm] = useState(initial ? { ...empty, ...initial } : empty);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...form, price: Number(form.price) }); // price number hona chahiye, text nahi
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>{initial ? "Edit course" : "Add new course"}</h2>
      {error && <p className="error">{error}</p>}

      <div className="form-grid">
        <label className="full">Title
          <input name="title" value={form.title} onChange={handleChange} required />
        </label>
        <label className="full">Description
          <textarea name="description" value={form.description} onChange={handleChange} required />
        </label>
        <label>Instructor
          <input name="instructor" value={form.instructor} onChange={handleChange} required />
        </label>
        <label>Category
          <input name="category" value={form.category} onChange={handleChange} />
        </label>
        <label>Duration
          <input name="duration" value={form.duration} onChange={handleChange} />
        </label>
        <label>Level
          <select name="level" value={form.level} onChange={handleChange}>
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>
        </label>
        <label>Price (₹)
          <input type="number" min="0" name="price" value={form.price} onChange={handleChange} />
        </label>
        <label>Image URL (optional, a default picture is used if empty)
          <input name="image" value={form.image} onChange={handleChange} placeholder="https://..." />
        </label>
      </div>

      <div className="row">
        <button className="btn" disabled={saving}>{saving ? "Saving..." : initial ? "Update course" : "Add course"}</button>
        <button type="button" className="btn btn-outline" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}
