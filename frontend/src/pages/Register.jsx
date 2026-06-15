import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleRegister = () => {
    if (!email) return alert("Enter email");

    localStorage.setItem("user", email);
    navigate("/dashboard");
  };

  return (
    <div style={styles.container}>
      <h1>Register</h1>

      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
        style={styles.input}
      />

      <button onClick={handleRegister} style={styles.button}>
        Register
      </button>
    </div>
  );
}

const styles = {
  container: {
    padding: "30px",
  },
  input: {
    padding: "10px",
    marginTop: "10px",
    borderRadius: "6px",
  },
  button: {
    marginTop: "10px",
    padding: "10px",
    background: "#3b82f6",
    color: "white",
    borderRadius: "6px",
  },
};