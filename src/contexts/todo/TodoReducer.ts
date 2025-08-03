import type { TodoState, TodoAction, Todo } from "../../types";

/**
 * Initial state for the todo reducer
 */
export const initialTodoState: TodoState = {
  todos: [],
  filter: "all",
  loading: false,
  error: null,
  categories: ["Personal", "Work", "Shopping", "Health"],
};

/**
 * Todo reducer function for managing complex todo state
 * @param state - Current todo state
 * @param action - Action to perform
 * @returns New state
 */
export function todoReducer(state: TodoState, action: TodoAction): TodoState {
  switch (action.type) {
    case "SET_LOADING":
      return {
        ...state,
        loading: action.payload,
      };

    case "SET_ERROR":
      return {
        ...state,
        error: action.payload,
        loading: false,
      };

    case "SET_TODOS":
      return {
        ...state,
        todos: action.payload,
        loading: false,
        error: null,
      };

    case "ADD_TODO":
      return {
        ...state,
        todos: [...state.todos, action.payload],
        error: null,
      };

    case "UPDATE_TODO": {
      const { id, updates } = action.payload;
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === id ? { ...todo, ...updates, updatedAt: new Date() } : todo
        ),
      };
    }

    case "TOGGLE_TODO":
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload
            ? { ...todo, completed: !todo.completed, updatedAt: new Date() }
            : todo
        ),
      };

    case "DELETE_TODO":
      return {
        ...state,
        todos: state.todos.filter((todo) => todo.id !== action.payload),
      };

    case "SET_FILTER":
      return {
        ...state,
        filter: action.payload,
      };

    case "CLEAR_COMPLETED":
      return {
        ...state,
        todos: state.todos.filter((todo) => !todo.completed),
      };

    case "ADD_CATEGORY":
      return {
        ...state,
        categories: state.categories.includes(action.payload)
          ? state.categories
          : [...state.categories, action.payload],
      };

    case "DELETE_CATEGORY": {
      const categoryToDelete = action.payload;
      return {
        ...state,
        categories: state.categories.filter((cat) => cat !== categoryToDelete),
        // Remove category from todos that have it
        todos: state.todos.map((todo) =>
          todo.category === categoryToDelete
            ? { ...todo, category: undefined, updatedAt: new Date() }
            : todo
        ),
      };
    }

    default:
      return state;
  }
}

/**
 * Helper function to get filtered todos based on current filter
 * @param todos - Array of todos
 * @param filter - Current filter
 * @returns Filtered todos
 */
export function getFilteredTodos(
  todos: Todo[],
  filter: TodoState["filter"]
): Todo[] {
  switch (filter) {
    case "active":
      return todos.filter((todo) => !todo.completed);
    case "completed":
      return todos.filter((todo) => todo.completed);
    default:
      return todos;
  }
}

/**
 * Helper function to get todos by category
 * @param todos - Array of todos
 * @param category - Category to filter by
 * @returns Todos in the specified category
 */
export function getTodosByCategory(todos: Todo[], category: string): Todo[] {
  return todos.filter((todo) => todo.category === category);
}

/**
 * Helper function to get todo statistics
 * @param todos - Array of todos
 * @returns Statistics object
 */
export function getTodoStats(todos: Todo[]) {
  const total = todos.length;
  const completed = todos.filter((todo) => todo.completed).length;
  const active = total - completed;
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  return {
    total,
    completed,
    active,
    completionRate,
  };
}
