import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Login ke bina page nahi khulega. adminOnly=true ho to sirf admin ko.
export default function ProtectedRoute({ children, adminOnly = false }) {
  const { user, loading } = useAuth();

  if (loading) return <p className="center">Loading...</p>;
  if (!user) return <Navigate to="/login" replace />;
  if (adminOnly && user.role !== "admin") return <Navigate to="/dashboard" replace />;

  return children;
}
