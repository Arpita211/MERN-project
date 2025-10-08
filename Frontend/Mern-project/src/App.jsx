import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]); // ✅ renamed to setTodos (plural)
  const [text, setText] = useState("");

  // ✅ Fetch all todos
  const fetchTodos = async () => {
    try {
      const res = await axios.get("http://localhost:3000/");
      setTodos(res.data);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // ✅ Add a new todo
  const addTodos = async (e) => {
    e.preventDefault();
    if (!text.trim()) return; // prevent empty todos

    try {
      await axios.post("http://localhost:3000/", { text }); // ✅ use correct variable
      setText("");
      fetchTodos();
    } catch (err) {
      console.error("Add error:", err);
    }
  };

  // ✅ Toggle completed
  const toggleComplete = async (id, completed) => {
    try {
      const res = await axios.put(`http://localhost:3000/${id}`, {
        completed: !completed,
      }); // ✅ use template literal, not :id
      setTodos(
        todos.map((todo) =>
          todo._id === id ? { ...todo, completed: res.data.completed } : todo
        )
      );
      //fetchTodos();
    } catch (err) {
      console.error("Toggle error:", err);
    }
  };

  // ✅ Delete todo
  const deleteTodos = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/${id}`); // ✅ use template literal
      fetchTodos();
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  return (
    <div className="App">
      <h1>Todo List</h1>

      <form onSubmit={addTodos} className="mb-4 flex gap-2">
        <input
          placeholder="Enter the todo"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="border p-2 rounded"
        />
        <button className="bg-blue-500 text-white px-4 py-2 rounded">
          Add
        </button>
      </form>

      <ul className="space-y-2">
        {todos.map((todo) => (
          <li
            key={todo._id}
            className="flex items-center justify-between bg-gray-100 p-2 rounded"
          >
            <span
              onClick={() => toggleComplete(todo._id, todo.completed)}
              className={
                todo.completed
                  ? "line-through text-gray-500 cursor-pointer"
                  : "cursor-pointer"
              }
            >
              {todo.text}
            </span>

            <button
              onClick={() => deleteTodos(todo._id)}
              className="bg-red-500 text-white px-2 py-1 rounded"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
