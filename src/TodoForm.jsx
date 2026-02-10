import { useState } from "react";
import api from "./api/axios";

function TodoForm({ onAdd, theme }) {
  const [title, setTitle] = useState("");

  const submitHandler = async () => {
    if (!title.trim()) return alert("Title cannot be empty");

    const res = await api.post("/todos", {
      title,
      completed: false
    });

    onAdd(res.data);
    setTitle("");
  };

  return (
    <div className="input-group">
      <input
        className={`form-control ${theme === "dark" ? "bg-dark text-light border-secondary" : ""}`}
        placeholder="Enter todo"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <button className="btn btn-primary" onClick={submitHandler}>
        Add
      </button>
    </div>
  );
}

export default TodoForm;
