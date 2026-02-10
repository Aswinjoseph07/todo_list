import { useEffect, useState } from "react";
import api from "./api/axios";
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";

function App() {
  const [todos, setTodos] = useState([]);
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  useEffect(() => {
    api.get("/todos").then(res => setTodos(res.data));
  }, []);

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  const addTodo = (todo) => {
    setTodos(prev => [...prev, todo]);
  };

  const updateTodo = (updated) => {
    setTodos(prev =>
      prev.map(t => (t.id === updated.id ? updated : t))
    );
  };

  const deleteTodo = (id) => {
    setTodos(prev => prev.filter(t => t.id !== id));
  };

  const toggleTheme = () => {
    setTheme(prev => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div className={`min-vh-100 d-flex justify-content-center align-items-center 
      ${theme === "dark" ? "bg-dark text-light" : "bg-light text-dark"}`}
    >
      <div className={`card shadow w-75 
        ${theme === "dark" ? "bg-secondary text-light" : ""}`}
      >
        <div className="card-header d-flex justify-content-between align-items-center">
          <h3 className="mb-0">📝 Todo App</h3>
          <button
            className={`btn btn-sm ${theme === "dark" ? "btn-light" : "btn-dark"}`}
            onClick={toggleTheme}
          >
            {theme === "dark" ? "☀ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>

        <div className="card-body">
          <ul className="nav nav-tabs mb-3">
            <li className="nav-item">
              <button className="nav-link active" data-bs-toggle="tab" data-bs-target="#add">
                Add
              </button>
            </li>
            <li className="nav-item">
              <button className="nav-link" data-bs-toggle="tab" data-bs-target="#update">
                Update
              </button>
            </li>
            <li className="nav-item">
              <button className="nav-link" data-bs-toggle="tab" data-bs-target="#delete">
                Delete
              </button>
            </li>
          </ul>

          <div className="tab-content">

            <div className="tab-pane fade show active" id="add">
              <TodoForm onAdd={addTodo} theme={theme} />
            </div>

            <div className="tab-pane fade" id="update">
              <TodoList
                todos={todos}
                mode="update"
                onUpdate={updateTodo}
                theme={theme}
              />
            </div>

            <div className="tab-pane fade" id="delete">
              <TodoList
                todos={todos}
                mode="delete"
                onDelete={deleteTodo}
                theme={theme}
              />
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
