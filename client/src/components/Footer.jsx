import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <span className="logo">SkillNest</span>
          <p>Short, practical courses and workshops for students.</p>
        </div>
        <div>
          <h3>Explore</h3>
          <Link to="/courses">All courses</Link>
          <Link to="/dashboard">My learning</Link>
        </div>
        <div>
          <h3>Account</h3>
          <Link to="/login">Log in</Link>
          <Link to="/register">Join for free</Link>
        </div>
      </div>
      <div className="footer-bottom">© 2026 SkillNest. A demo project built for the Smarrtifai assignment.</div>
    </footer>
  );
}
