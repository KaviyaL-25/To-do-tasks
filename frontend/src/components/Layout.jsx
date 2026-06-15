import { Link, useNavigate } from "react-router-dom";

export default function Layout({ children }) {
  const navigate = useNavigate();
  const user = localStorage.getItem("user");

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div style={styles.wrapper}>
      
      {/* SIDEBAR */}
      <div style={styles.sidebar}>
        <h2 style={styles.logo}>TaskFlow</h2>

        <Link style={styles.link} to="/dashboard">Dashboard</Link>
        <Link style={styles.link} to="/tasks">Tasks</Link>

        {!user ? (
          <Link style={styles.link} to="/login">Login</Link>
        ) : (
          <button onClick={logout} style={styles.logout}>
            Logout
          </button>
        )}
      </div>

      {/* MAIN AREA */}
      <div style={styles.main}>
        {/* TOP BAR */}
        <div style={styles.topbar}>
          <p>Welcome back 👋</p>
        </div>

        <div style={styles.content}>{children}</div>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    display: "flex",
    height: "100vh",
    background: "#0f172a",
    color: "white",
  },

  sidebar: {
    width: "220px",
    background: "#1e293b",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  logo: {
    marginBottom: "20px",
  },

  link: {
    color: "white",
    textDecoration: "none",
    padding: "8px",
    borderRadius: "6px",
    background: "rgba(255,255,255,0.05)",
  },

  logout: {
    marginTop: "auto",
    padding: "10px",
    background: "#ef4444",
    color: "white",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
  },

  main: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
  },

  topbar: {
    height: "60px",
    display: "flex",
    alignItems: "center",
    padding: "0 20px",
    borderBottom: "1px solid #334155",
  },

  content: {
    padding: "20px",
    overflowY: "auto",
  },
};