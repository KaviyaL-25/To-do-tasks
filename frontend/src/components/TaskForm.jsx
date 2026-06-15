export default function TaskForm({ addTask }) {
  const [text, setText] = useState("");

  const handleAdd = () => {
    if (!text.trim()) return;
    addTask(text);
    setText("");
  };

  return (
    <div style={styles.box}>
      <input
        value={text}
        placeholder="Enter task..."
        onChange={(e) => setText(e.target.value)}
        style={styles.input}
      />
      <button onClick={handleAdd} style={styles.button}>
        Add
      </button>
    </div>
  );
}