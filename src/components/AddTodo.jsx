import React, { useState } from "react";

/**
 * Child component
 * Receives onAdd via props and raises events to parent
 */
export default function AddTodo({ onAdd }) {
  const [text, setText] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    onAdd(text);
    setText("");
  }

  return (
    <form className="addForm" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Add a task..."
        value={text}
        onChange={e => setText(e.target.value)}
        aria-label="New task"
      />
      <button className="btn primary" type="submit">Add</button>
    </form>
  );
}
