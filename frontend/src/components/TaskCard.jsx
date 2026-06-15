export default function TaskCard({
  task,
  onDelete,
  onToggle,
  onEdit,
  isEditing,
  editText,
  setEditText,
  onSave,
}) {
  return (
    <div style={styles.card}>
      
      <div style={styles.left}>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />

        {isEditing ? (
          <input
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            style={styles.input}
          />
        ) : (
          <span
            style={{
              textDecoration: task.completed ? "line-through" : "none",
              opacity: task.completed ? 0.5 : 1,
            }}
          >
            {task.text}
          </span>
        )}
      </div>

      <div style={styles.actions}>
        {isEditing ? (
          <button onClick={() => onSave(task.id)} style={styles.save}>
            Save
          </button>
        ) : (
          <button onClick={() => onEdit(task)} style={styles.edit}>
            Edit
          </button>
        )}

        <button onClick={() => onDelete(task.id)} style={styles.delete}>
          Delete
        </button>
      </div>
    </div>
  );
}

const styles = {
  card: {
    display: "flex",
    justifyContent: "space-between",
    padding: "12px",
    marginBottom: "10px",
    background: "rgba(255,255,255,0.05)",
    borderRadius: "8px",
  },
  left: {
    display: "flex",
    gap: "10px",
    alignItems: "center",
  },
  actions: {
    display: "flex",
    gap: "8px",
  },
  edit: { background: "#f59e0b", color: "white", padding: "6px" },
  save: { background: "#10b981", color: "white", padding: "6px" },
  delete: { background: "#ef4444", color: "white", padding: "6px" },
  input: {
    padding: "5px",
    borderRadius: "5px",
  },
};