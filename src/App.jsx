import { useState } from "react";
import "./App.css";

// ✅ TodoInput Component
function TodoInput({ task, date, setTask, setDate, addTodo }) {
  return (
    <div className="row justify-content-center mb-4">

      <div className="col-md-4 mb-2">
        <input
          type="text"
          className="form-control"
          placeholder="Add ToDo here"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
      </div>

      <div className="col-md-3 mb-2">
        <input
          type="date"
          className="form-control"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      <div className="col-md-2 mb-2">
        <button className="btn btn-success w-100" onClick={addTodo}>
          Add
        </button>
      </div>

    </div>
  );
}

// ✅ TodoItem Component
function TodoItem({ todo, index, deleteTodo }) {
  return (
    <div className="todo-row">

      <div className="task-text">
        {todo.task}
      </div>

      <div className="date-text">
        {todo.date}
      </div>

      <button className="btn book-btn">
        Book
      </button>

      <button
        className="btn delete-btn"
        onClick={() => deleteTodo(index)}
      >
        Delete
      </button>

    </div>
  );
}
function TodoList({ todos, deleteTodo }) {
  return (
    <>
      {todos.map((todo, index) => (
        <TodoItem
          key={index}
          todo={todo}
          index={index}
          deleteTodo={deleteTodo}
        />
      ))}
    </>
  );
}


// ✅ Main App Component
function App() {
  const [task, setTask] = useState("");
  const [date, setDate] = useState("");
  const [todos, setTodos] = useState([]);

  const addTodo = () => {
    if (!task || !date) return;
    setTodos([...todos, { task, date }]);
    setTask("");
    setDate("");
  };

  const deleteTodo = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">TODO List</h1>

      {/* ✅ Input Section */}
      <TodoInput
        task={task}
        date={date}
        setTask={setTask}
        setDate={setDate}
        addTodo={addTodo}
      />

      {/* ✅ List Section */}
      <TodoList todos={todos} deleteTodo={deleteTodo} />
    </div>
  );
}

export default App;