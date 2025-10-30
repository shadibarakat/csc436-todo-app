import React, { useEffect, useMemo, useState } from "react";
import AddTodo from "./components/AddTodo";
import TodoList from "./components/TodoList";
import "./App.css";

export default function App() {
  // useState: dynamic data for rubric
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem("csc436_todos");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [filter, setFilter] = useState("all"); // all | active | completed

  // Persist to show state updates clearly
  useEffect(() => {
    localStorage.setItem("csc436_todos", JSON.stringify(todos));
  }, [todos]);

  // Event handling: add
  function addTodo(text) {
    const t = text.trim();
    if (!t) return;
    setTodos(prev => [
      ...prev,
      { id: crypto.randomUUID(), text: t, completed: false, createdAt: Date.now() },
    ]);
  }

  // Event handling: toggle complete
  function toggleTodo(id) {
    setTodos(prev =>
      prev.map(item => (item.id === id ? { ...item, completed: !item.completed } : item))
    );
  }

  // Event handling: delete
  function deleteTodo(id) {
    setTodos(prev => prev.filter(item => item.id !== id));
  }

  // Event handling: clear completed
  function clearCompleted() {
    setTodos(prev => prev.filter(item => !item.completed));
  }

  // Derived list based on filter
  const visible = useMemo(() => {
    if (filter === "active") return todos.filter(t => !t.completed);
    if (filter === "completed") return todos.filter(t => t.completed);
    return todos;
  }, [todos, filter]);

  const completed = todos.filter(t => t.completed).length;

  return (
    <div className="app">
      <header className="header">
        <h1 className="title">To-Do List</h1>
        <span className="badge">{todos.length} total • {completed} done</span>
      </header>

      {/* Props: parent passes callback down */}
      <AddTodo onAdd={addTodo} />

      <div className="controls">
        <button className={`btn ${filter === "all" ? "active" : ""}`} onClick={() => setFilter("all")}>All</button>
        <button className={`btn ${filter === "active" ? "active" : ""}`} onClick={() => setFilter("active")}>Active</button>
        <button className={`btn ${filter === "completed" ? "active" : ""}`} onClick={() => setFilter("completed")}>Completed</button>
        <button className="btn accent" onClick={clearCompleted}>Clear Completed</button>
      </div>

      {/* Props: data + handlers to child */}
      <TodoList items={visible} onToggle={toggleTodo} onDelete={deleteTodo} />

      <footer className="footer">
        <small>CSC 436 Project 2 — components, state, props, events, JSX.</small>
      </footer>
    </div>
  );
}
