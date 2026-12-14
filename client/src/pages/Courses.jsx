import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../api/axios";
import CourseCard from "../components/CourseCard";

export default function Courses() {
  // Search aur category URL mein rehte hain (/courses?search=react&category=Web),
  // isliye navbar aur home ke links seedha yahan kaam karte hain.
  const [params, setParams] = useSearchParams();
  const search = params.get("search") || "";
  const category = params.get("category") || "";

  const [input, setInput] = useState(search);
  const [level, setLevel] = useState("");
  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => setInput(search), [search]);

  // Category chips ke liye ek baar saare courses se categories nikalo
  useEffect(() => {
    api.get("/courses").then((res) => setCategories([...new Set(res.data.map((c) => c.category))])).catch(() => {});
  }, []);

  // Search ya category badle to backend se naya list mangao
  useEffect(() => {
    setLoading(true);
    api
      .get("/courses", { params: { search, category } })
      .then((res) => { setCourses(res.data); setError(""); })
      .catch(() => setError("Could not load courses. Check that the server is running."))
      .finally(() => setLoading(false));
  }, [search, category]);

  const update = (changes) => {
    const next = new URLSearchParams(params);
    Object.entries(changes).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)));
    setParams(next);
  };

  const shown = level ? courses.filter((c) => c.level === level) : courses;

  return (
    <div className="page">
      <div className="page-head">
        <h1>{search ? `Results for "${search}"` : "All courses"}</h1>
        {!loading && !error && <p className="muted">{shown.length} {shown.length === 1 ? "course" : "courses"}</p>}
      </div>

      <div className="toolbar">
        <form role="search" onSubmit={(e) => { e.preventDefault(); update({ search: input.trim() }); }}>
          <input type="search" aria-label="Search courses" placeholder="Search courses" value={input} onChange={(e) => setInput(e.target.value)} />
          <button className="search-btn" aria-label="Search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
          </button>
        </form>
        <select aria-label="Level" value={level} onChange={(e) => setLevel(e.target.value)}>
          <option value="">All levels</option>
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>
      </div>

      <div className="chips">
        <button className={category ? "chip" : "chip chip-active"} onClick={() => update({ category: "" })}>All</button>
        {categories.map((c) => (
          <button key={c} className={category === c ? "chip chip-active" : "chip"} onClick={() => update({ category: c })}>{c}</button>
        ))}
      </div>

      {error && <p className="error">{error}</p>}
      {loading && <p className="muted">Loading courses...</p>}
      {!loading && !error && shown.length === 0 && (
        <div className="empty">No courses match that search. Try a shorter word or clear the filters.</div>
      )}

      <div className="grid">
        {shown.map((c) => <CourseCard key={c._id} course={c} />)}
      </div>
    </div>
  );
}
