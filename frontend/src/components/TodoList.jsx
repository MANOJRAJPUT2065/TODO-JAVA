import React from 'react';
import TodoItem from './TodoItem';

function TodoList({
  todos,
  onToggleTodo,
  onDeleteTodo,
  onEditTodo,
  onUpdateTodo,
  editingId,
  editingText,
  setEditingText,
}) {
  if (todos.length === 0) {
    return <div className="empty-state">No todos yet. Add one to get started!</div>;
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={() => onToggleTodo(todo.id, todo.completed)}
          onDelete={() => onDeleteTodo(todo.id)}
          onEdit={() => onEditTodo(todo.id, todo.title)}
          onUpdate={(newTitle) => onUpdateTodo(todo.id, newTitle)}
          isEditing={editingId === todo.id}
          editingText={editingText}
          setEditingText={setEditingText}
        />
      ))}
    </ul>
  );
}

export default TodoList;
