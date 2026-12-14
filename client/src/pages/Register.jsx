import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await register(form.name, form.email, form.password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Could not create the account. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth">
      <aside className="auth-side">
        <h1>Your first course is a few clicks away.</h1>
        <p>Make an account to enroll, and keep track of everything you have joined.</p>
      </aside>
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Sign up</h2>
        {error && <p className="error">{error}</p>}
        <label>Full name
          <input name="name" value={form.name} onChange={handleChange} required />
        </label>
        <label>Email
          <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@college.edu" required />
        </label>
        <label>Password
          <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="At least 6 characters" minLength={6} required />
        </label>
        <button className="btn" disabled={submitting}>{submitting ? "Creating account..." : "Create account"}</button>
        <p className="auth-alt">Already have an account? <Link to="/login">Log in</Link></p>
      </form>
    </div>
  );
}
