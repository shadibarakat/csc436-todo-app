import React from "react";
import TodoItem from "./TodoItem";

/**
 * Child that renders a list of grandchild items
 * Props: items, onToggle, onDelete
 */
export default function TodoList({ items, onToggle, onDelete }) {
  if (!items.length) {
    return <div className="empty">No tasks yet. Add your first task above.</div>;
  }

  return (
    <div className="list">
      {items.map(item => (
        <TodoItem
          key={item.id}
          item={item}
          onToggle={() => onToggle(item.id)}
          onDelete={() => onDelete(item.id)}
        />
      ))}
    </div>
  );
}
