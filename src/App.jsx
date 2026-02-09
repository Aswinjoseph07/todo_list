import { useEffect, useState } from "react";
import api from "./api/axios";
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";

function App() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    api.get("/todos").then(res => setTodos(res.data));
  }, []);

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

  return (
    <div className="container mt-5">
      <div className="card shadow">
        <div className="card-header bg-dark text-white text-center">
          <h2>📝 Todo Application</h2>
        </div>

        <div className="card-body">
          <ul className="nav nav-tabs" role="tablist">
            <li className="nav-item">
              <button className="nav-link active" data-bs-toggle="tab" data-bs-target="#add">
                ➕ Add Todo
              </button>
            </li>
            <li className="nav-item">
              <button className="nav-link" data-bs-toggle="tab" data-bs-target="#update">
                ✅ Update Status
              </button>
            </li>
            <li className="nav-item">
              <button className="nav-link" data-bs-toggle="tab" data-bs-target="#delete">
                ❌ Delete Todo
              </button>
            </li>
          </ul>

          <div className="tab-content mt-4">

            {/* ADD TAB */}
            <div className="tab-pane fade show active" id="add">
              <div className="p-3 bg-light rounded">
                <TodoForm onAdd={addTodo} />
              </div>
            </div>

            {/* UPDATE TAB */}
            <div className="tab-pane fade" id="update">
              <div className="p-3 bg-success bg-opacity-10 rounded">
                <TodoList
                  todos={todos}
                  mode="update"
                  onUpdate={updateTodo}
                />
              </div>
            </div>

            {/* DELETE TAB */}
            <div className="tab-pane fade" id="delete">
              <div className="p-3 bg-danger bg-opacity-10 rounded">
                <TodoList
                  todos={todos}
                  mode="delete"
                  onDelete={deleteTodo}
                />
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
