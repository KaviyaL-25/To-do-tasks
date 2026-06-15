import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Tasks() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(saved);
  }, []);

  const save = (updated) => {
    setTasks(updated);
    localStorage.setItem("tasks", JSON.stringify(updated));
  };

  // ADD TASK
  const addTask = () => {
    if (!task.trim()) return;

    const newTask = {
      id: Date.now(),
      text: task,
      completed: false,
    };

    save([...tasks, newTask]);
    setTask("");
  };

  // DELETE TASK
  const deleteTask = (id) => {
    save(tasks.filter((t) => t.id !== id));
  };

  // TOGGLE COMPLETE
  const toggleComplete = (id) => {
    const updated = tasks.map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
    save(updated);
  };

  // START EDIT
  const startEdit = (task) => {
    setEditingId(task.id);
    setEditText(task.text);
  };

  // SAVE EDIT
  const saveEdit = (id) => {
    const updated = tasks.map((t) =>
      t.id === id ? { ...t, text: editText } : t
    );
    save(updated);
    setEditingId(null);
    setEditText("");
  };

  return (
    <motion.div
      style={styles.page}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <h1 style={styles.title}>Your Tasks</h1>

      {/* INPUT */}
      <div style={styles.inputBox}>
        <input
          value={task}
          placeholder="Enter new task..."
          onChange={(e) => setTask(e.target.value)}
          style={styles.input}
        />

        <motion.button
          onClick={addTask}
          style={styles.addBtn}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Add
        </motion.button>
      </div>

      {/* LIST */}
      <div style={styles.list}>
        <AnimatePresence>
          {tasks.length === 0 ? (
            <p style={{ opacity: 0.6 }}>No tasks yet</p>
          ) : (
            tasks.map((t) => (
              <motion.div
                key={t.id}
                style={styles.card}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
                whileHover={{ scale: 1.02 }}
              >
                {/* LEFT SIDE */}
                <div style={styles.left}>
                  <input
                    type="checkbox"
                    checked={t.completed}
                    onChange={() => toggleComplete(t.id)}
                  />

                  {editingId === t.id ? (
                    <input
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      style={styles.editInput}
                    />
                  ) : (
                    <span
                      style={{
                        textDecoration: t.completed ? "line-through" : "none",
                        opacity: t.completed ? 0.5 : 1,
                      }}
                    >
                      {t.text}
                    </span>
                  )}
                </div>

                {/* RIGHT SIDE */}
                <div style={styles.actions}>
                  {editingId === t.id ? (
                    <motion.button
                      onClick={() => saveEdit(t.id)}
                      style={styles.saveBtn}
                      whileTap={{ scale: 0.9 }}
                    >
                      Save
                    </motion.button>
                  ) : (
                    <motion.button
                      onClick={() => startEdit(t)}
                      style={styles.editBtn}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      Edit
                    </motion.button>
                  )}

                  <motion.button
                    onClick={() => deleteTask(t.id)}
                    style={styles.deleteBtn}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    Delete
                  </motion.button>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

const styles = {
  page: {
    padding: "30px",
    maxWidth: "600px",
    margin: "0 auto",
  },
  title: {
    marginBottom: "20px",
  },
  inputBox: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
  input: {
    flex: 1,
    padding: "12px",
    borderRadius: "8px",
    background: "rgba(255,255,255,0.1)",
    color: "white",
  },
  addBtn: {
    padding: "12px 16px",
    background: "#3b82f6",
    color: "white",
    borderRadius: "8px",
    border: "none",
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  card: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 15px",
    background: "rgba(255,255,255,0.05)",
    borderRadius: "10px",
    border: "1px solid rgba(255,255,255,0.1)",
  },
  left: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    flex: 1,
  },
  actions: {
    display: "flex",
    gap: "8px",
  },
  editBtn: {
    background: "#f59e0b",
    color: "white",
    padding: "6px 10px",
    borderRadius: "6px",
    border: "none",
  },
  saveBtn: {
    background: "#10b981",
    color: "white",
    padding: "6px 10px",
    borderRadius: "6px",
    border: "none",
  },
  deleteBtn: {
    background: "#ef4444",
    color: "white",
    padding: "6px 10px",
    borderRadius: "6px",
    border: "none",
  },
  editInput: {
    padding: "6px",
    borderRadius: "6px",
    background: "rgba(255,255,255,0.1)",
    color: "white",
  },
};