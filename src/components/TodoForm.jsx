import { useState } from "react";

export default function TodoForm({ addTodo }) {
  const [value, setValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!value.trim()) return;
    addTodo(value);
    setValue("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Thêm công việc..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button type="submit">Thêm</button>
    </form>
  );
}
