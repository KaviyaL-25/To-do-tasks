import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(saved);
  }, []);

  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;

  return (
    <div style={styles.page}>
      <h1>Dashboard</h1>

      <p>Welcome back</p>

      <div style={styles.cards}>
        <div style={styles.card}>
          <h3>Total Tasks</h3>
          <p>{total}</p>
        </div>

        <div style={styles.card}>
          <h3>Completed</h3>
          <p>{completed}</p>
        </div>

        <div style={styles.card}>
          <h3>Pending</h3>
          <p>{pending}</p>
        </div>
      </div>

      <div style={styles.action}>
        <h3>Quick Action</h3>
        <button onClick={() => navigate("/tasks")} style={styles.button}>
          Go to Tasks
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    padding: "30px",
    maxWidth: "700px",
    margin: "auto",
    color: "white",
  },
  cards: {
    display: "flex",
    gap: "15px",
    marginTop: "20px",
  },
  card: {
    flex: 1,
    padding: "15px",
    background: "rgba(255,255,255,0.05)",
    borderRadius: "10px",
    textAlign: "center",
  },
  action: {
    marginTop: "30px",
  },
  button: {
    padding: "10px 15px",
    background: "#3b82f6",
    color: "white",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
  },
};