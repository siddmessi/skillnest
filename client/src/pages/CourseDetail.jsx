import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { formatPrice, imageFor } from "../components/CourseCard";

export default function CourseDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [enrolled, setEnrolled] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api
      .get(`/courses/${id}`)
      .then((res) => setCourse(res.data))
      .catch(() => setError("Course not found"))
      .finally(() => setLoading(false));
  }, [id]);

  // Logged-in user pehle se enrolled hai ya nahi
  useEffect(() => {
    if (!user) return;
    api
      .get("/enroll/my")
      .then((res) => setEnrolled(res.data.some((e) => e.course && e.course._id === id)))
      .catch(() => {});
  }, [user, id]);

  const handleEnroll = async () => {
    if (!user) return navigate("/login");
    setBusy(true);
    setError("");
    try {
      await api.post(`/enroll/${id}`);
      setEnrolled(true);
      setMessage("You are enrolled. Find this course on your dashboard.");
    } catch (err) {
      setError(err.response?.data?.message || "Could not enroll. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  if (loading) return <p className="center">Loading...</p>;
  if (!course) return <div className="page"><p className="error">{error}</p><Link to="/courses">Back to courses</Link></div>;

  return (
    <div className="detail-wrap">
      <div className="detail-grid">
        <div className="detail-main">
          <p className="crumbs"><Link to="/courses">Courses</Link> / {course.category}</p>
          <h1>{course.title}</h1>
          <p className="lead">Taught by <strong>{course.instructor}</strong></p>
          <div className="tags">
            <span className="tag">{course.level}</span>
            <span className="tag">{course.duration}</span>
            <span className="tag">{course.category}</span>
          </div>

          <h2>About this course</h2>
          <p className="about">{course.description}</p>

          <h2>Course details</h2>
          <dl className="facts">
            <div><dt>Instructor</dt><dd>{course.instructor}</dd></div>
            <div><dt>Duration</dt><dd>{course.duration}</dd></div>
            <div><dt>Level</dt><dd>{course.level}</dd></div>
          </dl>
        </div>

        <aside className="enroll-card">
          <img src={imageFor(course)} alt="" />
          <div className="enroll-body">
            <span className="big-price">{formatPrice(course.price)}</span>
            {error && <p className="error">{error}</p>}
            {message && <p className="success">{message}</p>}
            {enrolled ? (
              <>
                <button className="btn btn-block btn-done" disabled>You are enrolled</button>
                <Link to="/dashboard">Go to dashboard</Link>
              </>
            ) : (
              <button className="btn btn-block" onClick={handleEnroll} disabled={busy}>
                {busy ? "Please wait..." : "Enroll in this course"}
              </button>
            )}
            {!user && <p className="muted">Log in to enroll.</p>}
          </div>
        </aside>
      </div>
    </div>
  );
}
