import React from "react";

/**
 * Grandchild component
 * Props: item, onToggle, onDelete
 * Rendering changes based on props (completed state)
 */
export default function TodoItem({ item, onToggle, onDelete }) {
  const created = new Date(item.createdAt).toLocaleString();

  return (
    <div className={`item ${item.completed ? "completed" : ""}`}>
      <input
        type="checkbox"
        checked={item.completed}
        onChange={onToggle}
        aria-label={`Toggle ${item.text}`}
      />
      <div className="itemBody">
        <p className="text">{item.text}</p>
        <small className="meta">{created}</small>
      </div>
      <button className="btn danger" onClick={onDelete} aria-label={`Delete ${item.text}`}>
        Delete
      </button>
    </div>
  );
}
