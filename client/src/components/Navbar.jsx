import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [q, setQ] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    const term = q.trim();
    navigate(term ? `/courses?search=${encodeURIComponent(term)}` : "/courses");
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="nav">
      <Link to="/" className="logo">SkillNest</Link>

      <form className="nav-search" role="search" onSubmit={handleSearch}>
        <input
          type="search"
          aria-label="Search courses"
          placeholder="What do you want to learn?"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <button className="search-btn" aria-label="Search">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" />
          </svg>
        </button>
      </form>

      <div className="nav-links">
        <Link to="/courses">Explore</Link>
        {user ? (
          <>
            <Link to="/dashboard">My learning</Link>
            {user.role === "admin" && <Link to="/admin">Admin</Link>}
            <button className="btn btn-outline" onClick={handleLogout}>Log out</button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-outline">Log in</Link>
            <Link to="/register" className="btn">Join for free</Link>
          </>
        )}
      </div>
    </nav>
  );
}
