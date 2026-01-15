import React from 'react';

function TodoItem({
  todo,
  onToggle,
  onDelete,
  onEdit,
  onUpdate,
  isEditing,
  editingText,
  setEditingText,
}) {
  const handleUpdateSubmit = (e) => {
    e.preventDefault();
    if (editingText.trim()) {
      onUpdate(editingText.trim());
    }
  };

  if (isEditing) {
    return (
      <li className="todo-item editing">
        <form onSubmit={handleUpdateSubmit} className="edit-form">
          <input
            type="text"
            value={editingText}
            onChange={(e) => setEditingText(e.target.value)}
            className="edit-input"
            autoFocus
          />
          <button type="submit" className="btn btn-save">Save</button>
          <button
            type="button"
            className="btn btn-cancel"
            onClick={() => setEditingText('')}
          >
            Cancel
          </button>
        </form>
      </li>
    );
  }

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-content">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={onToggle}
          className="todo-checkbox"
        />
        <span className="todo-title">{todo.title}</span>
      </div>
      <div className="todo-actions">
        <button className="btn btn-edit" onClick={onEdit}>
          ✏️
        </button>
        <button className="btn btn-delete" onClick={onDelete}>
          🗑️
        </button>
      </div>
    </li>
  );
}

export default TodoItem;
