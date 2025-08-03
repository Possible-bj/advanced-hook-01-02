import React, { useMemo, useCallback, memo } from "react";
import { TodoItem } from "./TodoItem";
import { useTodos } from "../../hooks";
import { getFilteredTodos, getTodoStats } from "../../contexts/todo";

/**
 * TodoList Component
 * Displays filtered list of todos with statistics
 */
const TodoListComponent: React.FC = () => {
  const { state, dispatch, clearCompleted } = useTodos();

  const filteredTodos = useMemo(() => {
    return getFilteredTodos(state.todos, state.filter);
  }, [state.todos, state.filter]);

  const stats = useMemo(() => {
    return getTodoStats(state.todos);
  }, [state.todos]);

  const handleFilterChange = useCallback(
    (filter: typeof state.filter) => {
      dispatch({ type: "SET_FILTER", payload: filter });
    },
    [dispatch]
  );

  const handleClearCompleted = useCallback(() => {
    if (stats.completed > 0) {
      if (
        window.confirm(
          `Are you sure you want to delete ${stats.completed} completed todos?`
        )
      ) {
        clearCompleted();
      }
    }
  }, [stats.completed, clearCompleted]);

  if (state.loading) {
    return (
      <div className="todo-list-container">
        <div className="loading">Loading todos...</div>
      </div>
    );
  }

  if (state.error) {
    return (
      <div className="todo-list-container">
        <div className="error">
          <h3>Error loading todos</h3>
          <p>{state.error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="todo-list-container">
      {/* Statistics */}
      <div className="todo-stats">
        <div className="stats-grid">
          <div className="stat-item">
            <span className="stat-number">{stats.total}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{stats.active}</span>
            <span className="stat-label">Active</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{stats.completed}</span>
            <span className="stat-label">Completed</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{stats.completionRate}%</span>
            <span className="stat-label">Complete</span>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="todo-filters">
        <div className="filter-buttons">
          {(["all", "active", "completed"] as const).map((filter) => (
            <button
              key={filter}
              className={`btn ${
                state.filter === filter ? "btn-primary" : "btn-secondary"
              }`}
              onClick={() => handleFilterChange(filter)}
            >
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
              {filter === "all" && ` (${stats.total})`}
              {filter === "active" && ` (${stats.active})`}
              {filter === "completed" && ` (${stats.completed})`}
            </button>
          ))}
        </div>

        {stats.completed > 0 && (
          <button
            onClick={handleClearCompleted}
            className="btn btn-danger btn-sm"
          >
            Clear Completed ({stats.completed})
          </button>
        )}
      </div>

      {/* Todo List */}
      <div className="todo-list">
        {filteredTodos.length === 0 ? (
          <div className="empty-state">
            {state.filter === "all" && (
              <>
                <h3>No todos yet</h3>
                <p>Create your first todo to get started!</p>
              </>
            )}
            {state.filter === "active" && (
              <>
                <h3>No active todos</h3>
                <p>All your todos are completed! 🎉</p>
              </>
            )}
            {state.filter === "completed" && (
              <>
                <h3>No completed todos</h3>
                <p>Complete some todos to see them here.</p>
              </>
            )}
          </div>
        ) : (
          <div className="todo-items">
            {filteredTodos.map((todo) => (
              <TodoItem key={todo.id} todo={todo} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// Memoize the component to prevent unnecessary re-renders
export const TodoList = memo(TodoListComponent);
