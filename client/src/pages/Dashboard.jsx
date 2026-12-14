import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import CourseCard from "../components/CourseCard";

export default function Dashboard() {
  const { user } = useAuth();
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/enroll/my")
      .then((res) => setEnrollments(res.data.filter((e) => e.course)))
      .catch(() => setError("Could not load your courses. Try refreshing the page."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page">
      <div>
        <h1>Welcome back, {user.name}</h1>
        <p className="muted">{user.email}</p>
      </div>

      <h2>My learning ({enrollments.length})</h2>

      {error && <p className="error">{error}</p>}
      {loading && <p className="muted">Loading...</p>}

      {!loading && !error && enrollments.length === 0 && (
        <div className="empty">
          <p>You have not joined anything yet.</p>
          <Link to="/courses" className="btn">Browse courses</Link>
        </div>
      )}

      <div className="grid">
        {enrollments.map((e) => (
          <CourseCard
            key={e._id}
            course={e.course}
            extra={`Joined on ${new Date(e.createdAt).toLocaleDateString("en-IN")}`}
          />
        ))}
      </div>
    </div>
  );
}
