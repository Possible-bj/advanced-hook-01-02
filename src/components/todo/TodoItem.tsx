import React, { useState, memo } from "react";
import type { Todo } from "../../types";
import { useTodos, useNotifications } from "../../hooks";

interface TodoItemProps {
  todo: Todo;
}

/**
 * TodoItem Component
 * Individual todo item with toggle, edit, and delete functionality
 */
const TodoItemComponent: React.FC<TodoItemProps> = ({ todo }) => {
  const { toggleTodo, deleteTodo, updateTodo } = useTodos();
  const { addNotification } = useNotifications();
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);

  const handleToggle = () => {
    toggleTodo(todo.id);
    addNotification({
      type: "info",
      title: "Todo Updated",
      message: `"${todo.title}" marked as ${
        todo.completed ? "active" : "completed"
      }`,
      duration: 2000,
    });
  };

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete "${todo.title}"?`)) {
      deleteTodo(todo.id);
      addNotification({
        type: "success",
        title: "Todo Deleted",
        message: `"${todo.title}" has been deleted`,
        duration: 3000,
      });
    }
  };

  const handleEdit = () => {
    if (isEditing) {
      if (editTitle.trim() && editTitle !== todo.title) {
        updateTodo(todo.id, { title: editTitle.trim() });
        addNotification({
          type: "success",
          title: "Todo Updated",
          message: `Todo title updated to "${editTitle.trim()}"`,
          duration: 2000,
        });
      }
      setIsEditing(false);
    } else {
      setIsEditing(true);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleEdit();
    } else if (e.key === "Escape") {
      setEditTitle(todo.title);
      setIsEditing(false);
    }
  };

  const getPriorityClass = (priority: Todo["priority"]) => {
    switch (priority) {
      case "high":
        return "priority-high";
      case "medium":
        return "priority-medium";
      case "low":
        return "priority-low";
      default:
        return "";
    }
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div
      className={`todo-item ${
        todo.completed ? "completed" : ""
      } ${getPriorityClass(todo.priority)}`}
    >
      <div className="todo-content">
        <div className="todo-main">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={handleToggle}
            className="todo-checkbox"
          />

          {isEditing ? (
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              onBlur={handleEdit}
              onKeyDown={handleKeyPress}
              className="todo-edit-input"
              autoFocus
            />
          ) : (
            <div className="todo-text">
              <h3 className="todo-title">{todo.title}</h3>
              {todo.description && (
                <p className="todo-description">{todo.description}</p>
              )}
            </div>
          )}
        </div>

        <div className="todo-meta">
          <div className="todo-tags">
            <span className={`priority-tag ${getPriorityClass(todo.priority)}`}>
              {todo.priority}
            </span>
            {todo.category && (
              <span className="category-tag">{todo.category}</span>
            )}
          </div>

          <div className="todo-date">
            Created: {formatDate(todo.createdAt)}
            {todo.updatedAt && (
              <span className="updated-date">
                Updated: {formatDate(todo.updatedAt)}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="todo-actions">
        <button
          onClick={handleEdit}
          className="btn btn-secondary btn-sm"
          title={isEditing ? "Save" : "Edit"}
        >
          {isEditing ? "💾" : "✏️"}
        </button>

        <button
          onClick={handleDelete}
          className="btn btn-danger btn-sm"
          title="Delete"
        >
          🗑️
        </button>
      </div>
    </div>
  );
};

// Memoize the component to prevent unnecessary re-renders
export const TodoItem = memo(TodoItemComponent);
