import api from "./api/axios";

function TodoList({ todos, mode, onUpdate, onDelete, theme }) {

  const toggleComplete = (todo) => {
    api.put(`/todos/${todo.id}`, {
      ...todo,
      completed: !todo.completed
    }).then(res => onUpdate(res.data));
  };

  const deleteTodo = (id) => {
    api.delete(`/todos/${id}`).then(() => onDelete(id));
  };

  return (
    <ul className="list-group">
      {todos.map(todo => (
        <li
          key={todo.id}
          className={`list-group-item d-flex justify-content-between align-items-center
            ${theme === "dark" ? "bg-dark text-light border-secondary" : ""}
            `}
        >
          <span  style={{
              textDecoration: todo.completed ? "line-through" : "none"
            }}>{todo.title}</span>

          {mode === "update" && (
            <button
              className="btn btn-outline-success btn-sm"
              onClick={() => toggleComplete(todo)}
            >
              {todo.completed ? "complete" : "incomplete"}
            </button>
          )}

          {mode === "delete" && (
            <button
              className="btn btn-outline-danger btn-sm"
              onClick={() => deleteTodo(todo.id)}
            >
              Delete
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}

export default TodoList;
