import React from "react";
import type { CreateTodoInput, Priority } from "../../types";
import { useForm } from "../../hooks";
import { useTodos, useNotifications } from "../../hooks";

interface TodoFormProps {
  onSubmit?: (todo: CreateTodoInput) => void;
}

/**
 * TodoForm Component
 * Form for creating new todos with validation
 */
export const TodoForm: React.FC<TodoFormProps> = ({ onSubmit }) => {
  const { addTodo, state } = useTodos();
  const { addNotification } = useNotifications();

  const { values, errors, handleChange, validate, reset } =
    useForm<CreateTodoInput>({
      title: "",
      description: "",
      priority: "medium",
      category: "",
    });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const isValid = validate({
      title: (value) => {
        if (!value?.trim()) return "Title is required";
        if (value.length < 3) return "Title must be at least 3 characters";
        if (value.length > 100) return "Title must be less than 100 characters";
        return undefined;
      },
      description: (value) => {
        if (value!.length > 500)
          return "Description must be less than 500 characters";
        return undefined;
      },
    });

    if (isValid) {
      const todoData: CreateTodoInput = {
        ...values,
        category: values.category || undefined,
      };

      if (onSubmit) {
        onSubmit(todoData);
      } else {
        addTodo(todoData);
        addNotification({
          type: "success",
          title: "Todo Added",
          message: `"${values.title}" has been added to your todos`,
          duration: 3000,
        });
      }
      reset();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <div className="form-group">
        <label htmlFor="title">Title *</label>
        <input
          id="title"
          type="text"
          value={values.title}
          onChange={(e) => {
            handleChange("title", e.target.value);
          }}
          placeholder="Enter todo title..."
          className={errors.title ? "error" : ""}
        />
        {errors.title && <span className="error-message">{errors.title}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          value={values.description}
          onChange={(e) => handleChange("description", e.target.value)}
          placeholder="Enter description (optional)..."
          rows={3}
          className={errors.description ? "error" : ""}
        />
        {errors.description && (
          <span className="error-message">{errors.description}</span>
        )}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="priority">Priority</label>
          <select
            id="priority"
            value={values.priority}
            onChange={(e) =>
              handleChange("priority", e.target.value as Priority)
            }
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            value={values.category}
            onChange={(e) => handleChange("category", e.target.value)}
          >
            <option value="">Select category...</option>
            {state.categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button type="submit" className="btn btn-primary">
        Add Todo
      </button>
    </form>
  );
};
