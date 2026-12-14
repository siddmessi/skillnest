import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import CourseCard from "../components/CourseCard";

const values = [
  { t: "Short and practical", d: "Courses run for days or weeks, not semesters. Every listing shows the length, level and price up front." },
  { t: "Taught by practitioners", d: "Instructors work in the field they teach, so you learn what people actually use on the job." },
  { t: "One place to keep track", d: "Join a course in one click and find everything you have enrolled in on your dashboard." },
];

export default function Home() {
  const [courses, setCourses] = useState([]);
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/courses").then((res) => setCourses(res.data)).catch(() => {});
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const term = q.trim();
    navigate(term ? `/courses?search=${encodeURIComponent(term)}` : "/courses");
  };

  // Category -> kitne courses (browse by topic ke liye)
  const counts = courses.reduce((acc, c) => ({ ...acc, [c.category]: (acc[c.category] || 0) + 1 }), {});
  const categories = Object.keys(counts);
  const featured = courses[0];

  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-copy">
            <h1>Learn new skills with short, practical courses</h1>
            <p>Browse workshops and courses from working professionals. Pick one that fits your week and start today.</p>
            <form className="hero-search" role="search" onSubmit={handleSearch}>
              <input
                type="search"
                aria-label="Search courses"
                placeholder="Try React, design or Python"
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
              <button className="btn">Search</button>
            </form>
            {categories.length > 0 && (
              <div className="chips">
                {categories.slice(0, 4).map((c) => (
                  <Link key={c} to={`/courses?category=${encodeURIComponent(c)}`} className="chip">{c}</Link>
                ))}
              </div>
            )}
          </div>

          {featured && (
            <div className="hero-feature">
              <span className="kicker">Featured course</span>
              <CourseCard course={featured} />
            </div>
          )}
        </div>
      </section>

      {courses.length > 1 && (
        <section className="section">
          <div className="section-title">
            <h2>Popular courses</h2>
            <Link to="/courses">See all {courses.length} courses</Link>
          </div>
          <div className="grid">
            {courses.slice(1, 5).map((c) => <CourseCard key={c._id} course={c} />)}
          </div>
        </section>
      )}

      {categories.length > 0 && (
        <div className="band">
          <section className="section">
            <h2>Browse by topic</h2>
            <div className="topics">
              {categories.map((c) => (
                <Link key={c} to={`/courses?category=${encodeURIComponent(c)}`} className="topic">
                  {c}
                  <span>{counts[c]} {counts[c] === 1 ? "course" : "courses"}</span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      )}

      <section className="section">
        <h2>Why students use SkillNest</h2>
        <div className="values">
          {values.map((v) => (
            <div key={v.t} className="value">
              <h3>{v.t}</h3>
              <p className="muted">{v.d}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="cta">
        <div className="cta-inner">
          <div>
            <h2>Ready to start learning?</h2>
            <p>Make a free account and enroll in your first course in under a minute.</p>
          </div>
          <Link to="/register" className="btn btn-white btn-lg">Join for free</Link>
        </div>
      </div>
    </>
  );
}
