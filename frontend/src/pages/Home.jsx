import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="hero">
      <div className="hero-card">
        <h1>🚀 Organize Your Work Smarter</h1>

        <p>
          Manage your daily tasks with a modern, simple, and beautiful task
          management application. Stay organized and boost your productivity.
        </p>

        <button
          className="primary-btn"
          onClick={() => navigate("/login")}
        >
          Get Started
        </button>
      </div>
    </div>
  );
}